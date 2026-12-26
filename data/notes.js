// Selected readable Commonwealth notes. Indoor pins use the building or its entrance.
// The six bottle markers indicate approximate search areas along the shore.
const notes = [
  {
    id: 'note-trashbusters', type: 'note', name: 'Trashbusters Award',
    place: 'Red Rocket Truck Stop', x: -70042, y: 77815,
    hint: 'Enter the mole rat den south of the station and search the crates by the leaking machinery.',
  },
  {
    id: 'note-dutchman', type: 'note', name: 'Dutchman’s Instructions',
    place: 'Bedford Station', x: -29958, y: 69873,
    hint: 'Search Dutchman’s body outside the white signal tower west of the tracks for a Railroad clue.',
  },
  {
    id: 'note-cargo', type: 'note', name: 'Cargo Handler’s Note',
    place: 'Bedford Station', x: -29958, y: 69873,
    hint: 'Follow the tracks north from the signal tower and check the floor by the trash can in the freight shed.',
  },
  {
    id: 'note-tweez', type: 'note', name: 'Note to Tweez',
    place: 'Walden Pond', x: -73759, y: 41817,
    hint: 'Look on the wall next to the locked gift shop door for directions to another way in.',
  },
  {
    id: 'note-big-sister', type: 'note', name: 'To My Big Sister Red',
    place: 'Federal Ration Stockpile', x: -85615, y: 23950,
    hint: 'Go up the stairs from Red Tourette’s chamber and search the southwest room for Lily’s letters.',
  },
  {
    id: 'note-ledger', type: 'note', name: 'Penny’s Ledger',
    place: 'Covenant', x: -8205, y: 46693,
    hint: 'Find Penny Fitzgerald’s store and check the top of her safe for the settlement accounts.',
  },
  {
    id: 'note-reminder', type: 'note', name: 'Covenant Reminder',
    place: 'Covenant', x: -8205, y: 46693,
    hint: 'Inspect the trash can in Penny’s shop for a clue to the Human Error investigation.',
  },
  {
    id: 'note-synthetic-truth', type: 'note', name: 'The Synthetic Truth',
    place: 'Diamond City Market', x: -14983, y: -27496,
    hint: 'On your first visit, speak to Nat outside Publick Occurrences for a copy of Piper’s newspaper.',
  },
  {
    id: 'note-stranger', type: 'note', name: 'The Mysterious Stranger',
    place: 'Valentine Detective Agency', x: -13664, y: -29759,
    hint: 'Look beneath the bed on the ground floor of Nick’s Diamond City office for his secret case file.',
  },
  {
    id: 'note-macbeth', type: 'note', name: 'Macbeth Script',
    place: 'Trinity Tower', x: 4085, y: -24822,
    hint: 'During Curtain Call, open the rooftop cage holding Rex and Strong and collect the script inside.',
  },
  {
    id: 'note-scavenger', type: 'note', name: 'Scavenger’s Note',
    place: 'Hubris Comics', x: 7151, y: -19160,
    hint: 'Go into the restroom on the east side of the shop and search the dead scavenger.',
  },
  {
    id: 'note-torn', type: 'note', name: 'Torn Note',
    place: 'Boston Common', x: 12644, y: -17811,
    hint: 'Find Kath’s body by a tree on the northeast bank of Swan’s Pond and take the scrap of paper.',
  },
  {
    id: 'note-lorenzo', type: 'note', name: 'Lorenzo Cabot’s Journal',
    place: 'Cabot House', x: 18872, y: 2371,
    hint: 'Once Jack opens the house, go upstairs from his lab and search the second room on the east side.',
  },
  {
    id: 'note-jamaica-flyer', type: 'note', name: 'Jamaica Plain Flyer',
    place: 'Faneuil Hall', x: 28362, y: -5744,
    hint: 'Look under the table between the main doors inside the hall to start the Jamaica Plain treasure hunt.',
  },
  {
    id: 'note-instructions', type: 'note', name: 'Holotape Instructions',
    place: 'Jamaica Plain Town Hall', x: 9997, y: -63267,
    hint: 'Open the basement vault and look for the paper between the two recordings on the central display table.',
  },
  {
    id: 'note-neighbors', type: 'note', name: 'Signed, Your Neighbors',
    place: 'Hyde Park', x: 7384, y: -75768,
    hint: 'Climb to the raider leader’s rooftop camp and check the mattresses for a pinned letter.',
  },
  {
    id: 'note-mama-murphy', type: 'note', name: 'Mama Murphy’s Note',
    place: 'Quincy Ruins', x: 27167, y: -85672,
    hint: 'Enter the house east of the church and search beside the double bed in the upstairs apartment.',
  },
  {
    id: 'note-signal', type: 'note', name: 'Signal Checklist',
    place: 'Spectacle Island', x: 74933, y: -59263,
    hint: 'Find the shack at the radio tower and read the checklist on the table to restore the signal.',
  },
  {
    id: 'note-bottle-difficult', type: 'note', name: 'Bottle Message · Difficult to Kill',
    place: 'Mahkra Fishpacking', x: 87400, y: 99700,
    hint: 'Search the east beach for a rowboat with a plastic pumpkin and check the sand around it.',
  },
  {
    id: 'note-bottle-trapped', type: 'note', name: 'Bottle Message · Trapped for Days',
    place: 'Crater House', x: 94900, y: 71400,
    hint: 'Walk east-northeast to the beach behind the crater and look between the log and the barrels.',
  },
  {
    id: 'note-bottle-x', type: 'note', name: 'Bottle Message · X Marks the Spot',
    place: 'Nahant Oceanological Society', x: 107900, y: 22900,
    hint: 'Swim southeast to the little sandbar with a picket fence and search beside the half-sunken boat.',
  },
  {
    id: 'note-bottle-hand', type: 'note', name: 'Bottle Message · Need a Hand',
    place: 'Boston Airport', x: 58000, y: -11200,
    hint: 'On the southeast shore facing Fort Strong, check the fallen log by the stack of pallets.',
  },
  {
    id: 'note-bottle-predator', type: 'note', name: 'Bottle Message · Predator Becomes Prey',
    place: 'The Castle', x: 50900, y: -49100,
    hint: 'Walk around the southeast bastion toward Spectacle Island and check the sand beside the round boulder.',
  },
  {
    id: 'note-bottle-not-going', type: 'note', name: 'Bottle Message · Not Going Well',
    place: 'Wreck of the FMS Northern Star', x: 52100, y: -95700,
    hint: 'Go southwest from the wreck toward the lighthouse and find the red buoy on the sandbar to its west.',
  },
];
