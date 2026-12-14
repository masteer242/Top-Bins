// Top Bins question bank.
// Each answer is "Display name|popularity|alias|alias..."
// Popularity is the starting guess of how well known an answer is, one level per tier:
// 5 Tap-in (everyone says it), 4 Header, 3 Volley, 2 Screamer, 1 Bicycle Kick, 0 Top Bins (almost nobody).
// Once enough people have played, real crowd counts take over from these guesses.

export const PROMPTS = [
  {
    id: "wc-winners",
    q: "Name a country that has won the men's World Cup",
    answers: [
      "Brazil|5", "Germany|5|West Germany", "Argentina|5", "Italy|4", "France|5",
      "Spain|5", "England|4", "Uruguay|1",
    ],
  },
  {
    id: "euro-winners",
    q: "Name a country that has won the men's European Championship",
    answers: [
      "Spain|5", "Germany|4|West Germany", "Italy|4", "France|4", "Portugal|5",
      "Netherlands|3|Holland", "Greece|3", "Denmark|2", "Soviet Union|0|USSR",
      "Czechoslovakia|0",
    ],
  },
  {
    id: "copa-winners",
    q: "Name a country that has won the Copa América",
    answers: [
      "Argentina|5", "Brazil|5", "Uruguay|4", "Chile|2", "Colombia|1",
      "Paraguay|0", "Peru|0", "Bolivia|0",
    ],
  },
  {
    id: "wc-hosts",
    q: "Name a country that has hosted (or co-hosted) a men's World Cup",
    answers: [
      "Qatar|5", "Russia|4", "Brazil|4", "Germany|4|West Germany", "South Africa|3",
      "USA|5|United States|America|United States of America", "Mexico|4", "Canada|4",
      "France|3", "England|3", "Japan|2", "South Korea|2|Korea", "Italy|2", "Spain|2",
      "Argentina|2", "Uruguay|2", "Switzerland|0", "Sweden|0", "Chile|0",
    ],
  },
  {
    id: "wc-final-venues",
    q: "Name a stadium that has hosted a men's World Cup final",
    answers: [
      "Wembley|5|Wembley Stadium", "Maracana|4|Estadio do Maracana", "Lusail Stadium|4|Lusail|Lusail Iconic Stadium",
      "Luzhniki|3|Luzhniki Stadium", "Estadio Azteca|3|Azteca", "Stade de France|3",
      "MetLife Stadium|4|MetLife|New York New Jersey Stadium", "Soccer City|2|FNB Stadium",
      "Olympiastadion Berlin|2|Berlin Olympic Stadium|Olympiastadion", "Rose Bowl|2",
      "Santiago Bernabeu|2|Bernabeu", "International Stadium Yokohama|1|Yokohama|Nissan Stadium",
      "Stadio Olimpico|2|Olimpico", "Estadio Monumental|1|Monumental|El Monumental",
      "Olympiastadion Munich|1|Munich Olympic Stadium", "Estadio Centenario|1|Centenario",
      "Rasunda|0|Rasunda Stadium", "Wankdorf|0|Wankdorf Stadium",
      "Estadio Nacional|0|Estadio Nacional de Chile", "Stade Olympique de Colombes|0|Colombes",
      "Stadio Nazionale PNF|0|Stadio Nazionale",
    ],
  },
  {
    id: "pl-winners",
    q: "Name a club that has won the Premier League",
    answers: [
      "Manchester United|5|Man United|Man Utd|United", "Manchester City|5|Man City|City",
      "Arsenal|5", "Chelsea|4", "Liverpool|5", "Leicester City|3|Leicester", "Blackburn Rovers|1|Blackburn",
    ],
  },
  {
    id: "ucl-winners",
    q: "Name a club that has won the European Cup / Champions League",
    answers: [
      "Real Madrid|5", "AC Milan|4|Milan", "Bayern Munich|4|Bayern|FC Bayern|Bayern Munchen",
      "Liverpool|4", "Barcelona|4|Barca|FC Barcelona", "Ajax|3", "Inter Milan|3|Inter|Internazionale",
      "Manchester United|4|Man United|Man Utd", "Juventus|3|Juve", "Chelsea|4", "Benfica|1",
      "Nottingham Forest|2|Forest", "Porto|2|FC Porto", "Manchester City|4|Man City",
      "Paris Saint-Germain|4|PSG|Paris", "Celtic|1", "Hamburg|0|Hamburger SV|HSV",
      "Steaua Bucharest|0|Steaua|FCSB", "Marseille|1|Olympique de Marseille|OM",
      "Borussia Dortmund|2|Dortmund|BVB", "Feyenoord|0", "Aston Villa|1|Villa",
      "PSV Eindhoven|0|PSV", "Red Star Belgrade|0|Red Star|Crvena Zvezda",
    ],
  },
  {
    id: "laliga-champs",
    q: "Name a club that has won La Liga",
    answers: [
      "Real Madrid|5", "Barcelona|5|Barca|FC Barcelona", "Atletico Madrid|4|Atletico|Atleti",
      "Athletic Bilbao|2|Athletic Club|Athletic", "Valencia|2", "Real Sociedad|0|Sociedad",
      "Deportivo La Coruna|2|Deportivo|Depor", "Sevilla|2", "Real Betis|0|Betis",
    ],
  },
  {
    id: "bundesliga-champs",
    q: "Name a club that has won the Bundesliga",
    answers: [
      "Bayern Munich|5|Bayern|FC Bayern|Bayern Munchen", "Borussia Dortmund|5|Dortmund|BVB",
      "Bayer Leverkusen|4|Leverkusen", "Borussia Monchengladbach|2|Gladbach|Monchengladbach",
      "Werder Bremen|2|Bremen|Werder", "Hamburg|2|Hamburger SV|HSV", "VfB Stuttgart|2|Stuttgart",
      "Kaiserslautern|1|1. FC Kaiserslautern", "VfL Wolfsburg|2|Wolfsburg", "1. FC Koln|0|Koln|Cologne|FC Koln",
      "1860 Munich|0|TSV 1860|1860 Munchen", "1. FC Nurnberg|0|Nurnberg|Nuremberg",
      "Eintracht Braunschweig|0|Braunschweig",
    ],
  },
  {
    id: "seriea-champs",
    q: "Name a club that has won the Italian league title (Serie A / Scudetto)",
    answers: [
      "Juventus|5|Juve", "Inter Milan|5|Inter|Internazionale", "AC Milan|5|Milan", "Napoli|4",
      "Roma|3|AS Roma", "Lazio|2", "Genoa|0", "Torino|1", "Bologna|1", "Fiorentina|1",
      "Cagliari|0", "Sampdoria|1", "Hellas Verona|0|Verona", "Pro Vercelli|0", "Casale|0", "Novese|0",
    ],
  },
  {
    id: "ligue1-champs",
    q: "Name a club that has won the French league title (Ligue 1)",
    answers: [
      "Paris Saint-Germain|5|PSG|Paris", "Marseille|4|Olympique de Marseille|OM", "Lyon|4|Olympique Lyonnais|OL",
      "Monaco|3|AS Monaco", "Lille|3|LOSC", "Saint-Etienne|2|St Etienne|ASSE", "Nantes|2",
      "Bordeaux|2|Girondins de Bordeaux", "Reims|1|Stade de Reims", "Nice|0|OGC Nice",
      "Montpellier|1", "Lens|1|RC Lens", "Auxerre|1", "Sochaux|0", "Strasbourg|0",
      "Sete|0", "Roubaix-Tourcoing|0|CO Roubaix-Tourcoing", "Racing Club de Paris|0|Racing Paris|RC Paris", "Olympique Lillois|0",
    ],
  },
  {
    id: "london-clubs",
    q: "Name a professional or semi-pro football club based in London",
    answers: [
      "Arsenal|5", "Chelsea|5", "Tottenham Hotspur|5|Tottenham|Spurs", "West Ham United|4|West Ham",
      "Crystal Palace|3|Palace", "Fulham|3", "Brentford|3", "Queens Park Rangers|2|QPR",
      "Millwall|2", "Charlton Athletic|2|Charlton", "AFC Wimbledon|1|Wimbledon",
      "Leyton Orient|1|Orient", "Barnet|1", "Sutton United|1|Sutton", "Bromley|1",
      "Dagenham & Redbridge|1|Dagenham|Dagenham and Redbridge", "Wealdstone|0", "Dulwich Hamlet|0",
      "Hendon|0", "Enfield Town|0|Enfield", "Hampton & Richmond Borough|0|Hampton and Richmond",
      "Welling United|0|Welling", "Kingstonian|0", "Hayes & Yeading|0|Hayes and Yeading",
    ],
  },
  {
    id: "german-clubs",
    q: "Name a German football club",
    answers: [
      "Bayern Munich|5|Bayern|FC Bayern|Bayern Munchen", "Borussia Dortmund|5|Dortmund|BVB",
      "Bayer Leverkusen|4|Leverkusen", "RB Leipzig|4|Leipzig", "Schalke 04|3|Schalke",
      "Eintracht Frankfurt|3|Frankfurt", "VfB Stuttgart|3|Stuttgart", "Hamburg|3|Hamburger SV|HSV",
      "Borussia Monchengladbach|3|Gladbach|Monchengladbach", "Werder Bremen|3|Bremen|Werder",
      "VfL Wolfsburg|3|Wolfsburg", "1. FC Koln|2|Koln|Cologne|FC Koln", "Union Berlin|2|1. FC Union Berlin",
      "Hertha Berlin|2|Hertha|Hertha BSC", "SC Freiburg|2|Freiburg", "Hoffenheim|2|TSG Hoffenheim",
      "Mainz 05|2|Mainz", "FC Augsburg|2|Augsburg", "VfL Bochum|1|Bochum", "Heidenheim|1|1. FC Heidenheim",
      "St. Pauli|2|St Pauli|FC St. Pauli", "Kaiserslautern|1|1. FC Kaiserslautern",
      "1. FC Nurnberg|1|Nurnberg|Nuremberg", "Hannover 96|1|Hannover", "Fortuna Dusseldorf|1|Dusseldorf",
      "Darmstadt 98|0|Darmstadt", "Holstein Kiel|0|Kiel", "Hansa Rostock|0|Rostock", "Dynamo Dresden|0|Dresden",
      "Karlsruher SC|0|Karlsruhe", "1860 Munich|0|TSV 1860|1860 Munchen", "Arminia Bielefeld|0|Bielefeld",
      "SC Paderborn|0|Paderborn", "Greuther Furth|0|Furth", "Eintracht Braunschweig|0|Braunschweig",
      "1. FC Magdeburg|0|Magdeburg", "Energie Cottbus|0|Cottbus", "MSV Duisburg|0|Duisburg",
      "FC Ingolstadt|0|Ingolstadt", "SV Elversberg|0|Elversberg", "SV Sandhausen|0|Sandhausen",
    ],
  },
  {
    id: "spanish-clubs",
    q: "Name a Spanish football club",
    answers: [
      "Real Madrid|5", "Barcelona|5|Barca|FC Barcelona", "Atletico Madrid|5|Atletico|Atleti",
      "Sevilla|4", "Real Betis|3|Betis", "Valencia|4", "Villarreal|3", "Athletic Bilbao|3|Athletic Club|Athletic",
      "Real Sociedad|3|Sociedad", "Celta Vigo|2|Celta", "Espanyol|2", "Getafe|2", "Osasuna|1",
      "Mallorca|2|Real Mallorca|RCD Mallorca", "Rayo Vallecano|2|Rayo", "Girona|2", "Las Palmas|1|UD Las Palmas",
      "Alaves|1|Deportivo Alaves", "Cadiz|1", "Granada|1", "Almeria|0", "Levante|1",
      "Real Valladolid|1|Valladolid", "Elche|0", "Leganes|0", "Deportivo La Coruna|2|Deportivo|Depor",
      "Malaga|2", "Racing Santander|0|Racing", "Real Zaragoza|1|Zaragoza", "Sporting Gijon|0|Sporting",
      "Real Oviedo|0|Oviedo", "Eibar|0|SD Eibar", "Tenerife|0|CD Tenerife",
    ],
  },
  {
    id: "italian-clubs",
    q: "Name an Italian football club",
    answers: [
      "Juventus|5|Juve", "AC Milan|5|Milan", "Inter Milan|5|Inter|Internazionale", "Napoli|4",
      "Roma|4|AS Roma", "Lazio|3", "Atalanta|3", "Fiorentina|3", "Torino|2", "Bologna|2", "Genoa|2",
      "Sampdoria|2", "Udinese|2", "Cagliari|1", "Hellas Verona|1|Verona", "Parma|2", "Lecce|1",
      "Empoli|1", "Sassuolo|1", "Monza|1", "Como|2", "Salernitana|0", "Frosinone|0", "Palermo|1",
      "Bari|0", "Venezia|1", "Cremonese|0", "Spezia|0", "Brescia|0", "Pisa|0", "Catania|0",
      "Chievo|1|Chievo Verona", "Livorno|0", "Perugia|0", "Reggina|0", "Ascoli|0", "Modena|0",
      "Cesena|0", "Pescara|0",
    ],
  },
  {
    id: "spurs-managers",
    q: "Name someone who has managed Tottenham Hotspur (permanent or caretaker)",
    answers: [
      "Mauricio Pochettino|5|Pochettino|Poch", "Jose Mourinho|4|Mourinho", "Antonio Conte|4|Conte",
      "Ange Postecoglou|4|Postecoglou|Ange", "Harry Redknapp|4|Redknapp", "Thomas Frank|3|Frank",
      "Roberto De Zerbi|3|De Zerbi", "Igor Tudor|2|Tudor", "Nuno Espirito Santo|3|Nuno",
      "Andre Villas-Boas|2|Villas-Boas|AVB", "Tim Sherwood|2|Sherwood", "Martin Jol|2|Jol",
      "Juande Ramos|2|Ramos", "Glenn Hoddle|2|Hoddle", "George Graham|1|Graham",
      "Christian Gross|1|Gross", "Gerry Francis|0|Francis", "Ossie Ardiles|1|Ardiles",
      "Terry Venables|1|Venables", "David Pleat|0|Pleat", "Peter Shreeves|0|Shreeves",
      "Keith Burkinshaw|0|Burkinshaw", "Bill Nicholson|2|Nicholson", "Jacques Santini|0|Santini",
      "Ryan Mason|2|Mason", "Cristian Stellini|0|Stellini", "Arthur Rowe|0|Rowe", "Terry Neill|0|Neill",
      "Doug Livermore|0|Livermore",
    ],
  },
  {
    id: "national-nicknames",
    q: "Name a national team's nickname",
    answers: [
      "Three Lions|5", "Les Bleus|4", "Selecao|3|Seleção|A Selecao", "Azzurri|3|Gli Azzurri",
      "La Albiceleste|3|Albiceleste", "La Roja|4|La Furia Roja", "Oranje|3|Clockwork Orange",
      "Die Mannschaft|3|Mannschaft", "Red Devils|2|Les Diables Rouges", "Socceroos|2",
      "Super Eagles|2", "Black Stars|1", "Indomitable Lions|1", "Atlas Lions|2|Les Lions de l'Atlas", "Elephants|0|Les Elephants",
      "Pharaohs|1", "Samurai Blue|2", "Taegeuk Warriors|0", "All Whites|0", "Vatreni|1|Blazers",
      "La Celeste|0|Celeste", "El Tri|2", "Bafana Bafana|2", "Chipolopolo|0", "Eagles of Carthage|0",
      "Desert Foxes|0", "Lions of Teranga|0|Teranga Lions", "Dragons|1|The Dragons",
      "Selecao das Quinas|0", "Danish Dynamite|1", "Blagult|0|Blue-Yellow",
      "Leopards|0", "La Tricolor|0", "Los Cafeteros|0|Cafeteros",
      "Team Melli|0", "Green Falcons|0", "Reggae Boyz|1", "Boys in Green|1",
      "USMNT|2|Stars and Stripes|The Yanks",
    ],
  },
  {
    id: "english-nicknames",
    q: "Name an English club's nickname",
    answers: [
      "Gunners|5|The Gunners", "Red Devils|5|The Red Devils", "Spurs|4|Lilywhites", "Toffees|4|The Toffees",
      "Hammers|4|Irons", "Magpies|4|The Magpies", "Reds|3|The Reds", "Blues|3|The Blues", "Citizens|3|Cityzens",
      "Villans|3|The Villa", "Seagulls|3|Albion", "Bees|2|The Bees", "Cherries|2|The Cherries",
      "Eagles|2|The Eagles", "Wolves|3", "Foxes|3|The Foxes", "Saints|3|The Saints", "Clarets|2|The Clarets",
      "Blades|2|The Blades", "Canaries|3|The Canaries", "Hornets|2|The Hornets", "Baggies|2|Throstles",
      "Potters|2|The Potters", "Black Cats|2|The Black Cats", "Tractor Boys|2", "Owls|2|The Owls",
      "Royals|1|The Royals", "Hatters|1|The Hatters", "Cottagers|1|The Cottagers", "Tricky Trees|1|Forest",
      "Peacocks|0|Whites", "Rams|1|The Rams", "Terriers|1|The Terriers", "Robins|1|The Robins",
      "Addicks|1|The Addicks", "Trotters|1|The Trotters", "Latics|1|The Latics", "Rovers|0",
      "Pompey|2", "Posh|1|The Posh", "Tigers|1|The Tigers", "Boro|2", "Lions|1|The Lions",
      "Seasiders|1|Tangerines", "Shrimpers|0", "Pirates|0|Gas|Gasheads", "Gills|0|The Gills",
      "Cobblers|0", "Valiants|0", "Mariners|0", "Grecians|0", "Pilgrims|0", "Quakers|0", "Shrews|0",
      "Cod Army|0", "Imps|0", "Dons|0", "Stags|0", "Hoops|1|R's",
    ],
  },
  {
    id: "derbies",
    q: "Name a famous football derby or rivalry",
    answers: [
      "El Clasico|5|Clasico", "North London derby|5|NLD", "Manchester derby|4", "Merseyside derby|4",
      "Old Firm|4|Old Firm derby", "Der Klassiker|3|Klassiker", "Revierderby|2", "Madrid derby|3|El Derbi Madrileno",
      "Derby della Madonnina|3|Milan derby|Derby di Milano", "Derby d'Italia|2", "Derby della Capitale|2|Rome derby",
      "Le Classique|2|Classique", "Superclasico|3|Superclásico", "Tyne-Wear derby|3|Tyne Wear derby",
      "Black Country derby|1", "Steel City derby|1", "East Midlands derby|1", "M23 derby|2",
      "Second City derby|2|Birmingham derby", "South Coast derby|2", "Severnside derby|0",
      "South Wales derby|1", "Intercontinental derby|2|Istanbul derby", "Eternal derby|0",
      "Edinburgh derby|1", "Dundee derby|0", "Seville derby|0|Gran Derbi", "Basque derby|0",
      "Derby della Mole|0|Turin derby", "Derby della Lanterna|0|Genoa derby", "North West derby|3",
      "Roses derby|0|Roses rivalry", "West London derby|0", "Bristol derby|0", "Tees-Wear derby|0",
      "El Derbi Barceloni|0|Barcelona derby", "Lancashire derby|0", "De Klassieker|0|Klassieker",
      "O Classico|0|O Clássico", "Lisbon derby|0|Derby de Lisboa", "Derby of the Eternal Enemies|0|Olympiacos v Panathinaikos",
    ],
  },
  {
    id: "body-parts",
    q: "Name a body part you can legally score a goal with",
    answers: [
      "Foot|5|Feet|Left foot|Right foot", "Head|5", "Chest|4", "Knee|3", "Thigh|3", "Shin|2",
      "Heel|3|Back heel|Backheel", "Toe|2|Toe poke|Toe-poke", "Shoulder|3", "Back|2", "Bum|2|Backside|Bottom|Arse|Butt",
      "Stomach|2|Belly|Tummy", "Hip|1", "Ankle|1", "Face|1", "Calf|0", "Forehead|1", "Nose|0",
      "Neck|0", "Chin|0", "Instep|0", "Sole|0", "Ear|0", "Groin|0",
    ],
  },
  {
    id: "skill-moves",
    q: "Name a skill move or trick",
    answers: [
      "Step-over|5|Stepover|Step over|Scissors", "Nutmeg|4|Meg", "Rainbow flick|4|Rainbow",
      "Cruyff turn|4|Cruyff", "Elastico|3|Flip flap|Flip-flap|Rivelino", "Rabona|3", "Panenka|3",
      "Bicycle kick|3|Overhead kick", "Marseille turn|3|Roulette|Zidane roulette|Zidane turn|Maradona turn",
      "Scorpion kick|2|Scorpion", "La Croqueta|2|Croqueta", "Heel flick|2|Back heel|Backheel",
      "Chop|2|Ronaldo chop", "Drag back|2|Drag-back|Pull back", "Sombrero|1|Sombrero flick",
      "Body feint|2|Feint", "Lollipop|0", "Okocha flick|1", "McGeady spin|0",
      "Seal dribble|0", "Chip|1|Lob", "Trivela|2|Outside of the boot", "Knuckleball|1",
      "Hocus pocus|0", "Berba spin|0", "Bolasie flick|0", "Sole roll|0|Sole drag", "Fake shot|1|Shot fake",
      "Ball roll|0", "Around the world|0",
    ],
  },
  {
    id: "pitch-features",
    q: "Name a marking or feature on a football pitch",
    answers: [
      "Penalty spot|5|Spot", "Centre circle|5|Center circle", "Halfway line|4", "Goal|4|Goals|Goalpost",
      "Penalty area|4|Penalty box|18-yard box|Box", "Six-yard box|3|Goal area|6 yard box",
      "Corner flag|3", "Touchline|3|Sideline", "Goal line|3", "Crossbar|3|Bar", "Net|2|Goal net",
      "Post|3|Goalposts|Upright", "Centre spot|2|Center spot|Kick-off spot", "Penalty arc|2|The D|D",
      "Corner arc|1|Corner quadrant", "Technical area|1", "Dugout|0|Bench", "Grass|0|Turf",
    ],
  },
  {
    id: "positions",
    q: "Name a playing position or role",
    answers: [
      "Goalkeeper|5|Keeper|GK|Goalie", "Striker|5|Centre-forward|Center forward|CF|ST",
      "Centre-back|4|Center back|CB|Central defender", "Winger|4|Left winger|Right winger",
      "Full-back|4|Fullback|Left-back|Right-back|LB|RB", "Central midfielder|3|CM|Midfielder",
      "Attacking midfielder|3|CAM|Number 10|No. 10", "Defensive midfielder|3|CDM|Holding midfielder|Number 6",
      "Wing-back|3|Wingback", "Sweeper|2|Libero", "False nine|2|False 9", "Box-to-box midfielder|2|Box to box",
      "Second striker|1|Shadow striker", "Inside forward|0", "Regista|0|Deep-lying playmaker",
      "Trequartista|0", "Mezzala|0", "Target man|1", "Poacher|1", "Anchor|1|Anchor man", "Stopper|0",
      "Inverted winger|2", "Inverted full-back|0|Inverted fullback", "Sweeper keeper|1", "Wide midfielder|2|Left midfielder|Right midfielder",
    ],
  },
  {
    id: "ref-decisions",
    q: "Name something a referee can award or show",
    answers: [
      "Penalty|5|Spot kick|Pen", "Yellow card|5|Booking|Caution|Yellow", "Red card|5|Sending off|Red|Straight red",
      "Free kick|4|Direct free kick", "Corner|4|Corner kick", "Offside|4", "Added time|4|Stoppage time|Injury time|Extra time added",
      "Throw-in|4|Throw in|Throw", "Goal kick|3", "Foul|3|Foul given", "Handball|3|Hand ball", "Goal|3",
      "Advantage|2|Play on", "Second yellow|2|Two yellows|Second yellow card", "Indirect free kick|2",
      "Foul throw|2|Foul throw-in|Foul throw in", "Disallowed goal|2|No goal|Goal disallowed",
      "Drop ball|1|Dropped ball", "Kick-off|1|Kick off", "Penalty retake|1|Retake|Retaken penalty", "VAR review|1|On-field review|Check",
      "Sin bin|0|Sin-bin", "Free kick retake|0", "Abandonment|0|Abandoned match|Match abandoned",
    ],
  },
  {
    id: "kit-brands",
    q: "Name a brand that makes football kits or boots",
    answers: [
      "Nike|5", "Adidas|5", "Puma|4", "New Balance|3", "Umbro|3", "Under Armour|2", "Mizuno|2",
      "Kappa|2", "Hummel|2", "Macron|2", "Joma|1", "Le Coq Sportif|1", "Lotto|1", "Diadora|1",
      "Errea|1", "Castore|2", "Admiral|1", "Uhlsport|0", "Asics|1", "Kelme|0", "Reebok|2",
      "Warrior|1", "Fila|0", "Skechers|0", "Pony|0", "Patrick|0", "Mitre|1", "Select|0", "Jako|0", "Marathon|0", "Charly|0", "Penalty|0", "Topper|0", "Athleta|0", "Givova|0",
      "Saller|0", "Erima|0", "Masita|0",
    ],
  },
  {
    id: "competitions",
    q: "Name a football competition or cup",
    answers: [
      "World Cup|5|FIFA World Cup", "Champions League|5|UCL|European Cup", "Premier League|5|EPL",
      "FA Cup|4", "Europa League|4|UEFA Cup", "Carabao Cup|3|League Cup|EFL Cup", "Euros|4|European Championship",
      "Copa America|2", "Conference League|2|Europa Conference League", "Community Shield|2|Charity Shield",
      "Club World Cup|2", "Super Cup|1|UEFA Super Cup", "Nations League|1", "Copa del Rey|2",
      "DFB-Pokal|1|DFB Pokal|Pokal", "Coppa Italia|1", "Coupe de France|1", "Copa Libertadores|1|Libertadores",
      "Copa Sudamericana|0", "Africa Cup of Nations|2|AFCON", "Asian Cup|1|AFC Asian Cup", "Gold Cup|1",
      "Scottish Cup|1", "EFL Trophy|1|Papa John's Trophy|Vertu Trophy", "Cup Winners' Cup|0",
      "Intertoto Cup|0", "Confederations Cup|0", "Olympics|1|Olympic football", "Supercopa|0|Supercopa de Espana",
      "Championship|2|EFL Championship", "League One|1", "League Two|1", "La Liga|3", "Serie A|2",
      "Bundesliga|2", "Ligue 1|2", "Eredivisie|1", "MLS|1|Major League Soccer", "Saudi Pro League|1",
      "Scottish Premiership|1|SPL", "Women's Super League|1|WSL", "Fairs Cup|0|Inter-Cities Fairs Cup",
      "Intercontinental Cup|0", "National League|1",
    ],
  },
  {
    id: "awards",
    q: "Name an individual award in football",
    answers: [
      "Ballon d'Or|5|Ballon dOr", "Golden Boot|5", "Golden Glove|4", "Golden Ball|3",
      "Puskas Award|4|Puskas", "Player of the Season|2|Premier League Player of the Season",
      "PFA Player of the Year|3|PFA Players' Player of the Year", "FWA Footballer of the Year|1",
      "Young Player of the Year|2|PFA Young Player", "The Best FIFA Men's Player|2|FIFA Best|The Best",
      "Golden Shoe|2|European Golden Shoe", "Kopa Trophy|1|Kopa", "Yashin Trophy|1|Yashin",
      "Gerd Muller Trophy|0", "Golden Boy|2", "Player of the Month|2", "Manager of the Month|1",
      "Man of the Match|2|Player of the Match", "Goal of the Month|1", "Goal of the Season|1",
      "Manager of the Year|1|Manager of the Season", "Johan Cruyff Trophy|0", "Socrates Award|0",
      "Playmaker Award|0", "Golden Foot|0", "UEFA Men's Player of the Year|1", "Pichichi|0|Pichichi Trophy",
      "Capocannoniere|0", "Torjagerkanone|0",
    ],
  },
  {
    id: "one-name-players",
    q: "Name a footballer known by a single name (like Pelé)",
    answers: [
      "Pele|5", "Ronaldinho|5", "Ronaldo|3", "Neymar|4", "Kaka|4", "Rivaldo|2", "Romario|2", "Zico|2",
      "Garrincha|2", "Cafu|3", "Hulk|1", "Fred|2", "Fernandinho|1", "Casemiro|3", "Marcelo|2", "Alisson|2",
      "Ederson|2", "Raul|2", "Fabinho|2", "Jorginho|2", "Willian|1", "Oscar|1", "Rodri|3", "Pedri|3", "Gavi|2",
      "Isco|2", "Koke|1", "Raphinha|2", "Rodrygo|1", "Endrick|1", "Antony|1", "Richarlison|2",
      "Bebeto|1", "Juninho|1", "Denilson|0", "Robinho|1", "Adriano|1", "Socrates|1", "Eusebio|2",
      "Nani|1", "Pepe|1", "Deco|1", "Xavi|3", "Joselu|0", "Vitinha|1", "Vinicius|2|Vini|Vinicius Junior",
      "Rivelino|0", "Jairzinho|0", "Tostao|0", "Didi|0", "Vava|0", "Dida|0", "Elano|0", "Anderson|0",
      "Paulinho|0", "Gabriel|0", "Savinho|0", "Joelinton|0",
      "Thiago|1", "Kleberson|0", "Edmilson|0", "Lucio|0", "Emerson|0",
    ],
  },
  {
    id: "goal-words",
    q: "Name a word or phrase used to describe a goal",
    answers: [
      "Screamer|5|Screamers", "Golazo|5|Golaso|Golazzo", "Worldie|4|Worldy|Worldies|World-class goal",
      "Amazing|4", "Banger|3|Bangers", "Rocket|3|Absolute rocket|Rocket shot", "Belter|3", "Stunner|3|Stunning",
      "Spectacular|3", "Incredible|3", "Thunderbolt|3|Thunder strike", "Tap-in|3|Tap in", "Brilliant|3",
      "Sitter|2", "Wondergoal|2|Wonder goal|Wonder strike|Wonderstrike", "Beauty|2|Beaut|Absolute beauty",
      "Peach|2|Absolute peach", "Cracker|2|Crackerjack", "Unbelievable|2", "Sensational|2", "Sublime|2",
      "Unstoppable|2", "Top bins|2|Top corner|Postage stamp", "Fluke|2|Flukey|Fluky", "Lucky|2", "Clinical|2",
      "Superb|2", "Class|2|Classy|Quality", "Unreal|2", "Insane|2", "Scorcher|1|Scorching", "Pearler|0",
      "Corker|0", "Pile-driver|1|Piledriver", "Howitzer|0", "Net-buster|0|Netbuster", "Rasper|0",
      "Daisy-cutter|0|Daisy cutter", "Exocet|0", "Jammy|1", "Scrappy|1",
      "Scuffed|1|Scuff|Shinner", "Cheeky|1", "Audacious|0", "Outrageous|1", "Ridiculous|1", "Magnificent|1",
      "Phenomenal|1", "Wonderful|1", "Composed|0", "Mental|1", "Poacher's goal|0|Poachers goal",
      "Consolation|1|Consolation goal", "Equaliser|1|Equalizer", "Winner|1|Late winner", "Opener|1",
      "Goal of the season|1|Goal of the season contender", "Goal of the month|0", "Puskas contender|0|Puskas",
      "Team goal|1", "Solo goal|1|Solo effort", "Own goal|1|OG", "Howler|1", "Gift|0", "Scramble|0",
      "Pinpoint|0", "Fine finish|1|Great finish|Lovely finish", "Hit|1|What a hit", "Strike|1|What a strike",
    ],
  },
  {
    id: "english-grounds",
    q: "Name a current or former English football ground",
    answers: [
      "Old Trafford|5", "Anfield|5", "Emirates Stadium|4|Emirates", "Tottenham Hotspur Stadium|4|Spurs Stadium",
      "Stamford Bridge|4", "Etihad Stadium|4|Etihad|City of Manchester Stadium", "Goodison Park|3|Goodison",
      "Hill Dickinson Stadium|1|Bramley-Moore Dock|Everton Stadium", "Villa Park|3", "St James' Park|3|St James Park",
      "London Stadium|2|Olympic Stadium", "Selhurst Park|2", "Craven Cottage|2", "Gtech Community Stadium|1|Brentford Community Stadium",
      "Molineux|2", "King Power Stadium|2", "Elland Road|2", "City Ground|2", "Amex Stadium|2|Falmer Stadium|Amex",
      "Vitality Stadium|1|Dean Court", "St Mary's|1|St Mary's Stadium", "Turf Moor|2", "Bramall Lane|1",
      "Carrow Road|1", "Vicarage Road|1", "The Hawthorns|1|Hawthorns", "Stadium of Light|2",
      "Portman Road|1", "Hillsborough|2", "White Hart Lane|3", "Highbury|2", "Maine Road|1", "Upton Park|2|Boleyn Ground",
      "Riverside Stadium|1", "Kenilworth Road|0", "The Valley|1", "The Den|1", "Loftus Road|1",
      "Ewood Park|1", "Deepdale|0", "Fratton Park|1", "Pride Park|1", "Ashton Gate|0", "St Andrew's|1",
      "Bet365 Stadium|0|Britannia Stadium", "Filbert Street|0", "The Dell|0", "Roker Park|0", "Ayresome Park|0",
      "Baseball Ground|0", "Plough Lane|0", "Griffin Park|0", "Wembley|5",
    ],
  },
];

// ---- Shared helpers (used by the page and by the server) ----

export function normalise(s) {
  return String(s || "")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’`.]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(the|fc|afc|cf|sc)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Turns "Name|pop|alias" strings into objects. Done once per prompt.
export function parsePrompt(p) {
  if (p._parsed) return p._parsed;
  const list = p.answers.map((row) => {
    const [name, pop, ...aliases] = row.split("|");
    const key = normalise(name).replace(/ /g, "-");
    const forms = [name, ...aliases].map(normalise).filter(Boolean);
    const n = Number(pop);
    return { key, name, pop: Number.isFinite(n) ? n : 1, forms };
  });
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
export const WARMUP = 30; // players needed before crowd counts fully take over

function seedShare(prompt, answer) {
  const list = parsePrompt(prompt);
  if (!prompt._total) prompt._total = list.reduce((t, a) => t + (WEIGHT[a.pop] ?? 1), 0);
  return (WEIGHT[answer.pop] ?? 1) / prompt._total;
}

// share = how many players gave this answer (0..1). Blends the starting guess with real counts.
export function shareFor(prompt, answer, stats) {
  const seed = seedShare(prompt, answer);
  const players = stats?.players || 0;
  if (!players) return seed;
  const real = (stats.counts?.[answer.key] || 0) / players;
  const w = Math.min(1, players / WARMUP);
  return w * real + (1 - w) * seed;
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
