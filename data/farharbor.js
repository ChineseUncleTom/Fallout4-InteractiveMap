// Coordinates use this map's world space. Interior pins mark entrances or nearby landmarks.
const farharbor = [
  {
    id: 'fh-magazine-sightseers', type: 'magazine', name: 'Islander’s Almanac · Far Harbor Sightseer’s Guide',
    place: 'The Last Plank · Far Harbor', x: 55296, y: 34112,
    hint: 'Enter The Last Plank and check the table where you first meet Old Longfellow.',
  },
  {
    id: 'fh-magazine-recipe', type: 'magazine', name: 'Islander’s Almanac · Recipe Roundup',
    place: 'National Park Visitor\'s Center', x: 24603, y: 44341,
    hint: 'Look on the gift shop counter to your right as you enter.',
  },
  {
    id: 'fh-magazine-atom', type: 'magazine', name: 'Islander’s Almanac · Children of Atom Exposé',
    place: 'Acadia', x: 38868, y: 5734,
    hint: 'Go down one level from the observatory. Look on the counter by the armor workbench on the left of the round room.',
  },
  {
    id: 'fh-magazine-pincer', type: 'magazine', name: 'Islander’s Almanac · Pincer Dodge',
    place: 'Northwood Ridge Quarry', x: 1632, y: -45296,
    hint: 'Enter the underground quarry and climb to the second floor. Check the bedside table near the green trunk.',
  },
  {
    id: 'fh-magazine-hunting', type: 'magazine', name: 'Islander’s Almanac · Precision Hunting',
    place: 'Brooke\'s Head Lighthouse', x: -3666, y: -61751,
    hint: 'Climb the lighthouse and check the bookcase near the cooking stove at the top.',
  },
  {
    id: 'fh-armor-vim', type: 'armor', name: 'Vim! T-51 Power Armor',
    place: 'Vim! Pop Factory', x: 7204, y: -30984,
    hint: 'Go upstairs from reception to the repair bay. The red suit is in the station beside the paint terminal.',
  },
  {
    id: 'fh-armor-refresh', type: 'armor', name: 'Vim! Refresh T-51 Power Armor',
    place: 'Vim! truck · North coast road', x: 24141, y: 54535,
    hint: 'Take the north coast road west toward Dalton Farm. Search the open back of the Vim! truck north of the visitor center.',
  },
  {
    id: 'fh-armor-frame', type: 'armor', name: 'Power Armor Frame',
    place: 'Lighthouse workshop', x: -4787, y: -61180,
    hint: 'Search the small shed with the weapons workbench just west of the lighthouse for an empty frame.',
  },
  {
    id: 'fh-marine-arms', type: 'marine', name: 'Assault Marine Armor · Both Arms',
    place: 'Offshore wreck · East coast', x: 60364, y: -27478,
    hint: 'Recover DiMA’s fifth memory and track the armor shipment objective. Dive into the wreck east of the hotel.',
  },
  {
    id: 'fh-marine-chest', type: 'marine', name: 'Assault Marine Armor · Helmet and Chest',
    place: 'Sunken container · West coast', x: -54425, y: -4130,
    hint: 'Recover DiMA’s fifth memory, then follow the shipment marker to the submerged cargo container southwest of Rayburn Point.',
  },
  {
    id: 'fh-marine-legs', type: 'marine', name: 'Assault Marine Armor · Both Legs',
    place: 'Sunken tugboat · Southwest coast', x: -42576, y: -35679,
    hint: 'After DiMA’s fifth memory, track the shipment west of Haddock Cove. Dive down to the sunken tugboat.',
  },
  {
    id: 'fh-marine-recon-helmet', type: 'marine', name: 'Recon Marine Helmet',
    place: 'Far Harbor', x: 55296, y: 34112,
    hint: 'Buy the Cunning helmet from Brooks at the general store on the docks.',
  },
  {
    id: 'fh-marine-recon-chest', type: 'marine', name: 'Recon Marine Chest Piece',
    place: 'Acadia', x: 38868, y: 5734,
    hint: 'Buy the Sentinel’s chest piece from Cog, the merchant below the observatory.',
  },
  {
    id: 'fh-marine-recon-right', type: 'marine', name: 'Recon Marine Right Arm',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'Find Sister Mai on the upper walkways and buy the arm with the Sprinter’s effect.',
  },
  {
    id: 'fh-marine-recon-left', type: 'marine', name: 'Recon Marine Left Arm',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'Visit Kane’s armory on the upper walkways to buy the arm with the Martyr’s effect.',
  },
  {
    id: 'fh-recipe-fire-belly', type: 'recipe', name: 'Fire Belly Recipe',
    place: 'The Last Plank · Far Harbor', x: 55296, y: 34112,
    hint: 'Complete The Hold Out for Mitch and speak to him at The Last Plank for the recipe.',
  },
  {
    id: 'fh-recipe-bowling', type: 'recipe', name: 'Modified Bowling Ball Schematic',
    place: 'Beaver Creek Lanes', x: 50353, y: 24250,
    hint: 'Read “That was close!” on the upstairs office terminal to learn how to make ammo for The Striker.',
  },
  {
    id: 'fh-recipe-vim-paint', type: 'recipe', name: 'Vim! Paint Job Schematics',
    place: 'Vim! Pop Factory', x: 7204, y: -30984,
    hint: 'Use the terminal in the repair bay beside the red T-51 suit to learn the paint schemes.',
  },
  {
    id: 'fh-recipe-vim', type: 'recipe', name: 'Vim! Recipes',
    place: 'Vim! Pop Factory', x: 7204, y: -30984,
    hint: 'Find the research and development terminal on the roof and read the formulas for the four Vim! flavors.',
  },
  {
    id: 'fh-recipe-ware', type: 'recipe', name: 'Ware’s Brew Recipe',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'Help Zealot Ware complete The Trial of Brother Devin, then return to Ware for the recipe.',
  },
  {
    id: 'fh-tape-memory-1', type: 'tape', name: 'DiMA’s Memory #1',
    place: 'Nucleus Command Center', x: -1128, y: -8282,
    hint: 'Complete simulation 1 in Best Left Forgotten. The first memory points to a hidden medical facility at the Vim! Pop Factory.',
  },
  {
    id: 'fh-tape-memory-2', type: 'tape', name: 'DiMA’s Memory #2',
    place: 'Nucleus Command Center', x: -1128, y: -8282,
    hint: 'Complete simulation 2 in Best Left Forgotten. The second memory reveals how to enter the safe room in the Harbor Grand Hotel.',
  },
  {
    id: 'fh-tape-memory-3', type: 'tape', name: 'DiMA’s Memory #3',
    place: 'Nucleus Command Center', x: -1128, y: -8282,
    hint: 'Complete simulation 3 in Best Left Forgotten. The third memory gives you a lead on the wind farm kill switch.',
  },
  {
    id: 'fh-tape-memory-4', type: 'tape', name: 'DiMA’s Memory #4',
    place: 'Nucleus Command Center', x: -1128, y: -8282,
    hint: 'Complete simulation 4 in Best Left Forgotten. The optional fourth memory contains a message about Nick Valentine.',
  },
  {
    id: 'fh-tape-memory-5', type: 'tape', name: 'DiMA’s Memory #5',
    place: 'Nucleus Command Center', x: -1128, y: -8282,
    hint: 'Complete simulation 5 in Best Left Forgotten. The optional fifth memory marks three sunken Marine armor shipments on your map.',
  },
  {
    id: 'fh-tape-husky', type: 'tape', name: 'Husky Family Holotape',
    place: 'Haddock Cove', x: -36344, y: -32736,
    hint: 'Check the small crate inside the southernmost shack on the walkways.',
  },
  {
    id: 'fh-tape-chores', type: 'tape', name: 'Chores List',
    place: 'Haddock Cove', x: -36502, y: -29915,
    hint: 'Look on the table near the weapons workbench in the hut beside the ruined boat.',
  },
  {
    id: 'fh-tape-family', type: 'tape', name: 'Family Announcement',
    place: 'Haddock Cove', x: -36826, y: -31658,
    hint: 'Head down to the lowest shack and check the top of a wooden barrel.',
  },
  {
    id: 'fh-tape-bray', type: 'tape', name: 'Holotape · Bray Husky',
    place: 'Haddock Cove', x: -35464, y: -31095,
    hint: 'Check next to Bray Husky’s body in the shack across from the wreck.',
  },
  {
    id: 'fh-tape-execution', type: 'tape', name: 'An Execution',
    place: 'Pump Control', x: -31636, y: -4174,
    hint: 'During Reformation, use DiMA’s key at the drainage pipe north of camp. Check the bed in the pump room.',
  },
  {
    id: 'fh-tape-requires', type: 'tape', name: 'What Atom Requires',
    place: 'Pump Control', x: -31636, y: -4174,
    hint: 'Take DiMA’s key from Reformation to the pipe north of camp. Check the table in the pump room.',
  },
  {
    id: 'fh-tape-new-age', type: 'tape', name: 'Martin’s New Age',
    place: 'Acadia', x: 38868, y: 5734,
    hint: 'Return both Pump Control recordings to DiMA during Reformation to get the new tape.',
  },
  {
    id: 'fh-tape-gwyneth', type: 'tape', name: 'Gwyneth’s Journal',
    place: 'Wilderness cabin', x: -35478, y: -32168,
    hint: 'During The Heretic, examine the two shrines. Follow the trail northeast of the cove and search the cabin floor.',
  },
  {
    id: 'fh-tape-levi', type: 'tape', name: 'Levi’s Holotape',
    place: 'Echo Lake Lumber', x: -21160, y: 4785,
    hint: 'Go upstairs and open the Advanced lock. Eject the recording from Levi’s terminal.',
  },
  {
    id: 'fh-tape-wilson', type: 'tape', name: 'Mark Wilson’s Holotape',
    place: 'Beaver Creek Lanes', x: 50353, y: 24250,
    hint: 'Head up to the bowling alley office and eject the tape from the terminal.',
  },
  {
    id: 'fh-tape-mysterious', type: 'tape', name: 'Mysterious Holotape',
    place: 'Brooke\'s Head Lighthouse', x: -3332, y: -61117,
    hint: 'During Blood Tide, climb the lighthouse and search Douglas for the recording.',
  },
  {
    id: 'fh-tape-security', type: 'tape', name: 'Safe Room Security Tape',
    place: 'Harbor Grand Hotel', x: 42101, y: -23909,
    hint: 'Use the code from DiMA’s second memory to enter the safe room. Eject the tape from the terminal.',
  },
  {
    id: 'fh-tape-franny', type: 'tape', name: 'To Franny',
    place: 'Harbor Grand Hotel', x: 42101, y: -23909,
    hint: 'Enter the safe room after recovering DiMA’s second memory. Search the room for the loose tape.',
  },
  {
    id: 'fh-tape-overseer', type: 'tape', name: 'Vault 118 Overseer’s Log',
    place: 'Vault 118 · Cliff’s Edge Hotel', x: 31357, y: 36893,
    hint: 'Enter Vault 118 below Cliff’s Edge Hotel. Open the Overseer’s office with the key from Ezra Parker’s room and check the terminal.',
  },
  {
    id: 'fh-tape-vim', type: 'tape', name: 'Vim! CEO’s Password',
    place: 'Vim! Pop Factory', x: 7204, y: -30984,
    hint: 'Open the Advanced office door on the second floor of corporate headquarters. Look on the desk by the terminal.',
  },
  {
    id: 'fh-tape-done', type: 'tape', name: 'What’s Done Is Done',
    place: 'Vim! Pop Factory', x: 7204, y: -30984,
    hint: 'After recovering DiMA’s first memory, take the elevator down to the secret medical facility and dig up the unmarked grave.',
  },
  {
    id: 'fh-core-lanes', type: 'core', name: 'Fusion Core',
    place: 'Beaver Creek Lanes', x: 50353, y: 24250,
    hint: 'Go through the break in the wall by the bowling lanes. Follow the corridor to the generator on the left.',
  },
  {
    id: 'fh-core-acadia', type: 'core', name: 'Fusion Core',
    place: 'Acadia', x: 38868, y: 5734,
    hint: 'Go to the lowest level and open the Master lock or use the terminal to reach the generator.',
  },
  {
    id: 'fh-core-grove', type: 'core', name: 'Fusion Core',
    place: 'Glowing Grove', x: -22460, y: -9886,
    hint: 'Look in the offering plate beside the table at the shrine.',
  },
  {
    id: 'fh-core-quarry', type: 'core', name: 'Fusion Core',
    place: 'Quarry outbuilding', x: -2709, y: -47756,
    hint: 'Approach the shed southwest of the quarry carefully. Disarm the trap and check the generator.',
  },
  {
    id: 'fh-core-burning', type: 'core', name: 'Fusion Core',
    place: 'Burning ship', x: 37048, y: -28750,
    hint: 'Find the burning ship just southwest of the hotel and search its lower deck.',
  },
  {
    id: 'fh-core-shed', type: 'core', name: 'Fusion Core',
    place: 'Ruined generator shed', x: 11644, y: -37989,
    hint: 'Look for the generator in a ruined shed southeast of the factory.',
  },
  {
    id: 'fh-core-angler', type: 'core', name: 'Fusion Core',
    place: 'Angler shack', x: 32370, y: -19422,
    hint: 'Head northwest from the hotel. Look on the barrels in the small shack guarded by anglers.',
  },
  {
    id: 'fh-core-beached', type: 'core', name: 'Fusion Core',
    place: 'Beached boat', x: -46603, y: -14969,
    hint: 'Search the beached boat north of camp. Watch for gulpers on the shore.',
  },
  {
    id: 'fh-core-azalea', type: 'core', name: 'Fusion Core',
    place: 'MS Azalea', x: 67932, y: -10445,
    hint: 'Climb the ship’s decks and search the very top of the wreck.',
  },
  {
    id: 'fh-core-cranberry', type: 'core', name: 'Fusion Core',
    place: 'Small pier · Cranberry Island', x: 16882, y: -47347,
    hint: 'Follow the coast southwest of the docks. Check inside the boat at a small pier.',
  },
  {
    id: 'fh-core-nucleus', type: 'core', name: 'Fusion Cores ×2',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'Walk straight from the entrance toward Brother Devin. Check the shelves in the shack for two cores.',
  },
  {
    id: 'fh-model-sentry', type: 'model', name: 'Sentry Bot Model',
    place: 'Ruined cabin', x: 12965, y: -38834,
    hint: 'Search the broken-down cabin southeast of the factory, along the way to Cranberry Island Docks.',
  },
  {
    id: 'fh-note-eliza-map', type: 'note', name: 'Eliza Map of Home',
    place: 'Cranberry Island Docks', x: 23764, y: -43163,
    hint: 'Look inside the dockside warehouse with the tarberry press. The map shows a route to all three generators.',
  },
  {
    id: 'fh-note-eliza-1', type: 'note', name: 'Eliza Journal 1',
    place: 'Dockside warehouse · Cranberry Island', x: 23426, y: -44363,
    hint: 'Search the north end of the warehouse at the docks. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-eliza-2', type: 'note', name: 'Eliza Journal 2',
    place: 'Upstairs storeroom · Cranberry Island', x: 25822, y: -45162,
    hint: 'Across the road, check the upstairs metal shelf near a first aid box. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-eliza-3', type: 'note', name: 'Eliza Journal 3',
    place: 'Northern generator · Cranberry Island', x: 30532, y: -45120,
    hint: 'Check the corner of the concrete generator pad north of the bog. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-eliza-4', type: 'note', name: 'Eliza Journal 4',
    place: 'Ruin by the dirt road · Cranberry Island', x: 21715, y: -46763,
    hint: 'Follow the dirt road by the yellow truck. Look on the bed in the western ruined house. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-eliza-5', type: 'note', name: 'Eliza Journal 5',
    place: 'Southwestern ruin · Cranberry Island', x: 20645, y: -49643,
    hint: 'Search the table in the next wrecked house to the southwest. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-eliza-6', type: 'note', name: 'Eliza Journal 6',
    place: 'Patio by the shore · Cranberry Island', x: 18394, y: -51607,
    hint: 'Find the patio table southwest of the generator with the broken pipe. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-eliza-7', type: 'note', name: 'Eliza Journal 7',
    place: 'Cranberry barn · Cranberry Island', x: 26220, y: -49521,
    hint: 'Look by the scale at the west end of the middle row of tables in the barn. Journal numbers follow pickup order.',
  },
  {
    id: 'fh-note-drawing', type: 'note', name: 'Eliza Family Drawing',
    place: 'Cranberry Island bunker', x: 26469, y: -49682,
    hint: 'Restore all three generators and open the powered bunker in the shipping crate. Look inside near the Gibbons family.',
  },
  {
    id: 'fh-note-supplies', type: 'note', name: 'Cranberry Island Supplies Note',
    place: 'Cranberry Island bunker', x: 26428, y: -49663,
    hint: 'Power up the three island generators. Look in the bunker footlocker with the shed key.',
  },
  {
    id: 'fh-note-stranger', type: 'note', name: 'A Stranger Arrives',
    place: 'Flooded house', x: -31600, y: -34223,
    hint: 'Go east from the cove to the half-flooded house. Check the group of papers on the table upstairs.',
  },
  {
    id: 'fh-note-vengeful', type: 'note', name: 'A Vengeful Creature',
    place: 'Flooded house', x: -31601, y: -34167,
    hint: 'Climb to the top floor of the half-flooded house east of the cove. Check the tabletop.',
  },
  {
    id: 'fh-note-trapped', type: 'note', name: 'The Children Trapped',
    place: 'Flooded house', x: -31616, y: -34191,
    hint: 'Look on the upper floor of the flooded house east of the cove. Check the table above the Stealth Boys.',
  },
  {
    id: 'fh-note-safer', type: 'note', name: 'A Safer Way',
    place: 'Flooded house', x: -31624, y: -34197,
    hint: 'Search under the upstairs table in the flooded house east of the cove, next to three Stealth Boys.',
  },
  {
    id: 'fh-note-scrawled', type: 'note', name: 'Scrawled Journal',
    place: 'Refugees’ hideout', x: -24770, y: -42520,
    hint: 'Travel southeast along the road and search the house south of the yellow shipping crate. Check the duffel by two synth refugees.',
  },
  {
    id: 'fh-note-quarry-1', type: 'note', name: 'Northwood Quarry Note - 1',
    place: 'Quarry outbuilding', x: -2401, y: -47720,
    hint: 'Find the warehouse southwest of the quarry. Disarm the tripwire before checking the desk.',
  },
  {
    id: 'fh-note-quarry-2', type: 'note', name: 'Northwood Quarry Note - 2',
    place: 'Northwood Ridge Quarry', x: 1758, y: -44845,
    hint: 'Enter the shack leaning over the quarry. Check the table beside the locked explosives crate on the first floor.',
  },
  {
    id: 'fh-note-douglas', type: 'note', name: 'Douglas’s Note',
    place: 'Brooke\'s Head Lighthouse', x: -3216, y: -62466,
    hint: 'Look near the trunk at the top of the lighthouse for a clue to the missing key.',
  },
  {
    id: 'fh-note-carlo', type: 'note', name: 'Carlo’s Note',
    place: 'Vim! truck · North coast road', x: 24388, y: 54511,
    hint: 'Check the skeleton’s hand inside the cage on the crashed truck, beside the green Vim! armor.',
  },
  {
    id: 'fh-note-dylan', type: 'note', name: 'Dylan’s Note',
    place: 'Barn · Rayburn Point', x: -43932, y: 9241,
    hint: 'Head northeast from the house to a barn. Watch for mines and look upstairs next to the ammo box.',
  },
  {
    id: 'fh-note-sacred', type: 'note', name: 'The Sacred Elements',
    place: 'Children of Atom Shrine', x: -29521, y: -25024,
    hint: 'During Visions in the Fog, look on the metal shelf to your right inside the shrine.',
  },
  {
    id: 'fh-note-shrine', type: 'note', name: 'Note from Atom’s Shrine',
    place: 'Children of Atom Shrine', x: -29878, y: -24817,
    hint: 'Use the password found near the periodic table. Open the security door and look beside the Mother Icon.',
  },
  {
    id: 'fh-note-confessor', type: 'note', name: 'High Confessor’s Note',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'Ask High Confessor Tektus if he needs help. He gives you the note at the start of Witch Hunt.',
  },
  {
    id: 'fh-note-edgar', type: 'note', name: 'Edgar’s Note',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'During Witch Hunt, check the southwest corner of Sister Aubert’s bunk by the skull candles.',
  },
  {
    id: 'fh-note-aubert', type: 'note', name: 'Aubert’s Note',
    place: 'The Nucleus', x: -1128, y: -8282,
    hint: 'Get the key behind the bench near the Nucleus exit. Open the footlocker in the submarine’s lower locker room.',
  },
  {
    id: 'fh-note-grove', type: 'note', name: 'Heretical Sign · Glowing Grove',
    place: 'Glowing Grove', x: -22442, y: -9440,
    hint: 'Visit the holy site during The Heretic. Take the sign to recover part of the campground banner.',
  },
  {
    id: 'fh-note-crest', type: 'note', name: 'Heretical Sign · Radiant Crest Shrine',
    place: 'Radiant Crest Shrine', x: -16117, y: -18125,
    hint: 'During The Heretic, collect the sign at the shrine. Both pieces reveal the campground.',
  },
]
