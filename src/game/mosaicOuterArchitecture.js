import { MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';

// The eastern approach and southern hall each get a principal silhouette.
// These pairings are editorial choices for the City's reconstruction of
// the place and its local activity. They are keyed by identity, not DLC order.
const architecture = {
  "Neon Requiem": ['tower', 'market'],
  "The Aether Crown": ['chimney', 'engine'],
  "Meridian Clockwork": ['clock', 'station'],
  "Iron Tempest": ['crane', 'apron'],
  "Helios 56": ['planet', 'lens'],
  "Kemet: The Devoured Sun": ['temple', 'archive'],
  "Imperium Aeternum": ['temple', 'keep'],
  "Aegea: War of the Moirai": ['bridge', 'archive'],
  "Nine Realms: Last Twilight": ['crystal', 'flooded'],
  "Tawantinsuyu: The Split Sun": ['pillar', 'stairs'],
  "Yomi no Kage": ['pagoda', 'archive'],
  "Mandate of Nine Heavens": ['glass', 'market'],
  "Mythos Primordia": ['planet', 'archive'],
  "The Crownless Sea": ['sails', 'ship'],
  "Aetherion: Seven Laws of Magic": ['spire', 'archive'],
  "Infernum: Nine Pits": ['chimney', 'smelter'],
  "Ilyr Concordat": ['pipes', 'archive'],
  "The Drowned Testament": ['lighthouse', 'apron'],
  "Valedor: The Shattered Crown": ['crown', 'smelter'],
  "Aevum Fracture": ['clock', 'station'],
  "Predator": ['tree', 'field'],
  "Fallout": ['gate', 'bunker'],
  "Harry Potter": ['spire', 'archive'],
  "Star Wars": ['dome', 'arena'],
  "Aliens vs Predator: Requiem": ['dish', 'apron'],
  "Crash Bandicoot": ['tree', 'garden'],
  "The Lord of the Rings": ['spire', 'ruin'],
  "Sonic": ['mill', 'garden'],
  "Minecraft": ['crane', 'smelter'],
  "Dragon Ball Z": ['planet', 'field'],
  "Naruto Shippuden": ['pipes', 'flooded'],
  "Thalassa Mnémique": ['spring', 'lens'],
  "Méridien Creux": ['clock', 'market'],
  "Viridienne Ultime": ['tree', 'garden'],
  "Les Aventuriers du Survivaure": ['dish', 'ship'],
  "Doom Sweeper — Safe Apocalypse": ['beacon', 'transit'],
  "Alien": ['crane', 'engine'],
  "The Matrix": ['tower', 'network'],
  "Portal": ['crystal', 'tunnel'],
  "Mass Effect": ['dome', 'apron'],
  "Aliens": ['dish', 'specimen'],
  "Stargate Atlantis": ['dome', 'tunnel'],
  "Stargate Universe": ['planet', 'apron'],
  "Stargate Infinity": ['dish', 'tunnel'],
  "Final Fantasy VIII": ['glass', 'garden'],
  "Final Fantasy XIII": ['bridge', 'station'],
  "Final Fantasy XV": ['spire', 'keep'],
  "Nexus de Convergence": ['planet', 'archive'],
  "Resident Evil": ['tower', 'inn'],
  "Halo": ['crown', 'apron'],
  "Half-Life": ['dish', 'specimen'],
  "Stargate": ['planet', 'tunnel'],
  "Silent Hill": ['tower', 'station'],
  "Doom": ['chimney', 'smelter'],
  "Metal Gear": ['dish', 'apron'],
  "Final Fantasy VII": ['chimney', 'engine'],
  "Tomb Raider": ['spring', 'ruin'],
  "Spider: The Video Game": ['dish', 'network'],
  "The Simpsons": ['bell', 'inn'],
  "Futurama": ['tower', 'apron'],
  "Gears of War": ['temple', 'ruin'],
  "Dino Crisis": ['dish', 'specimen'],
  "Payday": ['temple', 'keep'],
  "Vocaloid": ['dish', 'screen'],
  "Yu-Gi-Oh": ['spire', 'arena'],
  "Guilty Gear": ['glass', 'garden'],
  "BlazBlue": ['clock', 'inn'],
  "Slender Man": ['tree', 'bunker'],
  "Chucky": ['chimney', 'smelter'],
  "Hellraiser": ['gable', 'archive'],
  "Le Cinquième Element": ['planet', 'apron'],
  "Scary Movie": ['bell', 'inn'],
  "Dead Space": ['dish', 'ship'],
  "Rick & Morty": ['planet', 'specimen'],
  "Digital Circus": ['wheel', 'screen'],
  "Digimon": ['tree', 'counter'],
  "Rosario + Vampire": ['gable', 'station'],
  "Negima": ['tree', 'garden'],
  "Ghost in the Shell": ['dish', 'network'],
  "Mad Max": ['beacon', 'transit'],
  "Unreal": ['crane', 'engine'],
  "Saw": ['spring', 'specimen'],
  "Solar Opposites": ['planet', 'apron'],
  "Siren Head": ['beacon', 'field'],
  "Discworld": ['spire', 'archive'],
  "Joker New 52": ['tower', 'station'],
  "The Batman Who Laughs": ['spire', 'ruin'],
  "Kaamelott": ['temple', 'keep'],
  "Prometheus": ['pillar', 'specimen'],
  "Alien 3": ['chimney', 'smelter'],
  "Alien Resurrection": ['dish', 'flooded'],
  "Alien: Covenant": ['spire', 'ruin'],
  "Alien: Romulus": ['crane', 'apron'],
  "Predator 2": ['clock', 'bunker'],
  "Predators": ['tree', 'cathedral'],
  "The Predator": ['dish', 'apron'],
  "Prey": ['tree', 'field'],
  "Predator: Killer of Killers": ['pillar', 'arena'],
  "Predator: Badlands": ['dish', 'apron'],
  "Alien vs Predator": ['gate', 'stairs'],
  "Dungeon Meshi": ['chimney', 'market'],
  "Noob": ['crown', 'inn'],
  "Rammstein": ['pipes', 'screen'],
  "System of a Down": ['wheel', 'market'],
  "Rob Zombie": ['wheel', 'smelter'],
  "Daft Punk": ['spire', 'screen'],
  "Oliver Tree": ['beacon', 'arena'],
  "Hazbin Hotel": ['crown', 'cafe'],
  "Splice": ['dome', 'specimen'],
  "Police Squad": ['tower', 'archive'],
  "Breaking Bad": ['chimney', 'engine'],
  "The Brave Little Toaster": ['crane', 'smelter'],
  "Evolution": ['crystal', 'specimen'],
  "Evolution: The Animated Series": ['gate', 'specimen'],
  "Early Edition": ['clock', 'inn'],
  "Charmed": ['gable', 'archive'],
  "Buffy the Vampire Slayer": ['spire', 'archive'],
  "Attack on Titan": ['gate', 'keep'],
  "Death Note": ['crane', 'station'],
  "Cells at Work!": ['spring', 'specimen'],
  "Inuyashiki": ['tower', 'network'],
  "Borderlands": ['pillar', 'transit'],
  "VelociPastor": ['temple', 'cathedral'],
  "Rubber": ['beacon', 'inn'],
  "From": ['bell', 'bunker'],
  "Uzumaki": ['lighthouse', 'flooded'],
  "Toxic Avenger": ['chimney', 'arena'],
  "Exit 8": ['beacon', 'station'],
  "Hell House LLC": ['gable', 'inn'],
  "Sausage Party": ['wheel', 'market'],
  "Spermageddon": ['crystal', 'lens'],
  "Spy x Family": ['glass', 'arena'],
  "Terrifier": ['wheel', 'lens'],
  "Zak et Crysta": ['tree', 'smelter'],
  "Richard au pays des livres magiques": ['spire', 'archive'],
  "Les Visiteurs du Futur": ['gate', 'tunnel'],
  "Tenacious D": ['pipes', 'screen'],
  "M3GAN": ['glass', 'specimen'],
  "Camera Cafe": ['clock', 'counter'],
  "Samantha Oups!": ['bell', 'inn'],
  "Les Chevaliers du Fiel": ['tower', 'counter'],
  "Noelle Perna": ['wheel', 'theatre'],
  "War of the Worlds": ['lighthouse', 'ship'],
  "Ghostbusters": ['temple', 'cathedral'],
  "Onechanbara": ['gate', 'stairs'],
  "Kung Pow": ['pagoda', 'arena'],
  "Despicer": ['pillar', 'ruin'],
  "How to Make a Monster": ['dish', 'lens'],
  "Repo! The Genetic Opera": ['dome', 'theatre'],
  "Tremors": ['beacon', 'market'],
  "Elvira": ['gable', 'theatre'],
  "Skyline": ['crystal', 'tunnel'],
  "The Ring": ['spring', 'field'],
  "The Grudge": ['gable', 'inn'],
  "Heavy Metal 2000": ['spire', 'keep'],
  "Killer Tomatoes from Outer Space": ['glass', 'counter'],
  "Planete Hurlante": ['dish', 'bunker'],
  "Sharknado": ['lighthouse', 'flooded'],
  "Godzilla The Animated Series": ['crane', 'apron'],
  "Pee-wee": ['mill', 'counter'],
  "Malcolm in the Middle": ['mill', 'garden'],
  "Tanya the Evil": ['pillar', 'field'],
  "Virus": ['crane', 'ship'],
  "House of the Dead": ['gable', 'inn'],
  "House of the Dead 2": ['temple', 'flooded'],
  "House of the Dead 3": ['wheel', 'specimen'],
  "Toy Soldiers": ['pillar', 'arena'],
  "Shaun of the Dead": ['bell', 'cafe'],
  "Puppet Master": ['gable', 'smelter'],
  "Chicken Run": ['chimney', 'engine'],
  "Another": ['clock', 'stairs'],
  "Gunnm": ['beacon', 'arena'],
  "Battle Royale": ['dish', 'field'],
  "Spawn": ['spire', 'cathedral'],
  "Pingu": ['spring', 'field'],
  "Linkin Park": ['pillar', 'ruin'],
  "Moonwalker": ['pipes', 'cafe'],
  "Michael Jackson": ['gate', 'stairs'],
  "The Thing": ['dish', 'bunker'],
  "Evil Dead": ['gable', 'ruin'],
  "Die Antwoord": ['wheel', 'theatre'],
  "Chappie": ['crane', 'engine'],
  "Gremlins": ['dome', 'theatre'],
  "Rocky Horror Picture Show": ['pipes', 'screen'],
  "Les Inconnus": ['wheel', 'theatre'],
  "RRRrrrr!!!": ['tree', 'ruin'],
  "La Cite de la Peur": ['dish', 'lens'],
  "Defiance": ['tower', 'inn'],
  "Mars Attacks": ['dome', 'lens'],
  "Dandadan": ['gate', 'inn'],
  "Baby Cart": ['bridge', 'field'],
  "Cloverfield": ['bridge', 'station'],
  "The Collector": ['gable', 'stairs'],
  "H2G2": ['planet', 'network'],
  "Les Tuche": ['wheel', 'arena'],
  "Iron Sky": ['dish', 'apron'],
  "REC": ['tower', 'stairs'],
  "Sinister": ['gable', 'lens'],
  "Les Visiteurs": ['gate', 'keep'],
  "Kazaam": ['spire', 'cafe'],
  "Voyage de Chihiro": ['pagoda', 'smelter'],
  "Meet the Feebles": ['pipes', 'theatre'],
  "Roger Rabbit": ['wheel', 'tunnel'],
  "Starship Troopers": ['dish', 'apron'],
  "Banlieue 13": ['tower', 'cafe'],
  "House of 1000 Corpses": ['gable', 'cathedral'],
  "Overlord Anime": ['crown', 'keep'],
  "SCP Foundation": ['gate', 'specimen'],
  "Spoof Movie": ['pipes', 'screen'],
  "Metal Gear Rising": ['tower', 'network'],
  "BioShock": ['dome', 'flooded'],
  "Twisted Metal": ['bridge', 'transit'],
  "Tomba": ['bridge', 'garden'],
  "Tekken": ['pagoda', 'arena'],
  "Spyro": ['crystal', 'tunnel'],
  "Rayman": ['tree', 'garden'],
  "Croc": ['crown', 'inn'],
  "Parasite Eve": ['spire', 'cathedral'],
  "Oddworld": ['chimney', 'smelter'],
  "Legacy of Kain": ['temple', 'ruin'],
  "Rugrats": ['wheel', 'garden'],
  "Guitar Hero": ['pipes', 'screen'],
  "Disenchantment": ['crown', 'inn'],
  "Big Mouth": ['bell', 'arena'],
  "Family Guy": ['bell', 'inn'],
  "American Dad": ['dish', 'network'],
  "Killzone": ['beacon', 'apron'],
  "Yakuza": ['tower', 'cafe'],
  "Soul Calibur": ['crown', 'keep'],
  "The Last of Us": ['tree', 'ruin'],
  "LittleBigPlanet": ['wheel', 'theatre'],
  "Counter-Strike": ['gate', 'bunker'],
  "Left 4 Dead": ['dish', 'apron'],
  "Team Fortress 2": ['chimney', 'smelter'],
  "Lost Planet 2": ['crane', 'specimen'],
  "Seaman": ['spring', 'flooded'],
  "Jet Set Radio": ['tower', 'cafe'],
  "Dynamite Duke": ['gate', 'bunker'],
  "Altered Beast": ['temple', 'cathedral'],
  "Streets of Rage": ['tower', 'cafe'],
  "Cool Spot": ['sails', 'market'],
  "Earthworm Jim": ['crane', 'engine'],
  "Ecco the Dolphin": ['spring', 'tunnel'],
  "Flashback": ['dish', 'network'],
  "Ristar": ['planet', 'tunnel'],
  "Splatterhouse": ['gable', 'cathedral'],
  "Woodruff": ['pipes', 'engine'],
  "Skibidi": ['dish', 'network'],
  "Squid Game": ['chimney', 'arena'],
  "La Casa de Papel": ['chimney', 'smelter'],
  "Skrillex": ['pipes', 'screen'],
  "Gorillaz": ['crane', 'ship'],
  "Indila": ['clock', 'station'],
  "Secret of Monkey Island": ['sails', 'inn'],
  "Zombies Ate My Neighbors": ['spring', 'garden'],
  "Wrong Turn": ['tree', 'field'],
  "Kyary Pamyu Pamyu": ['wheel', 'market'],
  "Karune Cal": ['crane', 'engine'],
  "Sub Urban": ['gable', 'lens'],
  "Billie Eilish": ['dome', 'theatre'],
  "Bella Poarch": ['chimney', 'smelter'],
  "Man with a Mission": ['dish', 'screen'],
  "Guns N Roses": ['pipes', 'theatre'],
  "Band-Maid": ['pipes', 'screen'],
  "Bring Me the Horizon": ['dish', 'specimen'],
  "Blackpink": ['pagoda', 'theatre'],
  "Lil Nas X": ['gate', 'tunnel'],
  "Eminem": ['pipes', 'screen'],
  "Atarashii Gakko": ['bell', 'arena'],
  "Queen Bee": ['wheel', 'lens'],
  "Ghost": ['spire', 'cathedral'],
  "Babymetal": ['crown', 'theatre'],
  "Ladybaby": ['wheel', 'market'],
  "Bigflo & Oli": ['temple', 'theatre'],
  "Little Big": ['dish', 'screen'],
  "The Weeknd": ['tower', 'cafe'],
  "Hoshi": ['bell', 'theatre'],
  "Ado": ['dish', 'lens'],
  "ASMRZ": ['pipes', 'screen'],
  "Lady Gaga": ['bridge', 'theatre'],
  "Within Temptation": ['tree', 'screen'],
  "Nightwish": ['wheel', 'theatre'],
  "Ultra Vomit": ['gate', 'theatre'],
  "PSY": ['wheel', 'arena'],
  "Tommy Heavenly6": ['spire', 'cathedral'],
  "Black Eyed Peas": ['dish', 'screen'],
  "Shaka Ponk": ['tree', 'smelter'],
  "Shakira": ['pipes', 'theatre'],
  "Deadmau5": ['crystal', 'screen'],
  "Cthulhu": ['spire', 'ruin'],
  "Necronomicon": ['gable', 'archive'],
  "Re-Animator": ['dish', 'specimen'],
  "Digimon Celestial Rift": ['crystal', 'tunnel'],
  "Aural Vampire": ['pipes', 'screen'],
  "Buckethead": ['wheel', 'smelter'],
  "Korn": ['glass', 'arena'],
  "Marilyn Manson": ['dish', 'lens'],
  "Silent Hill f": ['pagoda', 'garden'],
  "Titanfall 2": ['crane', 'apron'],
  "Pirates of the Caribbean": ['sails', 'ship'],
  "Them!": ['pillar', 'ruin'],
  "Cyberpunk": ['tower', 'cafe'],
  "The Creator": ['bridge', 'garden'],
  "Day of the Dead": ['chimney', 'specimen'],
  "Night of the Living Dead": ['gable', 'inn'],
  "Land of the Dead": ['tower', 'station'],
  "Zombi": ['temple', 'ruin'],
  "Terminator": ['gate', 'bunker'],
  "RoboCop": ['chimney', 'smelter'],
  "The Dark Knight": ['tower', 'network'],
  "Kill Bill": ['spring', 'garden'],
  "Rocky": ['crown', 'arena'],
  "Rambo": ['tree', 'field'],
  "Commando": ['glass', 'garden'],
  "The Silence of the Lambs": ['tower', 'archive'],
  "The Da Vinci Code": ['temple', 'archive'],
  "Evil Dead (2013)": ['gable', 'inn'],
  "Ash vs Evil Dead": ['bell', 'transit'],
  "Zorro": ['temple', 'inn'],
  "Fantomas": ['chimney', 'counter'],
  "Men in Black": ['dome', 'network'],
  "28 Days Later": ['bridge', 'station'],
  "Home Alone": ['bell', 'inn'],
  "Last Action Hero": ['wheel', 'theatre'],
  "Minions": ['dish', 'engine'],
  "Lilo & Stitch": ['tree', 'inn'],
  "Ben 10": ['beacon', 'transit'],
  "Avatar (Na'vi)": ['tree', 'garden'],
  "Ice Age": ['crystal', 'ruin'],
  "Stan Helsing": ['wheel', 'inn'],
  "Superhero Movie": ['tower', 'network'],
  "Assassin's Creed": ['temple', 'inn'],
  "The Big Bang Theory": ['dome', 'inn'],
  "The Smurfs": ['tree', 'inn'],
  "Tintin": ['crown', 'inn'],
  "Asterix & Obelix": ['gate', 'field'],
  "Zootopia": ['clock', 'station'],
  "Inside Out": ['planet', 'network'],
  "The Conjuring": ['gable', 'inn'],
  "Insidious": ['gate', 'tunnel'],
  "Mad Max: Fury Road": ['crane', 'transit'],
  "John Wick": ['spring', 'cafe'],
  "Spy Kids": ['dish', 'specimen'],
  "The Mummy": ['temple', 'ruin'],
  "Universal Soldier": ['dish', 'bunker'],
  "The Purge": ['tower', 'network'],
  "The Expendables": ['dish', 'apron'],
  "Blade Runner": ['tower', 'cafe'],
  "Ghosts of Mars": ['bridge', 'station'],
  "Small Soldiers": ['wheel', 'counter'],
  "Heart Eyes": ['wheel', 'theatre'],
  "Chainsaw Man": ['gable', 'tunnel'],
  "Cyberpunk: Edgerunners": ['tower', 'network'],
  "Demon Slayer": ['pagoda', 'stairs'],
  "Parasyte": ['tree', 'tunnel'],
  "Steins;Gate": ['clock', 'network'],
  "Zero Escape: The Nonary Games": ['gate', 'specimen'],
  "JoJo's Bizarre Adventure": ['temple', 'inn'],
  "Rurouni Kenshin": ['bell', 'inn'],
  "Tokyo Ghoul": ['glass', 'cafe'],
  "Cowboy Bebop": ['crane', 'ship'],
  "Elfen Lied": ['dish', 'specimen'],
  "Fullmetal Alchemist": ['temple', 'keep'],
  "Gantz": ['tower', 'lens'],
  "Psycho-Pass": ['tower', 'cafe'],
  "Mashle": ['crown', 'archive'],
  "Solo Leveling": ['crystal', 'ruin'],
  "Frieren: Beyond Journeys End": ['pillar', 'archive'],
  "Deadman Wonderland": ['wheel', 'arena'],
  "Devilman": ['spire', 'cafe'],
  "Neon Genesis Evangelion": ['dome', 'network'],
  "Boruto: Naruto Next Generations": ['pagoda', 'arena'],
  "Boruto: Two Blue Vortex": ['pagoda', 'ruin'],
  "One Punch Man": ['tower', 'network'],
  "Sword Art Online: Gun Gale Online": ['pillar', 'transit'],
  "Sword Art Online": ['gate', 'inn'],
  "Les Aventures de Saturnin": ['mill', 'counter'],
  "MagiC JacK": ['temple', 'lens'],
  "Teen Titans": ['dish', 'apron'],
  "Godzilla": ['bridge', 'station'],
  "A Nightmare on Elm Street": ['chimney', 'bunker'],
  "Poppy Playtime": ['chimney', 'smelter'],
  "Plants vs. Zombies": ['glass', 'garden'],
  "Happy Wheels": ['beacon', 'transit'],
  "Marble Hornets": ['tree', 'lens'],
  "The Horribly Slow Murderer": ['gable', 'archive'],
  "Sartorius Stedim Biotech": ['glass', 'specimen'],
  "Trololo": ['clock', 'theatre'],
  "Rick Astley": ['spire', 'theatre'],
  "Nyan Cat": ['crystal', 'screen'],
  "Mr. Bean": ['temple', 'archive'],
  "Famille Pirate": ['sails', 'ship'],
  "The Wild Thornberrys": ['dish', 'transit'],
  "Téléchat": ['dish', 'screen'],
  "Nicolas et Pimprenelle": ['planet', 'lens'],
  "Le Donjon de Naheulbeuk": ['crown', 'stairs'],
  "Adoprixtoxis": ['dish', 'apron'],
  "Reflets d’Acide": ['pillar', 'stairs'],
  "Unreal Tournament": ['chimney', 'smelter'],
  "Sanctum": ['gate', 'bunker'],
  "Goat Simulator": ['bell', 'field'],
  "Quake": ['spring', 'smelter'],
  "Like a Dragon": ['tower', 'cafe'],
  "Italian Brainrot": ['wheel', 'theatre'],
  "Prey (2006)": ['dish', 'tunnel'],
  "Beyond Good & Evil": ['crane', 'smelter'],
  "Metal: Hellsinger": ['pipes', 'cathedral'],
  "Dead by Daylight": ['chimney', 'smelter'],
  "Dante's Inferno": ['lighthouse', 'ship'],
  "Shadow Man": ['spire', 'cathedral'],
  "Croc: Legend of the Gobbos": ['tree', 'garden'],
  "Gex": ['dish', 'screen'],
  "NieR": ['spire', 'ruin'],
  "Discipline: The Record of a Crusade": ['tower', 'archive'],
  "Bible Black": ['gable', 'archive'],
  "Hotline Miami": ['tower', 'cafe'],
  "Warhammer 40,000: Space Marine": ['crane', 'keep'],
  "Back to the Future": ['clock', 'station'],
  "The Walking Dead — Telltale": ['tower', 'ruin'],
  "Horizon Zero Dawn": ['pillar', 'field'],
  "Soldier of Fortune": ['bridge', 'station'],
  "Extreme Ghostbusters": ['dish', 'specimen'],
  "Heart of Darkness": ['planet', 'field'],
  "Rival Schools": ['wheel', 'arena'],
  "MediEvil": ['gate', 'ruin'],
  "Jersey Devil": ['gable', 'ruin'],
  "Goemon's Great Adventure": ['pagoda', 'market'],
  "MDK": ['planet', 'lens'],
  "Tail Concerto": ['crane', 'ship'],
  "Redneck Rampage": ['bell', 'field'],
  "Hexen": ['gate', 'tunnel'],
  "Duke Nukem": ['tower', 'theatre'],
  "Marathon": ['dish', 'network'],
  "Crypt of the NecroDancer": ['wheel', 'screen'],
  "Subverse — Safe Galactic Rebellion": ['dish', 'ship'],
  "No Man's Sky": ['beacon', 'field'],
  "Natural Selection 2": ['crane', 'apron'],
  "Nemesis — Awaken Realms": ['dish', 'specimen'],
  "Unreal Tournament 2004": ['chimney', 'arena'],
  "Angels Fall First": ['dish', 'apron'],
  "Beat Banger — Safe Rhythm Studio": ['pipes', 'screen'],
  "Stellar Dream — Safe Colony Mission": ['dish', 'lens'],
  "Absolver: Downfall": ['bridge', 'garden'],
  "Agony": ['tree', 'ruin'],
  "Atomic Heart": ['dome', 'specimen'],
  "Bendy and the Ink Machine": ['chimney', 'smelter'],
  "Putt-Putt": ['wheel', 'counter'],
  "Borderlands 2": ['gate', 'stairs'],
  "BRINK": ['crane', 'ship'],
  "Brütal Legend": ['pillar', 'arena'],
  "Buckshot Roulette": ['gable', 'stairs'],
  "Choo-Choo Charles": ['clock', 'station'],
  "Crysis": ['tree', 'field'],
  "Cuphead": ['wheel', 'cafe'],
  "Daikatana": ['dish', 'archive'],
  "Dark Souls": ['spire', 'ruin'],
  "Dead Rising": ['glass', 'market'],
  "Deponia": ['crane', 'engine'],
  "Deus Ex": ['tower', 'network'],
  "Devil May Cry": ['temple', 'keep'],
  "The Backrooms — Kane Pixels": ['dome', 'stairs'],
  "Evolve": ['chimney', 'engine'],
  "E.Y.E: Divine Cybermancy": ['spire', 'cathedral'],
  "F.E.A.R.": ['dish', 'specimen'],
  "Finding Frankie": ['wheel', 'arena'],
  "Freddi Fish": ['spring', 'garden'],
  "GTFO": ['dish', 'specimen'],
  "HAWKEN": ['crane', 'market'],
  "Haydee — Safe Adaptation": ['chimney', 'engine'],
  "Hellblade: Senua’s Sacrifice": ['sails', 'ruin'],
  "Hello Neighbor": ['gable', 'inn'],
  "HITMAN — World of Assassination": ['wheel', 'theatre'],
  "Tom Clancy’s Splinter Cell": ['tower', 'network'],
  "Super Meat Boy": ['tree', 'arena'],
  "BIT.TRIP": ['crystal', 'screen'],
  "Interstellar Marines": ['dish', 'arena'],
  "Killer Instinct": ['pagoda', 'arena'],
  "Killing Floor 2": ['tower', 'ruin'],
  "Magicka": ['spire', 'archive'],
  "Max Payne 2": ['tower', 'inn'],
  "Metal Slug": ['beacon', 'transit'],
  "Mirror's Edge": ['tower', 'network'],
  "Overgrowth": ['bridge', 'garden'],
  "Palworld": ['mill', 'field'],
  "Phantasmagoria": ['gable', 'archive'],
  "Sam & Max": ['tower', 'counter'],
  "Postal": ['bell', 'market'],
  "PUBG": ['dish', 'field'],
  "La Petite Histoire de France": ['clock', 'inn'],
  "Halloween": ['gable', 'inn'],
  "Red Faction": ['crane', 'smelter'],
  "Remember Me": ['tower', 'network'],
  "R.E.P.O.": ['crane', 'market'],
  "Wolfenstein": ['gate', 'keep'],
  "Rock of Ages": ['pillar', 'field'],
  "Serious Sam": ['temple', 'ruin'],
  "Skullgirls": ['crown', 'theatre'],
  "The Forest": ['tree', 'field'],
  "Spy Fox": ['sails', 'market'],
  "Squirrel with a Gun": ['glass', 'garden'],
  "SUPERHOT": ['crystal', 'lens'],
  "The Ball": ['pillar', 'stairs'],
  "The Binding of Isaac: Rebirth": ['gable', 'archive'],
  "The Darkness": ['gate', 'ruin'],
  "The Surge": ['chimney', 'engine'],
  "Turok": ['pillar', 'tunnel'],
  "Wallace & Gromit": ['mill', 'engine'],
  "Worms": ['pillar', 'ruin'],
  "The Amazing Patate Show": ['wheel', 'screen'],
  "Helluva Boss": ['crown', 'counter'],
  "Murder Drones": ['dish', 'bunker'],
  "Gushing over Magical Girls — Safe Adult Reinterpretation": ['dome', 'arena'],
  "Peepoodo — Safe Educational Adaptation": ['glass', 'lens'],
  "Les Kassos": ['tower', 'counter'],
  "Marvel Zombies — MCU Animation": ['bridge', 'ruin'],
  "Stranger Things": ['crystal', 'tunnel'],
  "Invincible": ['tower', 'network'],
  "Wakfu": ['bell', 'inn'],
  "Oggy et les Cafards": ['wheel', 'inn'],
  "Les Zinzins de l’espace": ['dish', 'inn'],
  "The Texas Chain Saw Massacre": ['chimney', 'field'],
  "Friday the 13th": ['tree', 'inn'],
  "The Truman Show": ['lighthouse', 'inn'],
  "Torbahead": ['wheel', 'screen'],
};

export { architecture as outerArchitecture };

// Deep shade, structure, cladding, accent, emissive. All districts use the
// same upper-left light and the same convention for the foot of a wall.
const palettes = {
  orbital: ['#142738','#2b495f','#80a6bd','#257894','#79effe'],
  foundry: ['#2b1d2b','#69413e','#b78462','#bf5022','#ffc059'],
  lab: ['#17303b','#417080','#a3c6c6','#276598','#78fdeb'],
  metro: ['#1e2b43','#53637e','#90a5bb','#c34938','#ffdf77'],
  noir: ['#211629','#543b4b','#986966','#9c3148','#fdb560'],
  neon: ['#21133c','#513584','#9878c9','#f642b2','#56fff4'],
  harbor: ['#1c2938','#684d47','#b4845a','#b05041','#ffe09c'],
  island: ['#173c48','#997745','#d9ac67','#287953','#fff1b1'],
  forest: ['#113231','#22654f','#66a551','#7a4e3c','#ffbe55'],
  garden: ['#153c46','#398472','#65af72','#d26693','#f4e299'],
  ruins: ['#2d3340','#676369','#948970','#4a8349','#c5fd9d'],
  citadel: ['#26293f','#53617d','#9baab3','#ac4152','#ebbc66'],
  shrine: ['#352132','#963832','#ce6244','#266761','#ffcd73'],
  desert: ['#4f2d36','#a75b38','#e39c51','#268173','#ffe295'],
  frost: ['#15385b','#276492','#70b8cb','#6596d5','#acfff8'],
  volcanic: ['#2a192a','#573045','#ab564f','#d8381c','#ffcf4c'],
  cavern: ['#281831','#4e3d60','#9970a7','#7844bf','#dd95ff'],
  meadow: ['#3e2e2f','#8a5943','#c7945c','#b8574d','#ffe891'],
  village: ['#382438','#835145','#cc9361','#a44838','#ffeca2'],
  dream: ['#382869','#6858b0','#a297db','#eb8dd7','#fdd476'],
  stage: ['#311836','#734478','#ca81a0','#ec476a','#fcf28f'],
  manor: ['#261937','#6a4561','#a77167','#663458','#ffc56b'],
  arena: ['#1d2a42','#5d6a80','#a4b7c9','#c34f43','#fff684'],
  highland: ['#2d3540','#58646c','#8d9996','#53795a','#fac565'],
  UNSC: ['#18292d','#495b52','#92a491','#cc983f','#88efff'],
  raccoon: ['#131828','#2e465d','#899bae','#a63139','#ffc775'],
  rain: ['#182336','#364c5c','#81929a','#705c48','#8ee8ee'],
  hidden: ['#362737','#7c5145','#d8af80','#b44d39','#7fc6d7']
};
const special = {
  Halo:'UNSC', 'Resident Evil':'raccoon', 'Resident Evil 2':'raccoon',
  'Naruto Shippuden':'rain', 'Boruto: Naruto Next Generations':'hidden', 'Boruto: Two Blue Vortex':'hidden'
};
const cache = new WeakMap();
const margin = 6;
const roof = 80;
const tau = 2*Math.PI;
const ink='#0a1020', light='#f4ecda', glass='#65d6de';

function keyOf(s) {
  let n=2166136261;
  for (const ch of s) n=Math.imul(n^ch.codePointAt(0),16777619);
  return n>>>0;
}

// A small pixel grid for one façade. Back is north, the solid front edge is y=0.
// The two major structures have 100 columns. Scanlines keep roof edges sharp.
function drawBlock(c,district,group,index,d) {
  const name=district.universe;
  const biome=district.place?.biome;
  const palette=special[name] || biome;
  const [deep,wall,lip,accent,lit]=palettes[palette] || palettes.village;
  // The village uses its own street renderer, but its roofline is visible
  // from the shared transit network and the interior gallery.
  const [spire,hall]=Object.hasOwn(architecture,name)?architecture[name]:
    name==='Naruto'?['pagoda','inn']:['tower','counter'];
  const signature=keyOf(name);
  const bay=signature%3;
  const side=signature&1?1:-1;
  const mid=-Math.round(d/2);
  const metal=['orbital','foundry','lab','UNSC','rain'].includes(palette);
  const urban=['metro','noir','neon','arena','stage','raccoon'].includes(palette);
  const nature=['garden','meadow','forest','island','highland'].includes(palette);
  const shore=['island','harbor'].includes(palette);
  const sacred=['citadel','shrine','ruins','manor','hidden'].includes(palette);
  const cold=['frost','cavern','volcanic','dream'].includes(palette);
  let seed=keyOf(name+'/'+group+'/'+index);
  const pick=n=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(n*seed/4294967296);
  };
  function rect(x,y,w,h,tone) {
    if (w<=0 || h<=0) return;
    c.fillStyle=tone;
    c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  const dash=(x,y,w,tone)=>rect(x,y,w,1,tone);
  function stroke(x,y,u,v,tone,size=1) {
    const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
    for(let i=0;i<=n;i++) rect(x+(u-x)*i/n,y+(v-y)*i/n,size,size,tone);
  }
  function disc(x,y,w,h,tone) {
    for(let i=-h;i<=h;i++){
      const n=Math.round(w*Math.sqrt(1-(i/(h+.16))**2));
      dash(x-n,y+i,n*2+1,tone);
    }
  }
  function taper(x,y,w,u,h,tone){
    for(let i=0;i<h;i++){
      const r=Math.round(w+(u-w)*i/(h-1));
      dash(x-r,y+i,r*2+1,tone);
    }
  }
  function base(x,y,w,h,tone=wall,edge=lip) {
    const left=Math.round(x-w/2), top=y-h;
    rect(left,top+3,w,h-6,ink);
    rect(left+3,top,w-6,h,ink);
    rect(left+1,top+3,w-2,h-6,tone);
    rect(left+3,top+1,w-6,h-4,tone);
    rect(left+1,top+3,2,h-7,edge);
    rect(left+3,top+1,w-6,2,edge);
    dash(left+3,top+1,w*.5,light);
    rect(left+3,y-4,w-6,3,deep);
    rect(left+w-4,top+4,3,h-8,deep);
    rect(left+w-4,top+4,1,h-8,ink);
  }
  function mast(x,y,h,flag=false) {
    rect(x-1,y-h,3,h,ink);
    rect(x,y-h,1,h,lip);
    rect(x-2,y-h-1,5,3,lit);
    if(flag) for(let j=1;j<=13;j++){
      const top=y-h+4+Math.floor(Math.sin(j*.5)*1.5);
      const n=j<8?9:16-j;
      rect(x+j,top,1,n,accent);
      dash(x+j,top,1,lip);
      if(j<11)dash(x+j,top+3,1,light);
    }
  }
  function windows(x,y,n,m,span=7,glow=lit) {
    for(let row=0; row<m; row++)for(let col=0;col<n;col++){
      const a=x+span*col,b=y+7*row;
      const on=pick(6)<2;
      rect(a,b,span-1,6,ink);
      rect(a+1,b+1,span-3,4,on?glow:wall);
      dash(a+1,b+1,span-3,on?light:lip);
      if(span>8)rect(a+3,b+1,1,4,deep);
    }
  }
  function stone(x,y,w,h) {
    rect(x,y,w,h,deep);
    for(let i=0;i<h-3;i+=4)for(let j=i%8?1:-4;j<w-2;j+=9){
      const a=Math.max(1,j), b=Math.min(w-1,j+8);
      rect(x+a,y+i,b-a,3,pick(6)?wall:lip);
      if(pick(4)===0)dash(x+a,y+i,b-a,lip);
    }
  }
  function tube(x,y,r,h,band=accent) {
    rect(x-r,y-h,2*r+1,h,ink);
    rect(x-r+1,y-h,2*r-1,h-2,deep);
    rect(x-r+1,y-h,Math.ceil(r*1.35),h-2,wall);
    rect(x-r+2,y-h,Math.ceil(r*.4),h-2,lip);
    for(let i=7;i<h-2;i+=10){
      rect(x-r,y-h+i,2*r+1,3,i===7?band:deep);
      dash(x-r+1,y-h+i,r+1,i===7?lit:lip);
    }
    disc(x,y-h,r,3,ink);
    disc(x,y-h-1,r-1,2,lip);
    dash(x-r+2,y-h-2,r,light);
  }
  function dial(x,y,r,hour=0,minute=0) {
    disc(x,y,r+3,r+3,ink);
    disc(x,y,r+2,r+2,lip);
    disc(x,y,r,r,light);
    for(let j=0;j<12;j++) {
      const t=j*tau/12;
      rect(x+Math.sin(t)*(r-2),y-Math.cos(t)*(r-2),1,2,deep);
    }
    stroke(x,y,x+Math.sin(hour)*(r-5),y-Math.cos(hour)*(r-5),ink,2);
    stroke(x,y,x+Math.sin(minute)*(r-3),y-Math.cos(minute)*(r-3),ink);
    disc(x,y,2,2,accent);
  }
  function propeller(x,y,r,n=6){
    disc(x,y,r+2,r+2,ink);
    disc(x,y,r+1,r+1,lip);
    disc(x,y,r,r,deep);
    for(let i=0;i<n;i++){
      const a=i*tau/n, u=x+(r-1)*Math.sin(a),v=y+(r-1)*Math.cos(a);
      stroke(x,y,u,v,lip,2);
      stroke(x+3*Math.cos(a),y-3*Math.sin(a),u,v,wall);
    }
    disc(x,y,4,4,ink);
    disc(x,y,3,3,accent);
    dash(x-1,y-2,3,lit);
  }
  function ribs(x,y,w,h) {
    base(x,y,w,h,deep);
    const a=x-w/2+5;
    for(let i=0;i<w-10;i+=4){
      rect(a+i,y-h+5,2,h-12,wall);
      dash(a+i,y-h+5,2,lip);
    }
  }
  function crystal(x,y,r,h,col=lit) {
    const split=Math.round(h*.35);
    taper(x,y-h,0,r,split,ink);
    taper(x,y-h+split,r,r*.4,h-split,ink);
    for(let i=2;i<h-1;i++){
      const w=Math.round((r-1)*(i<split?i/split:1-.6*(i-split)/(h-split)));
      dash(x-w,y-h+i,w,i<split?light:col);
      dash(x,y-h+i,w,i<split?lip:accent);
      dash(x-w*.5,y-h+i,1,light);
    }
  }
  function foliage(x,y,r,col=wall,edge=lip,tips=lit) {
    disc(x,y,r,Math.floor(r*.85),ink);
    disc(x,y-1,r-1,Math.floor(r*.8),deep);
    for(let j=0;j<18;j++){
      const a=x+pick(r+1)-r/2,b=y+pick(r)-r*.65;
      disc(a,b,Math.round(r*.45),Math.round(r*.32),col);
      dash(a-r*.3,b-r*.25,r*.4,edge);
      if(j%4===0)dash(a-r*.2,b-r*.25,1,tips);
    }
  }
  function pine(x,y,r,h) {
    rect(x-2,y-9,5,9,ink);
    rect(x-1,y-8,2,7,lip);
    for(let j=0;j<4;j++){
      const k=r-j*2;
      const u=y-5-Math.floor(h*(.4+j*.2));
      const n=Math.floor(h*.4);
      taper(x,u,0,k,n,ink);
      taper(x,u+1,0,k-2,n-2,wall);
      for(let i=1;i<n-2;i++){
        const span=Math.round(i*(k-2)/(n-1));
        dash(x-span,u+i+1,span,lip);
        if(i%4===0)dash(x-span,u+i+1,span/2,light);
      }
    }
  }
  function palms(x,y,h) {
    for(let i=0;i<h;i++){
      const u=x+Math.sin(i/11)*3;
      rect(u-2,y-i,4,1,'#663f31');
      rect(u-2,y-i,2,1,i%4?'#b47f44':'#eec684');
    }
    x+=Math.sin(h/11)*3;
    for(const dir of [-1,1]) for(let j=0;j<3;j++)for(let i=0;i<16;i++){
      const u=x+dir*i,b=y-h+j*6+Math.round((i-6)**2*.1);
      rect(u,b,1,4,j%2?'#398556':'#499b5e');
      dash(u,b,1,'#79cd6b');
      if(i%2===0)rect(u,b+4,1,3,'#267343');
    }
  }
  function water(x,y,w,h) {
    disc(x,y,w,h,ink);
    disc(x,y,w-1,h-1,'#275e85');
    for(let i=0;i<30;i++) dash(x-w*.65+pick(w),y-h*.6+pick(h),3+pick(5),i%4?'#4a95ad':'#82e1dd');
  }
  function steps(x,y,w,count) {
    for(let i=0;i<count;i++){
      rect(x-w-i,y+i*3,2*(w+i),3,deep);
      dash(x-w-i,y+i*3,2*(w+i),i%3?lip:light);
    }
  }
  function label(x,y,w,h,text,color=lit) {
    rect(x-w/2,y-h/2,w,h,ink);
    dash(x-w/2+1,y-h/2+1,w-2,lip);
    dash(x-w/2+1,y+h/2-2,w-2,accent);
    c.font='900 '+Math.min(11,h-6)+'px monospace';
    c.textAlign='center';
    c.textBaseline='middle';
    c.fillStyle=color;
    c.fillText(text,x,y+.5,w-5);
  }
  function gable(x,y,r,h,material=accent) {
    taper(x,y-h,1,r,h,ink);
    taper(x,y-h+2,1,r-2,h-4,material);
    for(let i=3;i<h-3;i+=3){
      const k=Math.floor((r-2)*i/h);
      dash(x-k,y-h+i,2*k,deep);
      dash(x-k,y-h+i+1,k,lip);
    }
    dash(x-r,y-1,2*r,lip);
  }
  function arch(x,y,r,height) {
    disc(x,y-height,r,r,ink);
    rect(x-r,y-height,2*r+1,height,ink);
    for(let i=-r+2;i<r-1;i+=4)rect(x+i,y-height,2,height-1,wall);
    dash(x-r+1,y-5,2*r-1,lip);
    dash(x-r+1,y-height+4,2*r-1,lip);
  }

  // Material and overhang stay readable at the foot of every obstacle.
  const organic = group==='garden' || (group==='courtyard' && (nature || cold));
  rect(-48,-d+7,99,d-5,'#060d1d84');
  rect(-44,-d+10,97,d-6,'#060d1d55');
  base(0,0,100,d,deep,wall);
  if (organic) {
    for(let i=0;i<120;i++){
      const x=pick(88)-44, y=-5-pick(d-10);
      dash(x,y,pick(4)+1,pick(3)?wall:lip);
    }
  } else {
    for(let i=0;i<d-8;i+=7)dash(-45,-d+5+i,90,'#00000031');
    for(const x of [-45,43]) for(let i=0;i<4;i++) rect(x,-d+6+i*(d-16)/4,2,2,lip);
  }
  function ring(x,y,r,b,tilt=0,tone=lit) {
    for(let i=0;i<r*8;i++){
      const a=i*tau/(r*8);
      rect(x+r*Math.cos(a),y+b*Math.sin(a)+tilt*Math.cos(a),2,2,tone);
    }
  }
  function sail(x,y,h) {
    mast(x,y,h,true);
    for(let i=0;i<h-13;i++){
      const r=3+Math.round(i*.38);
      dash(x+2,y-h+10+i,r,lip);
      dash(x+2,y-h+10+i,r*.8,light);
      dash(x-r,y-h+10+i,r-1,i%12===1?light:accent);
    }
  }
  function awning(x,y,w) {
    for(let i=0;i<w;i+=6) {
      const col=i%12?lit:accent;
      rect(x+i,y,6,9,col);
      rect(x+i+1,y+9,4,2,col);
      dash(x+i,y+2,6,light);
      dash(x+i,y+8,6,deep);
    }
  }
  function turret(x,y,h,point=false) {
    base(x,y,24,h);
    stone(x-9,y-h+6,18,h-10);
    if(point)gable(x,y-h+9,15,31);
    else for(let j=-10;j<=10;j+=8)rect(x+j,y-h-5,6,7,lip);
    arch(x,y-6,5,h-25);
  }
  function vines(x,y,n) {
    for(let i=0;i<n;i++){
      const u=x+pick(18);
      const h=6+pick(21);
      rect(u,y,1,h,'#416c42');
      for(let j=2;j<h;j+=4)rect(u+(j%8===2?-2:1),y+j,2,3,'#85b451');
    }
  }
  function stacked(x,y,w,h) {
    base(x,y,w,h);
    windows(x-w/2+4,y-h+6,Math.floor((w-7)/7),Math.floor((h-14)/7));
    rect(x-w/2+2,y-h+2,w-5,2,accent);
    rect(x+w/2-5,y-h+3,1,h-8,lit);
  }
  // Use the short local toponym on walls and shop awnings. Avoid exposing
  // a franchise title (or cutting it in half) as in-world signage.
  function signName() {
    const title=district.place?.name||name;
    if(title.length<=16)return title;
    const words=title.split(/ (?:du |de |de la |d’|d'|des |aux |au |sous |à |of |of the )/);
    const last=words.at(-1).replace(/^la |^the /i,'');
    if(last.length<=17&&last.length>=3)return last;
    const proper=title.match(/(?:^| )[A-ZÀ-Þ][^ ]*(?: [A-ZÀ-Þ][^ ]*)*$/u)?.[0].trim();
    if(proper&&proper.length>=3&&proper.length<=17)return proper;
    return title.length<=20?title:'';
  }
  function east() {
    // The foundation occupies the whole collision box even for narrow towers.
    const z=-d-21;
    for(const dir of [-1,1]){
      const x=dir*31;
      if(metal) ribs(x,-6,32,d-7);
      else if(urban) stacked(x,-7,31,d-6);
      else if(nature||shore) foliage(x,mid,15);
      else turret(x,-7,d-9,sacred);
    }
    base(0,-6,57,d+8);
    if(metal||urban) {
      windows(-21,-d,6,Math.floor((d-24)/7));
      for(const x of [-25,24])rect(x,-d+3,1,d-18,lip);
    } else {
      stone(-25,-d,50,d-13);
      arch(0,-15,8,Math.max(14,d-35));
    }
    steps(0,-18,20,5);
    switch(spire) {
      case 'tower': case 'beacon':
        stacked(-side*13,-17,39,d+43);
        stacked(side*13,-16,32,d+23);
        mast(-side*19,z-38,16);
        if(spire==='beacon'){
          for(let i=0;i<3;i++)ring(-side*13,z-24,6+6*i,6+6*i,0,i===2?lit:accent);
        } else if(palette==='raccoon'){
          tube(14,z-25,13,16);
          gable(14,z-40,15,10,deep);
          label(0,z+4,58,18,'HOTEL','#ff8177');
          for(let j=0;j<4;j++){
            const t=z+15+j*11;
            dash(-35,t,27,lip);
            stroke(-32,t,-12,t+10,ink,2);
          }
        } else {
          const code=name==='Neon Requiem'?'NADIR-9':'T-'+(10+signature%90);
          label(-side*13,z-17,36,17,code);
        }
        break;
      case 'clock': case 'bell': case 'gable': case 'mill':
        stacked(0,-16,42,d+17);
        gable(0,z-8,30,spire==='gable'?43:30);
        if(spire==='clock')dial(0,z+7,17,signature%12/12*tau,1.3);
        if(spire==='mill') {
          for(let j=0;j<4;j++){
            const t=j*tau/4+.48;
            for(let i=0;i<36;i++){
              const u=Math.cos(t)*i,v=z+4+Math.sin(t)*i;
              stroke(u,v,u-Math.sin(t)*6,v+Math.cos(t)*6,i<10?deep:i%5?light:lip);
            }
          }
          disc(0,z+4,5,5,accent);
        }
        if(spire==='bell'){
          disc(0,z+8,13,13,ink);
          rect(-13,z+8,27,17,ink);
          disc(0,z+22,4,4,lit);
          taper(0,z+1,5,11,19,lip);
          rect(-11,z+18,23,3,lit);
          rect(-5,z+4,2,12,light);
        }
        arch(0,-18,8,14);
        break;
      case 'tree':
        for(const dir of [-1,1]){
          stroke(-5,-19,dir*22,z+5,ink,10);
          stroke(-4,-21,dir*22,z+4,'#9b683e',6);
          foliage(dir*22,z+4,23);
        }
        foliage(0,z-14,33);
        vines(-21,z+5,7);
        vines(6,z+3,6);
        for(let i=0;i<18;i++)disc(pick(45)-22,z-4-pick(24),1,1,lit);
        break;
      case 'spring': case 'crystal':
        water(0,mid,40,Math.floor(d/3));
        if(spire==='spring') {
          for(let i=0;i<36;i++) {
            const x=i-18;
            rect(x,z+10+Math.abs(x),1,mid-z-10-Math.abs(x),i%4?glass:light);
          }
          water(0,z+8,25,9);
        }
        for(let i=-1;i<=1;i++)crystal(i*19,mid+4,12,spire==='spring'?30:65-19*Math.abs(i));
        break;
      case 'temple': case 'pillar': case 'bridge':
        for(const x of [-30,-10,10,30]) tube(x,-18,7,d+8,lip);
        base(0,z,85,13);
        if(spire==='temple')gable(0,z-9,44,25);
        if(spire==='pillar') {
          taper(0,z-54,2,12,47,lip);
          taper(0,z-55,1,4,45,light);
        }
        if(spire==='bridge'){
          steps(0,z-20,29,4);
          for(const x of [-35,35])mast(x,z-7,24,true);
          arch(0,-18,15,d-17);
        }
        break;
      case 'pagoda': case 'spire': case 'crown':
        if(palette==='UNSC'){
          for(const dir of [-1,1]) {
            for(let i=0;i<d+39;i++){
              const x=dir*(14+Math.round(i*.12));
              dash(x-8,z-33+i,18,ink);
              dash(x-7,z-33+i,14,wall);
              dash(x-6,z-33+i,4,lip);
              dash(x+3,z-33+i,2,lit);
            }
          }
          crystal(0,z+14,8,41);
          label(0,-27,46,16,'RELAY');
        } else if(spire==='pagoda'){
          for(let i=0;i<3;i++){
            const y=-14-i*24,r=36-i*7;
            stacked(0,y,r*2-12,31);
            gable(0,y-24,r,20,deep);
            for(const dir of [-1,1])stroke(dir*(r-5),y-24,dir*(r+3),y-29,lit,2);
          }
          mast(0,-88,16);
        } else {
          for(const x of [-21,21,0])turret(x,-18,d+(x?3:25),spire==='spire');
          if(spire==='crown')for(const x of [-9,0,9])crystal(x,z-16,5,19-Math.abs(x));
        }
        break;
      case 'sails': case 'crane':
        if(spire==='sails'){
          water(0,mid,42,19);
          sail(-18,-29,66); sail(14,-30,49);
          taper(0,-34,40,26,15,wall);
          dash(-39,-34,78,lit);
        } else {
          ribs(-19,-18,23,d+31);
          stroke(-19,z-46,41,z-27,lip,2);
          for(let i=-42;i<41;i+=7)stroke(i,z-24,i+6,z-15,accent,2);
          rect(-43,z-27,89,3,lit);
          rect(-43,z-16,89,3,lip);
          for(const x of [20,32])rect(x,z-13,1,36,ink);
          ribs(26,z+40,26,20);
        }
        break;
      case 'pipes': case 'chimney': case 'lighthouse':
        if(spire==='lighthouse'){
          taper(0,z,10,22,d,light);
          for(let i=1;i<d-13;i+=20)taper(0,z+i,10+12*i/d,11+12*i/d,11,accent);
          base(0,z+3,33,23,lit);
          gable(0,z-16,20,18);
          arch(0,-18,6,12);
        } else {
          for(let i=0;i<5;i++){
            const x=i*17-34;
            tube(x,-18,9,d+pick(38)+6,spire==='pipes'?lit:accent);
          }
          if(spire==='pipes'){
            for(let i=0;i<4;i++)base(i*9-12,z+21+i*9,53,11);
            propeller(0,-35,16);
          } else ribs(0,-16,54,26);
        }
        break;
      case 'dish': case 'wheel': case 'gate':
        if(spire==='dish'){
          tube(0,-18,9,d,accent);
          for(let i=-35;i<=35;i++){
            const b=z+Math.round(i*.4);
            rect(i,b,1,24-Math.abs(i)*.65,lip);
            rect(i,b,1,4,light);
          }
          stroke(-9,z+8,16,z-30,ink,3);
          disc(16,z-30,5,5,lit);
        } else {
          const y=z+12;
          disc(0,y,35,35,ink);
          ring(0,y,33,33);
          if(spire==='gate'){
            disc(0,y,28,28,accent);
            ring(0,y,24,24,0,light);
            for(let i=0;i<9;i++)crystal(31*Math.cos(tau*i/9),y+5+31*Math.sin(tau*i/9),3,9);
          } else propeller(0,y,29,10);
        }
        break;
      case 'dome': case 'glass': case 'planet':
        if(spire==='planet'){
          disc(0,z,28,28,ink);
          disc(-1,z-2,26,25,accent);
          disc(-6,z-7,19,18,lip);
          disc(-11,z-12,9,9,lit);
          ring(0,z,43,9,-14,light);
          ring(1,z,41,7,-14);
        } else {
          disc(0,z+12,35,34,ink);
          disc(0,z+12,33,32,spire==='glass'?glass:lip);
          for(let i=1;i<=4;i++)ring(0,z+12,8*i,32,0,deep);
          stacked(0,-18,80,d-6);
          arch(0,-18,10,14);
        }
    }
  }
  // Local craft on the centre of the south façade. Framing it above the
  // placename allows it to remain recognizable even without reading the sign.
  function relief(y) {
    switch(name) {
      case 'Neon Requiem':
        // Daylight by the minute, under the rain tarps.
        disc(0,y,14,14,'#ffc460');
        for(let i=0;i<5;i++)dash(-14,y+i*2,29,deep);
        label(0,y+7,36,13,'00:59',glass);
        break;
      case 'The Aether Crown':
        propeller(-7,y,12); propeller(12,y-11,7); tube(12,y+10,5,11);
        break;
      case 'Meridian Clockwork':
        dial(-17,y+2,7,3,1); dial(17,y+2,7,4,0); dial(0,y,12,2,3.8);
        break;
      case 'Iron Tempest':
        mast(1,y+12,31);
        for(let i=0;i<22;i++){
          const r=Math.floor(5-i/6);
          rect(1+i,y-11-r+i/4,1,2*r+1,i%10<5?accent:light);
        }
        propeller(-13,y+1,12,3);
        break;
      case 'Helios 56':
        disc(0,y,12,12,'#428ac4');
        for(let i=0;i<8;i++)disc(pick(14)-8,y+pick(12)-8,3,2,'#9cc17d');
        ring(0,y,22,6,-6,light); disc(21,y-6,5,5,lit);
        break;
      case 'Kemet: The Devoured Sun':
        disc(0,y-1,12,12,lit); disc(4,y-4,10,10,ink);
        for(const x of [-16,16]) {
          stroke(x,y-2,0,y+3,lip,2);
          taper(x,y-1,1,8,7,lit);
        }
        break;
      case 'Imperium Aeternum':
        for(let j=0;j<4;j++) {
          const x=j*11-16;
          tube(x,y+11,5,24,[accent,lip,wall,lit][j]);
          rect(x-3,y-7,7,12,deep);
          for(let k=0;k<=j;k++)rect(x-3+k*2,y-5,1,8,light);
        }
        break;
      case 'Aegea: War of the Moirai':
        for(let i=0;i<3;i++) {
          const x=i*12-12;
          tube(x,y+10,5,19);
          for(let j=-6;j<=7;j+=2)dash(x-4,y+j,9,lit);
          stroke(x,y+6,21,y+12,light);
        }
        break;
      case 'Nine Realms: Last Twilight':
        for(let i=0;i<9;i++)crystal(i*6-24,y+12,3,31-Math.abs(4-i)*4,
          ['#fd9d88','#ffc061','#f4e786','#6cef9d','#65e8ff','#699fff','#af8dff','#de8bf3','#ff92bd'][i]);
        break;
      case 'Tawantinsuyu: The Split Sun':
        disc(0,y,14,14,lit);
        stroke(-4,y-15,4,y,deep,3); stroke(4,y,-3,y+15,deep,3);
        for(let i=0;i<5;i++)dash(-20,y+4+i*2,i+4,light);
        break;
      case 'Yomi no Kage':
      case 'Mandate of Nine Heavens':
      case 'Infernum: Nine Pits':
        for(let i=-1;i<=1;i++) {
          const x=i*14, a=y+Math.abs(i)*3;
          rect(x-5,a-11,11,21,light);
          for(const j of [-11,9])rect(x-6,a+j,13,3,accent);
          for(let k=-6;k<4;k+=2)dash(x-2,a+k,pick(4)+2,deep);
          disc(x+1,a+6,2,2,'#c6442c');
          if(biome==='volcanic')crystal(x-3,a+13,3,9);
        }
        if(biome==='garden')ring(0,y,28,16);
        break;
      case 'Mythos Primordia':
        for(let i=0;i<5;i++)crystal(i*10-20,y+12,5,25-Math.abs(i-2)*4);
        label(0,y,46,13,'AEIOU',light);
        break;
      case 'The Crownless Sea':
        ring(0,y,12,12);
        for(let i=0;i<8;i++)stroke(0,y,17*Math.cos(i*tau/8),y+17*Math.sin(i*tau/8),lip,2);
        disc(0,y,4,4,lit);
        break;
      case 'Aetherion: Seven Laws of Magic':
        for(const x of [-10,10])base(x,y+10,20,23,light);
        for(let i=0;i<7;i++)dash(i<4?-16:4,y-8+(i%4)*4,12,deep);
        crystal(0,y+11,3,22);
        break;
      case 'Ilyr Concordat':
        for(let i=-7;i<=7;i++){
          const h=7+Math.round(9*Math.cos(i*.9));
          rect(i*3,y-6-h/2,2,11+h,lit);
        }
        ring(0,y,26,10,5);
        break;
      case 'The Drowned Testament':
        for(let i=0;i<9;i++)dash(-26+i*6,y+3*Math.sin(i*1.6),7,glass);
        mast(0,y+10,28,true); tube(-12,y+11,4,9);
        break;
      case 'Valedor: The Shattered Crown':
        for(let i=0;i<7;i++)crystal(i*6-18,y+6,3,i===4?5:21-(i%2)*6);
        rect(-21,y+4,42,5,lip);stroke(4,y+2,9,y+10,deep,2);
        break;
      case 'Aevum Fracture':
        for(let i=0;i<4;i++)dial(i*15-23,y+i%2*4,6,0,i===2?.2:0);
        break;
      case 'Thalassa Mnémique':
        ring(0,y,17,13,0,glass); ring(0,y,11,8);
        stroke(0,y,13,y-13,light,2);disc(-10,y+6,2,2,lit);
        break;
      case 'Méridien Creux':
        dial(0,y,13,4,5); disc(0,y,9,9,ink);
        for(let i=-1;i<=1;i++)rect(i*6-1,y-4,3,8,lit);
        break;
      case 'Viridienne Ultime':
        ring(0,y,23,6,-7);
        disc(0,y-6,11,11,lit);
        for(let i=-2;i<=2;i++)stroke(0,y-2,i*8,y+13-Math.abs(i)*2,'#86be5b',2);
        break;
      case 'Nexus de Convergence':
        ring(0,y,16,12,7);ring(0,y,16,12,-7,glass);crystal(0,y+13,6,27);
        break;
      case 'Halo':
        label(0,y,43,17,'UNSC',light);
        for(const dir of [-1,1])for(let i=0;i<3;i++)stroke(dir*(24+i*4),y-6,dir*(28+i*4),y+6,lit,2);
        break;
      case 'Resident Evil':
        label(0,y,49,16,'DINER','#ff8972');
        for(const x of [-25,25])for(let i=0;i<3;i++)dash(x-4,y-4+i*4,9,'#ff8972');
        break;
      case 'Naruto Shippuden':
        for(const x of [-17,0,17]){
          tube(x,y+3,7,18);
          disc(x,y+1,7,5,ink);
          for(let i=0;i<5;i++)rect(x-5+2*i,y+1,2,14+pick(7),i%2?glass:lip);
        }
        break;
      case 'Boruto: Naruto Next Generations':
        label(0,y,37,15,'03•02'); mast(-23,y+8,26,true);mast(22,y+8,26,true);
        break;
      case 'Boruto: Two Blue Vortex':
        disc(0,y,14,14,lip);
        for(let i=0;i<3;i++)stroke(i*8-4,y-16,i*8-15,y+12,ink,3);
    }
  }
  function south() {
    const z=-d-9;
    if(metal||urban) stacked(0,-8,92,d+2);
    else {
      base(0,-8,92,d+2);
      stone(-43,z+5,86,d-12);
      for(const x of [-30,-10,10,30])arch(x,-9,7,d-20);
    }
    switch(hall) {
      case 'engine': case 'smelter':
        for(let i=0;i<4;i++)tube(i*23-34,z+19,10,29+pick(24));
        ribs(0,-10,88,d-4);
        for(const x of [-26,26]){
          if(hall==='engine')propeller(x,mid-6,15,7);
          else {
            arch(x,-17,12,16);
            for(let j=0;j<4;j++)crystal(x+j*5-7,-18,3,8+pick(11));
          }
        }
        break;
      case 'apron': case 'bunker':
        ribs(-side*22,z+20,37,24);
        mast(side*35,z+6,26);
        for(const dir of [-1,1]){
          taper(dir*34,z+6,5,12,d-9,deep);
          stroke(dir*34,z+6,dir*37,-16,lip,3);
          rect(dir*33,-32,2,12,lit);
        }
        if(hall==='apron'){
          base(0,-10,63,d,deep);
          ring(0,mid-6,24,17,0,light);
          for(const x of [-7,6])rect(x-1,mid-14,4,17,light);
          rect(-6,mid-8,12,4,light);
        } else {
          base(0,-10,54,d-12);
          for(let i=-20;i<=20;i+=5)rect(i,z+24,2,d-28,ink);
          for(let i=-21;i<20;i+=6)stroke(i,z+15,i+4,z+20,lit,3);
        }
        break;
      case 'keep': case 'cathedral': case 'ruin':
        for(const x of [-33,33])turret(x,-8,d+12+pick(13),hall==='cathedral');
        if(hall==='cathedral'){
          gable(0,z+13,24,34);
          propeller(0,z+18,15,8);
        }
        if(hall==='ruin') {
          for(let j=-2;j<=2;j++){
            const h=8+pick(27);
            stone(j*13-6,z-h,13,h+6);
            stroke(j*13-3,z-h-1,j*13+1,z+8,ink,2);
          }
          vines(-34,z-6,9);vines(11,z,10);
        }
        break;
      case 'stairs':
        for(let i=0;i<4;i++)base(0,-9-i*13,91-14*i,d-30);
        steps(0,z,9,Math.floor(d/3)); mast(0,z,16,true);
        break;
      case 'ship':
        water(0,mid,46,21);
        if(metal) {
          for(const x of [-25,25])tube(x,-19,10,d+12);
          taper(0,z-28,2,28,d,lip);crystal(0,mid,10,37);
          propeller(0,-27,14);
        } else {
          sail(-18,-31,d); sail(14,-31,d-9);
          taper(0,-35,44,25,22,deep);
          rect(-41,-35,82,3,lip); windows(-33,-30,10,1);
        }
        break;
      case 'market': case 'cafe': case 'counter':
        if(!metal&&!urban)gable(0,z+13,48,31);
        for(const x of [-30,0,30]) {
          base(x,-9,29,d-11);
          windows(x-11,z+31,3,2);
          awning(x-12,z+19,24);
          if(hall==='market')for(let i=0;i<7;i++)disc(x+pick(19)-9,-21-pick(6),2,2,pick(2)?lit:accent);
          if(hall==='cafe')disc(x,-25,10,5,accent);
        }
        break;
      case 'archive':
        gable(0,z+7,46,26,deep);
        for(let row=0;row<Math.floor((d-7)/11);row++){
          const y=z+12+row*11;
          rect(-39,y,78,11,ink);
          for(let i=-38;i<=36;i+=3)rect(i,y+2+pick(3),2,7,[lip,lit,accent,wall][pick(4)]);
        }
        for(const x of [-40,40])tube(x,-10,5,d+4);
        break;
      case 'arena': case 'field':
        mast(-38,z+1,23,true);mast(27,z+1,23,true);
        for(let i=0;i<5;i++)disc(0,mid-7,46-i*3,Math.floor(d*.47)-i*2,i%2?lip:deep);
        base(0,mid+4,58,25,hall==='arena'?wall:'#4b884b');
        ring(0,mid-10,7,7,0,light);
        rect(-1,mid-19,2,17,light);
        break;
      case 'flooded': case 'garden':
        if(hall==='flooded') {
          for(let i=0;i<4;i++)tube(i*20-30,z+17,10,23+pick(26));
          water(0,mid-3,46,Math.floor(d*.44));
        } else {
          for(const x of [-28,0,28])foliage(x,z,16,'#3f8850','#9ecd68');
          for(const x of [-30,30])pine(x,-18,15,45);
          water(0,mid-4,19,14);
        }
        break;
      case 'theatre': case 'screen': case 'network':
        base(0,-17,86,d+4,ink);
        for(let i=0;i<18;i++){
          const x=-35+4*i;
          if(hall==='theatre'){
            rect(x,z+3,4,11+Math.abs(i-9)*2,accent);
            if(i<3||i>14)rect(x,z+3,3,d-15,accent);
          } else if(hall==='network'){
            for(let j=0;j<d-14;j+=4) if(pick(3))dash(x,z+2+j,2,pick(4)?'#2eac73':lit);
          } else rect(x,-23-pick(d-16),3,6,pick(2)?accent:lit);
        }
        if(hall==='screen')ring(0,mid,22,17,0,lit);
        break;
      case 'specimen': case 'lens':
        if(hall==='lens'){
          disc(0,z+10,30,30,ink);
          for(let i=0;i<5;i++)disc(0,z+10,28-i*5,28-i*5,[lip,deep,lit,wall,ink][i]);
          disc(-7,z+1,5,5,light);
        } else for(const x of [-28,0,28]){
          tube(x,-14,12,d+13);
          rect(x-10,z+3,20,d-15,glass);
          crystal(x,-27,8,24);
          for(let i=0;i<9;i++)disc(x-8+pick(15),z+5+pick(d-22),1,1,light);
        }
        break;
      case 'station': case 'tunnel': case 'transit':
        for(const x of [-25,25]){
          arch(x,-15,16,d-24);
          for(const j of [-6,6])stroke(x+j,-36,x+j*2,-8,lip,2);
          if(hall!=='tunnel'){
            base(x,-17,26,34,accent);
            windows(x-10,-44,2,1,11,glass);
            for(const dir of [-1,1])disc(x+dir*7,-25,2,2,lit);
          }
        }
        if(hall==='station')dial(0,z,10,2,0);
        break;
      case 'inn':
        if(urban||metal){
          mast(-28,z,26);
          ribs(17,z+5,34,21);
        }else gable(0,z+7,46,30);
        awning(-42,-33,84); arch(0,-11,8,12);
        for(const x of [-33,33])rect(x,-31,2,22,lip);
    }
    relief(-Math.min(d-3,43));
    const short=signName();
    if(short)label(0,-13,Math.min(90,Math.max(46,short.length*6+6)),15,short.toUpperCase());
    else steps(0,-15,20,4);
  }
  function alley() {
    const variant=(bay+index)%4;
    const sign=(index%2?-1:1)*side;
    function planter(x,y,size) {
      if(shore)palms(x,y,size+12);
      else if(cold||biome==='desert')crystal(x,y,10,size);
      else if(biome==='forest'||biome==='highland'||biome==='meadow')pine(x,y,15,size);
      else {
        rect(x-3,y-size/2,6,size/2,'#674436');
        foliage(x,y-size*.5,16,urban||metal?'#3e7954':wall,'#93b755',lit);
      }
    }
    function crate(x,y) {
      base(x,y,24,24,deep);
      for(const dir of [-1,1])stroke(x-9,y-12-dir*8,x+8,y-12+dir*8,lip,2);
      rect(x-10,y-21,20,2,accent);
    }
    function neon(x,y) {
      for(let j=0;j<3;j++){
        rect(x+j*6,y,4,8+j*4,ink);
        rect(x+j*6+1,y+1,2,6+j*4,j===1?accent:lit);
      }
    }
    switch(group) {
      case 'garden':
        if(palette==='UNSC') {
          for(const dir of [-1,1]) {
            pine(dir*29,mid+11,16,42+pick(24));
            crystal(dir*8,-13,7,28+pick(12),glass);
            rect(dir*33,-16,3,7,lit);
          }
          break;
        }
        if(palette==='rain') {
          water(0,mid,44,Math.floor(d*.38));
          for(let j=-1;j<=1;j++)tube(j*23,-21,10,23+pick(32));
          break;
        }
        if(!variant||shore||sacred)water(0,mid,39,Math.floor(d*.35));
        else if(palette==='UNSC'||metal)ribs(0,mid+16,73,36);
        for(let i=0;i<4;i++){
          const x=(i%2?24:-24)+pick(8)-4;
          const y=i<2?mid:-10;
          if(i===2&&variant===0)continue;
          if(sacred&&variant===2)tube(x,y,10,pick(24)+20);
          else planter(x,y,pick(26)+30);
        }
        if(variant===1)for(let i=0;i<14;i++)disc(pick(40)-20,-7-pick(11),2,2,i%3?accent:lit);
        break;
      case 'courtyard':
        if(variant===0||shore){
          water(0,mid,42,Math.floor(d*.41));
          tube(0,mid+6,10,28);
          water(0,mid-22,17,7);
          for(const dir of [-1,1])stroke(dir*11,mid-22,dir*22,mid+4,glass,2);
        } else if(metal||urban) {
          ribs(-14*sign,-9,53,d-13);
          if(variant===1)propeller(-14*sign,mid-1,17);
          else if(variant===2)crate(-14*sign,-13);
          else neon(-14*sign-7,mid-7);
          tube(25*sign,-12,12,d);
        } else if(cold||sacred){
          for(let j=-1;j<=1;j++){
            const h=d+12-Math.abs(j)*22;
            if(cold)crystal(j*22,-12,11,h);
            else tube(j*22,-12,8,h);
          }
        } else {
          planter(20*sign,-20,45);
          base(-16*sign,-11,48,20);
          steps(-16*sign,-27,15,4);
        }
        break;
      case 'bastion':
        if(palette==='UNSC') {
          for(const dir of [-1,1]) {
            ribs(dir*31,-8,26,d+26);
            rect(dir*31-3,-d-11,6,d-9,deep);
            rect(dir*31-1,-d-9,3,26,lit);
          }
          mast(-32,-d-32,21);base(0,-12,45,d,wall);
          for(let j=0;j<3;j++)taper(0,-d+3+j*9,13,9,6,lip);
          label(0,-24,32,14,'0'+(index+1));
        } else if(palette==='rain'||spire==='chimney'||spire==='pipes'){
          for(let i=0;i<5;i++)tube(i*17-34,-13,9,d+pick(28));
          for(let i=0;i<3;i++)base(i*13-14,-12-13*i,55,14);
        } else if(urban||metal) {
          stacked(-16*sign,-9,56,d+31);
          stacked(24*sign,-8,36,d+5);
          mast(-24*sign,-d-38,17);
          if(variant===0)propeller(24*sign,mid-8,13);
          if(variant===1)dial(-16*sign,-d-12,14,1.4,0);
          if(variant===2)ribs(0,-9,53,28);
          if(variant===3)neon(-16*sign-8,-d-18);
          if(palette==='raccoon') {
            for(let i=0;i<5;i++){
              const y=-d-15+i*11;
              rect(-34,y,34,2,lip);
              stroke(-32,y,-4,y+11,ink,3);
            }
            awning(-40,-31,48);
          }
        } else if(nature||cold) {
          for(const x of [-23,21])planter(x,mid,68);
          turret(0,-8,d+5,biome!=='highland');
          if(cold)crystal(-26,-13,13,d-12);
          else vines(-15,-d+6,8);
        } else {
          stone(-42,-d,84,d-8);
          for(const x of [-30,30])turret(x,-9,d+pick(19),variant%2===0);
          arch(0,-9,12,d-21);
          if(palette==='hidden'||biome==='shrine')gable(0,-d,48,27,deep);
          else mast(-7,-d+3,28,true);
        }
        break;
      case 'market':
        if(metal){
          ribs(0,-10,86,d+4);
          stacked(0,-30,73,d-19);
        }else {
          base(0,-8,88,d+2);
          windows(-32,-d+4,8,Math.floor((d-18)/7),8);
        }
        if(metal||urban&&variant%2===1){
          const signText=signName();
          if(signText&&signText.length<=12)label(0,-d+12,69,18,signText.toUpperCase());
          else {
            for(let j=0;j<3;j++){
              const x=j*22-22;
              base(x,-d+19,22,18,deep);
              if(j===variant%3)crystal(x,-d+15,4,11);
              else ring(x,-d+10,5,4,j-1,lit);
            }
          }
          neon(-34,-d+28); neon(20,-d+28);
        } else {
          if(sacred||nature)gable(0,-d+8,46,22);
          awning(-42,-d+5,84);
          for(const x of [-38,38])rect(x,-d+16,3,d-22,lip);
        }
        base(0,-7,84,17);
        for(let j=-2;j<=2;j++){
          const x=j*14;
          if(metal||variant===0)tube(x,-19,5,7+pick(14),lit);
          else if(variant===1)crystal(x,-20,6,12+pick(11));
          else if(variant===2)foliage(x,-24,8,'#458455','#83d085');
          else for(let i=0;i<5;i++)disc(x+pick(10)-4,-22-pick(7),3,3,i%2?lit:accent);
        }
        break;
      case 'wharf':
        if(shore||palette==='rain'||hall==='flooded'||nature) {
          water(0,mid,46,Math.floor(d*.46));
          for(let i=0;i<d-12;i+=6) {
            rect(sign*24-17,-d+6+i,34,5,wall);
            dash(sign*24-17,-d+6+i,34,lip);
          }
          for(const y of [-12,-d+18])tube(sign*38,y,5,14);
          if(palette==='rain')tube(-20*sign,-15,14,d+8);
          else if(variant%2)sail(-17*sign,mid+9,43);
          else planter(-20*sign,mid+14,43);
          taper(-17*sign,mid+4,23,16,11,wall);
          crate(23*sign,-12);
        } else if(urban||hall==='transit'||hall==='station'){
          for(const x of [-36,34])rect(x,-d+4,3,d-9,lit);
          base(0,-9,48,d,accent);
          ribs(0,-21,37,d-25);
          windows(-16,-25,3,1,11,glass);
          for(const x of [-15,15])disc(x,-16,3,2,light);
          if(palette==='raccoon'){
            rect(-12,-34,11,6,'#eb4840');rect(1,-34,11,6,'#389cef');
            for(let i=0;i<3;i++)stroke(-11,-d+13+i*5,13,-d+18+i*5,ink,2);
          }
        } else {
          for(const x of [-29,0,29]){
            if(metal)ribs(x,-9,28,d-8);
            else for(let i=-d+29;i<-1;i+=24)crate(x,i);
          }
          if(metal)propeller(0,mid-6,14);
          else mast(-4,-d+15,28,true);
        }
        break;
      case 'workshop':
        if(metal||urban){
          ribs(0,-8,86,d);
          if(variant===1||palette==='rain')for(const x of [-27,0,27])tube(x,-12,12,d+pick(21));
          else if(variant%2)stacked(0,-11,48,d+12);
          else {
            for(const x of [-21,21])propeller(x,mid-7,15,5+variant);
            mast(sign*28,-d+6,32);
          }
          if(palette==='raccoon')label(0,-17,64,15,'GARAGE');
          else if(palette==='UNSC')label(0,-17,64,15,'BAY 0'+(index+1));
          else windows(-30,-20,8,1,8);
        } else {
          tube(sign*26,-d+23,8,42);
          base(0,-8,85,d);
          windows(-33,-d+11,7,3,10);
          gable(0,-d+15,46,28);
          if(variant===0||spire==='mill')propeller(18,mid-3,18,8);
          else arch(13,-9,10,24);
          if(nature||shore)planter(-24,-9,38);
          else crate(-22,-9);
        }
    }
  }
  if(group==='spire') east();
  else if(group==='hall') south();
  else alley();
}

/** Cache the pixel layer for the active district, including its language. */
export function drawOuterLandmark(ctx,district,landmark,time,{player,reducedMotion=false}={}) {
  const {id,x,y,w,h}=landmark;
  if (!id.startsWith('outer-'))return;
  const [,group,part]=id.split('-');
  const d=Math.min(106,Math.max(51,Math.round(h/Math.min(2.4,w/100))));
  const sx=w/100,sy=h/d;
  const top=d+roof;
  const width=100+margin*2;
  const key=district.universe+'|'+district.place?.biome+'|'+district.place?.name;
  let bank=cache.get(ctx);
  if(!bank||bank.key!==key){
    bank={key,images:new Map()};
    cache.set(ctx,bank);
  }
  const slot=id+'|'+d;
  let image=bank.images.get(slot);
  const render=c=>drawBlock(c,district,group,Number(part)||0,d);
  if(!image){
    image=ctx.canvas?.ownerDocument?.createElement('canvas');
    if(image){
      image.width=width;
      image.height=top+margin;
      const art=image.getContext('2d');
      if(art){
        art.translate(width/2,top);
        render(art);
        bank.images.set(slot,image);
      }else image=null;
    }
  }
  ctx.save();
  ctx.translate(x,y+MOSAIC_PERSON_FOOT_OFFSET+h/2);
  if(player&&Math.abs(player.x-x)<w/2+18&&player.y<y+h/2&&player.y>y-h/2-(group==='spire'?roof:45)*sy)ctx.globalAlpha*=.43;
  ctx.scale(sx,sy);
  if(image){
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(image,-width/2,-top);
  } else render(ctx);
  if(group==='hall' || group==='spire'){
    ctx.fillStyle=(!reducedMotion&&Math.sin(time*2)>.4)?light:'#e6bc76';
    for(const dir of [-1,1])ctx.fillRect(dir*43-1,-5,2,2);
  }
  ctx.restore();
}
