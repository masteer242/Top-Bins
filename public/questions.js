// Top Bins question bank.
// Each answer is "Display name|popularity|alias|alias..."
// Popularity is the starting guess of how well known an answer is, one level per tier:
// 5 Tap-in (everyone says it), 4 Header, 3 Volley, 2 Screamer, 1 Bicycle Kick, 0 Top Bins (almost nobody).
// Once enough people have played, real crowd counts take over from these guesses.

import { PLAYERS } from "./data/players.js";
import { CLUBS, NATIONS, POSITIONS } from "./data/clubs.js";
import { LISTS } from "./data/lists.js";
import { LISTS2, ENGLISH_LEAGUE_CLUBS } from "./data/lists2.js";

const BASE = [
  // ---------- Closed lists: only so many right answers exist ----------
  {
    id: "wc-winners",
    q: "Name a country that has won the men's World Cup",
    answers: [
      "Brazil|5", "Argentina|5", "France|5", "Germany|5|West Germany", "Spain|5",
      "Italy|4", "England|4", "Uruguay|1",
    ],
  },
  {
    id: "euro-winners",
    q: "Name a country that has won the men's European Championship",
    answers: [
      "Spain|5", "Portugal|5", "Italy|5", "Germany|4|West Germany", "France|4",
      "Greece|3", "Netherlands|3|Holland", "Denmark|2", "Soviet Union|0|USSR", "Czechoslovakia|0",
    ],
  },
  {
    id: "copa-winners",
    q: "Name a country that has won the Copa América",
    answers: [
      "Argentina|5", "Brazil|5", "Uruguay|4", "Chile|3", "Colombia|1", "Paraguay|0", "Peru|0", "Bolivia|0",
    ],
  },
  {
    id: "wc-hosts",
    q: "Name a country that has hosted (or co-hosted) a men's World Cup",
    answers: [
      "Qatar|5", "USA|5|United States|America|United States of America", "Russia|5", "Brazil|5",
      "Germany|4|West Germany", "South Africa|4", "Mexico|4", "Canada|4", "France|3", "England|3",
      "Japan|3", "South Korea|3|Korea", "Italy|2", "Spain|2", "Argentina|2", "Uruguay|2",
      "Switzerland|0", "Sweden|0", "Chile|0",
    ],
  },
  {
    id: "wc-final-venues",
    q: "Name a stadium that has hosted a men's World Cup final",
    answers: [
      "Wembley|5|Wembley Stadium|Old Wembley", "Maracana|4|Estadio do Maracana", "Lusail Stadium|4|Lusail|Lusail Iconic Stadium",
      "MetLife Stadium|4|MetLife|New York New Jersey Stadium", "Luzhniki|3|Luzhniki Stadium", "Estadio Azteca|3|Azteca",
      "Stade de France|3", "Soccer City|2|FNB Stadium", "Olympiastadion Berlin|2|Berlin Olympic Stadium|Olympiastadion",
      "Rose Bowl|2", "Santiago Bernabeu|2|Bernabeu", "Stadio Olimpico|2|Olimpico",
      "International Stadium Yokohama|1|Yokohama|Nissan Stadium", "Estadio Monumental|1|Monumental|El Monumental",
      "Olympiastadion Munich|1|Munich Olympic Stadium", "Estadio Centenario|1|Centenario",
      "Rasunda|0|Rasunda Stadium", "Wankdorf|0|Wankdorf Stadium", "Estadio Nacional|0|Estadio Nacional de Chile",
      "Stade Olympique de Colombes|0|Colombes", "Stadio Nazionale PNF|0|Stadio Nazionale",
    ],
  },
  {
    id: "pl-winners",
    q: "Name a club that has won the Premier League",
    answers: [
      "Manchester United|5|Man United|Man Utd|United", "Manchester City|5|Man City|City",
      "Arsenal|5", "Chelsea|5", "Liverpool|5", "Leicester City|3|Leicester", "Blackburn Rovers|1|Blackburn",
    ],
  },
  {
    id: "ucl-winners",
    q: "Name a club that has won the European Cup / Champions League",
    answers: [
      "Real Madrid|5", "Barcelona|5|Barca|FC Barcelona", "Bayern Munich|5|Bayern|FC Bayern|Bayern Munchen",
      "Liverpool|5", "Manchester United|5|Man United|Man Utd", "Chelsea|5", "AC Milan|4|Milan",
      "Manchester City|4|Man City", "Paris Saint-Germain|4|PSG|Paris", "Inter Milan|3|Inter|Internazionale",
      "Juventus|3|Juve", "Ajax|3", "Porto|2|FC Porto", "Nottingham Forest|2|Forest", "Borussia Dortmund|2|Dortmund|BVB",
      "Benfica|1", "Celtic|1", "Marseille|1|Olympique de Marseille|OM", "Aston Villa|1|Villa",
      "Hamburg|0|Hamburger SV|HSV", "Steaua Bucharest|0|Steaua|FCSB", "Feyenoord|0", "PSV Eindhoven|0|PSV",
      "Red Star Belgrade|0|Red Star|Crvena Zvezda",
    ],
  },
  {
    id: "laliga-champs",
    q: "Name a club that has won La Liga",
    answers: [
      "Real Madrid|5", "Barcelona|5|Barca|FC Barcelona", "Atletico Madrid|4|Atletico|Atleti",
      "Valencia|2", "Athletic Bilbao|2|Athletic Club|Athletic", "Deportivo La Coruna|2|Deportivo|Depor",
      "Sevilla|1", "Real Sociedad|0|Sociedad", "Real Betis|0|Betis",
    ],
  },
  {
    id: "bundesliga-champs",
    q: "Name a club that has won the Bundesliga",
    answers: [
      "Bayern Munich|5|Bayern|FC Bayern|Bayern Munchen", "Borussia Dortmund|5|Dortmund|BVB",
      "Bayer Leverkusen|4|Leverkusen", "VfL Wolfsburg|2|Wolfsburg", "VfB Stuttgart|2|Stuttgart",
      "Werder Bremen|2|Bremen|Werder", "Hamburg|2|Hamburger SV|HSV", "Borussia Monchengladbach|2|Gladbach|Monchengladbach",
      "Kaiserslautern|1|1. FC Kaiserslautern", "1. FC Koln|0|Koln|Cologne|FC Koln", "1860 Munich|0|TSV 1860|1860 Munchen",
      "1. FC Nurnberg|0|Nurnberg|Nuremberg", "Eintracht Braunschweig|0|Braunschweig",
    ],
  },
  {
    id: "seriea-champs",
    q: "Name a club that has won the Italian league title (Serie A / Scudetto)",
    answers: [
      "Juventus|5|Juve", "Inter Milan|5|Inter|Internazionale", "AC Milan|5|Milan", "Napoli|5",
      "Roma|3|AS Roma", "Lazio|2", "Fiorentina|1", "Torino|1", "Bologna|1", "Sampdoria|1",
      "Genoa|0", "Cagliari|0", "Hellas Verona|0|Verona", "Pro Vercelli|0", "Casale|0", "Novese|0",
    ],
  },
  {
    id: "ligue1-champs",
    q: "Name a club that has won the French league title (Ligue 1)",
    answers: [
      "Paris Saint-Germain|5|PSG|Paris", "Marseille|4|Olympique de Marseille|OM", "Lyon|4|Olympique Lyonnais|OL",
      "Monaco|4|AS Monaco", "Lille|3|LOSC", "Saint-Etienne|2|St Etienne|ASSE", "Bordeaux|2|Girondins de Bordeaux",
      "Nantes|2", "Montpellier|1", "Lens|1|RC Lens", "Reims|1|Stade de Reims", "Auxerre|1",
      "Nice|0|OGC Nice", "Sochaux|0", "Strasbourg|0", "Sete|0", "Roubaix-Tourcoing|0|CO Roubaix-Tourcoing",
      "Racing Club de Paris|0|Racing Paris|RC Paris", "Olympique Lillois|0",
    ],
  },
  // ---------- Clubs ----------
  {
    id: "london-clubs",
    q: "Name a football club based in London (any level)",
    answers: [
      "Arsenal|5", "Chelsea|5", "Tottenham Hotspur|5|Tottenham|Spurs", "West Ham United|4|West Ham",
      "Crystal Palace|3|Palace", "Fulham|3", "Brentford|3", "Queens Park Rangers|2|QPR", "Millwall|2",
      "Charlton Athletic|2|Charlton", "AFC Wimbledon|1|Wimbledon", "Leyton Orient|1|Orient", "Barnet|1",
      "Sutton United|1|Sutton", "Bromley|1", "Dagenham & Redbridge|1|Dagenham|Dagenham and Redbridge",
      "Wealdstone|0", "Dulwich Hamlet|0", "Hendon|0", "Enfield Town|0|Enfield", "Hampton & Richmond Borough|0|Hampton and Richmond",
      "Welling United|0|Welling", "Kingstonian|0", "Hayes & Yeading|0|Hayes and Yeading", "Wingate & Finchley|0|Wingate and Finchley",
      "Harrow Borough|0", "Tooting & Mitcham|0|Tooting and Mitcham", "Corinthian-Casuals|0|Corinthian Casuals",
      "Carshalton Athletic|0|Carshalton", "Cray Wanderers|0", "Haringey Borough|0", "Hornchurch|0|AFC Hornchurch",
      "Clapton|0", "Uxbridge|0", "Wembley FC|0", "Fisher|0", "Croydon|0",
      "Romford|0", "Barking|0", "Waltham Forest|0", "Ilford|0", "Hanwell Town|0", "Southall|0",
      "Erith & Belvedere|0", "Sporting Bengal United|0", "Cockfosters|0", "Edgware & Kingsbury|0|Edgware",
      "Walthamstow|0", "Balham|0", "Beckenham Town|0",
    ],
  },
  {
    id: "german-clubs",
    q: "Name a German football club",
    answers: [
      "Bayern Munich|5|Bayern|FC Bayern|Bayern Munchen", "Borussia Dortmund|5|Dortmund|BVB",
      "Bayer Leverkusen|4|Leverkusen", "RB Leipzig|4|Leipzig", "Schalke 04|3|Schalke", "Eintracht Frankfurt|3|Frankfurt",
      "VfB Stuttgart|3|Stuttgart", "Hamburg|3|Hamburger SV|HSV", "Borussia Monchengladbach|3|Gladbach|Monchengladbach",
      "Werder Bremen|3|Bremen|Werder", "VfL Wolfsburg|3|Wolfsburg", "1. FC Koln|2|Koln|Cologne|FC Koln",
      "Union Berlin|2|1. FC Union Berlin", "Hertha Berlin|2|Hertha|Hertha BSC", "St. Pauli|2|St Pauli|FC St. Pauli",
      "SC Freiburg|2|Freiburg", "Hoffenheim|2|TSG Hoffenheim", "Mainz 05|2|Mainz", "FC Augsburg|2|Augsburg",
      "VfL Bochum|1|Bochum", "Heidenheim|1|1. FC Heidenheim", "Kaiserslautern|1|1. FC Kaiserslautern",
      "1. FC Nurnberg|1|Nurnberg|Nuremberg", "Hannover 96|1|Hannover", "Fortuna Dusseldorf|1|Dusseldorf",
      "Darmstadt 98|0|Darmstadt", "Holstein Kiel|0|Kiel", "Hansa Rostock|0|Rostock", "Dynamo Dresden|0|Dresden",
      "Karlsruher SC|0|Karlsruhe", "1860 Munich|0|TSV 1860|1860 Munchen", "Arminia Bielefeld|0|Bielefeld",
      "SC Paderborn|0|Paderborn", "Greuther Furth|0|Furth", "Eintracht Braunschweig|0|Braunschweig",
      "1. FC Magdeburg|0|Magdeburg", "Energie Cottbus|0|Cottbus", "MSV Duisburg|0|Duisburg", "FC Ingolstadt|0|Ingolstadt",
      "SV Elversberg|0|Elversberg", "SV Sandhausen|0|Sandhausen", "VfL Osnabruck|0|Osnabruck", "Preussen Munster|0|Munster",
      "Rot-Weiss Essen|0|RW Essen", "Alemannia Aachen|0|Aachen", "Jahn Regensburg|0|Regensburg", "SSV Ulm|0|Ulm",
      "Wehen Wiesbaden|0|Wiesbaden", "Erzgebirge Aue|0|Aue", "Hallescher FC|0|Halle", "Waldhof Mannheim|0|Mannheim",
      "1. FC Saarbrucken|0|Saarbrucken", "Kickers Offenbach|0|Offenbach", "Wuppertaler SV|0|Wuppertal",
      "Viktoria Koln|0", "Carl Zeiss Jena|0|Jena", "Rot-Weiss Oberhausen|0|Oberhausen", "Stuttgarter Kickers|0",
      "SpVgg Unterhaching|0|Unterhaching", "BFC Dynamo|0|Dynamo Berlin", "Lokomotive Leipzig|0|Lok Leipzig",
      "Chemie Leipzig|0", "VfB Lubeck|0|Lubeck", "KFC Uerdingen|0|Uerdingen", "SC Verl|0|Verl",
      "Wurzburger Kickers|0|Wurzburg", "FSV Frankfurt|0", "Tennis Borussia Berlin|0|TeBe", "Babelsberg|0|SV Babelsberg",
      "Schweinfurt|0|1. FC Schweinfurt", "Eintracht Trier|0|Trier", "Chemnitzer FC|0|Chemnitz",
    ],
  },
  {
    id: "spanish-clubs",
    q: "Name a Spanish football club",
    answers: [
      "Real Madrid|5", "Barcelona|5|Barca|FC Barcelona", "Atletico Madrid|5|Atletico|Atleti",
      "Sevilla|4", "Valencia|4", "Villarreal|3", "Real Betis|3|Betis", "Athletic Bilbao|3|Athletic Club|Athletic",
      "Real Sociedad|3|Sociedad", "Celta Vigo|2|Celta", "Espanyol|2", "Getafe|2", "Girona|2",
      "Mallorca|2|Real Mallorca|RCD Mallorca", "Rayo Vallecano|2|Rayo", "Deportivo La Coruna|2|Deportivo|Depor", "Malaga|2",
      "Osasuna|1", "Las Palmas|1|UD Las Palmas", "Alaves|1|Deportivo Alaves", "Cadiz|1", "Granada|1", "Levante|1",
      "Real Valladolid|1|Valladolid", "Real Zaragoza|1|Zaragoza", "Almeria|0", "Elche|0", "Leganes|0",
      "Racing Santander|0|Racing", "Sporting Gijon|0|Sporting", "Real Oviedo|0|Oviedo", "Eibar|0|SD Eibar",
      "Tenerife|0|CD Tenerife", "Cordoba|0", "Huesca|0|SD Huesca", "Albacete|0", "Burgos|0", "Mirandes|0|CD Mirandes",
      "Cartagena|0|FC Cartagena", "Ponferradina|0", "Numancia|0", "Recreativo Huelva|0|Recreativo|Recre",
      "Xerez|0", "Hercules|0", "Real Murcia|0|Murcia", "Salamanca|0|UD Salamanca", "Logrones|0",
      "Castellon|0|CD Castellon", "Lugo|0|CD Lugo", "FC Andorra|0|Andorra", "Racing Ferrol|0|Ferrol",
      "Eldense|0", "Real Union|0", "Gimnastic de Tarragona|0|Nastic", "Sabadell|0|CE Sabadell", "Extremadura|0",
      "Merida|0", "Compostela|0", "Atletico Baleares|0", "Leonesa|0|Cultural Leonesa", "Alcorcon|0",
      "Fuenlabrada|0", "Badajoz|0", "Ibiza|0|UD Ibiza", "Amorebieta|0",
    ],
  },
  {
    id: "italian-clubs",
    q: "Name an Italian football club",
    answers: [
      "Juventus|5|Juve", "AC Milan|5|Milan", "Inter Milan|5|Inter|Internazionale", "Napoli|4", "Roma|4|AS Roma",
      "Lazio|3", "Atalanta|3", "Fiorentina|3", "Torino|2", "Bologna|2", "Parma|2", "Sampdoria|2", "Udinese|2",
      "Genoa|2", "Como|2", "Cagliari|1", "Hellas Verona|1|Verona", "Lecce|1", "Empoli|1", "Sassuolo|1", "Monza|1",
      "Palermo|1", "Venezia|1", "Chievo|1|Chievo Verona", "Salernitana|0", "Frosinone|0", "Bari|0", "Cremonese|0",
      "Spezia|0", "Brescia|0", "Pisa|0", "Catania|0", "Livorno|0", "Perugia|0", "Reggina|0", "Ascoli|0",
      "Modena|0", "Cesena|0", "Pescara|0", "Ternana|0", "Cosenza|0", "Catanzaro|0", "Sudtirol|0",
      "Reggiana|0", "Lecco|0", "Avellino|0", "Triestina|0", "Padova|0", "Vicenza|0|LR Vicenza",
      "Foggia|0", "Messina|0", "Siena|0", "Piacenza|0", "Novara|0", "Alessandria|0", "Carpi|0", "Crotone|0",
      "Benevento|0", "Juve Stabia|0", "Cittadella|0", "Pordenone|0", "Virtus Entella|0|Entella", "Ancona|0",
      "Arezzo|0", "Lucchese|0", "Treviso|0", "Pro Vercelli|0", "Mantova|0", "Casertana|0", "Taranto|0",
    ],
  },
  {
    id: "spurs-managers",
    q: "Name someone who has managed Tottenham Hotspur (permanent or caretaker)",
    answers: [
      "Mauricio Pochettino|5|Pochettino|Poch", "Jose Mourinho|4|Mourinho", "Antonio Conte|4|Conte",
      "Ange Postecoglou|4|Postecoglou|Ange", "Harry Redknapp|4|Redknapp", "Thomas Frank|3|Frank",
      "Roberto De Zerbi|3|De Zerbi", "Nuno Espirito Santo|3|Nuno", "Igor Tudor|2|Tudor",
      "Andre Villas-Boas|2|Villas-Boas|AVB", "Tim Sherwood|2|Sherwood", "Martin Jol|2|Jol", "Juande Ramos|2|Ramos",
      "Glenn Hoddle|2|Hoddle", "Ryan Mason|2|Mason", "Bill Nicholson|2|Nicholson", "George Graham|1|Graham",
      "Christian Gross|1|Gross", "Ossie Ardiles|1|Ardiles", "Terry Venables|1|Venables", "Gerry Francis|0|Francis",
      "David Pleat|0|Pleat", "Peter Shreeves|0|Shreeves", "Keith Burkinshaw|0|Burkinshaw", "Jacques Santini|0|Santini",
      "Cristian Stellini|0|Stellini", "Arthur Rowe|0|Rowe", "Terry Neill|0|Neill", "Doug Livermore|0|Livermore",
      "Ray Clemence|0|Clemence", "Jimmy Anderson|0", "Joe Hulme|0|Hulme", "Arthur Turner|0", "Peter McWilliam|0|McWilliam",
      "Jack Tresadern|0|Tresadern", "Percy Smith|0", "Billy Minter|0|Minter", "John Cameron|0", "Fred Kirkham|0|Kirkham",
    ],
  },
  // ---------- Nicknames and rivalries ----------
  {
    id: "national-nicknames",
    q: "Name a national team's nickname",
    answers: [
      "Three Lions|5", "Les Bleus|4", "La Roja|4|La Furia Roja", "Selecao|3|A Selecao|Canarinha", "Azzurri|3|Gli Azzurri",
      "La Albiceleste|3|Albiceleste", "Die Mannschaft|3|Mannschaft", "Oranje|3|Clockwork Orange",
      "Red Devils|2|Les Diables Rouges|Rode Duivels", "Socceroos|2", "Super Eagles|2", "Atlas Lions|2|Les Lions de l'Atlas",
      "Samurai Blue|2", "El Tri|2", "USMNT|2|Stars and Stripes|The Yanks", "Bafana Bafana|2",
      "Black Stars|1", "Indomitable Lions|1", "Pharaohs|1", "Vatreni|1|Blazers|The Blazers", "Dragons|1|The Dragons|Y Dreigiau",
      "Danish Dynamite|1", "Reggae Boyz|1", "Boys in Green|1", "La Celeste|1|Celeste|Charruas", "Elephants|1|Les Elephants",
      "Lions of Teranga|0|Teranga Lions", "Eagles of Carthage|0", "Desert Foxes|0|Les Fennecs|Fennecs",
      "Chipolopolo|0", "Taegeuk Warriors|0", "All Whites|0", "Selecao das Quinas|0", "Blagult|0|Blue-Yellow",
      "Leopards|0", "La Tri|0|La Tricolor", "Los Cafeteros|0|Cafeteros", "Team Melli|0", "Green Falcons|0",
      "Los Ticos|0|Ticos|La Sele", "Los Catrachos|0|Catrachos", "La Vinotinto|0|Vinotinto", "La Verde|0",
      "La Albirroja|0|Albirroja", "La Blanquirroja|0|Blanquirroja", "Soca Warriors|0", "Les Grenadiers|0",
      "Los Canaleros|0|Canaleros", "Les Aigles|0|Eagles of Mali", "Stallions|0|Les Etalons", "Squirrels|0|Cheetahs",
      "Flames|0", "Warriors|0", "Harambee Stars|0", "Cranes|0", "Taifa Stars|0", "Amavubi|0", "Mambas|0",
      "Palancas Negras|0|Sable Antelopes", "Barea|0", "Blue Sharks|0|Tubaroes Azuis", "Syli Nationale|0",
      "Panthers|0", "Nzalang|0|Nzalang Nacional", "Lone Star|0", "Leone Stars|0", "Scorpions|0", "Chollima|0",
      "War Elephants|0", "Harimau Malaya|0", "Garuda|0", "Lions of Mesopotamia|0|Lions of the Two Rivers",
      "Al-Annabi|0|Annabi|The Maroons", "Blue Tigers|0", "White Wolves|0", "Azkals|0", "Nati|0|Schweizer Nati",
      "Ay-Yildizlilar|0|Crescent-Stars|Crescent Stars", "Orlovi|0|The Eagles|White Eagles", "Biało-czerwoni|0|White and Reds",
      "Mighty Magyars|0|Magical Magyars", "Tricolorii|0", "Strakarnir okkar|0|Our Boys", "Piratiko|0|Ethniki",
      "Das Team|0", "Les Rouges|0|CanMNT",
    ],
  },
  {
    id: "english-nicknames",
    q: "Name the nickname of a club that has played in the Premier League or Football League",
    answers: [
      "Gunners|5|The Gunners", "Red Devils|5|The Red Devils", "Spurs|4|Lilywhites", "Toffees|4|Toffeemen",
      "Hammers|4|Irons", "Magpies|4|The Magpies", "Foxes|4|The Foxes", "Reds|4|The Reds", "Blues|4|The Blues|Pensioners",
      "Citizens|3|Cityzens|Sky Blues", "Villans|3|The Villa", "Seagulls|3|Albion", "Wolves|3", "Saints|3|The Saints",
      "Canaries|3", "Bees|3|The Bees", "Cherries|3", "Eagles|3|Glaziers", "Black Cats|3", "Toon|3|Toon Army",
      "Owls|2", "Blades|2", "Hornets|2", "Baggies|2|Throstles", "Potters|2", "Tractor Boys|2", "Clarets|2",
      "Rams|2", "Terriers|2", "Tigers|2", "Lions|2", "Pompey|2", "Boro|2|Smoggies", "Royals|2",
      "Hatters|2", "Cottagers|2", "Swans|2|Jacks", "Peacocks|1|Whites", "Robins|1", "Bluebirds|1", "Red Dragons|1",
      "Tricky Trees|1|Forest", "Addicks|1", "Trotters|1|Wanderers", "Latics|1", "Seasiders|1|Tangerines",
      "Hoops|1|R's", "Posh|1", "Tykes|1", "Millers|1", "Rovers|0", "Shrimpers|0", "Pirates|0|Gas|Gasheads",
      "Gills|0", "Cobblers|0", "Valiants|0", "Mariners|0", "Grecians|0", "Pilgrims|0|Argyle", "Quakers|0",
      "Shrews|0|Salop", "Cod Army|0", "Imps|0", "Dons|0|Wombles", "Stags|0", "U's|0|Us", "O's|0|Os",
      "Bantams|0", "Brewers|0", "Cumbrians|0", "Spireites|0", "Monkey Hangers|0|Pools", "Iron|0",
      "Dale|0", "Shakers|0", "Shaymen|0", "Gulls|0", "Glovers|0", "Minstermen|0", "Exiles|0|Ironsides",
      "Railwaymen|0|Alex", "Saddlers|0", "Chairboys|0", "Sulphurites|0",
      "Ammies|0", "Superwhites|0", "Green Devils|0|Forest Green", "Ravens|0", "Shrimps|0", "Donny|0",
      "Stanley|0", "Silkmen|0",
    ],
  },
  {
    id: "derbies",
    q: "Name a football derby or rivalry",
    answers: [
      "El Clasico|5|Clasico", "North London derby|5|NLD", "Manchester derby|5", "Merseyside derby|4",
      "Old Firm|4|Old Firm derby|Glasgow derby", "North West derby|3", "Superclasico|3", "Derby della Madonnina|3|Milan derby|Derby di Milano",
      "Madrid derby|3|El Derbi Madrileno", "Der Klassiker|3|Klassiker", "Tyne-Wear derby|3|Tyne Wear derby",
      "Derby della Capitale|2|Rome derby", "Revierderby|2|Ruhr derby", "Le Classique|2|Classique",
      "Intercontinental derby|2|Istanbul derby|Kitalararasi derbi", "Second City derby|2|Birmingham derby",
      "South Coast derby|2", "M23 derby|2", "Derby d'Italia|2", "West London derby|1", "Black Country derby|1",
      "Steel City derby|1|Sheffield derby", "East Midlands derby|1", "South Wales derby|1", "Edinburgh derby|1",
      "East Anglian derby|1|Old Farm derby", "East London derby|1", "Dockers derby|1", "South London derby|1",
      "Yorkshire derby|1", "Lancashire derby|1", "Severnside derby|0", "Eternal derby|0", "Dundee derby|0",
      "Seville derby|0|Gran Derbi", "Basque derby|0", "Derby della Mole|0|Turin derby", "Derby della Lanterna|0|Genoa derby",
      "Roses derby|0|Roses rivalry", "Bristol derby|0", "Tees-Wear derby|0", "Tyne-Tees derby|0",
      "El Derbi Barceloni|0|Barcelona derby", "De Klassieker|0|Klassieker", "De Topper|0",
      "O Classico|0|O Clássico", "Lisbon derby|0|Derby de Lisboa", "Derby of the Eternal Enemies|0",
      "M69 derby|0", "Potteries derby|0", "Thames Valley derby|0", "Cumbrian derby|0", "West Country derby|0",
      "Highland derby|0", "New Firm|0", "Belfast derby|0|Big Two", "Dublin derby|0", "Valencia derby|0",
      "Galician derby|0", "Andalusian derby|0", "Asturian derby|0", "Derby del Sole|0", "Derby di Sicilia|0",
      "Derby dell'Appennino|0", "Nordderby|0|North derby", "Rheinderby|0|Rhine derby", "Berlin derby|0",
      "Munich derby|0", "Hamburg derby|0|Stadtderby", "Sudwestderby|0", "Hessenderby|0",
      "Derby du Rhone|0", "Derby du Nord|0", "Derby de la Cote d'Azur|0|Cote d'Azur derby", "Choc des Olympiques|0",
      "Avellaneda derby|0", "Rosario derby|0", "La Plata derby|0", "Fla-Flu|0", "Grenal|0",
      "Derby Paulista|0|Paulista derby", "Choque-Rei|0", "Classico dos Milhoes|0", "Clasico Regiomontano|0",
      "El Trafico|0", "Cairo derby|0", "Casablanca derby|0", "Soweto derby|0", "Sydney derby|0",
      "Clasico Nacional|0", "Clasico Joven|0", "Cascadia Cup|0", "Hudson River derby|0",
    ],
  },
  // ---------- The game itself ----------
  {
    id: "body-parts",
    q: "Name a body part you can legally score a goal with",
    answers: [
      "Foot|5|Feet|Left foot|Right foot|Outside of the foot", "Head|5", "Chest|4|Torso", "Knee|4|Kneecap",
      "Thigh|3", "Heel|3|Back heel|Backheel", "Shoulder|3", "Back|3|Lower back", "Bum|2|Backside|Bottom|Arse|Butt",
      "Shin|2", "Toe|2|Toe poke|Toe-poke|Big toe", "Stomach|2|Belly|Tummy", "Hip|2", "Ankle|2", "Face|2",
      "Forehead|2", "Nose|1", "Neck|1", "Chin|1", "Calf|1", "Instep|1|Laces", "Sole|1|Bottom of the foot",
      "Ear|1", "Groin|1", "Back of the head|1", "Ribs|0|Side", "Mouth|0", "Cheek|0", "Temple|0", "Hamstring|0",
      "Waist|0", "Achilles|0", "Shoulder blade|0", "Collarbone|0", "Hair|0", "Lips|0", "Eyebrow|0", "Jaw|0",
    ],
  },
  {
    id: "skill-moves",
    q: "Name a skill move or trick",
    answers: [
      "Step-over|5|Stepover|Step over|Scissors|Pedalada", "Nutmeg|4|Meg|Nuts", "Rainbow flick|4|Rainbow|Lambretta",
      "Cruyff turn|4|Cruyff", "Elastico|3|Flip flap|Flip-flap|Rivelino", "Rabona|3", "Panenka|3",
      "Bicycle kick|3|Overhead kick", "Marseille turn|3|Roulette|Zidane roulette|Zidane turn|Maradona turn",
      "Scorpion kick|2|Scorpion", "La Croqueta|2|Croqueta", "Heel flick|2", "Chop|2|Ronaldo chop",
      "Drag back|2|Drag-back|Pull back", "Body feint|2|Feint", "Trivela|2|Outside of the boot", "Keepy-uppy|2|Keepy uppy|Juggling|Kick-ups",
      "Dummy|2", "Sombrero|1|Sombrero flick", "Okocha flick|1", "Chip|1|Lob", "Knuckleball|1", "Fake shot|1|Shot fake",
      "No-look pass|1|No look pass", "Fake pass|1", "Spin|1", "Cutback|1|Cut back",
      "Lollipop|0", "McGeady spin|0", "Seal dribble|0", "Hocus pocus|0", "Berba spin|0", "Bolasie flick|0",
      "Sole roll|0|Sole drag", "Ball roll|0", "Around the world|0", "Akka|0|Akka 3000", "Scoop turn|0",
      "Heel chop|0", "Neymar flick|0", "Stop and go|0", "Paradinha|0", "Shoulder drop|0", "Hip feint|0",
      "Heel to heel|0", "Rabona cross|0", "Flick-up volley|0|Flick up and volley", "La Pausa|0",
    ],
  },
  {
    id: "pitch-features",
    q: "Name a marking or feature on a football pitch",
    answers: [
      "Penalty spot|5|Spot|Penalty mark", "Centre circle|5|Center circle", "Halfway line|4", "Goal|4|Goals|Goal frame",
      "Penalty area|4|Penalty box|18-yard box|Box|18 yard line", "Six-yard box|3|Goal area|6 yard box",
      "Corner flag|3", "Touchline|3|Sideline", "Goal line|3|Byline|Dead ball line", "Crossbar|3|Bar",
      "Post|3|Goalposts|Upright", "Net|2|Goal net", "Centre spot|2|Center spot|Kick-off spot", "Penalty arc|2|The D|D",
      "Corner arc|1|Corner quadrant", "Technical area|1", "Dugout|1|Bench", "Grass|1|Turf",
      "Halfway flags|0", "Corner marks|0|Off-field marks", "Referee review area|0|RRA",
    ],
  },
  {
    id: "positions",
    q: "Name a playing position or role",
    answers: [
      "Goalkeeper|5|Keeper|GK|Goalie", "Striker|5|Centre-forward|Center forward|CF|ST",
      "Defender|4", "Midfielder|4", "Forward|4|Attacker", "Centre-back|4|Center back|CB|Central defender|Centre-half",
      "Winger|4|Left winger|Right winger|Wide man", "Left-back|4|Left back|LB", "Right-back|4|Right back|RB",
      "Full-back|3|Fullback", "Central midfielder|3|CM", "Attacking midfielder|3|CAM|Number 10|No. 10",
      "Defensive midfielder|3|CDM|Holding midfielder|Number 6", "Wing-back|3|Wingback",
      "Sweeper|2|Libero", "False nine|2|False 9", "Box-to-box midfielder|2|Box to box", "Inverted winger|2",
      "Wide midfielder|2|Left midfielder|Right midfielder", "Playmaker|2", "Second striker|1|Shadow striker",
      "Target man|1", "Poacher|1", "Anchor|1|Anchor man", "Sweeper keeper|1", "Ball-playing defender|1",
      "Pivot|1|Double pivot", "Destroyer|1", "Wide forward|1", "Inside forward|0|Inside left|Inside right",
      "Regista|0|Deep-lying playmaker", "Trequartista|0", "Mezzala|0", "Stopper|0", "Inverted full-back|0|Inverted fullback",
      "Deep-lying forward|0", "Raumdeuter|0", "Half-back|0", "Wing-half|0", "Outside left|0|Outside right",
      "Carrilero|0", "Volante|0", "Enganche|0", "Segundo volante|0",
    ],
  },
  {
    id: "ref-decisions",
    q: "Name something a referee can award or show",
    answers: [
      "Penalty|5|Spot kick|Pen", "Yellow card|5|Booking|Caution|Yellow", "Red card|5|Sending off|Red|Straight red",
      "Free kick|4|Direct free kick", "Corner|4|Corner kick", "Offside|4", "Added time|4|Stoppage time|Injury time",
      "Throw-in|4|Throw in|Throw", "Goal kick|3", "Foul|3|Foul given", "Handball|3|Hand ball", "Goal|3",
      "Advantage|2|Play on", "Second yellow|2|Two yellows|Second yellow card", "Indirect free kick|2",
      "Foul throw|2|Foul throw-in|Foul throw in", "Disallowed goal|2|No goal|Goal disallowed",
      "Drop ball|1|Dropped ball", "Kick-off|1|Kick off", "Penalty retake|1|Retake|Retaken penalty",
      "VAR review|1|On-field review|Check", "Half-time|1|Half time", "Full-time|1|Full time|Final whistle",
      "Warning|1|Verbal warning|Talking to", "Sin bin|0|Sin-bin|Temporary dismissal", "Free kick retake|0", "Abandonment|0|Abandoned match",
      "Encroachment|0", "Drinks break|0|Cooling break",
    ],
  },
  {
    id: "kit-brands",
    q: "Name a brand that makes football kits or boots",
    answers: [
      "Nike|5", "Adidas|5", "Puma|4", "New Balance|3", "Umbro|3", "Under Armour|2", "Mizuno|2",
      "Kappa|2", "Hummel|2", "Macron|2", "Castore|2", "Reebok|2", "Joma|1", "Le Coq Sportif|1", "Lotto|1",
      "Diadora|1", "Errea|1", "Admiral|1", "Asics|1", "Warrior|1", "Mitre|1", "Kipsta|1|Decathlon",
      "Uhlsport|0", "Kelme|0", "Fila|0", "Skechers|0", "Pony|0", "Patrick|0", "Select|0", "Jako|0",
      "Marathon|0", "Charly|0", "Penalty|0", "Topper|0", "Athleta|0", "Givova|0", "Saller|0", "Erima|0",
      "Masita|0", "Capelli|0", "Sondico|0", "Precision|0", "Bukta|0", "O'Neills|0|ONeills", "Score Draw|0",
      "Copa|0|Copa Football", "Meyba|0", "Legea|0", "Acerbis|0", "Zeus|0", "Stanno|0", "Inaria|0",
     
    ],
  },
  // ---------- Trophies, awards, people, words, places ----------
  {
    id: "competitions",
    q: "Name a football competition, cup or league",
    answers: [
      "World Cup|5|FIFA World Cup", "Champions League|5|UCL|European Cup", "Premier League|5|EPL",
      "FA Cup|4", "Euros|4|European Championship", "Europa League|4|UEFA Cup", "Carabao Cup|3|League Cup|EFL Cup",
      "La Liga|3", "Serie A|2", "Bundesliga|2", "Copa America|2", "Conference League|2|Europa Conference League",
      "Community Shield|2|Charity Shield", "Club World Cup|2", "Copa del Rey|2", "Championship|2|EFL Championship",
      "Africa Cup of Nations|2|AFCON", "Ligue 1|2", "Super Cup|1|UEFA Super Cup", "Nations League|1",
      "DFB-Pokal|1|DFB Pokal|Pokal", "Coppa Italia|1", "Coupe de France|1", "Copa Libertadores|1|Libertadores",
      "Asian Cup|1|AFC Asian Cup", "Gold Cup|1", "Scottish Cup|1", "EFL Trophy|1|Papa John's Trophy|Vertu Trophy",
      "Olympics|1|Olympic football", "League One|1", "League Two|1", "Eredivisie|1", "MLS|1|Major League Soccer",
      "Saudi Pro League|1", "Scottish Premiership|1|SPL", "Women's Super League|1|WSL", "National League|1",
      "Women's World Cup|1", "Women's Euros|1", "Primeira Liga|1|Liga Portugal",
      "Copa Sudamericana|0", "Cup Winners' Cup|0", "Intertoto Cup|0", "Confederations Cup|0", "Supercopa|0|Supercopa de Espana",
      "Fairs Cup|0|Inter-Cities Fairs Cup", "Intercontinental Cup|0", "FA Trophy|0", "FA Vase|0",
      "Scottish League Cup|0", "Welsh Cup|0", "Irish Cup|0", "Copa do Brasil|0", "CONCACAF Champions Cup|0|Champions Cup",
      "Asian Champions League|0|AFC Champions League Elite|ACL Elite", "CAF Champions League|0", "A-League|0", "J1 League|0|J League", "K League|0",
      "Super Lig|0", "Belgian Pro League|0|Jupiler Pro League", "Liga MX|0", "Brasileirao|0", "Liga Profesional|0|Argentine Primera",
      "FA Youth Cup|0", "UEFA Youth League|0", "Finalissima|0", "Arab Cup|0", "Gulf Cup|0",
      "Trophee des Champions|0", "DFL-Supercup|0", "Supercoppa Italiana|0", "Johan Cruyff Shield|0", "Taca de Portugal|0",
      "KNVB Cup|0", "Scottish Championship|0", "Cymru Premier|0|Welsh Premier League", "League of Ireland|0",
      "Women's Champions League|0", "Mitropa Cup|0", "Anglo-Italian Cup|0", "Full Members' Cup|0|Zenith Data Systems Cup|Simod Cup",
      "Texaco Cup|0", "Watney Cup|0", "British Home Championship|0|Home Championship", "Premier League 2|0|PL2",
      "Isthmian League|0", "Northern Premier League|0", "Southern League|0", "Copa Centroamericana|0",
    ],
  },
  {
    id: "awards",
    q: "Name an individual award in football",
    answers: [
      "Ballon d'Or|5|Ballon dOr", "Golden Boot|5", "Golden Glove|4", "Puskas Award|4|Puskas",
      "Player of the Season|4|Premier League Player of the Season", "Player of the Year|4|PFA Player of the Year|Players' Player of the Year",
      "Young Player of the Year|3|PFA Young Player|Young Player", "Young Player of the Season|3",
      "Player of the Month|3", "Goal of the Season|3", "Golden Ball|3", "Man of the Match|3|Player of the Match|POTM",
      "Goal of the Month|2", "Save of the Season|2", "Manager of the Month|2", "Manager of the Season|2",
      "Manager of the Year|2|Coach of the Year", "The Best FIFA Men's Player|2|FIFA Best|The Best",
      "Golden Shoe|2|European Golden Shoe", "Golden Boy|2", "Team of the Season|2|Team of the Year|PFA Team of the Year",
      "Save of the Month|1", "Save of the Year|1", "Goal of the Year|1", "Fans' Player of the Year|1|Fans Player of the Season",
      "FWA Footballer of the Year|1|Footballer of the Year", "Kopa Trophy|1|Kopa", "Yashin Trophy|1|Yashin",
      "Goalkeeper of the Year|1|Best Goalkeeper|The Best FIFA Goalkeeper", "Playmaker Award|1|Most assists",
      "UEFA Men's Player of the Year|1", "Champions League Player of the Season|1", "Young Player of the Tournament|1|Best Young Player",
      "Player of the Tournament|1", "Fair Play Award|1|FIFA Fair Play", "FIFPro World XI|1|World XI",
      "Ballon d'Or Feminin|1|Women's Ballon d'Or", "Hall of Fame|1|Premier League Hall of Fame", "MVP|1|Most Valuable Player",
      "Gerd Muller Trophy|0", "Johan Cruyff Trophy|0", "Socrates Award|0", "Golden Foot|0", "Pichichi|0|Pichichi Trophy",
      "Capocannoniere|0", "Torjagerkanone|0", "Zamora Trophy|0|Zamora", "Silver Ball|0", "Bronze Ball|0",
      "Silver Boot|0", "Bronze Boot|0", "African Footballer of the Year|0|CAF Player of the Year",
      "Asian Footballer of the Year|0", "South American Footballer of the Year|0", "Onze d'Or|0",
      "World Soccer Player of the Year|0", "Globe Soccer Award|0", "Bravo Award|0", "Rookie of the Year|0",
      "Coach of the Month|0", "Best Women's Player|0|The Best FIFA Women's Player",
      "Clean sheet award|0", "Breakthrough Player|0", "Apprentice of the Year|0", "Scholar of the Year|0",
      "Academy Player of the Year|0", "Lifetime Achievement Award|0", "PFA Merit Award|0|Merit Award",
      "Ligue 1 Player of the Year|0|UNFP Player of the Year", "Bundesliga Player of the Season|0", "Serie A MVP|0",
      "La Liga Player of the Month|0",
    ],
  },
  {
    id: "one-name-players",
    q: "Name a footballer known by a single name (like Pelé)",
    answers: [
      "Pele|5", "Ronaldinho|5", "Neymar|5", "Kaka|4", "Ronaldo|4", "Rodri|4", "Pedri|4", "Cafu|3", "Xavi|3",
      "Casemiro|3", "Vinicius|3|Vini|Vini Jr|Vinicius Junior|Vinicius Jr", "Richarlison|3", "Gavi|3", "Raphinha|3",
      "Rivaldo|3", "Romario|2", "Eusebio|2", "Marcelo|2", "Alisson|2", "Zico|2", "Garrincha|2", "Fred|2",
      "Fabinho|2", "Jorginho|2", "Raul|2", "Isco|2", "Ederson|2", "Thiago|2", "Pedro|2", "Chicharito|2",
      "Socrates|2", "Marta|2", "Hulk|1", "Fernandinho|1", "Willian|1", "Oscar|1", "Koke|1", "Rodrygo|1",
      "Endrick|1", "Antony|1", "Bebeto|1", "Juninho|1", "Robinho|1", "Adriano|1", "Nani|1", "Pepe|1",
      "Deco|1", "Vitinha|1", "Dunga|1", "Kun|1", "Cesc|1", "Saul|1", "Bojan|1", "Joaquin|1", "Nacho|1",
      "Ramires|1", "Maicon|1", "Sandro|1", "Paulinho|1", "Savinho|1", "Gabriel|1", "Marquinhos|1", "Danilo|1",
      "Eder|1", "Simao|1", "Jo|1", "Gabigol|1", "Edu|1", "Michu|1", "Denilson|0", "Joselu|0", "Rivelino|0",
      "Jairzinho|0", "Tostao|0", "Didi|0", "Vava|0", "Dida|0", "Elano|0", "Anderson|0", "Joelinton|0",
      "Kleberson|0", "Edmilson|0", "Lucio|0", "Emerson|0", "Careca|0", "Falcao|0|Paulo Roberto Falcao",
      "Junior|0", "Taffarel|0", "Mazinho|0", "Branco|0", "Aldair|0", "Leonardo|0", "Rai|0", "Serginho|0",
      "Diego|0", "Nilmar|0", "Grafite|0", "Doni|0", "Gerson|0", "Clodoaldo|0", "Zizinho|0", "Leonidas|0",
      "Nene|0", "Bernard|0", "Kenedy|0", "Wallace|0", "Estevao|0", "Nolito|0", "Michel|0", "Juanfran|0",
      "Suso|0", "Vitolo|0", "Fermin|0", "Danny|0", "Otavio|0", "Pote|0", "Galeno|0", "Formiga|0", "Cicinho|0",
      "Juan|0", "Rafinha|0", "Jese|0", "Douglas|0", "Alex|0", "Pato|0|Alexandre Pato", "Mineiro|0", "Josue|0",
    ],
  },
  {
    id: "goal-words",
    q: "Name a word or phrase used to describe a goal",
    answers: [
      "Screamer|5|Screamers|Absolute screamer", "Golazo|5|Golaso|Golazzo", "Worldie|4|Worldy|Worldies",
      "Amazing|4", "Banger|4|Bangers", "Rocket|3|Absolute rocket", "Belter|3", "Stunner|3|Stunning",
      "Spectacular|3", "Incredible|3", "Thunderbolt|3|Thunder strike|Thunderstrike", "Tap-in|3|Tap in", "Brilliant|3",
      "Beautiful|3|Beauty|Absolute beauty", "Sitter|2", "Wondergoal|2|Wonder goal|Wonder strike|Wonderstrike",
      "Peach|2|Absolute peach", "Cracker|2", "Unbelievable|2", "Sensational|2", "Sublime|2", "Unstoppable|2",
      "Top bins|2|Top corner|Postage stamp", "Fluke|2|Flukey|Fluky", "Lucky|2", "Clinical|2", "Superb|2",
      "Class|2|Classy|Quality", "Unreal|2", "Insane|2", "World-class|2|World class", "Fantastic|2", "Great goal|2|Great",
      "Scorcher|1|Scorching", "Pile-driver|1|Piledriver", "Jammy|1", "Scrappy|1", "Scuffed|1|Scuff|Shinner",
      "Cheeky|1", "Outrageous|1", "Ridiculous|1", "Magnificent|1", "Phenomenal|1", "Wonderful|1", "Mental|1",
      "Consolation|1|Consolation goal", "Equaliser|1|Equalizer", "Winner|1|Late winner|Last-minute winner", "Opener|1",
      "Goal of the season|1|Goal of the season contender", "Team goal|1", "Solo goal|1|Solo effort", "Own goal|1|OG",
      "Howler|1", "Fine finish|1|Great finish|Lovely finish", "What a hit|1|Hit", "What a strike|1|Strike",
      "Masterpiece|1", "Work of art|1", "Magic|1|Magical", "Genius|1", "Sick|1", "Crazy|1", "Lovely|1",
      "Gorgeous|1", "Perfect|1", "Good goal|1", "Easy|1", "Ugly|1|Ugly goal", "Last-gasp|1|Last gasp", "Iconic|1",
      "Legendary|1", "Bullet|1", "Curler|1|Curling", "Cool finish|1|Cool|Composure|Composed", "Tidy|1|Tidy finish|Neat",
      "Pearler|0", "Corker|0", "Howitzer|0", "Net-buster|0|Netbuster", "Rasper|0", "Daisy-cutter|0|Daisy cutter",
      "Exocet|0", "Audacious|0", "Poacher's goal|0|Poachers goal", "Goal of the month|0", "Puskas contender|0",
      "Gift|0", "Scramble|0|Goalmouth scramble", "Pinpoint|0", "Filthy|0|Filth", "Disgusting|0", "Nasty|0",
      "Absurd|0", "Bonkers|0", "Sweet|0|Sweet strike", "Delightful|0", "Exquisite|0", "Simple|0", "Messy|0",
      "Comedy goal|0", "Calamity|0", "Decisive|0", "Crucial|0", "Historic|0", "Missile|0", "Majestic|0",
      "Breathtaking|0", "Jaw-dropping|0|Jaw dropping", "Out of this world|0", "Goal of the tournament|0",
    ],
  },
  {
    id: "english-grounds",
    q: "Name a current or former English football ground",
    answers: [
      "Old Trafford|5", "Anfield|5", "Wembley|5|Wembley Stadium", "Emirates Stadium|4|Emirates",
      "Tottenham Hotspur Stadium|4|Spurs Stadium", "Stamford Bridge|4", "Etihad Stadium|4|Etihad|City of Manchester Stadium",
      "Goodison Park|3|Goodison", "Villa Park|3", "St James' Park|3|St James Park", "White Hart Lane|3", "Highbury|3",
      "London Stadium|2|Olympic Stadium", "Selhurst Park|2", "Craven Cottage|2", "Molineux|2", "King Power Stadium|2",
      "Elland Road|2", "City Ground|2", "Amex Stadium|2|Falmer Stadium|Amex", "Turf Moor|2", "Stadium of Light|2",
      "Hillsborough|2", "Upton Park|2|Boleyn Ground", "St Mary's|2|St Mary's Stadium", "Hill Dickinson Stadium|1|Bramley-Moore Dock|Everton Stadium",
      "Gtech Community Stadium|1|Brentford Community Stadium", "Vitality Stadium|1|Dean Court", "Bramall Lane|1",
      "Carrow Road|1", "Vicarage Road|1", "The Hawthorns|1|Hawthorns", "Portman Road|1", "Maine Road|1",
      "Riverside Stadium|1|Riverside", "The Valley|1|Valley", "The Den|1|Den", "Loftus Road|1", "Ewood Park|1",
      "Fratton Park|1", "Pride Park|1", "St Andrew's|1", "Kenilworth Road|1", "Bet365 Stadium|1|Britannia Stadium",
      "Deepdale|0", "Ashton Gate|0", "Filbert Street|0", "The Dell|0|Dell", "Roker Park|0", "Ayresome Park|0",
      "Baseball Ground|0", "Plough Lane|0", "Griffin Park|0", "Bloomfield Road|0", "Boundary Park|0",
      "Bootham Crescent|0", "Blundell Park|0", "Brunton Park|0", "Edgeley Park|0", "Gigg Lane|0", "Gresty Road|0",
      "Home Park|0", "Huish Park|0", "Kassam Stadium|0", "Eco-Power Stadium|0|Keepmoat Stadium",
      "London Road|0|Weston Homes Stadium", "Select Car Leasing Stadium|0|Madejski Stadium", "Meadow Lane|0",
      "Memorial Stadium|0|Memorial Ground", "Moss Rose|0", "New Meadow|0|Croud Meadow", "Oakwell|0", "Priestfield|0",
      "Prenton Park|0", "Roots Hall|0", "Sincil Bank|0", "Sixfields|0", "Spotland|0|Crown Oil Arena",
      "Valley Parade|0", "Vale Park|0", "Victoria Park|0|Suit Direct Stadium", "Whaddon Road|0",
      "Wham Stadium|0|Crown Ground", "Brick Community Stadium|0|DW Stadium|JJB Stadium", "Bescot Stadium|0|Poundland Bescot",
      "Broadhall Way|0|Lamex Stadium", "Adams Park|0", "Pirelli Stadium|0", "Field Mill|0|One Call Stadium",
      "Abbey Stadium|0", "New York Stadium|0|AESSEAL New York Stadium", "John Smith's Stadium|0|Kirklees Stadium|Galpharm",
      "MKM Stadium|0|KCOM Stadium|KC Stadium", "Coventry Building Society Arena|0|Ricoh Arena|CBS Arena",
      "County Ground|0", "Recreation Ground|0", "Gay Meadow|0", "Layer Road|0", "Leeds Road|0", "Burnden Park|0",
      "Highfield Road|0", "Elm Park|0", "Saltergate|0", "Manor Ground|0", "Belle Vue|0", "Fellows Park|0",
      "Twerton Park|0", "Eastville|0", "Stadium MK|0", "Cherry Red Records Stadium|0|Kingsmeadow", "Brisbane Road|0",
      "The Hive|0", "Underhill|0", "Moor Lane|0|Peninsula Stadium", "Wetherby Road|0", "Crabble|0",
    ],
  },
];


// ---------------- Generated prompts ----------------
// Built from the player table (players.js) and the English club list (lists2.js).
function buildGenerated() {
  const players = PLAYERS.trim().split("\n").map((line) => {
    const [names, fame, nat, pos, clubs = ""] = line.split(";");
    const [name, ...aliases] = names.split("|");
    return {
      name, aliases, fame: Number(fame), nat, pos,
      clubs: clubs.trim().split(/\s+/).filter(Boolean).map((c) => ({ code: c.replace("*", ""), star: c.endsWith("*") })),
    };
  });
  const row = (p, pop) => [p.name, Math.max(0, Math.min(5, pop)), ...p.aliases].join("|");
  const out = [];

  // "Name a player who has played for X"
  for (const [code, label] of Object.entries(CLUBS)) {
    const list = players.filter((p) => p.clubs.some((c) => c.code === code));
    if (list.length < 10) continue;
    const clubName = label.split("|")[0];
    out.push({
      id: `played-${code.toLowerCase()}`, people: true,
      q: `Name a player who has played for ${clubName}`,
      answers: list.map((p) => row(p, p.clubs.find((c) => c.code === code).star ? p.fame : p.fame - 2)),
    });
  }
  // "Name a French footballer"
  for (const [code, adj] of Object.entries(NATIONS)) {
    const list = players.filter((p) => p.nat === code);
    if (list.length < 8) continue;
    out.push({
      id: `nation-${code.toLowerCase()}`, people: true,
      q: `Name a famous ${adj} men's footballer`,
      answers: list.map((p) => row(p, p.fame)),
    });
  }
  // "Name a famous goalkeeper"
  for (const [code, word] of Object.entries(POSITIONS)) {
    out.push({
      id: `position-${code.toLowerCase()}`, people: true,
      q: `Name a famous ${word} (men's game, any era)`,
      answers: players.filter((p) => p.pos === code).map((p) => row(p, p.fame)),
    });
  }
  // "Name a player who has played for both X and Y"
  const codes = Object.keys(CLUBS);
  for (let i = 0; i < codes.length; i++) {
    for (let j = i + 1; j < codes.length; j++) {
      const [a, b] = [codes[i], codes[j]];
      const list = players.filter((p) => p.clubs.some((c) => c.code === a) && p.clubs.some((c) => c.code === b));
      if (list.length < 9) continue;
      const [na, nb] = [CLUBS[a].split("|")[0], CLUBS[b].split("|")[0]];
      out.push({
        id: `both-${a.toLowerCase()}-${b.toLowerCase()}`, people: true,
        q: `Name a player who has played for both ${na} and ${nb}`,
        answers: list.map((p) => row(p, p.fame)),
      });
    }
  }
  // "Name a Brazilian player who has played in the Premier League"
  const ENGLISH = new Set(["ARS", "AVL", "CHE", "EVE", "LIV", "MCI", "MUN", "NEW", "TOT", "WHU", "LEE", "LEI", "SOU",
    "BLB", "FUL", "CRY", "BHA", "WOL", "NFO", "BOU", "BRE", "SUN", "MID", "STK", "WBA", "NOR", "WAT", "BOL", "POM",
    "QPR", "BIR", "IPS"]);
  for (const [code, adj] of Object.entries(NATIONS)) {
    if (["ENG", "SCO", "WAL", "NIR", "IRL"].includes(code)) continue;
    const list = players.filter((p) => p.nat === code && p.clubs.some((c) => ENGLISH.has(c.code)));
    if (list.length < 8) continue;
    out.push({
      id: `pl-nation-${code.toLowerCase()}`, people: true,
      q: `Name a ${adj} player who has played in the Premier League`,
      answers: list.map((p) => row(p, p.fame)),
    });
  }
  // "Name a club with 'United' in its name"
  for (const word of ["United", "City", "Town", "Rovers", "Athletic", "Wanderers", "County", "Albion"]) {
    const re = new RegExp(`\\b${word}\\b`);
    const list = ENGLISH_LEAGUE_CLUBS.filter((r) => re.test(r.split("|")[0]));
    out.push({
      id: `club-word-${word.toLowerCase()}`,
      q: `Name an English league club (past or present) with '${word}' in its full name`,
      answers: list,
    });
  }
  return out;
}

export const PROMPTS = [...BASE, ...LISTS, ...LISTS2, ...buildGenerated()];

// ---- Shared helpers (used by the page and by the server) ----

export function normalise(s) {
  return String(s || "")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’`.]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(the|fc|cf|sc)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Turns "Name|pop|alias" strings into objects. Done once per prompt.
// For prompts about people, the surname (and everything after the first name) is accepted too.
// If two answers in the same prompt share a form (e.g. "Ronaldo"), it goes to the better-known one;
// if they are equally well known, neither gets it.
const SURNAME_STOP = new Set(["junior", "jr", "filho", "neto", "silva", "santos"]);
export function parsePrompt(p) {
  if (p._parsed) return p._parsed;
  const list = p.answers.map((row) => {
    const [name, pop, ...aliases] = row.split("|");
    const key = normalise(name).replace(/ /g, "-");
    const forms = [name, ...aliases].map(normalise).filter(Boolean);
    if (p.people) {
      const words = normalise(name).split(" ");
      if (words.length > 1) {
        const rest = words.slice(1).join(" ");
        if (rest.length >= 3) forms.push(rest);
        const last = words[words.length - 1];
        if (last.length >= 3 && !SURNAME_STOP.has(last)) forms.push(last);
      }
    }
    const n = Number(pop);
    return { key, name, pop: Number.isFinite(n) ? n : 1, forms: [...new Set(forms)] };
  });
  const owners = new Map();
  for (const a of list) for (const f of a.forms) {
    if (!owners.has(f)) owners.set(f, []);
    owners.get(f).push(a);
  }
  for (const [f, as] of owners) {
    if (as.length < 2) continue;
    const top = Math.max(...as.map((a) => a.pop));
    const winners = as.filter((a) => a.pop === top);
    for (const a of as) if (!(winners.length === 1 && a === winners[0])) a.forms = a.forms.filter((x) => x !== f);
    if (winners.length > 1) (p._ambiguous ||= new Set()).add(f);
  }
  p._parsed = list;
  return list;
}

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// True when a guess is a name shared by several equally well-known answers (e.g. "Silva").
export function isAmbiguous(prompt, guess) {
  parsePrompt(prompt);
  return !!prompt._ambiguous && prompt._ambiguous.has(normalise(guess));
}

// Finds the answer a guess matches, allowing small typos. Returns the answer object or null.
export function matchAnswer(prompt, guess) {
  const g = normalise(guess);
  if (!g) return null;
  const list = parsePrompt(prompt);
  for (const a of list) if (a.forms.includes(g)) return a;
  let best = null, bestD = 99;
  for (const a of list) {
    for (const f of a.forms) {
      const allowed = f.length >= 9 ? 2 : f.length >= 5 ? 1 : 0;
      const d = lev(g, f);
      if (d <= allowed && d < bestD) { best = a; bestD = d; }
    }
  }
  return best;
}

// Day number (UTC) since launch, and the 7 prompts for that day.
export const LAUNCH = Date.UTC(2026, 11, 14);
export function dayNumber(now = Date.now()) {
  return Math.floor((now - LAUNCH) / 86400000) + 1;
}

function rng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function promptsForDay(day, count = 7) {
  // Shuffle the bank once per "cycle" so prompts don't repeat until the bank runs out.
  const per = Math.floor(PROMPTS.length / count);
  const cycle = Math.floor((day - 1) / per);
  const slot = (day - 1) % per;
  const order = PROMPTS.map((_, i) => i);
  const r = rng(cycle * 7919 + 17);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.slice(slot * count, slot * count + count).map((i) => PROMPTS[i]);
}

export function randomPrompts(count = 7) {
  const order = PROMPTS.map((_, i) => i).sort(() => Math.random() - 0.5);
  return order.slice(0, count).map((i) => PROMPTS[i]);
}

// ---- Scoring ----
export const TIERS = [
  // min = how popular an answer is compared with the most common answer for that prompt
  { name: "Top Bins", pts: 100, min: 0, colour: "#f5d90a", emoji: "🟨" },
  { name: "Bicycle Kick", pts: 80, min: 0.0055, colour: "#c084fc", emoji: "🟪" },
  { name: "Screamer", pts: 60, min: 0.017, colour: "#60a5fa", emoji: "🟦" },
  { name: "Volley", pts: 40, min: 0.055, colour: "#34d399", emoji: "🟩" },
  { name: "Header", pts: 25, min: 0.17, colour: "#fb923c", emoji: "🟧" },
  { name: "Tap-in", pts: 10, min: 0.5, colour: "#e5e7eb", emoji: "⬜" },
];
export const MISS = { name: "Off Target", pts: 0, colour: "#f87171", emoji: "🟥" };

// Starting guesses: each popularity level gets a weight, and an answer's share is its weight
// divided by the total for that prompt. So a "2" in a short list (World Cup winners) is still
// fairly common, while a "2" in a huge list (German clubs) is properly rare.
const WEIGHT = { 5: 100, 4: 30, 3: 10, 2: 3, 1: 1, 0: 0.3 };
// How much the starting guesses count, measured in players. Real answers take over gradually:
// after 1,000 plays of a prompt, real counts and starting guesses weigh the same; after 10,000 the crowd decides.
// This stops a handful of early players (including yourself) from making an obscure answer look common.
export const PRIOR = 1000;

function seedShare(prompt, answer) {
  const list = parsePrompt(prompt);
  if (!prompt._total) prompt._total = list.reduce((t, a) => t + (WEIGHT[a.pop] ?? 1), 0);
  return (WEIGHT[answer.pop] ?? 1) / prompt._total;
}

// share = how many players gave this answer (0..1), blending real counts with the starting guess.
export function shareFor(prompt, answer, stats) {
  const seed = seedShare(prompt, answer);
  const players = stats?.players || 0;
  const count = stats?.counts?.[answer.key] || 0;
  return (count + PRIOR * seed) / (players + PRIOR);
}

// ---- Penalty Shootout (online party mode) ----
// Each rarity tier becomes a type of penalty. Rarer answer = better penalty = more points.
export const SHOTS = {
  "Top Bins": { name: "Panenka", pts: 100, spot: "panenka" },
  "Bicycle Kick": { name: "In off the crossbar", pts: 80, spot: "bar" },
  "Screamer": { name: "Top corner", pts: 60, spot: "top" },
  "Volley": { name: "In off the post", pts: 40, spot: "post" },
  "Header": { name: "Bottom corner", pts: 25, spot: "bottom" },
  "Tap-in": { name: "Down the middle", pts: 10, spot: "middle" },
};
export const SAVED = { name: "Saved!", pts: 0, spot: "saved" }; // same answer as someone else this round
export const MISSED = { name: "Missed!", pts: 0, spot: "miss" }; // no valid answer: lose a life
export const PARTY = { lives: 3, maxRounds: 12, shootSeconds: 20, revealSeconds: 9, maxPlayers: 10 };

// Tier = how popular this answer is compared with the most popular answer to the same prompt.
// So famous answers are easy points even when several of them split the vote.
export function tierFor(ratio) {
  return [...TIERS].sort((a, b) => b.min - a.min).find((t) => ratio >= t.min);
}

export function rateAnswer(prompt, answer, stats) {
  const top = Math.max(...parsePrompt(prompt).map((a) => shareFor(prompt, a, stats)));
  const share = shareFor(prompt, answer, stats);
  return { share, tier: tierFor(top > 0 ? share / top : 0) };
}
