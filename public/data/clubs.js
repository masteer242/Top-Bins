// Club codes used by the player table, with display names and aliases.
// A "Name a player who has played for X" prompt is made for each club here.
export const CLUBS = {
  // England
  ARS: "Arsenal", AVL: "Aston Villa|Villa", CHE: "Chelsea", EVE: "Everton", LIV: "Liverpool",
  MCI: "Manchester City|Man City", MUN: "Manchester United|Man United|Man Utd", NEW: "Newcastle United|Newcastle",
  TOT: "Tottenham Hotspur|Tottenham|Spurs", WHU: "West Ham United|West Ham", LEE: "Leeds United|Leeds",
  LEI: "Leicester City|Leicester", SOU: "Southampton", BLB: "Blackburn Rovers|Blackburn", FUL: "Fulham",
  CRY: "Crystal Palace|Palace", BHA: "Brighton", WOL: "Wolves|Wolverhampton Wanderers", NFO: "Nottingham Forest|Forest",
  BOU: "Bournemouth", BRE: "Brentford", SUN: "Sunderland", MID: "Middlesbrough", STK: "Stoke City|Stoke",
  WBA: "West Brom|West Bromwich Albion", NOR: "Norwich City|Norwich", WAT: "Watford", BOL: "Bolton Wanderers|Bolton",
  POM: "Portsmouth", QPR: "QPR|Queens Park Rangers", BIR: "Birmingham City|Birmingham", IPS: "Ipswich Town|Ipswich",
  // Scotland
  CEL: "Celtic", RAN: "Rangers",
  // Spain
  RMA: "Real Madrid", BAR: "Barcelona|Barca", ATM: "Atletico Madrid|Atletico", SEV: "Sevilla", VAL: "Valencia",
  VIL: "Villarreal", BET: "Real Betis|Betis", RSO: "Real Sociedad", ATH: "Athletic Bilbao|Athletic Club",
  // Germany
  BAY: "Bayern Munich|Bayern", BVB: "Borussia Dortmund|Dortmund", LEV: "Bayer Leverkusen|Leverkusen",
  RBL: "RB Leipzig|Leipzig", S04: "Schalke 04|Schalke", WOB: "Wolfsburg", SVW: "Werder Bremen|Bremen",
  HSV: "Hamburg|Hamburger SV", BMG: "Borussia Monchengladbach|Gladbach", SGE: "Eintracht Frankfurt|Frankfurt",
  // Italy
  JUV: "Juventus|Juve", INT: "Inter Milan|Inter", MIL: "AC Milan|Milan", NAP: "Napoli", ROM: "Roma|AS Roma",
  LAZ: "Lazio", FIO: "Fiorentina", ATA: "Atalanta", PAR: "Parma",
  // France
  PSG: "Paris Saint-Germain|PSG", OM: "Marseille|Olympique de Marseille", OL: "Lyon|Olympique Lyonnais",
  ASM: "Monaco|AS Monaco", LIL: "Lille",
  // Netherlands, Portugal, Turkey, others in Europe
  AJA: "Ajax", PSV: "PSV Eindhoven|PSV", FEY: "Feyenoord", BEN: "Benfica", FCP: "Porto|FC Porto",
  SCP: "Sporting CP|Sporting Lisbon|Sporting", GAL: "Galatasaray", FEN: "Fenerbahce", BES: "Besiktas",
  SHA: "Shakhtar Donetsk|Shakhtar", RBS: "Red Bull Salzburg|Salzburg", ZEN: "Zenit|Zenit St Petersburg",
  // Americas
  MIA: "Inter Miami", LAG: "LA Galaxy|Los Angeles Galaxy", NYR: "New York Red Bulls|Red Bulls",
  SAN: "Santos", FLA: "Flamengo", BOC: "Boca Juniors|Boca", RIV: "River Plate|River",
  // Saudi Arabia
  NAS: "Al-Nassr|Al Nassr", HIL: "Al-Hilal|Al Hilal", ITT: "Al-Ittihad|Al Ittihad",
};

// Nationality codes -> how the prompt describes them.
export const NATIONS = {
  ENG: "English", SCO: "Scottish", WAL: "Welsh", NIR: "Northern Irish", IRL: "Irish", FRA: "French",
  ESP: "Spanish", GER: "German", ITA: "Italian", POR: "Portuguese", NED: "Dutch", BEL: "Belgian",
  BRA: "Brazilian", ARG: "Argentine", URU: "Uruguayan", COL: "Colombian", CHI: "Chilean", MEX: "Mexican",
  USA: "American", CAN: "Canadian", NOR: "Norwegian", SWE: "Swedish", DEN: "Danish", POL: "Polish",
  CRO: "Croatian", SRB: "Serbian", SUI: "Swiss", AUT: "Austrian", CZE: "Czech", TUR: "Turkish",
  GRE: "Greek", UKR: "Ukrainian", RUS: "Russian", NGA: "Nigerian", GHA: "Ghanaian", SEN: "Senegalese",
  CIV: "Ivorian", CMR: "Cameroonian", EGY: "Egyptian", MAR: "Moroccan", ALG: "Algerian", JPN: "Japanese",
  KOR: "South Korean", AUS: "Australian", GAB: "Gabonese", TOG: "Togolese", MLI: "Malian", GUI: "Guinean",
  BIH: "Bosnian", SVK: "Slovak", GEO: "Georgian", HUN: "Hungarian", ISL: "Icelandic", ECU: "Ecuadorian",
  PAR: "Paraguayan", CRC: "Costa Rican", JAM: "Jamaican", LBR: "Liberian", FIN: "Finnish", BUL: "Bulgarian",
  ROU: "Romanian", SVN: "Slovenian", ARM: "Armenian", ALB: "Albanian", KOS: "Kosovan", TRI: "Trinidadian", ZIM: "Zimbabwean",
};

export const POSITIONS = { GK: "goalkeeper", DF: "defender", MF: "midfielder", FW: "forward or striker" };
