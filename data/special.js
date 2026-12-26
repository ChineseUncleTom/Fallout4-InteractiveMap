// Interior markers point to the corresponding Commonwealth building or entrance.
// The four RobCo Fun issues and their holotapes count as one pickup per pair.
const special = [
  {
    id: 'bob-agility', type: 'bobblehead', name: 'Agility Bobblehead',
    place: 'Wreck of the FMS Northern Star', x: 56302, y: -83506,
    hint: 'Climb to the upper deck and walk out onto the wooden platform at the bow.',
  },
  {
    id: 'bob-barter', type: 'bobblehead', name: 'Barter Bobblehead',
    place: 'Longneck Lukowski’s Cannery', x: 78878, y: 56448,
    hint: 'Follow the upper catwalk to the control booth overlooking the cannery floor.',
  },
  {
    id: 'bob-big-guns', type: 'bobblehead', name: 'Big Guns Bobblehead',
    place: 'Vault 95', x: -50143, y: -89927,
    hint: 'Head north through the living quarters and check the radio in the last room.',
  },
  {
    id: 'bob-charisma', type: 'bobblehead', name: 'Charisma Bobblehead',
    place: 'Parsons State Insane Asylum', x: 52691, y: 84543,
    hint: 'During The Secret of Cabot House, check Jack’s desk near the administration elevator.',
  },
  {
    id: 'bob-endurance', type: 'bobblehead', name: 'Endurance Bobblehead',
    place: 'Poseidon Energy', x: 41403, y: -89969,
    hint: 'Find the desk next to the trunk on the central catwalk. Look beside the magazine.',
  },
  {
    id: 'bob-energy-weapons', type: 'bobblehead', name: 'Energy Weapons Bobblehead',
    place: 'Fort Hagen Command Center', x: -87424, y: -5504,
    hint: 'During Reunions, enter the kitchen and check the table between the refrigerators.',
  },
  {
    id: 'bob-explosives', type: 'bobblehead', name: 'Explosives Bobblehead',
    place: 'Saugus Ironworks', x: 53568, y: 59729,
    hint: 'Enter the blast furnace and look by the trunk on the catwalk behind Slag.',
  },
  {
    id: 'bob-intelligence', type: 'bobblehead', name: 'Intelligence Bobblehead',
    place: 'Boston Public Library', x: -5190, y: -23249,
    hint: 'Find the machinery room in the northwest corner and check the row of computers.',
  },
  {
    id: 'bob-lockpicking', type: 'bobblehead', name: 'Lock Picking Bobblehead',
    place: 'Pickman Gallery', x: 25756, y: 2941,
    hint: 'Follow the tunnels to Pickman and search the floor by the burning barrel.',
  },
  {
    id: 'bob-luck', type: 'bobblehead', name: 'Luck Bobblehead',
    place: 'Spectacle Island', x: 78427, y: -72090,
    hint: 'Board the green tugboat on the south shore and check the locker upstairs in the wheelhouse.',
  },
  {
    id: 'bob-medicine', type: 'bobblehead', name: 'Medicine Bobblehead',
    place: 'Vault 81', x: -37603, y: -23621,
    hint: 'Follow Hole in the Wall into the hidden vault and look in Curie’s office.',
  },
  {
    id: 'bob-melee', type: 'bobblehead', name: 'Melee Bobblehead',
    place: 'Trinity Tower', x: 4085, y: -24822,
    hint: 'Climb to the roof and look on the table inside the cage holding Rex and Strong.',
  },
  {
    id: 'bob-perception', type: 'bobblehead', name: 'Perception Bobblehead',
    place: 'Museum of Freedom', x: -56740, y: 70144,
    hint: 'In Concord, find Preston Garvey upstairs and check the desk beside the broken terminal.',
  },
  {
    id: 'bob-repair', type: 'bobblehead', name: 'Repair Bobblehead',
    place: 'Corvega Assembly Plant', x: -37873, y: 31335,
    hint: 'Climb the outdoor stairs to the big blue sphere and follow the highest walkway to its end.',
  },
  {
    id: 'bob-science', type: 'bobblehead', name: 'Science Bobblehead',
    place: 'Vault 75', x: 18710, y: 62263,
    hint: 'Enter below Malden Middle School. Search the lab desk overlooking the training course.',
  },
  {
    id: 'bob-small-guns', type: 'bobblehead', name: 'Small Guns Bobblehead',
    place: 'Gunners Plaza', x: -13722, y: -76976,
    hint: 'On the ground floor, go west to the On Air studio and check the presenter’s desk.',
  },
  {
    id: 'bob-sneak', type: 'bobblehead', name: 'Sneak Bobblehead',
    place: 'Dunwich Borers', x: 68546, y: 71800,
    hint: 'Descend to station 4 and find the table with a lantern beside the terminal.',
  },
  {
    id: 'bob-speech', type: 'bobblehead', name: 'Speech Bobblehead',
    place: 'Vault 114', x: 14775, y: -15938,
    hint: 'Enter through Park Street Station and check the overseer’s desk where Nick is held.',
  },
  {
    id: 'bob-strength', type: 'bobblehead', name: 'Strength Bobblehead',
    place: 'Mass Fusion Building', x: 18560, y: -7616,
    hint: 'Climb above reception and look down onto the metal sculpture overlooking the lobby.',
  },
  {
    id: 'bob-unarmed', type: 'bobblehead', name: 'Unarmed Bobblehead',
    place: 'Atom Cats Garage', x: 38803, y: -71473,
    hint: 'Check the hood of the rusted car in the main workshop.',
  },
  {
    id: 'game-red-menace', type: 'game', name: 'Red Menace',
    place: 'Vault 111', x: -89084, y: 91051,
    hint: 'Eject the holotape from the recreation terminal in the cafeteria.',
  },
  {
    id: 'game-atomic-command', type: 'game', name: 'Atomic Command',
    place: 'Museum of Freedom', x: -56740, y: 70144,
    hint: 'Pick up RobCo Fun on Sturges’ desk in the room with the Concord survivors.',
  },
  {
    id: 'game-grognak', type: 'game', name: 'Grognak & the Ruby Ruins',
    place: 'The Memory Den', x: 21075, y: -12151,
    hint: 'During Dangerous Minds in Goodneighbor, look for RobCo Fun on a cabinet in Amari’s basement lab.',
  },
  {
    id: 'game-pipfall', type: 'game', name: 'Pip-Fall',
    place: 'Fort Hagen Command Center', x: -87424, y: -5504,
    hint: 'During Reunions, check under the table by Kellogg’s terminal for RobCo Fun.',
  },
  {
    id: 'game-zeta-invaders', type: 'game', name: 'Zeta Invaders',
    place: 'Valentine Detective Agency', x: -13664, y: -29759,
    hint: 'Visit Nick’s office in Diamond City Market and take RobCo Fun from his desk.',
  },
  {
    id: 'book-special', type: 'book', name: 'You’re SPECIAL!',
    place: 'Sanctuary Hills', x: -80628, y: 91051,
    hint: 'Return to your old house and look under the dresser beside Shaun’s crib.',
  },
  {
    id: 'model-eyebot', type: 'model', name: 'Eyebot Model Kit',
    place: 'Fallon’s Department Store', x: -13874, y: -60578,
    hint: 'Unlock the upstairs Employees Only room and check the shelves by the Protectron.',
  },
  {
    id: 'model-gutsy', type: 'model', name: 'Mr. Gutsy Model Kit',
    place: 'Boston Mayoral Shelter', x: -102180, y: -15289,
    hint: 'Take the stairs down from the bar and turn east into the bedroom with blue wallpaper.',
  },
  {
    id: 'model-handy', type: 'model', name: 'Mr. Handy Model Kit',
    place: 'Hugo’s Hole', x: 73383, y: 72326,
    hint: 'Follow the trapped passage to the back room and check the shelf near the hazmat suit.',
  },
  {
    id: 'model-protectron', type: 'model', name: 'Protectron Model Kit',
    place: 'Revere Beach Station', x: 54062, y: 26127,
    hint: 'Climb the fallen tree southwest of the station, drop through the garage roof and check the power armor bench.',
  },
  {
    id: 'model-sentry', type: 'model', name: 'Sentry Bot Model Kit',
    place: 'O’Neill Family Manufacturing', x: -78692, y: -130417,
    hint: 'Drop through the concrete into the sunken factory and check the desk opposite the power armor station.',
  },
  {
    id: 'model-lake', type: 'model', name: 'Robot Model Kit Parts · Mr. Handy + Protectron',
    place: 'Lake Cochituate', x: -77430, y: -40896,
    hint: 'Search the stilt shacks along the northeast shore for a crate sitting on a mattress.',
  },
  {
    id: 'model-mahkra', type: 'model', name: 'Robot Model Kit Parts · Sentry Bot + Mr. Gutsy',
    place: 'Mahkra Fishpacking', x: 85513, y: 95631,
    hint: 'Pick the lock on the small maintenance building outside the plant and search the shelves.',
  },
  {
    id: 'model-poseidon', type: 'model', name: 'Robot Model Kit Parts · Protectron + Sentry Bot',
    place: 'Poseidon Reservoir', x: -86715, y: -37509,
    hint: 'Swim into the broken pipe south of the plant and follow it to the nightstand at the Railroad cache.',
  },
];
