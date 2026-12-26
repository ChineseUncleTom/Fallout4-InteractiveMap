// Commonwealth frame sites. Pins use world landmarks or nearby entrances for interiors.
// Unmarked wrecks and checkpoints are approximate. Parts on leveled frames vary.
const armor = [
  {
    id: 'armor-concord', type: 'armor', name: 'T-45 Power Armor',
    place: 'Museum of Freedom', x: -56740, y: 70144,
    hint: 'Go through the museum in Concord to the roof and look beside the crashed Vertibird.',
  },
  {
    id: 'armor-olivia', type: 'armor', name: 'Power Armor Frame',
    place: 'USAF Satellite Station Olivia', x: -42616, y: 93487,
    hint: 'Walk northwest toward the Robotics Disposal Ground and check the ground in front of the downed Vertibird.',
  },
  {
    id: 'armor-tenpines', type: 'armor', name: 'Power Armor Frame',
    place: 'Tenpines Bluff Railway', x: -17756, y: 91349,
    hint: 'Below the cliff east of Tenpines Bluff, use the Advanced terminal to open the railcar cage behind the blue container.',
  },
  {
    id: 'armor-covenant', type: 'armor', name: 'Power Armor Frame',
    place: 'Covenant Lake', x: -16840, y: 54638,
    hint: 'Find the Vertibird tail at the north end of the lake and dive beside the wreck.',
  },
  {
    id: 'armor-drumlin', type: 'armor', name: 'Power Armor Frame',
    place: 'Drumlin Diner Railway', x: -50587, y: 40896,
    hint: 'Follow the tracks south of the diner and use the terminal beside the caged military railcar.',
  },
  {
    id: 'armor-graygarden', type: 'armor', name: 'Power Armor Frame',
    place: 'Graygarden Overpass', x: -39562, y: 15300,
    hint: 'Ride the yellow maintenance lift south of Corvega and head west on the top deck to the crashed Vertibird.',
  },
  {
    id: 'armor-cambridge', type: 'armor', name: 'Power Armor Frame',
    place: 'Cambridge Military Checkpoint', x: -12600, y: 25200,
    hint: 'Look for a terminal-controlled cage on the road between Mass Gravel & Sand and Wattz Consumer Electronics.',
  },
  {
    id: 'armor-everett', type: 'armor', name: 'Power Armor Frame',
    place: 'Poseidon Energy Turbine 18-F', x: 13547, y: 33200,
    hint: 'Climb the hill northeast of the turbine toward West Everett Estates and search the wreckage beside the tank.',
  },
  {
    id: 'armor-finch', type: 'armor', name: 'Power Armor Frame',
    place: 'Finch Farm Military Convoy', x: 47418, y: 46455,
    hint: 'Follow the road west of the farm to the ruined convoy and check the back of the army truck.',
  },
  {
    id: 'armor-guard-container', type: 'armor', name: 'Power Armor Frame',
    place: 'National Guard Training Yard · Container', x: 37522, y: 41080,
    hint: 'Search the shipping containers northwest of the armory and pick the Expert lock on the cage.',
  },
  {
    id: 'armor-guard-armory', type: 'armor', name: 'Power Armor Frame',
    place: 'National Guard Training Yard · Armory', x: 38979, y: 39590,
    hint: 'Get inside the armory and unlock the side room with the terminal before you leave.',
  },
  {
    id: 'armor-revere', type: 'armor', name: 'Power Armor Frame',
    place: 'Revere Satellite Array', x: 52200, y: 39500,
    hint: 'Take the stairs up the northeastern dish and check the top platform near the Fat Man.',
  },
  {
    id: 'armor-nahant', type: 'armor', name: 'Power Armor Frame',
    place: 'Nahant Wharf Barge', x: 73600, y: 38100,
    hint: 'Northwest of the wharf, climb over the cargo on the barge and approach the locked container from behind.',
  },
  {
    id: 'armor-stockpile', type: 'armor', name: 'Power Armor Frame',
    place: 'Federal Ration Stockpile', x: -84049, y: 23190,
    hint: 'Reach the green container on the eastern flatbed before a nearby raider climbs into the suit.',
  },
  {
    id: 'armor-fiddlers', type: 'armor', name: 'Power Armor Frame',
    place: 'Fiddler’s Green Trailer Estates', x: -76432, y: -184,
    hint: 'Take the trailer key from the office safe and open the locked trailer north of the office.',
  },
  {
    id: 'armor-hagen', type: 'armor', name: 'Power Armor Frame',
    place: 'Fort Hagen Warehouses', x: -90626, y: -16581,
    hint: 'Walk south from Greater Mass Blood Clinic and look for a power armor station in the leftmost warehouse.',
  },
  {
    id: 'armor-pike-checkpoint', type: 'armor', name: 'Power Armor Frame',
    place: 'Mass Pike Roadblock', x: -80200, y: -26900,
    hint: 'From Greater Mass Blood Clinic, take the road south and turn left at the bend toward the military blockade northwest of the interchange.',
  },
  {
    id: 'armor-pike', type: 'armor', name: 'Power Armor Frame',
    place: 'Mass Pike Interchange', x: -67912, y: -37375,
    hint: 'Ride the yellow lift into the Gunner camp and check the armor station by the turret before the commander reaches it.',
  },
  {
    id: 'armor-roadside', type: 'armor', name: 'Raider Power Armor',
    place: 'Roadside Pines Motel', x: -89342, y: -41184,
    hint: 'Check against the motel wall before the raiders suit up, and watch for the theft warning.',
  },
  {
    id: 'armor-natick', type: 'armor', name: 'Power Armor Frame',
    place: 'Lake Cochituate Checkpoint', x: -85800, y: -60700,
    hint: 'Follow the road south from Natick Banks past Red Rocket and check the roadside checkpoint near the southwest shore.',
  },
  {
    id: 'armor-barge', type: 'armor', name: 'Power Armor Frame',
    place: 'Pickman Gallery Military Barge', x: 28849, y: 7606,
    hint: 'Head northeast from the gallery, board the half-sunk military barge and hack the cage terminal among the vehicles.',
  },
  {
    id: 'armor-big-dig', type: 'armor', name: 'Power Armor Frame',
    place: 'Goodneighbor · The Dig', x: 21075, y: -12150,
    hint: 'During The Big Dig, have Sonya break the extra fragile wall near the fusion core before continuing to the subway.',
  },
  {
    id: 'armor-court', type: 'armor', name: 'Power Armor Frame',
    place: '35 Court', x: 29399, y: -12551,
    hint: 'West of Custom House Tower, take the elevator to the roof and press both buttons in the robot bays to release the suit.',
  },
  {
    id: 'armor-mass-bay', type: 'armor', name: 'Gunner T-45 Power Armor',
    place: 'Mass Bay Medical Center', x: 19163, y: -26592,
    hint: 'Check the upper radiology ward on the eighth floor before a Gunner can use the armor.',
  },
  {
    id: 'armor-prydwen-knight', type: 'armor', name: 'Knight T-60 Power Armor',
    place: 'The Prydwen', x: 52793, y: -11388,
    hint: 'Once the Brotherhood promotes you to Knight, claim your assigned suit from the main deck armor bay.',
  },
  {
    id: 'armor-prydwen-paladin', type: 'armor', name: 'Paladin T-60 Power Armor',
    place: 'The Prydwen', x: 52793, y: -11388,
    hint: 'After completing Blind Betrayal, return to the main deck workshop for your Paladin suit.',
  },
  {
    id: 'armor-strong', type: 'armor', name: 'Power Armor Frame',
    place: 'Fort Strong Guardhouse', x: 72461, y: -5709,
    hint: 'From Nordhagen Beach, follow the peninsula south and search the guard post before crossing the bridge to the fort.',
  },
  {
    id: 'armor-south-boston', type: 'armor', name: 'Power Armor Frame',
    place: 'South Boston Military Checkpoint', x: 14451, y: -46221,
    hint: 'Use the Expert terminal outside the checkpoint building to unlock the cage holding the full suit.',
  },
  {
    id: 'armor-jamaica', type: 'armor', name: 'Power Armor Frame',
    place: 'Jamaica Plain Roadblock', x: 2100, y: -54200,
    hint: 'Travel south from Big John’s Salvage toward Jamaica Plain and look behind the large sign at the military checkpoint.',
  },
  {
    id: 'armor-neponset', type: 'armor', name: 'Power Armor Frame',
    place: 'Neponset Park Overpass', x: 17518, y: -68197,
    hint: 'Search the pond beneath the highway between Jamaica Plain and Neponset Park, beside the submerged armored vehicle.',
  },
  {
    id: 'armor-cats-frame', type: 'armor', name: 'Empty Power Armor Frame',
    place: 'Atom Cats Garage', x: 38269, y: -71079,
    hint: 'Check the main garage for a bare frame that belongs to the Atom Cats and counts as stolen if taken.',
  },
  {
    id: 'armor-cats-suit', type: 'armor', name: 'Atom Cats T-60 Power Armor',
    place: 'Atom Cats Garage', x: 40516, y: -69599,
    hint: 'Look beyond the two laser tripwires at the back of the garage for the gang’s helmetless suit, marked as owned.',
  },
  {
    id: 'armor-murkwater', type: 'armor', name: 'Power Armor Frame',
    place: 'Murkwater Construction Site', x: 5092, y: -95680,
    hint: 'Head west from the settlement through the swamp, past the sunken barn, to a Vertibird guarded by a Mr. Gutsy.',
  },
  {
    id: 'armor-k21b', type: 'armor', name: 'Power Armor Frame',
    place: 'Federal Surveillance Center K-21B', x: -104769, y: -84380,
    hint: 'Enter through the Abandoned Shack in the Glowing Sea and check under the stairs on the lowest level.',
  },
  {
    id: 'armor-glowing-sea', type: 'armor', name: 'Raider Power Armor',
    place: 'Glowing Sea · Southern Cave', x: -71656, y: -116858,
    hint: 'Enter the southern cave below the Vertibird Wreckage and look for a dead raider beside the suit.',
  },
];
