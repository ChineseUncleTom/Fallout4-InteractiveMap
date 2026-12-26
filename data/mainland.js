// Coordinates use this map's world space. Interior pins mark entrances or nearby landmarks.
const mainland = [
  {
    id: 'auto-jackson', type: 'tape', name: 'Jackson’s Holotape',
    place: 'Caravan east of Wattz Consumer Electronics', x: -2199, y: 22977, dlc: 'Automatron',
    hint: 'Follow the caravan distress signal during Mechanical Menace. Search Jackson after the attack.',
  },
  {
    id: 'auto-zoe', type: 'tape', name: 'Zoe’s Diary',
    place: 'Caravan east of Wattz Consumer Electronics', x: -1674, y: 22988, dlc: 'Automatron',
    hint: 'Check Zoe’s body near Ada at the ambushed caravan during Mechanical Menace.',
  },
  {
    id: 'auto-frame', type: 'armor', name: 'Power Armor Frame',
    place: 'Fort Hagen Hangar', x: -100536, y: -2366, dlc: 'Automatron',
    hint: 'Enter through Fort Hagen Satellite Array. Pick the Expert gate near the tank for a leveled suit.',
  },
  {
    id: 'auto-game', type: 'game', name: 'Automatron',
    place: 'Fort Hagen Hangar', x: -100536, y: -2366, dlc: 'Automatron',
    hint: 'Climb the north stairs and cross the laser traps to the sleeping quarters. Eject the game from the Rust Devil Gaming Terminal.',
  },
  {
    id: 'auto-hangar-core', type: 'core', name: 'Fusion Core',
    place: 'Fort Hagen Hangar', x: -100536, y: -2366, dlc: 'Automatron',
    hint: 'Pull the core from the generator in the room with the Rust Devil Gaming Terminal.',
  },
  {
    id: 'auto-jezebel', type: 'tape', name: 'Jezebel Interview',
    place: 'Fort Hagen Hangar', x: -100536, y: -2366, dlc: 'Automatron',
    hint: 'Check the candlelit table beside the Rust Devil Workshop Terminal near Jezebel.',
  },
  {
    id: 'auto-tesla', type: 'armor', name: 'Tesla T-60 Power Armor',
    place: 'Fort Hagen Hangar', x: -100536, y: -2366, dlc: 'Automatron',
    hint: 'Defeat Ivey near the end of Headhunting. Take the Tesla torso and both Tesla arms from her suit.',
  },
  {
    id: 'auto-work-order', type: 'note', name: 'Work Order 09-241',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Enter RobCo Sales & Service Center. Look between the broken terminals beside a desk lamp and screwdriver.',
  },
  {
    id: 'auto-lair-core', type: 'core', name: 'Fusion Core',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Past the secure doors, check the reactor on the left as you approach the corridor of laser traps.',
  },
  {
    id: 'auto-model-eyebot', type: 'model', name: 'Eyebot Model',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Open the Advanced door on the right at the laser traps and search the far side of the room.',
  },
  {
    id: 'auto-engineer', type: 'tape', name: 'Lead Engineer’s Holotape',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'In the production area, check the desk just left of the Chief Engineer’s Terminal.',
  },
  {
    id: 'auto-model-handy', type: 'model', name: 'Mr. Handy Model',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Search the engineer’s desk beside the lead engineer’s recording in the production area.',
  },
  {
    id: 'auto-model-locker', type: 'model', name: 'Robot Parts Model · Locker Room',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Near the power armor station, search the lockers beside the bench. Look for a chessboard and burnt magazines.',
  },
  {
    id: 'auto-director', type: 'tape', name: 'Facilities Director’s Holotape',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Climb the stairs out of waste disposal and check beside the ammo box at the manager’s terminal.',
  },
  {
    id: 'auto-model-storage', type: 'model', name: 'Robot Parts Model · Property Storage',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Hack the Master lockup terminal near the cells. Look inside property storage among the confiscated goods.',
  },
  {
    id: 'auto-model-gutsy', type: 'model', name: 'Mr. Gutsy Model',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Leave property storage and check the first station near the cells, among the chems.',
  },
  {
    id: 'auto-model-protectron', type: 'model', name: 'Protectron Model',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Go upstairs above the cells to the observation area. Check the cart next to the central terminal.',
  },
  {
    id: 'auto-scientist', type: 'tape', name: 'Chief Scientist’s Holotape',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'In the research wing, enter Brain Extraction and look beside the terminal.',
  },
  {
    id: 'auto-model-research', type: 'model', name: 'Robot Parts Model · Brain Extraction',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Look beside the chief scientist’s recording in the Brain Extraction lab.',
  },
  {
    id: 'auto-eyebot-pod', type: 'recipe', name: 'Eyebot Pod Schematics',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Leave the command center through the west door and take the first right. Search the first table in the bedroom.',
  },
  {
    id: 'auto-log', type: 'tape', name: 'Mechanist’s Log',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'After reaching the command center, check the table beside the Mechanist’s bed.',
  },
  {
    id: 'auto-drawing', type: 'note', name: 'Drawing of the Mechanist',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Check the bedside table in the Mechanist’s room, between the log and a Sentry Bot model.',
  },
  {
    id: 'auto-model-sentry', type: 'model', name: 'Sentry Bot Model',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'Look beside the drawing on the bedside table in the Mechanist’s bedroom.',
  },
  {
    id: 'auto-spotlight', type: 'recipe', name: 'Spotlight Schematics',
    place: 'The Mechanist’s Lair', x: 42260, y: 3401, dlc: 'Automatron',
    hint: 'From the bedroom, pass the elevator to the workshop. Check the computers near the ammo stash.',
  },
  {
    id: 'vtw-main', type: 'board', name: 'Vault-Tec Control Board',
    place: 'Vault 88', x: 13434, y: -82545, dlc: 'Vault-Tec Workshop',
    hint: 'Enter through Quincy Quarries and search Security Chief Anderson in the generator room during Better Living Underground.',
  },
  {
    id: 'vtw-north', type: 'board', name: 'Vault-Tec Control Board · North Sector',
    place: 'Vault 88', x: 13434, y: -82545, dlc: 'Vault-Tec Workshop',
    hint: 'During Explore Vault 88, search the top of the cabinet near the end of the ruined subway.',
  },
  {
    id: 'vtw-northeast', type: 'board', name: 'Vault-Tec Control Board · North-East Sector',
    place: 'Vault 88', x: 13434, y: -82545, dlc: 'Vault-Tec Workshop',
    hint: 'Check the small utility room at the foot of the concrete stairs in the north-east sector.',
  },
  {
    id: 'vtw-east', type: 'board', name: 'Vault-Tec Control Board · East Sector',
    place: 'Vault 88', x: 13434, y: -82545, dlc: 'Vault-Tec Workshop',
    hint: 'Enter from the central vault and turn through the south doorway. Search beyond the ghouls near the workshop.',
  },
  {
    id: 'vtw-prototypes', type: 'recipe', name: 'Vault-Tec Prototypes',
    place: 'Vault 88', x: 13434, y: -82545, dlc: 'Vault-Tec Workshop',
    hint: 'If Overseer Barstow dies, check her body for the plans. Completing her experiments also unlocks the devices.',
  },
  {
    id: 'vtw-research', type: 'note', name: 'Vault 88 Chemical Research',
    place: 'HalluciGen, Inc.', x: 6104, y: -13656, dlc: 'Vault-Tec Workshop',
    hint: 'During The Watering Hole, descend from the third floor to the lab and open the steamer trunk.',
  },
  {
    id: 'fh-nakano-holotapes', type: 'tape', name: 'Kasumi’s Projects · Holotapes',
    place: 'Nakano Residence', x: 80808, y: 122103, dlc: 'Far Harbor',
    hint: 'Check the tape player beside the front door.',
  },
  {
    id: 'fh-nakano-television', type: 'tape', name: 'Kasumi’s Projects · Television',
    place: 'Nakano Residence', x: 80672, y: 121824, dlc: 'Far Harbor',
    hint: 'Look on top of the television by the front door.',
  },
  {
    id: 'fh-nakano-kitchen', type: 'tape', name: 'Kasumi’s Projects · Kitchen',
    place: 'Nakano Residence', x: 81144, y: 122259, dlc: 'Far Harbor',
    hint: 'Check the kitchen counter next to the stove.',
  },
  {
    id: 'fh-nakano-lamp', type: 'tape', name: 'Kasumi’s Projects · Lamp',
    place: 'Nakano Residence', x: 80962, y: 122442, dlc: 'Far Harbor',
    hint: 'Search the dresser in the upstairs hall, just past the stairs.',
  },
  {
    id: 'fh-nakano-radio', type: 'tape', name: 'Kasumi’s Projects · Radio',
    place: 'Nakano Residence', x: 80806, y: 121904, dlc: 'Far Harbor',
    hint: 'Go upstairs to the last room on the right and inspect Kasumi’s desk.',
  },
  {
    id: 'fh-nakano-dreams', type: 'tape', name: 'Kasumi’s Projects · Dreams',
    place: 'Nakano Residence', x: 80467, y: 121848, dlc: 'Far Harbor',
    hint: 'Look underneath Kasumi’s bed on the second floor.',
  },
  {
    id: 'fh-nakano-journal', type: 'note', name: 'Kasumi’s Journal',
    place: 'Nakano Residence', x: 80373, y: 121962, dlc: 'Far Harbor',
    hint: 'Search behind the toolbox in Kasumi’s upstairs bedroom.',
  },
  {
    id: 'fh-nakano-swings', type: 'tape', name: 'Kasumi’s Projects · Swings',
    place: 'Nakano Residence', x: 80750, y: 124428, dlc: 'Far Harbor',
    hint: 'Behind the house, check the ground between the swings and the red rocket toy.',
  },
  {
    id: 'fh-nakano-grandad', type: 'tape', name: 'Kasumi’s Holotape to Grandad',
    place: 'Nakano Residence', x: 77740, y: 121477, dlc: 'Far Harbor',
    hint: 'Climb the rocky ledge west of the house and search the gravestone.',
  },
  {
    id: 'fh-nakano-note', type: 'note', name: 'Grandfather’s Note',
    place: 'Nakano Residence', x: 84999, y: 123259, dlc: 'Far Harbor',
    hint: 'Go to the back of the boathouse and check the safe for a clue about the key.',
  },
  {
    id: 'fh-nakano-final', type: 'tape', name: 'Kasumi’s Final Holotape',
    place: 'Nakano Residence', x: 84973, y: 123250, dlc: 'Far Harbor',
    hint: 'Examine the picture frame on the boathouse desk to get the key, then open the safe at the back.',
  },
  {
    id: 'fh-nakano-case', type: 'note', name: 'Kenji Nakano Case Notes',
    place: 'Valentine Detective Agency', x: -13664, y: -29759, dlc: 'Far Harbor',
    hint: 'Speak to Ellie Perkins at Nick’s Diamond City office about the Nakano family during Far From Home.',
  },
  {
    id: 'nw-transit-orders', type: 'note', name: 'Kaylor’s Orders',
    place: 'Nuka-World Transit Center', x: -111104, y: 20832, dlc: 'Nuka-World',
    hint: 'Search Commander Kaylor outside the station after fighting the Gunners during All Aboard.',
  },
  {
    id: 'nw-transit-core', type: 'core', name: 'Fusion Core',
    place: 'Nuka-World Transit Center', x: -111604, y: 20805, dlc: 'Nuka-World',
    hint: 'Follow the tracks to the end of the tunnel. Check the diagnostic cart beside the clipboard and radioactive barrels.',
  },
]
