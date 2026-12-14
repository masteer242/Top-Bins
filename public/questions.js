// Top Bins question bank.
// Each answer is "Display name|popularity|alias|alias..."
// Popularity is the starting guess of how common an answer is (5 = everyone says it, 1 = almost nobody).
// Once enough people have played, real crowd counts take over from these guesses.

export const PROMPTS = [
  {
    id: "wc-winners",
    q: "Name a country that has won the men's World Cup",
    answers: [
      "Brazil|5", "Germany|5|West Germany", "Argentina|5", "Italy|4", "France|5",
      "Spain|5", "England|3", "Uruguay|2",
    ],
  },
  {
    id: "euro-winners",
    q: "Name a country that has won the men's European Championship",
    answers: [
      "Spain|5", "Germany|4|West Germany", "Italy|4", "France|4", "Portugal|4",
      "Netherlands|3|Holland", "Greece|3", "Denmark|2", "Soviet Union|1|USSR",
      "Czechoslovakia|1",
    ],
  },
  {
    id: "copa-winners",
    q: "Name a country that has won the Copa América",
    answers: [
      "Argentina|5", "Brazil|5", "Uruguay|4", "Chile|3", "Colombia|2",
      "Paraguay|1", "Peru|1", "Bolivia|1",
    ],
  },
  {
    id: "wc-hosts",
    q: "Name a country that has hosted (or co-hosted) a men's World Cup",
    answers: [
      "Qatar|5", "Russia|4", "Brazil|4", "Germany|4|West Germany", "South Africa|3",
      "USA|5|United States|America|United States of America", "Mexico|4", "Canada|4",
      "France|3", "England|3", "Japan|2", "South Korea|2|Korea", "Italy|2", "Spain|2",
      "Argentina|2", "Uruguay|2", "Switzerland|1", "Sweden|1", "Chile|1",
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
      "Rasunda|1|Rasunda Stadium", "Wankdorf|1|Wankdorf Stadium",
      "Estadio Nacional|1|Estadio Nacional de Chile", "Stade Olympique de Colombes|1|Colombes",
      "Stadio Nazionale PNF|1|Stadio Nazionale",
    ],
  },
  {
    id: "pl-winners",
    q: "Name a club that has won the Premier League",
    answers: [
      "Manchester United|5|Man United|Man Utd|United", "Manchester City|5|Man City|City",
      "Arsenal|5", "Chelsea|4", "Liverpool|5", "Leicester City|3|Leicester", "Blackburn Rovers|2|Blackburn",
    ],
  },
  {
    id: "ucl-winners",
    q: "Name a club that has won the European Cup / Champions League",
    answers: [
      "Real Madrid|5", "AC Milan|3|Milan", "Bayern Munich|4|Bayern|FC Bayern|Bayern Munchen",
      "Liverpool|4", "Barcelona|4|Barca|FC Barcelona", "Ajax|2", "Inter Milan|3|Inter|Internazionale",
      "Manchester United|3|Man United|Man Utd", "Juventus|2|Juve", "Chelsea|3", "Benfica|1",
      "Nottingham Forest|2|Forest", "Porto|2|FC Porto", "Manchester City|3|Man City",
      "Paris Saint-Germain|4|PSG|Paris", "Celtic|1", "Hamburg|1|Hamburger SV|HSV",
      "Steaua Bucharest|1|Steaua|FCSB", "Marseille|1|Olympique de Marseille|OM",
      "Borussia Dortmund|2|Dortmund|BVB", "Feyenoord|1", "Aston Villa|1|Villa",
      "PSV Eindhoven|1|PSV", "Red Star Belgrade|1|Red Star|Crvena Zvezda",
    ],
  },
  {
    id: "laliga-champs",
    q: "Name a club that has won La Liga",
    answers: [
      "Real Madrid|5", "Barcelona|5|Barca|FC Barcelona", "Atletico Madrid|4|Atletico|Atleti",
      "Athletic Bilbao|2|Athletic Club|Athletic", "Valencia|2", "Real Sociedad|1|Sociedad",
      "Deportivo La Coruna|2|Deportivo|Depor", "Sevilla|2", "Real Betis|1|Betis",
    ],
  },
  {
    id: "bundesliga-champs",
    q: "Name a club that has won the Bundesliga",
    answers: [
      "Bayern Munich|5|Bayern|FC Bayern|Bayern Munchen", "Borussia Dortmund|5|Dortmund|BVB",
      "Bayer Leverkusen|4|Leverkusen", "Borussia Monchengladbach|2|Gladbach|Monchengladbach",
      "Werder Bremen|2|Bremen|Werder", "Hamburg|2|Hamburger SV|HSV", "VfB Stuttgart|2|Stuttgart",
      "Kaiserslautern|1|1. FC Kaiserslautern", "VfL Wolfsburg|2|Wolfsburg", "1. FC Koln|1|Koln|Cologne|FC Koln",
      "1860 Munich|1|TSV 1860|1860 Munchen", "1. FC Nurnberg|1|Nurnberg|Nuremberg",
      "Eintracht Braunschweig|1|Braunschweig",
    ],
  },
  {
    id: "seriea-champs",
    q: "Name a club that has won the Italian league title (Serie A / Scudetto)",
    answers: [
      "Juventus|5|Juve", "Inter Milan|5|Inter|Internazionale", "AC Milan|5|Milan", "Napoli|4",
      "Roma|3|AS Roma", "Lazio|2", "Genoa|1", "Torino|1", "Bologna|1", "Fiorentina|1",
      "Cagliari|1", "Sampdoria|1", "Hellas Verona|1|Verona", "Pro Vercelli|1", "Casale|1", "Novese|1",
    ],
  },
  {
    id: "ligue1-champs",
    q: "Name a club that has won the French league title (Ligue 1)",
    answers: [
      "Paris Saint-Germain|5|PSG|Paris", "Marseille|4|Olympique de Marseille|OM", "Lyon|4|Olympique Lyonnais|OL",
      "Monaco|3|AS Monaco", "Lille|3|LOSC", "Saint-Etienne|2|St Etienne|ASSE", "Nantes|2",
      "Bordeaux|2|Girondins de Bordeaux", "Reims|1|Stade de Reims", "Nice|1|OGC Nice",
      "Montpellier|1", "Lens|1|RC Lens", "Auxerre|1", "Sochaux|1", "Strasbourg|1",
      "Sete|1", "Roubaix-Tourcoing|1|CO Roubaix-Tourcoing", "Racing Club de Paris|1|Racing Paris|RC Paris", "Olympique Lillois|1",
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
      "Dagenham & Redbridge|1|Dagenham|Dagenham and Redbridge", "Wealdstone|1", "Dulwich Hamlet|1",
      "Hendon|1", "Enfield Town|1|Enfield", "Hampton & Richmond Borough|1|Hampton and Richmond",
      "Welling United|1|Welling", "Kingstonian|1", "Hayes & Yeading|1|Hayes and Yeading",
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
      "Darmstadt 98|1|Darmstadt", "Holstein Kiel|1|Kiel", "Hansa Rostock|1|Rostock", "Dynamo Dresden|1|Dresden",
      "Karlsruher SC|1|Karlsruhe", "1860 Munich|1|TSV 1860|1860 Munchen", "Arminia Bielefeld|1|Bielefeld",
      "SC Paderborn|1|Paderborn", "Greuther Furth|1|Furth", "Eintracht Braunschweig|1|Braunschweig",
      "1. FC Magdeburg|1|Magdeburg", "Energie Cottbus|1|Cottbus", "MSV Duisburg|1|Duisburg",
      "FC Ingolstadt|1|Ingolstadt", "SV Elversberg|1|Elversberg", "SV Sandhausen|1|Sandhausen",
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
      "Alaves|1|Deportivo Alaves", "Cadiz|1", "Granada|1", "Almeria|1", "Levante|1",
      "Real Valladolid|1|Valladolid", "Elche|1", "Leganes|1", "Deportivo La Coruna|2|Deportivo|Depor",
      "Malaga|2", "Racing Santander|1|Racing", "Real Zaragoza|1|Zaragoza", "Sporting Gijon|1|Sporting",
      "Real Oviedo|1|Oviedo", "Eibar|1|SD Eibar", "Tenerife|1|CD Tenerife",
    ],
  },
  {
    id: "italian-clubs",
    q: "Name an Italian football club",
    answers: [
      "Juventus|5|Juve", "AC Milan|5|Milan", "Inter Milan|5|Inter|Internazionale", "Napoli|4",
      "Roma|4|AS Roma", "Lazio|3", "Atalanta|3", "Fiorentina|3", "Torino|2", "Bologna|2", "Genoa|2",
      "Sampdoria|2", "Udinese|2", "Cagliari|1", "Hellas Verona|1|Verona", "Parma|2", "Lecce|1",
      "Empoli|1", "Sassuolo|1", "Monza|1", "Como|2", "Salernitana|1", "Frosinone|1", "Palermo|1",
      "Bari|1", "Venezia|1", "Cremonese|1", "Spezia|1", "Brescia|1", "Pisa|1", "Catania|1",
      "Chievo|1|Chievo Verona", "Livorno|1", "Perugia|1", "Reggina|1", "Ascoli|1", "Modena|1",
      "Cesena|1", "Pescara|1",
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
      "Christian Gross|1|Gross", "Gerry Francis|1|Francis", "Ossie Ardiles|1|Ardiles",
      "Terry Venables|1|Venables", "David Pleat|1|Pleat", "Peter Shreeves|1|Shreeves",
      "Keith Burkinshaw|1|Burkinshaw", "Bill Nicholson|2|Nicholson", "Jacques Santini|1|Santini",
      "Ryan Mason|2|Mason", "Cristian Stellini|1|Stellini", "Arthur Rowe|1|Rowe", "Terry Neill|1|Neill",
      "Doug Livermore|1|Livermore",
    ],
  },
  {
    id: "national-nicknames",
    q: "Name a national team's nickname",
    answers: [
      "Three Lions|5", "Les Bleus|4", "Selecao|3|Seleção|A Selecao", "Azzurri|3|Gli Azzurri",
      "La Albiceleste|3|Albiceleste", "La Roja|4|La Furia Roja", "Oranje|3|Clockwork Orange",
      "Die Mannschaft|3|Mannschaft", "Red Devils|2|Les Diables Rouges", "Socceroos|2",
      "Super Eagles|2", "Black Stars|1", "Indomitable Lions|1", "Atlas Lions|2|Les Lions de l'Atlas", "Elephants|1|Les Elephants",
      "Pharaohs|1", "Samurai Blue|2", "Taegeuk Warriors|1", "All Whites|1", "Vatreni|1|Blazers",
      "La Celeste|1|Celeste", "El Tri|2", "Bafana Bafana|2", "Chipolopolo|1", "Eagles of Carthage|1",
      "Desert Foxes|1", "Lions of Teranga|1|Teranga Lions", "Dragons|1|The Dragons",
      "Selecao das Quinas|1", "Danish Dynamite|1", "Blagult|1|Blue-Yellow",
      "Leopards|1", "La Tricolor|1", "Los Cafeteros|1|Cafeteros",
      "Team Melli|1", "Green Falcons|1", "Reggae Boyz|1", "Boys in Green|1",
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
      "Peacocks|1|Whites", "Rams|1|The Rams", "Terriers|1|The Terriers", "Robins|1|The Robins",
      "Addicks|1|The Addicks", "Trotters|1|The Trotters", "Latics|1|The Latics", "Rovers|1",
      "Pompey|2", "Posh|1|The Posh", "Tigers|1|The Tigers", "Boro|2", "Lions|1|The Lions",
      "Seasiders|1|Tangerines", "Shrimpers|1", "Pirates|1|Gas|Gasheads", "Gills|1|The Gills",
      "Cobblers|1", "Valiants|1", "Mariners|1", "Grecians|1", "Pilgrims|1", "Quakers|1", "Shrews|1",
      "Cod Army|1", "Imps|1", "Dons|1", "Stags|1", "Hoops|1|R's",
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
      "Second City derby|2|Birmingham derby", "South Coast derby|2", "Severnside derby|1",
      "South Wales derby|1", "Intercontinental derby|2|Istanbul derby", "Eternal derby|1",
      "Edinburgh derby|1", "Dundee derby|1", "Seville derby|1|Gran Derbi", "Basque derby|1",
      "Derby della Mole|1|Turin derby", "Derby della Lanterna|1|Genoa derby", "North West derby|3",
      "Roses derby|1|Roses rivalry", "West London derby|1", "Bristol derby|1", "Tees-Wear derby|1",
      "El Derbi Barceloni|1|Barcelona derby", "Lancashire derby|1", "De Klassieker|1|Klassieker",
      "O Classico|1|O Clássico", "Lisbon derby|1|Derby de Lisboa", "Derby of the Eternal Enemies|1|Olympiacos v Panathinaikos",
    ],
  },
  {
    id: "body-parts",
    q: "Name a body part you can legally score a goal with",
    answers: [
      "Foot|5|Feet|Left foot|Right foot", "Head|5", "Chest|4", "Knee|3", "Thigh|3", "Shin|2",
      "Heel|3|Back heel|Backheel", "Toe|2|Toe poke|Toe-poke", "Shoulder|3", "Back|2", "Bum|2|Backside|Bottom|Arse|Butt",
      "Stomach|2|Belly|Tummy", "Hip|1", "Ankle|1", "Face|1", "Calf|1", "Forehead|1", "Nose|1",
      "Neck|1", "Chin|1", "Instep|1", "Sole|1", "Ear|1", "Groin|1",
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
      "Body feint|2|Feint", "Lollipop|1", "Okocha flick|1", "McGeady spin|1",
      "Seal dribble|1", "Chip|1|Lob", "Trivela|2|Outside of the boot", "Knuckleball|1",
      "Hocus pocus|1", "Berba spin|1", "Bolasie flick|1", "Sole roll|1|Sole drag", "Fake shot|1|Shot fake",
      "Ball roll|1", "Around the world|1",
    ],
  },
  {
    id: "pitch-features",
    q: "Name a marking or feature on a football pitch",
    answers: [
      "Penalty spot|5|Spot", "Centre circle|5|Center circle", "Halfway line|4", "Goal|4|Goals|Goalpost",
      "Penalty area|4|Penalty box|18-yard box|Box", "Six-yard box|3|Goal area|6 yard box",
      "Corner flag|3", "Touchline|3|Sideline", "Goal line|3", "Crossbar|2|Bar", "Net|2|Goal net",
      "Post|2|Goalposts|Upright", "Centre spot|2|Center spot|Kick-off spot", "Penalty arc|2|The D|D",
      "Corner arc|1|Corner quadrant", "Technical area|1", "Dugout|1|Bench", "Grass|1|Turf",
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
      "Second striker|1|Shadow striker", "Inside forward|1", "Regista|1|Deep-lying playmaker",
      "Trequartista|1", "Mezzala|1", "Target man|1", "Poacher|1", "Anchor|1|Anchor man", "Stopper|1",
      "Inverted winger|2", "Inverted full-back|1|Inverted fullback", "Sweeper keeper|1", "Wide midfielder|2|Left midfielder|Right midfielder",
    ],
  },
  {
    id: "ref-decisions",
    q: "Name something a referee can award or show",
    answers: [
      "Penalty|5|Spot kick", "Yellow card|5|Booking|Caution", "Red card|5|Sending off",
      "Free kick|4|Direct free kick", "Corner|3|Corner kick", "Throw-in|3|Throw in", "Goal kick|3",
      "Offside|3", "Indirect free kick|2", "Advantage|2|Play on", "Drop ball|1|Dropped ball",
      "Goal|2", "Kick-off|1|Kick off", "Added time|2|Stoppage time|Injury time", "Retake|1",
      "VAR review|1|On-field review",
    ],
  },
  {
    id: "kit-brands",
    q: "Name a brand that makes football kits or boots",
    answers: [
      "Nike|5", "Adidas|5", "Puma|4", "New Balance|3", "Umbro|3", "Under Armour|2", "Mizuno|2",
      "Kappa|2", "Hummel|2", "Macron|2", "Joma|1", "Le Coq Sportif|1", "Lotto|1", "Diadora|1",
      "Errea|1", "Castore|2", "Admiral|1", "Uhlsport|1", "Asics|1", "Kelme|1", "Reebok|2",
      "Warrior|1", "Fila|1", "Skechers|1", "Pony|1", "Patrick|1", "Mitre|1", "Select|1", "Jako|1", "Marathon|1", "Charly|1", "Penalty|1", "Topper|1", "Athleta|1", "Givova|1",
      "Saller|1", "Erima|1", "Masita|1",
    ],
  },
  {
    id: "competitions",
    q: "Name a football competition or cup",
    answers: [
      "World Cup|5|FIFA World Cup", "Champions League|5|UCL|European Cup", "Premier League|5|EPL",
      "FA Cup|4", "Europa League|3|UEFA Cup", "Carabao Cup|3|League Cup|EFL Cup", "Euros|3|European Championship",
      "Copa America|2", "Conference League|2|Europa Conference League", "Community Shield|2|Charity Shield",
      "Club World Cup|2", "Super Cup|1|UEFA Super Cup", "Nations League|1", "Copa del Rey|2",
      "DFB-Pokal|1|DFB Pokal|Pokal", "Coppa Italia|1", "Coupe de France|1", "Copa Libertadores|1|Libertadores",
      "Copa Sudamericana|1", "Africa Cup of Nations|2|AFCON", "Asian Cup|1|AFC Asian Cup", "Gold Cup|1",
      "Scottish Cup|1", "EFL Trophy|1|Papa John's Trophy|Vertu Trophy", "Cup Winners' Cup|1",
      "Intertoto Cup|1", "Confederations Cup|1", "Olympics|1|Olympic football", "Supercopa|1|Supercopa de Espana",
      "Championship|2|EFL Championship", "League One|1", "League Two|1", "La Liga|3", "Serie A|2",
      "Bundesliga|2", "Ligue 1|2", "Eredivisie|1", "MLS|1|Major League Soccer", "Saudi Pro League|1",
      "Scottish Premiership|1|SPL", "Women's Super League|1|WSL", "Fairs Cup|1|Inter-Cities Fairs Cup",
      "Intercontinental Cup|1", "National League|1",
    ],
  },
  {
    id: "awards",
    q: "Name an individual award in football",
    answers: [
      "Ballon d'Or|5|Ballon dOr", "Golden Boot|5", "Golden Glove|3", "Golden Ball|3",
      "Puskas Award|3|Puskas", "Player of the Season|2|Premier League Player of the Season",
      "PFA Player of the Year|3|PFA Players' Player of the Year", "FWA Footballer of the Year|1",
      "Young Player of the Year|2|PFA Young Player", "The Best FIFA Men's Player|2|FIFA Best|The Best",
      "Golden Shoe|2|European Golden Shoe", "Kopa Trophy|1|Kopa", "Yashin Trophy|1|Yashin",
      "Gerd Muller Trophy|1", "Golden Boy|2", "Player of the Month|2", "Manager of the Month|1",
      "Man of the Match|2|Player of the Match", "Goal of the Month|1", "Goal of the Season|1",
      "Manager of the Year|1|Manager of the Season", "Johan Cruyff Trophy|1", "Socrates Award|1",
      "Playmaker Award|1", "Golden Foot|1", "UEFA Men's Player of the Year|1", "Pichichi|1|Pichichi Trophy",
      "Capocannoniere|1", "Torjagerkanone|1",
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
      "Bebeto|1", "Juninho|1", "Denilson|1", "Robinho|1", "Adriano|1", "Socrates|1", "Eusebio|2",
      "Nani|1", "Pepe|1", "Deco|1", "Xavi|3", "Joselu|1", "Vitinha|1", "Vinicius|2|Vini|Vinicius Junior",
      "Rivelino|1", "Jairzinho|1", "Tostao|1", "Didi|1", "Vava|1", "Dida|1", "Elano|1", "Anderson|1",
      "Paulinho|1", "Gabriel|1", "Savinho|1", "Joelinton|1",
      "Thiago|1", "Ze Roberto|1", "Kleberson|1", "Edmilson|1", "Lucio|1", "Emerson|1",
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
      "Superb|2", "Class|2|Classy|Quality", "Unreal|2", "Insane|2", "Scorcher|1|Scorching", "Pearler|1",
      "Corker|1", "Pile-driver|1|Piledriver", "Howitzer|1", "Net-buster|1|Netbuster", "Rasper|1",
      "Daisy-cutter|1|Daisy cutter", "Exocet|1", "Jammy|1", "Scrappy|1",
      "Scuffed|1|Scuff|Shinner", "Cheeky|1", "Audacious|1", "Outrageous|1", "Ridiculous|1", "Magnificent|1",
      "Phenomenal|1", "Wonderful|1", "Composed|1", "Mental|1", "Poacher's goal|1|Poachers goal",
      "Consolation|1|Consolation goal", "Equaliser|1|Equalizer", "Winner|1|Late winner", "Opener|1",
      "Goal of the season|1|Goal of the season contender", "Goal of the month|1", "Puskas contender|1|Puskas",
      "Team goal|1", "Solo goal|1|Solo effort", "Own goal|1|OG", "Howler|1", "Gift|1", "Scramble|1",
      "Pinpoint|1", "Fine finish|1|Great finish|Lovely finish", "Hit|1|What a hit", "Strike|1|What a strike",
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
      "Riverside Stadium|1", "Kenilworth Road|1", "The Valley|1", "The Den|1", "Loftus Road|1",
      "Ewood Park|1", "Deepdale|1", "Fratton Park|1", "Pride Park|1", "Ashton Gate|1", "St Andrew's|1",
      "Bet365 Stadium|1|Britannia Stadium", "Filbert Street|1", "The Dell|1", "Roker Park|1", "Ayresome Park|1",
      "Baseball Ground|1", "Plough Lane|1", "Griffin Park|1", "Wembley|3",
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
    return { key, name, pop: Number(pop) || 1, forms };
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
  { name: "Top Bins", pts: 100, max: 0.005, colour: "#f5d90a", emoji: "🟨" },
  { name: "Bicycle Kick", pts: 80, max: 0.02, colour: "#c084fc", emoji: "🟪" },
  { name: "Screamer", pts: 60, max: 0.05, colour: "#60a5fa", emoji: "🟦" },
  { name: "Volley", pts: 40, max: 0.1, colour: "#34d399", emoji: "🟩" },
  { name: "Header", pts: 25, max: 0.25, colour: "#fb923c", emoji: "🟧" },
  { name: "Tap-in", pts: 10, max: 1.01, colour: "#e5e7eb", emoji: "⬜" },
];
export const MISS = { name: "Off Target", pts: 0, colour: "#f87171", emoji: "🟥" };

// Starting guesses: each popularity level gets a weight, and an answer's share is its weight
// divided by the total for that prompt. So a "2" in a short list (World Cup winners) is still
// fairly common, while a "2" in a huge list (German clubs) is properly rare.
const WEIGHT = { 5: 100, 4: 35, 3: 12, 2: 4, 1: 1 };
export const WARMUP = 30; // players needed before crowd counts fully take over

function seedShare(prompt, answer) {
  const list = parsePrompt(prompt);
  if (!prompt._total) prompt._total = list.reduce((t, a) => t + (WEIGHT[a.pop] || 1), 0);
  return (WEIGHT[answer.pop] || 1) / prompt._total;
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

export function tierFor(share) {
  return TIERS.find((t) => share <= t.max) || TIERS[TIERS.length - 1];
}
