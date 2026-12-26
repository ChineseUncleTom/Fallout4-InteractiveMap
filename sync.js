// Read public client configuration from Firebase Hosting on the map's own domain.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'

async function hostingConfig() {
  const response = await fetch('/__/firebase/init.json')
  if (!response.ok) throw Error('Firebase configuration unavailable')
  const config = await response.json()
  if (config.projectId !== 'fallout4-interactive-map') throw Error('Unexpected Firebase project')
  return { ...config, authDomain: location.hostname }
}

export async function connect(emulated, changeAccount) {
  const app = initializeApp(
    emulated
      ? { projectId: 'demo-fo4', apiKey: 'demo-fo4-key', authDomain: 'demo-fo4.firebaseapp.com' }
      : await hostingConfig(),
  )
  const auth = getAuth(app)
  if (emulated) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })

  // Guests never open Firestore. A single listener serves the whole checklist.
  let database
  async function openCollection(user) {
    const { getFirestore, connectFirestoreEmulator, doc, onSnapshot, setDoc, arrayUnion, arrayRemove } =
      await import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js')
    if (!database) {
      database = getFirestore(app)
      if (emulated) connectFirestoreEmulator(database, '127.0.0.1', 8080)
    }
    const ref = doc(database, 'collections', user.uid)
    return {
      watch(receive, fail) {
        return onSnapshot(
          ref,
          { includeMetadataChanges: true },
          (snapshot) => {
            receive(snapshot.data()?.collected || [], snapshot.metadata, snapshot.exists())
          },
          fail,
        )
      },
      async write(changes, checked) {
        if (auth.currentUser?.uid !== user.uid) throw Error('Account changed')
        // Update just the selected IDs so concurrent changes from other devices survive.
        const collected = checked ? arrayUnion(...changes) : arrayRemove(...changes)
        await setDoc(ref, { collected }, { merge: true })
      },
    }
  }

  const google = new GoogleAuthProvider().setCustomParameters({ prompt: 'select_account' })
  onAuthStateChanged(auth, (user) =>
    changeAccount(
      user && {
        email: user.email || user.displayName || 'Google account',
        open: () => openCollection(user),
      },
    ),
  )
  return {
    signIn: () => signInWithPopup(auth, google),
    signOut: () => signOut(auth),
  }
}
