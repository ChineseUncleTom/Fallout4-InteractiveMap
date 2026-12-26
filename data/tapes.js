// A selection of Commonwealth story recordings. The playable games are in special.js.
// Eddie Winter #1 comes directly from Nick, so it has no fixed world pickup.
const tapes = [
  {
    id: 'tape-toast', type: 'tape', name: 'A Toast',
    place: 'Boylston Club', x: 11611, y: -21039,
    hint: 'Step behind the bar in the club to find the recording of the last toast.',
  },
  {
    id: 'tape-arlen', type: 'tape', name: 'Arlen’s Manifesto',
    place: 'Wilson Atomatoys Corporate HQ', x: 6576, y: -29562,
    hint: 'Find the company president’s office and check beside the terminal.',
  },
  {
    id: 'tape-bedford', type: 'tape', name: 'Bedford Station Recording',
    place: 'Bedford Station', x: -29958, y: 69873,
    hint: 'Climb to the top floor of the station building and eject the tape from the stationmaster’s terminal.',
  },
  {
    id: 'tape-bonnie', type: 'tape', name: 'Bonnie’s Holotape',
    place: 'Mass Bay Medical Center', x: 19163, y: -26592,
    hint: 'Look on the shelves by the MRI scanner, one floor above the power armor.',
  },
  {
    id: 'tape-mayor', type: 'tape', name: 'Boston Shelter · Mayor’s Goodbye',
    place: 'Boston Mayoral Shelter', x: -102180, y: -15289,
    hint: 'Take the bathroom key from the dresser in the bunk room, then search the locked bathroom.',
  },
  {
    id: 'tape-arcjet', type: 'tape', name: 'Discarded ArcJet Worklog',
    place: 'ArcJet Systems', x: -68736, y: 18512,
    hint: 'In the lab control room, find the globe and check the desk next to the terminal.',
  },
  {
    id: 'tape-hugo', type: 'tape', name: 'Dunwich · Hugo’s Struggle',
    place: 'Hugo’s Hole', x: 73383, y: 72326,
    hint: 'Watch for traps on the way to the back room. Look near the hazmat suit and model kit.',
  },
  {
    id: 'tape-winter-0', type: 'tape', name: 'Eddie Winter Holotape 0',
    place: 'BADTFL Regional Office', x: 10514, y: 19768,
    hint: 'Check the top of the filing cabinet behind a basement desk. Nick supplies tape 1 during Long Time Coming.',
  },
  {
    id: 'tape-winter-2', type: 'tape', name: 'Eddie Winter Holotape 2',
    place: 'Malden Center', x: 14838, y: 58896,
    hint: 'Go upstairs in the unmarked police station beside the subway and look behind the working terminal.',
  },
  {
    id: 'tape-winter-3', type: 'tape', name: 'Eddie Winter Holotape 3',
    place: 'Quincy Police Station', x: 29620, y: -89417,
    hint: 'Search the lockers on the lower floor of the station.',
  },
  {
    id: 'tape-winter-4', type: 'tape', name: 'Eddie Winter Holotape 4',
    place: 'Natick Police Department', x: -84501, y: -47641,
    hint: 'Wade into the flooded ground floor and check the locker.',
  },
  {
    id: 'tape-winter-5', type: 'tape', name: 'Eddie Winter Holotape 5',
    place: 'Nahant Sheriff’s Department', x: 82937, y: 28485,
    hint: 'Go upstairs in the sheriff’s office and look on top of the filing cabinet.',
  },
  {
    id: 'tape-winter-6', type: 'tape', name: 'Eddie Winter Holotape 6',
    place: 'East Boston Police Station', x: 39560, y: 9824,
    hint: 'Head to the southeast corner upstairs and search the desk.',
  },
  {
    id: 'tape-winter-7', type: 'tape', name: 'Eddie Winter Holotape 7',
    place: 'South Boston Police Department', x: 25812, y: -42798,
    hint: 'Climb to the second floor and check the desk in the corner.',
  },
  {
    id: 'tape-winter-8', type: 'tape', name: 'Eddie Winter Holotape 8',
    place: 'Police Precinct 8', x: -7043, y: -23170,
    hint: 'Find the holding cells and open the one at the far right.',
  },
  {
    id: 'tape-winter-9', type: 'tape', name: 'Eddie Winter Holotape 9',
    place: 'Coast Guard Pier', x: -33895, y: -51838,
    hint: 'Look on top of the upstairs safe. You can take the tape without opening the lock.',
  },
  {
    id: 'tape-hammer', type: 'tape', name: 'Hammer’s Holotape',
    place: 'West Everett Estates', x: 13547, y: 38428,
    hint: 'Find the yellow house southeast of the bunker entrance and check the counter.',
  },
  {
    id: 'tape-josh', type: 'tape', name: 'Josh’s Holotape',
    place: 'Super Duper Mart', x: -34479, y: 42114,
    hint: 'Follow the back rooms to the steamer trunk and search Josh’s body in the corner.',
  },
  {
    id: 'tape-astlin', type: 'tape', name: 'Knight Astlin’s Holotape',
    place: 'National Guard Training Yard', x: 38979, y: 39590,
    hint: 'Follow the distress signal inside the recruitment office and search Knight Astlin’s body.',
  },
  {
    id: 'tape-hart', type: 'tape', name: 'Private Hart’s Holotape',
    place: 'Museum of Witchcraft', x: 84232, y: 73235,
    hint: 'Before entering the museum, search Private Hart’s remains by the west basement entrance.',
  },
  {
    id: 'tape-runaway', type: 'tape', name: 'Runaway’s Holotape',
    place: 'Ranger Cabin', x: -88051, y: 71551,
    hint: 'Open the suitcase beside the skeleton inside the cabin.',
  },
  {
    id: 'tape-faris', type: 'tape', name: 'Scribe Faris’ Holotape',
    place: 'Revere Satellite Array', x: 51373, y: 37782,
    hint: 'Climb the eastern tower and search Scribe Faris in the shack near the distress pulser.',
  },
  {
    id: 'tape-lee', type: 'tape', name: 'Sergeant Lee’s Holotape',
    place: 'Museum of Witchcraft', x: 84232, y: 73235,
    hint: 'Enter through the basement and reach the main exhibits. Check the restroom near the deathclaw eggs.',
  },
  {
    id: 'tape-skylanes', type: 'tape', name: 'Skylanes Flight 1981 Recording',
    place: 'Skylanes Flight 1981', x: -4978, y: 79170,
    hint: 'Climb into the wreck’s cockpit and take the flight data recorder to recover the tape.',
  },
  {
    id: 'tape-wicked', type: 'tape', name: 'Wicked Business',
    place: 'Wicked Shipping Fleet Lockup', x: -84436, y: 64449,
    hint: 'Look by the radio in the southern garage with the power armor station.',
  },
];
