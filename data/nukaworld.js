// Coordinates use this map's world space. Interior pins mark entrances or nearby landmarks.
const nukaworld = [
  {
    id: 'nw-magazine-1', type: 'magazine', name: 'SCAV! #1 · The Terrible Truce',
    place: 'Starport Nuka', x: -17393, y: -2965,
    hint: 'Circle behind Star Control to the wrecked bus. Check the wooden crates in the yard.',
  },
  {
    id: 'nw-magazine-2', type: 'magazine', name: 'SCAV! #2 · Fear the Knife King',
    place: 'Nuka-World Junkyard', x: -35232, y: -19872,
    hint: 'In the big barn, follow the upper walkway back over the entrance. Search the desk beside the safe.',
  },
  {
    id: 'nw-magazine-3', type: 'magazine', name: 'SCAV! #3 · Mutant Fists of Stephie Knuckles',
    place: 'Fun House', x: 11200, y: 13870,
    hint: 'Past the spinning rockets, go right and then left through the neon tunnels. Look beside the body at the dead end.',
  },
  {
    id: 'nw-magazine-4', type: 'magazine', name: 'SCAV! #4 · Nuka Brahmin Stampede',
    place: 'Grandchester Mystery Mansion', x: -32753, y: -38532,
    hint: 'Near the tour exit, take the staff stairs up to the attic. Look on the crates by the red handcart.',
  },
  {
    id: 'nw-magazine-5', type: 'magazine', name: 'SCAV! #5 · That No-Caps Rage',
    place: 'Dry Rock Gulch Employee Area', x: -6915, y: 15566,
    hint: 'Once the park has power, enter the staff yard. Climb the red containers and cross the roofs to a round table.',
  },
  {
    id: 'nw-recipe-cide', type: 'recipe', name: 'Nuka-Cide',
    place: 'Cappy\'s Cafe', x: 596, y: -21444,
    hint: 'Walk behind the bar into the kitchen and check the work surface.',
  },
  {
    id: 'nw-recipe-love', type: 'recipe', name: 'Nuka-Love',
    place: 'Evan\'s Home', x: -965, y: -47191,
    hint: 'Talk to Evan at his trailer south of Nuka-Station. Accept the supplies he offers.',
  },
  {
    id: 'nw-recipe-frutti', type: 'recipe', name: 'Nuka-Frutti',
    place: 'Hubologist\'s Camp', x: -17181, y: -32985,
    hint: 'Enter the camp\'s main building and check the communal dining table.',
  },
  {
    id: 'nw-recipe-punch', type: 'recipe', name: 'Nuka-Punch',
    place: 'Grandchester Mystery Mansion', x: -32753, y: -38532,
    hint: 'Finish the mansion tour and look for the desk lamp at the foot of the bed in the last room.',
  },
  {
    id: 'nw-recipe-power', type: 'recipe', name: 'Nuka-Power',
    place: 'Nuka-World Power Plant', x: -57250, y: 6311,
    hint: 'Follow the catwalks to the upstairs office overlooking the plant floor on your right as you enter. Check the table.',
  },
  {
    id: 'nw-recipe-ray', type: 'recipe', name: 'Nuka-Ray',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Look through the shelves of the souvenir shop tucked under the arena seating.',
  },
  {
    id: 'nw-recipe-cooler', type: 'recipe', name: 'Nuka-Cooler',
    place: 'Star Market', x: -16301, y: -5198,
    hint: 'Facing Star Control, take the market passage on the left. Search the yellow shelving on your left.',
  },
  {
    id: 'nw-recipe-void', type: 'recipe', name: 'Nuka-Void',
    place: 'Starlight Interstellar Theater', x: -13547, y: -6762,
    hint: 'In the auditorium, check the table by the controls below the projection booth.',
  },
  {
    id: 'nw-recipe-xtreme', type: 'recipe', name: 'Nuka-Xtreme',
    place: 'Dry Rock Gulch Theater', x: -13592, y: 13551,
    hint: 'Take the stairs on the right to the roof. Check the small table next to the sandbags.',
  },
  {
    id: 'nw-recipe-sunrise', type: 'recipe', name: 'Nuka-Sunrise',
    place: 'Dry Rock Gulch Theater', x: -13550, y: 13729,
    hint: 'Open the Expert lock on the shop below the rooftop sandbags and check the table inside.',
  },
  {
    id: 'nw-recipe-bombdrop', type: 'recipe', name: 'Nuka-Bombdrop',
    place: 'Mad Mulligan\'s Minecart Coaster', x: -13142, y: 21526,
    hint: 'Find the hot dog cart between the coaster entrance and the Bandit Roundup booth.',
  },
  {
    id: 'nw-recipe-lixir', type: 'recipe', name: 'Nuka-Lixir',
    place: 'Fun House', x: 11200, y: 13870,
    hint: 'Follow the attraction to the control room at the end. Check the console near the shortcut back to the entrance.',
  },
  {
    id: 'nw-recipe-berry', type: 'recipe', name: 'Nuka-Berry',
    place: 'King Cola\'s Castle', x: 15675, y: 13488,
    hint: 'Go backstage in King Cola\'s Court. Search the dressing table with candles and a broken mirror.',
  },
  {
    id: 'nw-recipe-rush', type: 'recipe', name: 'Nuka-Rush',
    place: 'Safari Adventure Welcome Center', x: -1900, y: 37960,
    hint: 'Check the reception counter beside the computers in the Welcome Center.',
  },
  {
    id: 'nw-recipe-hearty', type: 'recipe', name: 'Nuka-Hearty',
    place: 'Safari Adventure · Theater', x: -7962, y: 35186,
    hint: 'From the Reptile House, find the domed theater. Search the small shack tucked behind it.',
  },
  {
    id: 'nw-star-mainframe', type: 'star', name: 'Star Core · Mainframe',
    place: 'Starport Nuka', x: -17796, y: -3327,
    hint: 'On the floor beside the body at the Star Control computer, opposite the Quantum suit.',
  },
  {
    id: 'nw-star-yard', type: 'star', name: 'Star Core · Service yard',
    place: 'Starport Nuka', x: -18161, y: -5470,
    hint: 'Go behind Star Control and pass the wrecked bus. Search the ground beside the dumpsters.',
  },
  {
    id: 'nw-star-case', type: 'star', name: 'Star Core · Exhibit',
    place: 'Starport Nuka', x: -18008, y: -3000,
    hint: 'Take the outside stairs to the round exhibition room upstairs. Inspect the glass display cases.',
  },
  {
    id: 'nw-star-tower', type: 'star', name: 'Star Core · Observation deck',
    place: 'Starport Nuka', x: -18008, y: -3000,
    hint: 'Restore power to the park, then ride the central elevator upstairs to the observation deck. Check the red console.',
  },
  {
    id: 'nw-star-walk', type: 'star', name: 'Star Core · Star Walk',
    place: 'Star Walk', x: -11156, y: 479,
    hint: 'Facing RobCo, turn left. Inspect the console at the foot of the curving Star Walk ramp.',
  },
  {
    id: 'nw-star-force', type: 'star', name: 'Star Core · ArcJet G-Force',
    place: 'ArcJet G-Force', x: -18636, y: 149,
    hint: 'Cross from Nuka-Galaxy to the red ride building. Follow its stairs up to the ride controls.',
  },
  {
    id: 'nw-star-trailer', type: 'star', name: 'Star Core · Trailer',
    place: 'Nuka-Galaxy · Grounds', x: -19682, y: 2736,
    hint: 'Stay outdoors. Look inside the white trailer behind the closed booth between the entrance and the splashdown pool.',
  },
  {
    id: 'nw-star-restroom', type: 'star', name: 'Star Core · Restroom',
    place: 'Starlight Interstellar Theater', x: -13547, y: -6762,
    hint: 'Follow the lobby\'s left corridor into the men\'s room. Search the breach in the back wall by the body.',
  },
  {
    id: 'nw-star-bar', type: 'star', name: 'Star Core · Auditorium',
    place: 'Starlight Interstellar Theater', x: -13547, y: -6762,
    hint: 'Look for the robot bartender among the rocket seats. Check the controls behind the bar.',
  },
  {
    id: 'nw-star-pantry', type: 'star', name: 'Star Core · Pantry',
    place: 'Starlight Interstellar Theater', x: -13547, y: -6762,
    hint: 'Take the right corridor to the café. Find the key behind the counter and open the kitchen pantry.',
  },
  {
    id: 'nw-star-booth', type: 'star', name: 'Star Core · Projection booth',
    place: 'Starlight Interstellar Theater', x: -13547, y: -6762,
    hint: 'Ride the lobby elevator and inspect the projector controls overlooking the seats.',
  },
  {
    id: 'nw-star-control-a', type: 'star', name: 'Star Core · Control room 1',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Take the staff stairs left of the stands. Check the upstairs consoles for the first of two cores.',
  },
  {
    id: 'nw-star-control-b', type: 'star', name: 'Star Core · Control room 2',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Sweep the remaining control panels upstairs for a second core before leaving the booth.',
  },
  {
    id: 'nw-star-shop', type: 'star', name: 'Star Core · Gift shop',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Duck under the bleachers and check the shelves behind the souvenir counter.',
  },
  {
    id: 'nw-star-basement', type: 'star', name: 'Star Core · Basement',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Use the passage beside the fighting cage and go downstairs. Check the red console in the basement.',
  },
  {
    id: 'nw-star-arena-a', type: 'star', name: 'Star Core · Arena 1',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Enter the battle cage and head for the paired consoles. Expect waves of robots inside.',
  },
  {
    id: 'nw-star-arena-b', type: 'star', name: 'Star Core · Arena 2',
    place: 'RobCo Battlezone', x: -13343, y: 2052,
    hint: 'Inspect the neighboring panel inside the fighting cage to take the second arena core.',
  },
  {
    id: 'nw-star-landing', type: 'star', name: 'Star Core · Rocket display',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'In the first space scene, go behind the rocks left of the rocket. Check the office beyond the locked door.',
  },
  {
    id: 'nw-star-monitor', type: 'star', name: 'Star Core · Monitoring office',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'In the damaged family quarters, open the side office near the laundry area and inspect the blue equipment.',
  },
  {
    id: 'nw-star-reactor', type: 'star', name: 'Star Core · Generator',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Step through the gap in the exhibit kitchen wall. Check the far left console in the irradiated generator room.',
  },
  {
    id: 'nw-star-observe-a', type: 'star', name: 'Star Core · Observation room 1',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Use the employee key near the tour exit to reach the staff observation room. Check the first of three panels.',
  },
  {
    id: 'nw-star-observe-b', type: 'star', name: 'Star Core · Observation room 2',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Check the next panel in the observation room behind the office near the nursery. Three cores share this room.',
  },
  {
    id: 'nw-star-observe-c', type: 'star', name: 'Star Core · Observation room 3',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Follow the nursery office through to the observation room and inspect the remaining control panels for a third core.',
  },
  {
    id: 'nw-star-launch', type: 'star', name: 'Star Core · Launch bay',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'Face the track from the boarding queue. Search the operators\' room on the right before taking the stairs backstage.',
  },
  {
    id: 'nw-star-asteroids', type: 'star', name: 'Star Core · Asteroid field',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'Cross the asteroid set and descend to the passage lined with Protectron pods. Check the nearby console.',
  },
  {
    id: 'nw-star-planet', type: 'star', name: 'Star Core · Planet surface',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'Ride the service elevator to the alien landscape. Take the stairs to the console overlooking the bunker.',
  },
  {
    id: 'nw-star-ufo', type: 'star', name: 'Star Core · UFO catwalk',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'Beyond the rocky set, climb the tower stairs. Check the left alcove before crossing to the UFOs.',
  },
  {
    id: 'nw-star-exit', type: 'star', name: 'Star Core · Unloading platform',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'Follow the coaster track back toward the station. Check the controls alongside the damaged cars.',
  },
  {
    id: 'nw-star-mission', type: 'star', name: 'Star Core · Mission Control',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'From the exit platform, go upstairs to the glassed-in office above the queue. Search the far consoles.',
  },
  {
    id: 'nw-star-staff', type: 'star', name: 'Star Core · Staff room',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'Open the staff door off the ride exit. Look in the corner of the small computer room for a red panel.',
  },
  {
    id: 'nw-star-gulch', type: 'star', name: 'Star Core · Saloon',
    place: 'Doc Phosphate\'s Saloon', x: -15789, y: 14585,
    hint: 'Walk toward the graveyard from the saloon. Check the bodies by the lamppost at the end of the stone path.',
  },
  {
    id: 'nw-star-junkyard', type: 'star', name: 'Star Core · Junkyard loft',
    place: 'Nuka-World Junkyard', x: -32010, y: -17186,
    hint: 'Go upstairs in the barn and check the equipment next to the office desk and safe.',
  },
  {
    id: 'nw-star-cade', type: 'star', name: 'Star Core · Arcade',
    place: 'Nuka-Cade', x: 596, y: -21444,
    hint: 'Go right near the prize counter and enter the staff workshop. Check the weapons workbench.',
  },
  {
    id: 'nw-star-quantum', type: 'star', name: 'Star Core · Quantum vat',
    place: 'Nuka-Cola Bottling Plant', x: 12095, y: 28518,
    hint: 'Find the glowing blue mixing tank. Check the floor to its right near the fallen Gunners.',
  },
  {
    id: 'nw-star-market', type: 'star', name: 'Star Core · Market stall',
    place: 'Nuka-Town Market', x: 461, y: -18738,
    hint: 'Find Shelbie Chase in the market and check the table marked SALE next to her stall.',
  },
  {
    id: 'nw-medallion-galaxy', type: 'medallion', name: 'Park Medallion · Nuka-Galaxy',
    place: 'Nuka-Galaxy', x: -20260, y: 2119,
    hint: 'At the ride exit, take the metal stairs beside the girl on the rocket. Look for the dispenser near a model rocket.',
  },
  {
    id: 'nw-medallion-vault', type: 'medallion', name: 'Park Medallion · Vault-Tec',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Check the lobby at the end of the tour. The dispenser stands by the exit doors.',
  },
  {
    id: 'nw-medallion-mine', type: 'medallion', name: 'Park Medallion · Mad Mulligan',
    place: 'Mad Mulligan\'s Minecart Coaster', x: -11889, y: 21329,
    hint: 'Get the ride key from the sheriff\'s safe. Beyond the waterfall, check the gift shop by the register.',
  },
  {
    id: 'nw-medallion-wheel', type: 'medallion', name: 'Park Medallion · Ferris Wheel',
    place: 'Ferris Wheel', x: 5767, y: 7314,
    hint: 'Follow the boardwalk at the wheel\'s base toward the restrooms. The dispenser stands along the fence.',
  },
  {
    id: 'nw-medallion-racers', type: 'medallion', name: 'Park Medallion · Nuka Racers',
    place: 'Nuka Racers', x: 7347, y: 15271,
    hint: 'Head west from the Fun House. Look beside the stone post at the ride\'s loading gate.',
  },
  {
    id: 'nw-medallion-tree', type: 'medallion', name: 'Park Medallion · Treehouse',
    place: 'Cappy\'s Treehouse', x: -2260, y: 37458,
    hint: 'Take the bench lift up from the center of the maze. Look to the right of the first balcony.',
  },
  {
    id: 'nw-medallion-river', type: 'medallion', name: 'Park Medallion · World of Refreshment',
    place: 'World of Refreshment', x: 11327, y: 21397,
    hint: 'Stay outside and check the low wall by the entrance queue.',
  },
  {
    id: 'nw-cappy-fountain', type: 'cappy', name: 'Hidden Cappy · Fountain',
    place: 'Nuka-Town USA · Restrooms', x: -2774, y: -8111,
    hint: 'Wear Sierra\'s Cappy Glasses. Check the wall beside the restrooms west of the Fizztop pond.',
  },
  {
    id: 'nw-cappy-starport', type: 'cappy', name: 'Hidden Cappy · Staff gate',
    place: 'Starport Nuka', x: -17855, y: -3881,
    hint: 'Wearing Cappy Glasses, take the passage left of Star Control and examine the wall at the staff gate.',
  },
  {
    id: 'nw-cappy-walk', type: 'cappy', name: 'Hidden Cappy · Star Walk',
    place: 'Star Walk', x: -13811, y: -702,
    hint: 'Climb the starry tunnel near RobCo wearing Cappy Glasses. At the top, look right near the bench and bins.',
  },
  {
    id: 'nw-cappy-grave', type: 'cappy', name: 'Hidden Cappy · Graveyard',
    place: 'Dry Rock Gulch · Graveyard', x: -16833, y: 16170,
    hint: 'Wear Cappy Glasses and check the backs of the gravestones near the corrals, west of the saloon.',
  },
  {
    id: 'nw-cappy-mine', type: 'cappy', name: 'Hidden Cappy · Mine shack',
    place: 'Mad Mulligan\'s Minecart Coaster', x: -11889, y: 21329,
    hint: 'Use Cappy Glasses on the outside of the small shack in the mine\'s waterfall cavern.',
  },
  {
    id: 'nw-cappy-gorilla', type: 'cappy', name: 'Hidden Cappy · Gorilla statue',
    place: 'Safari Adventure Primate House', x: 2289, y: 34239,
    hint: 'Walk behind the gorilla statue outside the Primate House with Cappy Glasses equipped.',
  },
  {
    id: 'nw-cappy-maze', type: 'cappy', name: 'Hidden Cappy · Hedge maze',
    place: 'Cappy\'s Treehouse', x: 484, y: 36883,
    hint: 'Wear Cappy Glasses and follow the eastern paths through the maze to a dead end with a stone wall.',
  },
  {
    id: 'nw-cappy-tower', type: 'cappy', name: 'Hidden Cappy · Clock tower',
    place: 'Kiddie Kingdom · Clock tower', x: 13143, y: 8280,
    hint: 'Climb the narrow stairs inside the damaged tower near the castle. Wear Cappy Glasses and check the wall at the top.',
  },
  {
    id: 'nw-cappy-doors', type: 'cappy', name: 'Hidden Cappy · Spinning room',
    place: 'Fun House', x: 11200, y: 13870,
    hint: 'Equip Cappy Glasses and try the red doors in the spinning room. Look inside the little empty closet.',
  },
  {
    id: 'nw-cappy-river', type: 'cappy', name: 'Hidden Cappy · Old West',
    place: 'World of Refreshment', x: 10494, y: 23507,
    hint: 'Follow the river to the Old West display. Put on Cappy Glasses at the cactus and inspect the sides of the buildings.',
  },
  {
    id: 'nw-armor-overboss', type: 'armor', name: 'Overboss Power Armor',
    place: 'Cola-Cars Arena', x: 5120, y: -18560,
    hint: 'After defeating Colter in Taken for a Ride, loot the armor pieces from him. Bring your own frame.',
  },
  {
    id: 'nw-armor-nuka', type: 'armor', name: 'Nuka T-51f Power Armor',
    place: 'World of Refreshment', x: 10494, y: 23507,
    hint: 'Follow the river past the caged red suit. Slip through the break in the right wall and use the upstairs terminal to unlock it.',
  },
  {
    id: 'nw-armor-quantum', type: 'armor', name: 'Quantum X-01 Power Armor',
    place: 'Starport Nuka', x: -17325, y: -2900,
    hint: 'Install all 35 Star Cores in Star Control, then use the mainframe to open the central display.',
  },
  {
    id: 'nw-armor-plant', type: 'armor', name: 'Power Armor · Basement',
    place: 'Nuka-World Power Plant', x: -57250, y: 6311,
    hint: 'Reach the plant\'s lowest floor. Hack the Advanced terminal beside the security door to reach the leveled suit.',
  },
  {
    id: 'nw-armor-bunker', type: 'armor', name: 'Power Armor · Bunker',
    place: 'Power station southeast of the plant', x: -51995, y: 61,
    hint: 'Travel southeast from the plant to a concrete bunker under the power lines. Use the terminal to open the cage.',
  },
  {
    id: 'nw-armor-overpass', type: 'armor', name: 'Power Armor · Gunner camp',
    place: 'Bradberton Overpass', x: 28712, y: 7794,
    hint: 'Climb to the Gunners\' highway camp and check the power armor station. A Gunner may take the suit during a fight.',
  },
  {
    id: 'nw-core-tunnels', type: 'core', name: 'Fusion Core · Gauntlet',
    place: 'Nuka-World Access Tunnels', x: 3968, y: -33504,
    hint: 'Follow the Gauntlet below ground during Taken for a Ride. Check the generator in the access tunnels.',
  },
  {
    id: 'nw-core-arena', type: 'core', name: 'Fusion Core · Locker room',
    place: 'Cola-Cars Arena', x: 5120, y: -18560,
    hint: 'From the locker room, go into the restroom and through the broken wall. Pull the core from the generator.',
  },
  {
    id: 'nw-core-cade', type: 'core', name: 'Fusion Core · Arcade',
    place: 'Nuka-Cade', x: 596, y: -21444,
    hint: 'Go downstairs to the staff area and check the corner of the employees\' room.',
  },
  {
    id: 'nw-core-grille', type: 'core', name: 'Fusion Core · Overboss quarters',
    place: 'Fizztop Grille', x: 1738, y: -4447,
    hint: 'Check the bedside table on the right side of the raised living area.',
  },
  {
    id: 'nw-core-anaconda', type: 'core', name: 'Fusion Core · Trailers',
    place: 'The Angry Anaconda', x: -5034, y: 46626,
    hint: 'Walk under the unfinished coaster and inspect the generator by the work trailers.',
  },
  {
    id: 'nw-core-lab', type: 'core', name: 'Fusion Core · Replication lab',
    place: 'Safari Adventure Welcome Center', x: -1900, y: 37960,
    hint: 'In the Welcome Center basement, follow the lab to the flooded section. Check the generator to the left.',
  },
  {
    id: 'nw-core-vault', type: 'core', name: 'Fusion Core · Residential exhibit',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Open the Expert lock in the residential display and check the reactor inside.',
  },
  {
    id: 'nw-core-barn', type: 'core', name: 'Fusion Core · Storage shed',
    place: 'Nuka-World Junkyard', x: -34547, y: -20890,
    hint: 'Enter the large barn and find the generator near the rear door.',
  },
  {
    id: 'nw-core-cabin', type: 'core', name: 'Fusion Core · Suspended cabin',
    place: 'Nuka-World Junkyard', x: -35622, y: -21898,
    hint: 'From the barn\'s upper walkway, drop into the yellow ride car hanging in the middle of the building.',
  },
  {
    id: 'nw-core-train', type: 'core', name: 'Fusion Core · Train car',
    place: 'Nuka-World Junkyard', x: -33244, y: -15990,
    hint: 'Near the spaceship, climb into the railcar and search its shelves.',
  },
  {
    id: 'nw-core-teacup', type: 'core', name: 'Fusion Core · Teacup',
    place: 'Nuka-World Junkyard', x: -32629, y: -16939,
    hint: 'Search around the giant teacup beside the junkyard spaceship.',
  },
  {
    id: 'nw-core-bear', type: 'core', name: 'Fusion Core · Stuffed bear',
    place: 'Nuka-World Junkyard', x: -35232, y: -19872,
    hint: 'Follow the tunnels beneath the junkyard and look inside the stuffed bear\'s mouth.',
  },
  {
    id: 'nw-tape-interrogation', type: 'tape', name: 'A.F.A.D. Interrogation',
    place: 'The Angry Anaconda', x: -5584, y: 45600,
    hint: 'Climb onto the trailer roof beside the generator. Open the A.F.A.D. bag behind the machinery.',
  },
  {
    id: 'nw-tape-manifesto', type: 'tape', name: 'A.F.A.D. Manifesto',
    place: 'Safari Adventure Welcome Center', x: -1900, y: 37960,
    hint: 'In the Welcome Center, search the activists\' duffel beside the door leading downstairs.',
  },
  {
    id: 'nw-tape-hein', type: 'tape', name: 'Dr. Hein\'s Passcode',
    place: 'The Angry Anaconda', x: -5584, y: 45600,
    hint: 'Beneath the coaster, open the Expert lock on the trailer. Check the tool case for the basement access code.',
  },
  {
    id: 'nw-tape-mcdermot-47b', type: 'tape', name: 'Dr. McDermot Journal 47B',
    place: 'Safari Adventure Welcome Center', x: -1900, y: 37960,
    hint: 'In the basement, take the double doors on the right. Search the lab tables for the early recordings.',
  },
  {
    id: 'nw-tape-mcdermot-53l', type: 'tape', name: 'Dr. McDermot Journal 53L',
    place: 'Safari Adventure Welcome Center', x: -1900, y: 37960,
    hint: 'Check the worktables through the right-hand double doors in the underground replication lab.',
  },
  {
    id: 'nw-tape-mcdermot-69h', type: 'tape', name: 'Dr. McDermot Journal 69H',
    place: 'Safari Adventure Welcome Center', x: -1900, y: 37960,
    hint: 'Follow the basement hallway until the floor floods. Look on the red console at the far left.',
  },
  {
    id: 'nw-tape-mcdermot-91w', type: 'tape', name: 'Dr. McDermot Journal 91W',
    place: 'Safari Adventure Primate House', x: 2469, y: 34626,
    hint: 'Follow Cito to his family at the Primate House. Ask about the scientist during Safari Adventure.',
  },
  {
    id: 'nw-tape-buzz', type: 'tape', name: 'Buzz\'s Holotape',
    place: 'Nuka-Town Backstage', x: -2883, y: -18843,
    hint: 'Go backstage at the amphitheater and walk to the cage. Enter the room on your right and check the table.',
  },
  {
    id: 'nw-tape-operators', type: 'tape', name: 'Stinking Operators',
    place: 'Nuka-Town Backstage', x: -2883, y: -18843,
    hint: 'Head backstage to the first cage, then turn left and look on the table.',
  },
  {
    id: 'nw-tape-mason', type: 'tape', name: 'You Go Tell Mason',
    place: 'Nuka-Town Backstage', x: -2883, y: -18843,
    hint: 'Go to the rear of the backstage area and inspect the table facing the animal pens.',
  },
  {
    id: 'nw-tape-caleb', type: 'tape', name: 'Caleb\'s Personal Log',
    place: 'Dry Rock Gulch Theater', x: -11619, y: 14836,
    hint: 'Face the stage from the seating area. Search the open lockers in the building across from the seats.',
  },
  {
    id: 'nw-tape-jesse', type: 'tape', name: 'Jesse\'s Personal Log',
    place: 'Dry Rock Gulch Theater', x: -11486, y: 14835,
    hint: 'Search the actors\' lockers and safe in the building across from the seats.',
  },
  {
    id: 'nw-tape-kristy', type: 'tape', name: 'Kristy\'s Holotape',
    place: 'Bandit Roundup', x: -13874, y: 21581,
    hint: 'Search the Bandit Roundup game booth to the left of the coaster entrance.',
  },
  {
    id: 'nw-tape-downey', type: 'tape', name: 'Corporal Downey\'s Report',
    place: 'Nuka-Cola Bottling Plant', x: 12095, y: 28518,
    hint: 'Look for Sergeant Lanier in the Quantum production room and inspect the table beside him.',
  },
  {
    id: 'nw-tape-dixie-kate', type: 'tape', name: 'Dixie\'s Souvenir · Kate & Sam',
    place: 'Fizztop Mountain', x: 3424, y: -5101,
    hint: 'On the second level, look inside Dixie\'s wooden shack. Two tapes sit on the table by the cages.',
  },
  {
    id: 'nw-tape-dixie-sanchez', type: 'tape', name: 'Dixie\'s Souvenir · Sanchez',
    place: 'Fizztop Mountain', x: 3424, y: -5101,
    hint: 'Check the second tape on the table beside the cages in Dixie\'s upstairs shack.',
  },
  {
    id: 'nw-tape-dixie-victor', type: 'tape', name: 'Dixie\'s Souvenir · Victor',
    place: 'Fizztop Mountain', x: 3424, y: -5101,
    hint: 'In Dixie\'s shack on the second floor, check the dresser at the doorway.',
  },
  {
    id: 'nw-tape-nisha', type: 'tape', name: 'Nisha\'s Holotape',
    place: 'Fizztop Mountain', x: 3424, y: -5101,
    hint: 'Nisha carries this tape. Pickpocket her in the Disciples\' base or loot it if she dies.',
  },
  {
    id: 'nw-tape-emerson', type: 'tape', name: 'Emerson\'s Holotape',
    place: 'Nuka-Galaxy', x: -19178, y: 1742,
    hint: 'Outside the attraction, look for the dead trader near the entrance booth and check beside the body.',
  },
  {
    id: 'nw-tape-deke', type: 'tape', name: 'For Deke',
    place: 'Nuka-Town USA · Restrooms', x: 3424, y: -5101,
    hint: 'Visit the women\'s restroom west of the pond. Open the Advanced lock on the toolbox inside a stall.',
  },
  {
    id: 'nw-tape-braxton', type: 'tape', name: 'General Braxton\'s Visit',
    place: 'Bradberton\'s Office', x: 596, y: -21444,
    hint: 'Finish the Hidden Cappy hunt to get inside. Open the Expert wall safe behind the upstairs desk.',
  },
  {
    id: 'nw-tape-clear', type: 'tape', name: 'Nuka-Cola Clear',
    place: 'Bradberton\'s Office', x: 596, y: -21444,
    hint: 'After solving Sierra\'s contest, enter Bradberton\'s office and examine the desktop upstairs.',
  },
  {
    id: 'nw-tape-hints', type: 'tape', name: 'Hidden Cappy Contest Hints',
    place: 'Nuka-Town USA', x: 596, y: -21444,
    hint: 'Talk to Sierra Petrovita in Nuka-Town to start Cappy in a Haystack and receive her clues.',
  },
  {
    id: 'nw-tape-ian', type: 'tape', name: 'Ian\'s Holotape',
    place: 'Nuka-World Maintenance Shed', x: 5120, y: -18560,
    hint: 'Near the end of the Gauntlet, look for Ian in the wooden shed by the stairs to the arena.',
  },
  {
    id: 'nw-tape-tyler', type: 'tape', name: 'Personal Log · Private Tyler',
    place: 'Nuka-World Access Tunnels', x: 3968, y: -33504,
    hint: 'Keep right in the Gauntlet maze. Search Private Tyler by the cages beyond the generators.',
  },
  {
    id: 'nw-tape-marcks', type: 'tape', name: 'Recon Log · Sergeant Marcks',
    place: 'Nuka-World Access Tunnels', x: 3968, y: -33504,
    hint: 'In the Gauntlet\'s gas trap, search Sergeant Marcks once the room is safe.',
  },
  {
    id: 'nw-tape-utility', type: 'tape', name: 'Utility Substation Password',
    place: 'Nuka-World Access Tunnels', x: 3968, y: -33504,
    hint: 'Check the desk in the gas trap room during Taken for a Ride. The password works on the nearby terminal.',
  },
  {
    id: 'nw-tape-maggy', type: 'tape', name: 'Maggy, It\'s Your Mother',
    place: 'The Parlor', x: 1341, y: -12933,
    hint: 'Open the Master lock beside the stage. Check the desk by Mags Black\'s computer for two recordings.',
  },
  {
    id: 'nw-tape-mother', type: 'tape', name: 'Mother, It\'s Mags',
    place: 'The Parlor', x: 1341, y: -12933,
    hint: 'In the locked office off the stage, pick up the second tape beside Mags Black\'s terminal.',
  },
  {
    id: 'nw-tape-persuasion', type: 'tape', name: 'Persuasion Test Eight',
    place: 'The Parlor', x: 1341, y: -12933,
    hint: 'Locate the kitchen and search the shelves in the adjoining room.',
  },
  {
    id: 'nw-tape-mark', type: 'tape', name: 'Mark\'s Log',
    place: 'Starport Nuka', x: -18114, y: -2711,
    hint: 'Face the Star Control mainframe. Search in front of the bank of consoles on the right.',
  },
  {
    id: 'nw-tape-ab27', type: 'tape', name: 'Meacham Recording AB27',
    place: 'Secure Beverageer Lab', x: 12095, y: 28518,
    hint: 'Restore park power and ride down to the secret lab. Go right and upstairs to the bedroom dresser.',
  },
  {
    id: 'nw-tape-ab30', type: 'tape', name: 'Meacham Recording AB30',
    place: 'Secure Beverageer Lab', x: 12095, y: 28518,
    hint: 'Once the park has power, take the lab elevator down. Turn right and check the counter just inside.',
  },
  {
    id: 'nw-tape-ab35', type: 'tape', name: 'Meacham Recording AB35',
    place: 'Secure Beverageer Lab', x: 12095, y: 28518,
    hint: 'After restoring power, enter the lab through the double doors beyond the elevator. Lift the tickets on the right desk.',
  },
  {
    id: 'nw-tape-ab42', type: 'tape', name: 'Meacham Recording AB42',
    place: 'Secure Beverageer Lab', x: 12095, y: 28518,
    hint: 'With power restored, ride down to the lab. Go through the double doors, turn left through a single door and check the console.',
  },
  {
    id: 'nw-tape-nira', type: 'tape', name: 'N.I.R.A.\'s Holotape',
    place: 'Fizztop Grille', x: 1695, y: -4849,
    hint: 'Visit the Overboss patio and check the table beside the bed on the raised section.',
  },
  {
    id: 'nw-tape-paramedic', type: 'tape', name: 'Nuka-World Paramedic Report',
    place: 'Nuka-Town Infirmary', x: -2000, y: -13244,
    hint: 'Enter the clinic between Cappy\'s Cafe and the Nuka-Cade. Check behind the reception desk.',
  },
  {
    id: 'nw-tape-consumer', type: 'tape', name: 'Project Consumer Guidance',
    place: 'Vault-Tec: Among the Stars', x: -17048, y: -7663,
    hint: 'Open the Expert lock in the residential exhibit. Search the file cabinet facing the reactor.',
  },
  {
    id: 'nw-tape-rachel', type: 'tape', name: 'Rachel\'s Holotape',
    place: 'Bradberton', x: 32766, y: 45812,
    hint: 'Search the house on the east side of town for Rachel. Take the recording to Oswald during A Magical Kingdom.',
  },
  {
    id: 'nw-tape-tiana', type: 'tape', name: 'Tiana\'s Log',
    place: 'Galactic Zone', x: -15265, y: -2598,
    hint: 'Search Tiana Alston on the steps at whichever Galactic Zone entrance you approached first.',
  },
  {
    id: 'nw-armor-morton', type: 'armor', name: 'Garage frame',
    place: 'Morton Residence', x: 38038, y: 40909,
    hint: 'Look in the garage beside the house for a frame with a partial set of leveled armor.',
  },
  {
    id: 'nw-armor-overpass-south', type: 'armor', name: 'South span frame',
    place: 'Bradberton Overpass', x: 28304, y: 5610,
    hint: 'Take the gondola south from the Gunner camp. Search the far section of elevated highway for a second frame.',
  },
  {
    id: 'nw-armor-safari', type: 'armor', name: 'Safari perimeter frame',
    place: 'Safari Adventure', x: -8468, y: 30713,
    hint: 'Search the building northwest of the main park gate for a partially armored frame.',
  },
  {
    id: 'nw-armor-convoy', type: 'armor', name: 'Military convoy frame',
    place: 'Dry Rock Gulch', x: -25413, y: 15080,
    hint: 'Follow the road west from the south entrance to the military vehicles. Check the convoy for a full suit.',
  },
]
