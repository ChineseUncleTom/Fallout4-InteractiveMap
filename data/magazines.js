// Commonwealth map coordinates use the exterior entrance for most indoor pickups.
// Locations checked against the PyPipboyApp, MMO4ever and The Organized Gamer guides.
// The four RobCo magazines are tracked with their playable holotapes.
const magazines = [
  {
    id: 'mag-brain', type: 'magazine', name: 'Astoundingly Awesome Tales · My Brain and I',
    place: 'Boston Mayoral Shelter', x: -102180, y: -15289,
    hint: 'Search the table in the southwest bedroom on the lower floor.',
  },
  {
    id: 'mag-starlet', type: 'magazine', name: 'Astoundingly Awesome Tales · The Starlet Sniper',
    place: 'Coast Guard Pier', x: -33426, y: -51804,
    hint: 'Unlock the holding cell beside the storeroom and check the toilet.',
  },
  {
    id: 'mag-metal-men', type: 'magazine', name: 'Astoundingly Awesome Tales · Attack of the Metal Men',
    place: 'Dunwich Borers', x: 68546, y: 71800,
    hint: 'Descend below terminal 3 and look beside the trunk on the table.',
  },
  {
    id: 'mag-zetans', type: 'magazine', name: 'Astoundingly Awesome Tales · Invasion of the Zetans',
    place: 'Hubris Comics', x: 7151, y: -19160,
    hint: 'Look in the star’s dressing room bathroom on the top floor.',
  },
  {
    id: 'mag-mad-russian', type: 'magazine', name: 'Astoundingly Awesome Tales · The Mad Russian’s Revenge',
    place: 'Pickman Gallery', x: 25756, y: 2941,
    hint: 'Follow the tunnels to Pickman and check the floor by the steamer trunk.',
  },
  {
    id: 'mag-fishmen', type: 'magazine', name: 'Astoundingly Awesome Tales · Attack of the Fishmen',
    place: 'Skylanes Flight 1981', x: -3832, y: 77775,
    hint: 'Find the lavatory beneath the wreck’s cockpit and check the toilet.',
  },
  {
    id: 'mag-deep-sea', type: 'magazine', name: 'Astoundingly Awesome Tales · Deep Sea Terror!',
    place: 'Outpost Zimonja', x: -10824, y: 100250,
    hint: 'Check the workbench at the base of the radio tower.',
  },
  {
    id: 'mag-stop-time', type: 'magazine', name: 'Astoundingly Awesome Tales · The Man Who Could Stop Time',
    place: 'Vault 114', x: 14775, y: -15938,
    hint: 'Enter via Park Street Station and check the crates under the Laundry sign in the blocked hall.',
  },
  {
    id: 'mag-apes', type: 'magazine', name: 'Astoundingly Awesome Tales · When Apes Go Bananas!',
    place: 'Railroad HQ', x: 29169, y: 850,
    hint: 'Enter through Old North Church and search the desk in the western part of the crypt.',
  },
  {
    id: 'mag-insects', type: 'magazine', name: 'Astoundingly Awesome Tales · Giant Insects Invade',
    place: 'Sentinel Site', x: -70881, y: -135479,
    hint: 'Go down the first control room stairs and check the blue consoles on the right.',
  },
  {
    id: 'mag-radiated', type: 'magazine', name: 'Astoundingly Awesome Tales · Rise of the Radiated',
    place: 'East Boston Preparatory School', x: 45366, y: 14880,
    hint: 'Search the computer desks at the southeast end of the top floor.',
  },
  {
    id: 'mag-have-dog', type: 'magazine', name: 'Astoundingly Awesome Tales · Have Dog, Will Travel!',
    place: 'The Institute', x: -16671, y: 693,
    hint: 'Reach the balcony through Holdren’s quarters and check the triangular table before losing access to the Institute.',
  },
  {
    id: 'mag-burned', type: 'magazine', name: 'Astoundingly Awesome Tales · Curse of the Burned!',
    place: 'Crater of Atom', x: -102319, y: -117033,
    hint: 'Climb to the upper level of the large shack against the west cliff.',
  },
  {
    id: 'mag-mutants', type: 'magazine', name: 'Astoundingly Awesome Tales · Rise of the Mutants!',
    place: 'Trinity Plaza', x: 1286, y: -22170,
    hint: 'Enter Trinity Church and check the lectern at the east end by the trunk.',
  },

  {
    id: 'mag-blood-harp', type: 'magazine', name: 'Grognak the Barbarian · Blood on the Harp',
    place: 'Wicked Shipping Fleet Lockup', x: -86073, y: 64650,
    hint: 'Look beside the key on the office desk at the east end of the warehouse.',
  },
  {
    id: 'mag-trickster', type: 'magazine', name: 'Grognak the Barbarian · Cometh the Trickster',
    place: 'Andrew Station', x: 21798, y: -39654,
    hint: 'Go north to the apartment with a bus lodged in it and check the bed upstairs.',
  },
  {
    id: 'mag-bat-babies', type: 'magazine', name: 'Grognak the Barbarian · Jungle of the Bat-Babies',
    place: 'Sanctuary Hills', x: -80190, y: 91367,
    hint: 'Return to your old home and check the kitchen counter.',
  },
  {
    id: 'mag-corsair', type: 'magazine', name: 'Grognak the Barbarian · In the Bosom of the Corsair Queen',
    place: 'Corvega Assembly Plant', x: -34718, y: 31616,
    hint: 'Cross the retractable walkway to the raider hut high above the assembly floor.',
  },
  {
    id: 'mag-demon-vault-75', type: 'magazine', name: 'Grognak the Barbarian · Demon Slaves, Demon Sands',
    place: 'Vault 75', x: 18710, y: 62263,
    hint: 'Enter through Malden Middle School and check the bed in the overseer’s private room.',
  },
  {
    id: 'mag-demon-vault-81', type: 'magazine', name: 'Grognak the Barbarian · Demon Slaves, Demon Sands',
    place: 'Vault 81', x: -37903, y: -23821,
    hint: 'Tell the class a story during Short Stories and collect a second copy from Katy.',
  },
  {
    id: 'mag-maula', type: 'magazine', name: 'Grognak the Barbarian · Enter Maula, War Maiden of Mars',
    place: 'Boston Common', x: 12632, y: -16248,
    hint: 'Check beside the skeleton in the bandstand near Park Street Station.',
  },
  {
    id: 'mag-fatherless', type: 'magazine', name: 'Grognak the Barbarian · Fatherless Cur!',
    place: 'Mass Pike Interchange', x: -67719, y: -37631,
    hint: 'Ride the lift to the Gunners’ camp and check the toilet by the power armor station.',
  },
  {
    id: 'mag-snows', type: 'magazine', name: 'Grognak the Barbarian · Lost in the Snows of Lust',
    place: 'Back Street Apparel', x: -10607, y: -15510,
    hint: 'Search the upstairs apartment for the table near the television and safe.',
  },
  {
    id: 'mag-lair', type: 'magazine', name: 'Grognak the Barbarian · In the Lair of the Virgin Eater',
    place: 'Hyde Park', x: 7384, y: -75768,
    hint: 'Climb to the raider camp on the rooftops along the south side of the main street.',
  },
  {
    id: 'mag-sorcery', type: 'magazine', name: 'Grognak the Barbarian · What Sorcery This?',
    place: 'Museum of Witchcraft', x: 84232, y: 73235,
    hint: 'Search the table by the south wall in the upstairs dungeon exhibit.',
  },

  {
    id: 'mag-gun-laws', type: 'magazine', name: 'Guns and Bullets · Avoid Those Pesky Gun Laws!',
    place: 'Rook Family House', x: 94851, y: 87001,
    hint: 'Enter Barney’s bunker and look for the lantern on the desk by the filing cabinet.',
  },
  {
    id: 'mag-bear-proof', type: 'magazine', name: 'Guns and Bullets · Bear Proofing Your Campsite',
    place: 'Cambridge Police Station', x: -29053, y: 10535,
    hint: 'Open the chief’s office safe after Brotherhood reinforcements arrive.',
  },
  {
    id: 'mag-hunting-commies', type: 'magazine', name: 'Guns and Bullets · Guide to Hunting Commies!',
    place: 'Ticonderoga', x: 4478, y: 3577,
    hint: 'Go to the highest floor and check the northwest corner office desk.',
  },
  {
    id: 'mag-lasers', type: 'magazine', name: 'Guns and Bullets · Lasers & Hunting',
    place: 'Fort Hagen', x: -87424, y: -5504,
    hint: 'Search the oval kitchen table in the southeast corner upstairs.',
  },
  {
    id: 'mag-little-guns', type: 'magazine', name: 'Guns and Bullets · Little Guns for Little Ladies',
    place: 'Fraternal Post 115', x: -25605, y: 3348,
    hint: 'Go to the stage and look on the lectern next to the flag.',
  },
  {
    id: 'mag-plasma-weapon', type: 'magazine', name: 'Guns and Bullets · Plasma, the Weapon of Tomorrow',
    place: 'The Castle', x: 48345, y: -46534,
    hint: 'Check the radio desk in the center of the courtyard.',
  },
  {
    id: 'mag-detroit', type: 'magazine', name: 'Guns and Bullets · Street Guns of Detroit',
    place: 'Gunners Plaza', x: -13722, y: -76976,
    hint: 'Find the lounge on the south mezzanine and search the table between the couches.',
  },
  {
    id: 'mag-aim', type: 'magazine', name: 'Guns and Bullets · Take Aim, Army Style',
    place: 'South Boston Military Checkpoint', x: 13578, y: -45984,
    hint: 'Enter the checkpoint bunker and search the desk against the east wall.',
  },
  {
    id: 'mag-future-hunting', type: 'magazine', name: 'Guns and Bullets · The Future of Hunting?',
    place: 'BADTFL Regional Office', x: 10554, y: 19001,
    hint: 'Cross the western bullpen to the chief’s office and check the desk.',
  },
  {
    id: 'mag-moon', type: 'magazine', name: 'Guns and Bullets · The Moon, a Communist Doomsday Device?',
    place: 'Quincy Ruins', x: 27799, y: -83798,
    hint: 'Climb to the highway camp and search the terminal desk between two trailers.',
  },

  {
    id: 'mag-flame', type: 'magazine', name: 'Hot Rodder · Flame Job!',
    place: 'Robotics Disposal Ground', x: -52596, y: 98152,
    hint: 'Check the desk beside the terminal in the little concrete bunker.',
  },
  {
    id: 'mag-shark', type: 'magazine', name: 'Hot Rodder · Shark Paint Schemes!',
    place: 'Atom Cats Garage', x: 40855, y: -70788,
    hint: 'Find Zeke’s trailer and check the nightstand.',
  },
  {
    id: 'mag-hot-pink', type: 'magazine', name: 'Hot Rodder · Hot Pink!',
    place: 'Milton Parking Garage', x: -10313, y: -57931,
    hint: 'Climb through the maze west of the hospital and search the sleeping area beside the prize cages.',
  },

  {
    id: 'mag-megaton', type: 'magazine', name: 'La Coiffe · Megaton Hair',
    place: 'Fallon’s Department Store', x: -13874, y: -60578,
    hint: 'Head upstairs to the eight-sided room near the roof door and look beside the trunk.',
  },
  {
    id: 'mag-hornet', type: 'magazine', name: 'La Coiffe · The Hornet’s Nest',
    place: 'Charlestown Laundry', x: 23639, y: 10968,
    hint: 'Inspect the basket resting on one of the washers.',
  },

  {
    id: 'mag-friends', type: 'magazine', name: 'Live & Love · Life Long Best Friends!',
    place: 'Faneuil Hall', x: 28362, y: -5744,
    hint: 'Take the main stairs up to the attic and inspect the first small table.',
  },
  {
    id: 'mag-nuke-man', type: 'magazine', name: 'Live & Love · Nuke-the-Man!',
    place: 'College Square Station', x: -29073, y: 13386,
    hint: 'Look behind the entrance counter on the safe before taking the stairs down.',
  },
  {
    id: 'mag-trim-fat', type: 'magazine', name: 'Live & Love · Trim the Fat',
    place: 'WRVR Broadcast Station', x: -39321, y: -56162,
    hint: 'Check the table between the recording console and the wall terminal.',
  },
  {
    id: 'mag-secretary', type: 'magazine', name: 'Live & Love · The Secretary Charmer',
    place: 'Fiddler’s Green Trailer Estates', x: -75367, y: -850,
    hint: 'Look for a trailer east of the swimming pool and check the table inside.',
  },
  {
    id: 'mag-talk-sober', type: 'magazine', name: 'Live & Love · Talk Yourself Sober',
    place: 'Revere Beach Station', x: 57841, y: 30231,
    hint: 'Go upstairs in the promenade building and check the blocks beside the cooking pot.',
  },
  {
    id: 'mag-advice', type: 'magazine', name: 'Live & Love · Advice from Married Men',
    place: 'The Third Rail, Goodneighbor', x: 20826, y: -11905,
    hint: 'Enter the restroom near the bar entrance and check the toilet.',
  },
  {
    id: 'mag-man-handler', type: 'magazine', name: 'Live & Love · Beware the Man Handler',
    place: 'Bunker Hill', x: 18181, y: 14065,
    hint: 'Climb the stairs inside the monument and search the top landing.',
  },
  {
    id: 'mag-experience', type: 'magazine', name: 'Live & Love · An Experience to Remember',
    place: 'Hotel Rexford, Goodneighbor', x: 20675, y: -11651,
    hint: 'Turn right in the lobby and look on the bar.',
  },
  {
    id: 'mag-married-robot', type: 'magazine', name: 'Live & Love · I Married a Robot!',
    place: 'Diamond City Schoolhouse', x: -13664, y: -29759,
    hint: 'Go into the downstairs bedroom and inspect the nightstand.',
  },

  {
    id: 'mag-chems', type: 'magazine', name: 'Massachusetts Surgical Journal · Better Living Through Chems',
    place: 'Cabot House', x: 18872, y: 2371,
    hint: 'Check the writing desk in the western bedroom on the highest floor.',
  },
  {
    id: 'mag-cryo', type: 'magazine', name: 'Massachusetts Surgical Journal · Cryo-Technology, Haven or Tomb?',
    place: 'Greater Mass Blood Clinic', x: -87372, y: -12834,
    hint: 'Use the terminal to get into the analyst’s office and check the desk.',
  },
  {
    id: 'mag-nurses', type: 'magazine', name: 'Massachusetts Surgical Journal · ER Nurses Confess All',
    place: 'Medford Memorial Hospital', x: 11136, y: 58151,
    hint: 'Take the west balcony above reception to the file storage room.',
  },
  {
    id: 'mag-funny-bone', type: 'magazine', name: 'Massachusetts Surgical Journal · Finding Your Funny Bone',
    place: 'Boston Public Library', x: -5190, y: -23249,
    hint: 'Spend 50 book return tokens at the library’s northwest book return machine.',
  },
  {
    id: 'mag-sedation', type: 'magazine', name: 'Massachusetts Surgical Journal · Happy Sedation Special',
    place: 'Sandy Coves Convalescent Home', x: 89604, y: 79046,
    hint: 'Open the security door by reception and search the bank of safes.',
  },
  {
    id: 'mag-doctor', type: 'magazine', name: 'Massachusetts Surgical Journal · Let’s Play Doctor!',
    place: 'Parsons State Insane Asylum', x: 52691, y: 84543,
    hint: 'Reach Lorenzo’s quarters at the bottom of the asylum during The Secret of Cabot House.',
  },
  {
    id: 'mag-pay-now', type: 'magazine', name: 'Massachusetts Surgical Journal · Pay Now, Get Better Later!',
    place: 'Greenetech Genetics', x: -2984, y: 1042,
    hint: 'About halfway up the building, look for a table between the red couches in the north hall.',
  },
  {
    id: 'mag-raised-robots', type: 'magazine', name: 'Massachusetts Surgical Journal · Raised by Robots',
    place: 'Med-Tek Research', x: 23141, y: 54041,
    hint: 'Follow MacCready’s quest to the lowest lab and search the central table beside the cure.',
  },
  {
    id: 'mag-scars', type: 'magazine', name: 'Massachusetts Surgical Journal · Scars Are Cool',
    place: 'Cambridge Polymer Labs', x: -25934, y: -2350,
    hint: 'Go upstairs from reception and check the director’s desk.',
  },

  {
    id: 'mag-house-tomorrow', type: 'magazine', name: 'Picket Fences · The House of Tomorrow… Today!',
    place: 'Beantown Brewery', x: -40888, y: 3716,
    hint: 'Follow the walkways above the vats to the foreman’s office and look near the trunk.',
  },
  {
    id: 'mag-hearth', type: 'magazine', name: 'Picket Fences · Modern Hearth',
    place: 'Hardware Town', x: -24460, y: -34246,
    hint: 'Look for a key on the desk in the central upstairs office.',
  },
  {
    id: 'mag-upgrades', type: 'magazine', name: 'Picket Fences · Essential Upgrades!',
    place: 'Saugus Ironworks', x: 53568, y: 59729,
    hint: 'Enter the blast furnace room and check the walkway below the Explosives Bobblehead.',
  },
  {
    id: 'mag-lawn-care', type: 'magazine', name: 'Picket Fences · Modern Lawn Care!',
    place: 'Combat Zone', x: 12277, y: -23041,
    hint: 'Look on the table between the bar and the main stage.',
  },
  {
    id: 'mag-welcome-home', type: 'magazine', name: 'Picket Fences · Welcome Home!',
    place: 'Weston Water Treatment Plant', x: -62720, y: -1216,
    hint: 'Check the office above the generators before heading down to the treatment chamber.',
  },

  {
    id: 'mag-thirteen', type: 'magazine', name: 'Taboo Tattoos · 13',
    place: 'Mass Pike Tunnel West', x: -29699, y: -32726,
    hint: 'Unlock the south room in the western tunnel and look beside Detective Perry’s holotape.',
  },
  {
    id: 'mag-anchor', type: 'magazine', name: 'Taboo Tattoos · Anchor',
    place: 'Thicket Excavations', x: -45153, y: 78675,
    hint: 'Search the desk in the metal trailer on the south rim of the quarry.',
  },
  {
    id: 'mag-eagle', type: 'magazine', name: 'Taboo Tattoos · Eagle’s Nest',
    place: 'Concord Civic Access', x: -61230, y: 73237,
    hint: 'Find the scavenger’s bed by the western exit stairs and check near the trunk.',
  },
  {
    id: 'mag-skulls', type: 'magazine', name: 'Taboo Tattoos · Skulls Are Hip!',
    place: 'Irish Pride Industries Shipyard', x: 18256, y: 27846,
    hint: 'Board the vessel inside the shipyard and check its picnic table.',
  },
  {
    id: 'mag-sailor', type: 'magazine', name: 'Taboo Tattoos · Sailor',
    place: 'Vault 81', x: -37903, y: -23821,
    hint: 'Head to the bottom of the atrium and check the small table in the barbershop.',
  },

  {
    id: 'mag-child-labor', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · Benefits of Child Labor',
    place: 'Longneck Lukowski’s Cannery', x: 78878, y: 56448,
    hint: 'Follow the high walkway to the control booth with the Barter Bobblehead.',
  },
  {
    id: 'mag-capitalism', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · Capitalism and You',
    place: 'Four Leaf Fishpacking Plant', x: 32823, y: -32357,
    hint: 'Look for the bench in the downstairs locker room on the west side.',
  },
  {
    id: 'mag-vendor-stand', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · How to Run a Successful Vendor Stand',
    place: 'Big John’s Salvage', x: 3752, y: -44437,
    hint: 'Climb the stacked containers and check the table by the lantern inside the trailer.',
  },
  {
    id: 'mag-suit-up', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · Suit Up and Succeed',
    place: 'Wreck of the FMS Northern Star', x: 60825, y: -83927,
    hint: 'Go amidships on the upper deck and search the table with the umbrella on the north side.',
  },
  {
    id: 'mag-business', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · Take Your Business on the Road',
    place: 'Mystic Pines', x: -25413, y: 47472,
    hint: 'Enter through the front door and check the cabinet beside the TV along the west wall.',
  },
  {
    id: 'mag-haggle', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · The Art of Haggling',
    place: 'Super Duper Mart', x: -34479, y: 42114,
    hint: 'Find the hospital poster on the northwest wall and inspect the magazine rack beside it.',
  },
  {
    id: 'mag-wealth', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · The Joy of Wealth',
    place: 'Gwinnett Brewery', x: 30719, y: -42562,
    hint: 'Follow the pipes and walkways up to the metal booth in the northwest corner.',
  },
  {
    id: 'mag-mother', type: 'magazine', name: 'Tales of a Junktown Jerky Vendor · Why I Sold My Mother',
    place: 'Walden Pond', x: -73759, y: 41817,
    hint: 'Enter the drainage pipe and find the barrel with the lamp in the cave.',
  },

  {
    id: 'mag-hits', type: 'magazine', name: 'Tesla Science · 10 Number 1 Hits!',
    place: 'Poseidon Energy', x: 41403, y: -89969,
    hint: 'Check the desk next to the Endurance Bobblehead in the central elevated office.',
  },
  {
    id: 'mag-future-warfare', type: 'magazine', name: 'Tesla Science · Future of Warfare?',
    place: 'Reeb Marina', x: 58112, y: 38385,
    hint: 'Go into the warehouse kitchen and look for the sweetroll on the wooden bench.',
  },
  {
    id: 'mag-geckos', type: 'magazine', name: 'Tesla Science · Geckos and Gamma Radiation',
    place: 'University Point', x: 26403, y: -57775,
    hint: 'Go upstairs in Sedgwick Hall and search the table beyond the curtains in the north computer lab.',
  },
  {
    id: 'mag-super-weapons', type: 'magazine', name: 'Tesla Science · Giant Super Weapons',
    place: 'Mass Fusion Building', x: 18560, y: -7616,
    hint: 'Reach the offices over the glass floor and check the consoles on the southeast mezzanine.',
  },
  {
    id: 'mag-rocket-science', type: 'magazine', name: 'Tesla Science · Rocket Science for Toddlers',
    place: 'Rocky Cave', x: -116854, y: -137325,
    hint: 'Enter Virgil’s lab and look at the broken refrigerator to the left of his terminal.',
  },
  {
    id: 'mag-super-soldiers', type: 'magazine', name: 'Tesla Science · Tomorrow’s Technology for Today’s Super Soldiers',
    place: 'Mahkra Fishpacking', x: 82626, y: 97892,
    hint: 'Descend to the filleting room and check the table in its northwest corner.',
  },
  {
    id: 'mag-army-space', type: 'magazine', name: 'Tesla Science · U.S. Army Goes to Space',
    place: 'HalluciGen, Inc.', x: 7351, y: -12420,
    hint: 'Check the northeast corner of the Weaponization Research lab on the ground floor.',
  },
  {
    id: 'mag-what-plasma', type: 'magazine', name: 'Tesla Science · What Is Plasma, Anyway?',
    place: 'General Atomics Factory', x: 37265, y: -36126,
    hint: 'Enter the office above the lobby and search the east wall desk.',
  },
  {
    id: 'mag-robot-rule', type: 'magazine', name: 'Tesla Science · Will Robots Rule the World?',
    place: 'ArcJet Systems', x: -68736, y: 18512,
    hint: 'Look beside the CEO’s terminal in the second-floor office.',
  },

  {
    id: 'mag-control-robots', type: 'magazine', name: 'Total Hack · Control Robots',
    place: 'Wattz Consumer Electronics', x: -6570, y: 23329,
    hint: 'Find the basement servers and check the computer desk on the north wall.',
  },
  {
    id: 'mag-spotlights', type: 'magazine', name: 'Total Hack · Control Spotlights',
    place: 'The Shamrock Taphouse', x: 32402, y: -18088,
    hint: 'Find the checkers table and look in the hands of the mannequin standing on it.',
  },
  {
    id: 'mag-turrets', type: 'magazine', name: 'Total Hack · Control Turrets',
    place: 'Wildwood Cemetery', x: -12100, y: 67585,
    hint: 'Check the ground at the base of the central tree.',
  },

  {
    id: 'mag-bobby-pins', type: 'magazine', name: 'Tumblers Today · Bobby Pins, More Effective Than Lockpicks?',
    place: 'Easy City Downs', x: 52527, y: 11361,
    hint: 'Climb to the commentator’s booth above the southwest track and check the chest beside the black couch.',
  },
  {
    id: 'mag-housebreaker', type: 'magazine', name: 'Tumblers Today · Confessions of a Housebreaker',
    place: 'Fens Street Sewer', x: -19314, y: -26845,
    hint: 'Follow the northwest walkways to the cell and check the metal drawers by the holotape.',
  },
  {
    id: 'mag-open-lock', type: 'magazine', name: 'Tumblers Today · Open Any Lock in 5 Seconds Flat',
    place: 'West Roxbury Station', x: -6911, y: -62799,
    hint: 'Go into the east platform maintenance room and look in the locker by the button.',
  },
  {
    id: 'mag-certification', type: 'magazine', name: 'Tumblers Today · Locksmith Certification Special',
    place: 'Malden Center', x: 15372, y: 58761,
    hint: 'Reach the deepest raider camp and search inside the freight car.',
  },
  {
    id: 'mag-master-key', type: 'magazine', name: 'Tumblers Today · Mysteries of the Master Key Exposed!',
    place: 'Poseidon Energy Turbine 18-F', x: 8922, y: 30552,
    hint: 'Enter the northwest control room and check the shelves next to the trunk.',
  },

  {
    id: 'mag-whistling', type: 'magazine', name: 'U.S. Covert Operations Manual · Whistling in the Dark',
    place: 'The Switchboard', x: -46450, y: 44207,
    hint: 'Check the executive desk overlooking the twin staircases in the office complex.',
  },
  {
    id: 'mag-urban', type: 'magazine', name: 'U.S. Covert Operations Manual · Urban Camouflage',
    place: 'USS Constitution', x: 27555, y: 12988,
    hint: 'Search the captain’s corner table aboard the ship, which moves to the Financial District after its launch.',
  },
  {
    id: 'mag-facepaint', type: 'magazine', name: 'U.S. Covert Operations Manual · Facepaint Fundamentals',
    place: 'Federal Ration Stockpile', x: -85615, y: 23950,
    hint: 'Follow the southeast tunnels to Red Tourette’s hideout and look in front of the sofa.',
  },
  {
    id: 'mag-soldiers', type: 'magazine', name: 'U.S. Covert Operations Manual · Not the Soldiers You’re Looking For',
    place: 'Abandoned Shack', x: -104765, y: -84170,
    hint: 'Enter Federal Surveillance Center K-21B below the shack and search the blue consoles at the bottom.',
  },
  {
    id: 'mag-who-goes', type: 'magazine', name: 'U.S. Covert Operations Manual · Who Goes There?',
    place: 'Fort Strong', x: 76984, y: -17472,
    hint: 'Check General Brock’s desk on the southwest side of the armory’s ground floor.',
  },
  {
    id: 'mag-floorboard', type: 'magazine', name: 'U.S. Covert Operations Manual · Squeaky Floorboard, Sudden Death',
    place: 'Fort Hagen Command Center', x: -87424, y: -5504,
    hint: 'Find the bedroom east of the armory and check the side table near the kitchenette.',
  },
  {
    id: 'mag-getting-drop', type: 'magazine', name: 'U.S. Covert Operations Manual · Getting the Drop on Communists',
    place: 'National Guard Training Yard', x: 39210, y: 39777,
    hint: 'Go into the barracks dining area and look on the table near the cooler.',
  },
  {
    id: 'mag-bushes', type: 'magazine', name: 'U.S. Covert Operations Manual · Bushes, Boxes and Beehives Camouflage Special',
    place: 'Libertalia', x: 80875, y: 15805,
    hint: 'Climb halfway up the main ship and search near the red chair by the white window panels.',
  },
  {
    id: 'mag-black', type: 'magazine', name: 'U.S. Covert Operations Manual · Look Better in Black',
    place: 'Revere Satellite Array', x: 51979, y: 37679,
    hint: 'Climb the central tower missing its dish and check the shack at the top.',
  },
  {
    id: 'mag-tiptoe', type: 'magazine', name: 'U.S. Covert Operations Manual · Tiptoe Through the Tulips',
    place: 'USAF Satellite Station Olivia', x: -42055, y: 92824,
    hint: 'Open the southeast computer room and check the desk beside the mini nuke.',
  },

  {
    id: 'mag-manta', type: 'magazine', name: 'Unstoppables · Commie-Kazi vs. Manta Man',
    place: 'Westing Estate', x: -48929, y: -43158,
    hint: 'Go to the riverside shack and look near the mattress and lantern on the floor.',
  },
  {
    id: 'mag-brainwash', type: 'magazine', name: 'Unstoppables · Dr. Brainwash and His Army of De-Capitalists!',
    place: 'Shaw High School', x: -4480, y: -62080,
    hint: 'Find the ground-floor library and check its north office near the trunk.',
  },
  {
    id: 'mag-pterror', type: 'magazine', name: 'Unstoppables · Trapped in the Dimension of the Pterror-Dactyls!',
    place: 'Suffolk County Charter School', x: 1248, y: -85463,
    hint: 'Search near the holotape in the upstairs library.',
  },
  {
    id: 'mag-ux-ron', type: 'magazine', name: 'Unstoppables · Visit the Ux-Ron Galaxy!',
    place: 'Hubris Comics', x: 7151, y: -19160,
    hint: 'Check the shop counter facing the case that holds Grognak’s axe.',
  },
  {
    id: 'mag-grog', type: 'magazine', name: 'Unstoppables · Who Can Stop the Unstoppable Grog-Na-Rok?!',
    place: 'D.B. Technical High School', x: 12573, y: -30897,
    hint: 'Find the pool in the basement and check the table in the northwest corner above the Fat Man.',
  },

  {
    id: 'mag-farming', type: 'magazine', name: 'Wasteland Survival Guide · Farming the Wastes',
    place: 'Wreck of the USS Riptide', x: -19305, y: -10381,
    hint: 'Drop down from the bridge and check the table inside the boat at water level.',
  },
  {
    id: 'mag-insect', type: 'magazine', name: 'Wasteland Survival Guide · Insect Repellent Special',
    place: 'Crater House', x: 89601, y: 70137,
    hint: 'Search the table on the lower floor of the stilt house on the west rim.',
  },
  {
    id: 'mag-bright-side', type: 'magazine', name: 'Wasteland Survival Guide · The Bright Side of Radiation Poisoning',
    place: 'Egret Tours Marina', x: -33510, y: -63159,
    hint: 'Walk onto the pier and check the diner counter at the coolant station.',
  },
  {
    id: 'mag-scrapyard', type: 'magazine', name: 'Wasteland Survival Guide · The Scrapyard Home Decoration Guide',
    place: 'Lynn Woods', x: 41622, y: 91253,
    hint: 'Look on the sleeping bag in the main shack with the steamer trunk.',
  },
  {
    id: 'mag-diamond', type: 'magazine', name: 'Wasteland Survival Guide · Guide to Diamond City',
    place: 'Gorski Cabin', x: -64002, y: 58737,
    hint: 'Descend into the root cellar and check the desk beside the journal terminal.',
  },
  {
    id: 'mag-coupon', type: 'magazine', name: 'Wasteland Survival Guide · Commonwealth Coupon Spectacular',
    place: 'Nahant Oceanological Society', x: 105491, y: 25709,
    hint: 'Look beside the typewriter on the desk in the entry room.',
  },
  {
    id: 'mag-aerobics', type: 'magazine', name: 'Wasteland Survival Guide · Water Aerobics for Ghouls',
    place: 'Old Gullet Sinkhole', x: 21221, y: 67452,
    hint: 'Drop into the sinkhole and check the concrete block beside the cooking station.',
  },
  {
    id: 'mag-self-defense', type: 'magazine', name: 'Wasteland Survival Guide · Self-Defense Secrets',
    place: 'Ranger Cabin', x: -87548, y: 71236,
    hint: 'Search the side table along the cabin wall.',
  },
  {
    id: 'mag-hunting', type: 'magazine', name: 'Wasteland Survival Guide · Hunting in the Wastes',
    place: 'Sunshine Tidings Co-op', x: -89295, y: 37253,
    hint: 'Open the cabin by the silos and check the floor near the mattress.',
  },
];
