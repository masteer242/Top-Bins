// Player table: "Name|alias|alias;fame;NATION;POSITION;CLUBS"
// fame: 5 = everyone knows them ... 0 = only real fans.
// CLUBS: club codes from clubs.js. A * marks a club the player is best known for.
// In a "played for X" prompt, a starred club uses full fame; other clubs count as 2 levels rarer.
// Surnames are accepted automatically when no one else in the same prompt shares them.
export const PLAYERS = `
Harry Kane;5;ENG;FW;TOT* BAY* LEI NOR
Wayne Rooney;5;ENG;FW;EVE* MUN*
David Beckham;5;ENG;MF;MUN* RMA MIL PSG LAG*
Steven Gerrard;5;ENG;MF;LIV* LAG
Frank Lampard;5;ENG;MF;WHU CHE* MCI
John Terry;4;ENG;DF;CHE* AVL
Rio Ferdinand;4;ENG;DF;WHU LEE MUN* QPR
Alan Shearer;5;ENG;FW;SOU BLB* NEW*
Michael Owen;4;ENG;FW;LIV* RMA NEW MUN STK
Paul Scholes;4;ENG;MF;MUN*
Gary Neville;3;ENG;DF;MUN*
Ashley Cole;3;ENG;DF;ARS* CHE* ROM LAG
Sol Campbell;3;ENG;DF;TOT ARS* POM
Jamie Carragher;3;ENG;DF;LIV*
Teddy Sheringham;3;ENG;FW;NFO TOT* MUN POM WHU
Gary Lineker;4;ENG;FW;LEI* EVE BAR TOT*
Paul Gascoigne|Gazza;4;ENG;MF;NEW TOT* LAZ RAN* MID EVE
David Seaman;3;ENG;GK;BIR QPR ARS* MCI
Peter Shilton;3;ENG;GK;LEI STK NFO* SOU
Gordon Banks;3;ENG;GK;LEI STK*
Bobby Charlton;4;ENG;MF;MUN*
Bobby Moore;4;ENG;DF;WHU* FUL
Geoff Hurst;3;ENG;FW;WHU* STK WBA
Kevin Keegan;4;ENG;FW;LIV* HSV* SOU NEW
Stuart Pearce;2;ENG;DF;NFO* NEW WHU MCI
Tony Adams;3;ENG;DF;ARS*
Ian Wright;3;ENG;FW;CRY ARS* WHU NFO CEL
Les Ferdinand;2;ENG;FW;QPR* NEW TOT WHU LEI BOL
Robbie Fowler;3;ENG;FW;LIV* LEE MCI
Jermain Defoe;3;ENG;FW;WHU TOT* POM SUN* BOU RAN
Peter Crouch;3;ENG;FW;TOT AVL SOU LIV POM STK* QPR
Emile Heskey;2;ENG;FW;LEI LIV* BIR AVL
Joe Cole;2;ENG;MF;WHU CHE* LIV
Ledley King;2;ENG;DF;TOT*
Glenn Hoddle;3;ENG;MF;TOT* ASM CHE
Jimmy Greaves;3;ENG;FW;CHE MIL TOT* WHU
Chris Waddle;2;ENG;MF;NEW TOT* OM* SUN
Matt Le Tissier;3;ENG;MF;SOU*
Jamie Vardy;4;ENG;FW;LEI*
Raheem Sterling;4;ENG;FW;LIV MCI* CHE ARS
Jordan Henderson;3;ENG;MF;SUN LIV* AJA
Jack Grealish;4;ENG;MF;AVL* MCI EVE
Marcus Rashford;4;ENG;FW;MUN* AVL BAR
Bukayo Saka;5;ENG;FW;ARS*
Phil Foden;4;ENG;MF;MCI*
Jude Bellingham;5;ENG;MF;BIR BVB RMA*
Declan Rice;4;ENG;MF;WHU ARS*
Cole Palmer;4;ENG;MF;MCI CHE*
John Stones;3;ENG;DF;EVE MCI*
Kyle Walker;3;ENG;DF;TOT MCI* MIL
Trent Alexander-Arnold|Trent|TAA;4;ENG;DF;LIV* RMA
Harry Maguire;3;ENG;DF;LEI MUN*
Jordan Pickford;3;ENG;GK;SUN EVE*
Jadon Sancho;3;ENG;FW;BVB* MUN CHE
Mason Mount;3;ENG;MF;CHE* MUN
Ollie Watkins;3;ENG;FW;BRE AVL*
Ivan Toney;2;ENG;FW;BRE*
Eberechi Eze;3;ENG;MF;QPR CRY* ARS
Conor Gallagher;2;ENG;MF;CHE CRY ATM
Kieran Trippier;2;ENG;DF;TOT ATM NEW
Dele Alli|Dele;3;ENG;MF;TOT* EVE
Michael Carrick;3;ENG;MF;WHU TOT MUN*
Gareth Barry;2;ENG;MF;AVL* MCI EVE WBA
James Milner;3;ENG;MF;LEE NEW AVL MCI LIV* BHA
Theo Walcott;2;ENG;FW;SOU ARS* EVE
Andy Carroll;2;ENG;FW;NEW LIV WHU
Aaron Lennon;1;ENG;MF;LEE TOT* EVE
Peter Beardsley;2;ENG;FW;NEW* LIV EVE
John Barnes;3;ENG;FW;WAT LIV* NEW
Trevor Francis;2;ENG;FW;BIR NFO* RAN
Bryan Robson;3;ENG;MF;WBA MUN* MID
Ray Wilkins;2;ENG;MF;CHE MUN MIL RAN QPR
Paul Ince;2;ENG;MF;WHU MUN INT LIV MID WOL
David Platt;2;ENG;MF;AVL JUV ARS
Chris Smalling;1;ENG;DF;FUL MUN ROM
Danny Welbeck;2;ENG;FW;MUN ARS WAT BHA*
Jesse Lingard;1;ENG;MF;MUN* WHU NFO
Ben White;1;ENG;DF;BHA ARS
Joe Hart;2;ENG;GK;MCI* WHU CEL
Paul Robinson;1;ENG;GK;LEE TOT BLB
Ashley Young;2;ENG;MF;WAT AVL MUN INT EVE
Morgan Rogers;2;ENG;MF;AVL*
Anthony Gordon;2;ENG;FW;EVE NEW*
Jarrod Bowen;2;ENG;FW;WHU*
Kobbie Mainoo;2;ENG;MF;MUN*
Reece James;3;ENG;DF;CHE*
Ben Chilwell;1;ENG;DF;LEI CHE
Dominic Calvert-Lewin|DCL;2;ENG;FW;EVE* LEE
Danny Ings;1;ENG;FW;LIV SOU AVL WHU
Gareth Southgate;2;ENG;DF;CRY AVL MID
Steve McManaman;2;ENG;MF;LIV* RMA MCI
Andy Cole;3;ENG;FW;ARS NEW* MUN* BLB FUL MCI POM SUN
Jamie Redknapp;1;ENG;MF;LIV TOT SOU
Paul Merson;2;ENG;MF;ARS* MID AVL POM
Ray Parlour;1;ENG;MF;ARS MID
Martin Keown;1;ENG;DF;ARS EVE AVL
Lee Dixon;1;ENG;DF;ARS*
Darren Anderton;1;ENG;MF;POM TOT
Gary Mabbutt;1;ENG;DF;TOT*
Steve Perryman;1;ENG;MF;TOT*
Eric Dier;2;ENG;DF;SCP TOT BAY ASM
Danny Rose;1;ENG;DF;TOT* WAT
James Maddison;3;ENG;MF;NOR LEI TOT*
Dominic Solanke;2;ENG;FW;CHE LIV BOU TOT
Dennis Wise;1;ENG;MF;CHE* LEI
Nicky Butt;1;ENG;MF;MUN NEW
Emlyn Hughes;1;ENG;DF;LIV*
Jack Wilshere;2;ENG;MF;ARS* BOU
Charlie George;1;ENG;FW;ARS*
Alex Oxlade-Chamberlain|Ox;1;ENG;MF;SOU ARS LIV BES
Shaun Wright-Phillips;1;ENG;MF;MCI CHE QPR
Colin Bell;1;ENG;MF;MCI*
Owen Hargreaves;2;ENG;MF;BAY MUN
Mason Greenwood;2;ENG;FW;MUN OM*
Tammy Abraham;2;ENG;FW;CHE ROM MIL BES AVL
Kenny Dalglish|King Kenny;4;SCO;FW;CEL* LIV*
Denis Law;3;SCO;FW;MCI MUN*
Graeme Souness;3;SCO;MF;LIV* RAN
Andy Robertson|Robbo;4;SCO;DF;LIV*
Scott McTominay;4;SCO;MF;MUN NAP*
John McGinn;2;SCO;MF;AVL*
Kieran Tierney;2;SCO;DF;CEL* ARS
Darren Fletcher;1;SCO;MF;MUN WBA
Billy Bremner;2;SCO;MF;LEE*
Ally McCoist;2;SCO;FW;RAN*
Craig Gordon;1;SCO;GK;SUN CEL
Alan Hansen;2;SCO;DF;LIV*
Callum McGregor;1;SCO;MF;CEL*
Scott Brown;1;SCO;MF;CEL*
Billy McNeill;1;SCO;DF;CEL*
John Greig;1;SCO;DF;RAN*
Barry Ferguson;1;SCO;MF;RAN* BLB
Gareth Bale;5;WAL;FW;SOU TOT* RMA*
Ryan Giggs;5;WAL;MF;MUN*
Ian Rush;3;WAL;FW;LIV* JUV LEE NEW
Aaron Ramsey;3;WAL;MF;ARS* JUV
Mark Hughes;2;WAL;FW;MUN* BAR BAY CHE SOU EVE BLB
Craig Bellamy;2;WAL;FW;NOR NEW BLB LIV WHU MCI
Gary Speed;2;WAL;MF;LEE* EVE NEW BOL
John Charles;2;WAL;FW;LEE JUV*
Neville Southall;2;WAL;GK;EVE*
Harry Wilson;1;WAL;MF;LIV FUL*
George Best;5;NIR;FW;MUN* FUL
Pat Jennings;2;NIR;GK;TOT* ARS
Jonny Evans;1;NIR;DF;MUN WBA LEI
Roy Keane;4;IRL;MF;NFO MUN* CEL
Robbie Keane;3;IRL;FW;WOL INT LEE TOT* LIV LAG
Damien Duff;2;IRL;MF;BLB CHE NEW FUL
Shay Given;2;IRL;GK;BLB NEW* MCI AVL STK
Paul McGrath;1;IRL;DF;MUN AVL*
Seamus Coleman;1;IRL;DF;EVE*
Caoimhin Kelleher;1;IRL;GK;LIV BRE
Denis Irwin;2;IRL;DF;MUN*
Liam Brady;2;IRL;MF;ARS* JUV INT
Zinedine Zidane|Zizou;5;FRA;MF;JUV* RMA*
Thierry Henry;5;FRA;FW;ASM ARS* JUV BAR NYR
Kylian Mbappe;5;FRA;FW;ASM PSG* RMA*
Michel Platini;4;FRA;MF;JUV*
Karim Benzema;5;FRA;FW;OL RMA* ITT
Antoine Griezmann;5;FRA;FW;RSO ATM* BAR
Paul Pogba;4;FRA;MF;MUN JUV* ASM
N'Golo Kante|Kante;4;FRA;MF;LEI CHE* ITT
Eric Cantona;5;FRA;FW;OM LEE MUN*
Patrick Vieira;4;FRA;MF;MIL ARS* JUV INT MCI
Robert Pires;3;FRA;MF;OM ARS* VIL AVL
Franck Ribery;4;FRA;MF;GAL OM BAY* FIO
Hugo Lloris;3;FRA;GK;OL TOT*
Olivier Giroud;3;FRA;FW;ARS* CHE MIL LIL
Raphael Varane;3;FRA;DF;RMA* MUN
Ousmane Dembele;5;FRA;FW;BVB BAR PSG*
Didier Deschamps;3;FRA;MF;OM JUV CHE VAL
Lilian Thuram;3;FRA;DF;ASM PAR JUV* BAR
Marcel Desailly;3;FRA;DF;OM MIL* CHE
Claude Makelele;3;FRA;MF;RMA CHE* PSG
Nicolas Anelka;3;FRA;FW;PSG ARS RMA LIV MCI BOL CHE* FEN JUV
David Trezeguet;3;FRA;FW;ASM JUV*
Fabien Barthez;2;FRA;GK;OM ASM MUN
Laurent Blanc;2;FRA;DF;BAR OM INT MUN
Samir Nasri;2;FRA;MF;OM ARS MCI SEV
Dimitri Payet;2;FRA;MF;LIL OM* WHU
Anthony Martial;2;FRA;FW;ASM MUN* SEV
Theo Hernandez;3;FRA;DF;RMA MIL* HIL
William Saliba;4;FRA;DF;ARS* OM
Aurelien Tchouameni;3;FRA;MF;ASM RMA*
Eduardo Camavinga;3;FRA;MF;RMA*
Mike Maignan;2;FRA;GK;LIL MIL*
Kingsley Coman;3;FRA;FW;PSG JUV BAY* NAS
Jules Kounde;3;FRA;DF;SEV BAR*
Michael Olise;3;FRA;FW;CRY BAY*
Bixente Lizarazu;2;FRA;DF;ATH BAY*
Youri Djorkaeff;2;FRA;MF;ASM PSG INT BOL
Louis Saha;1;FRA;FW;FUL MUN EVE TOT
Emmanuel Petit;2;FRA;MF;ASM ARS BAR CHE
Benjamin Pavard;2;FRA;DF;BAY INT OM
Adrien Rabiot;2;FRA;MF;PSG JUV OM MIL
Randal Kolo Muani;2;FRA;FW;PSG JUV TOT
Rayan Cherki;2;FRA;MF;OL MCI*
Marcus Thuram;3;FRA;FW;BMG INT*
Jean-Pierre Papin|JPP;2;FRA;FW;OM* MIL BAY
Hatem Ben Arfa;1;FRA;MF;OL OM NEW PSG
Moussa Sissoko;1;FRA;MF;NEW TOT WAT
Bacary Sagna;1;FRA;DF;ARS MCI
Laurent Koscielny;2;FRA;DF;ARS*
Patrice Evra;3;FRA;DF;ASM MUN* JUV OM WHU
Dayot Upamecano;2;FRA;DF;RBL BAY*
Lucas Hernandez;2;FRA;DF;ATM BAY PSG
Blaise Matuidi;2;FRA;MF;PSG* JUV
Presnel Kimpembe;1;FRA;DF;PSG*
Desire Doue;3;FRA;FW;PSG*
Bradley Barcola;2;FRA;FW;OL PSG*
Alexandre Lacazette;2;FRA;FW;OL* ARS
Nabil Fekir;1;FRA;MF;OL BET
Florent Malouda;1;FRA;MF;OL CHE
Andre-Pierre Gignac;1;FRA;FW;OM*
Steve Mandanda;1;FRA;GK;OM* CRY
Wissam Ben Yedder;2;FRA;FW;SEV ASM*
Andres Iniesta;5;ESP;MF;BAR*
Xavi Hernandez|Xavi;5;ESP;MF;BAR*
Sergio Ramos;5;ESP;DF;SEV RMA* PSG
Iker Casillas;5;ESP;GK;RMA* FCP
Fernando Torres;4;ESP;FW;ATM* LIV* CHE MIL
David Villa;3;ESP;FW;VAL* BAR ATM
Raul Gonzalez|Raul;4;ESP;FW;RMA* S04
Sergio Busquets;3;ESP;MF;BAR* MIA
Gerard Pique;3;ESP;DF;MUN BAR*
Carles Puyol;3;ESP;DF;BAR*
Cesc Fabregas|Cesc;4;ESP;MF;ARS* BAR CHE ASM
David Silva;4;ESP;MF;VAL MCI* RSO
Xabi Alonso;4;ESP;MF;RSO LIV* RMA BAY
Rodri;4;ESP;MF;VIL ATM MCI*
Pedri;4;ESP;MF;BAR*
Gavi;3;ESP;MF;BAR*
Lamine Yamal|Yamal;5;ESP;FW;BAR*
Fernando Hierro;2;ESP;DF;RMA* BOL
Juan Mata;2;ESP;MF;VAL CHE MUN
Pedro Rodriguez|Pedro;2;ESP;FW;BAR CHE ROM LAZ
Alvaro Morata;3;ESP;FW;RMA JUV CHE ATM MIL
Diego Costa;3;ESP;FW;ATM* CHE WOL
Santi Cazorla;2;ESP;MF;VIL ARS
Mikel Arteta;3;ESP;MF;RAN EVE ARS*
David de Gea;3;ESP;GK;ATM MUN* FIO
Jesus Navas;2;ESP;MF;SEV* MCI
Dani Olmo;2;ESP;MF;RBL BAR
Nico Williams;3;ESP;FW;ATH*
Mikel Oyarzabal;2;ESP;FW;RSO*
Jordi Alba;3;ESP;DF;VAL BAR* MIA
Marc Cucurella;2;ESP;DF;BHA CHE*
David Raya;2;ESP;GK;BRE ARS*
Fernando Morientes;2;ESP;FW;RMA LIV VAL ASM
Isco;2;ESP;MF;RMA BET
Ferran Torres;2;ESP;FW;VAL MCI BAR
Dani Carvajal;2;ESP;DF;LEV RMA*
Martin Zubimendi;2;ESP;MF;RSO ARS
Mikel Merino;2;ESP;MF;BVB NEW RSO ARS
Emilio Butragueno;2;ESP;FW;RMA*
Luis Enrique;2;ESP;MF;RMA BAR*
Cesar Azpilicueta|Azpi;2;ESP;DF;OM CHE* ATM
Thiago Alcantara|Thiago;3;ESP;MF;BAR BAY LIV
Pep Guardiola;2;ESP;MF;BAR*
Pedro Porro;2;ESP;DF;SCP TOT*
Aymeric Laporte;2;ESP;DF;ATH MCI NAS
Guti;2;ESP;MF;RMA* BES
Jose Callejon;1;ESP;FW;RMA NAP*
Fabian Ruiz;2;ESP;MF;BET NAP PSG*
Javi Martinez;2;ESP;MF;ATH BAY*
Franz Beckenbauer|Der Kaiser;5;GER;DF;BAY* HSV
Gerd Muller;4;GER;FW;BAY*
Lothar Matthaus;4;GER;MF;BMG BAY* INT
Jurgen Klinsmann;4;GER;FW;INT ASM TOT* BAY
Philipp Lahm;3;GER;DF;BAY*
Bastian Schweinsteiger;3;GER;MF;BAY* MUN
Thomas Muller;4;GER;FW;BAY*
Manuel Neuer;5;GER;GK;S04 BAY*
Miroslav Klose;3;GER;FW;SVW BAY LAZ
Michael Ballack;3;GER;MF;LEV* BAY CHE
Toni Kroos;4;GER;MF;BAY LEV RMA*
Mesut Ozil;4;GER;MF;S04 SVW RMA ARS* FEN
Ilkay Gundogan;3;GER;MF;BVB MCI* BAR GAL
Leroy Sane;3;GER;FW;S04 MCI BAY GAL
Kai Havertz;3;GER;FW;LEV CHE ARS*
Jamal Musiala;4;GER;MF;BAY*
Florian Wirtz;4;GER;MF;LEV* LIV
Joshua Kimmich;3;GER;MF;RBL BAY*
Marco Reus;3;GER;FW;BMG BVB* LAG
Mats Hummels;2;GER;DF;BAY BVB* ROM
Antonio Rudiger;3;GER;DF;ROM CHE RMA*
Timo Werner;2;GER;FW;RBL* CHE TOT
Mario Gotze;2;GER;MF;BVB BAY PSV SGE
Oliver Kahn;3;GER;GK;BAY*
Rudi Voller;2;GER;FW;SVW ROM OM LEV
Jens Lehmann;2;GER;GK;S04 MIL BVB ARS*
Per Mertesacker;2;GER;DF;SVW ARS*
Lukas Podolski;2;GER;FW;BAY ARS INT GAL
Bernd Leno;1;GER;GK;LEV ARS FUL
Uwe Seeler;2;GER;FW;HSV*
Karl-Heinz Rummenigge;2;GER;FW;BAY* INT
Marc-Andre ter Stegen|ter Stegen;3;GER;GK;BMG BAR*
Dietmar Hamann;1;GER;MF;BAY NEW LIV MCI
Niclas Fullkrug;1;GER;FW;SVW BVB WHU
Sami Khedira;2;GER;MF;RMA JUV
Emre Can;2;GER;MF;LEV LIV JUV BVB
Jerome Boateng;2;GER;DF;HSV MCI BAY*
Serge Gnabry;2;GER;FW;ARS SVW BAY*
Leon Goretzka;2;GER;MF;S04 BAY*
Stefan Effenberg;2;GER;MF;BMG BAY* FIO
Matthias Sammer;2;GER;DF;BVB* INT
Paolo Maldini;5;ITA;DF;MIL*
Francesco Totti;5;ITA;FW;ROM*
Andrea Pirlo;4;ITA;MF;INT MIL* JUV*
Gianluigi Buffon|Gigi;5;ITA;GK;PAR JUV* PSG
Alessandro Del Piero;4;ITA;FW;JUV*
Roberto Baggio;4;ITA;FW;FIO JUV MIL INT
Fabio Cannavaro;3;ITA;DF;NAP PAR INT JUV RMA
Alessandro Nesta;3;ITA;DF;LAZ* MIL*
Franco Baresi;3;ITA;DF;MIL*
Gennaro Gattuso;3;ITA;MF;RAN MIL*
Christian Vieri;3;ITA;FW;JUV ATM LAZ INT* MIL
Filippo Inzaghi|Pippo;3;ITA;FW;PAR ATA JUV MIL*
Gianluca Vialli;3;ITA;FW;JUV CHE*
Gianfranco Zola;3;ITA;FW;NAP PAR CHE*
Paolo Di Canio;2;ITA;FW;LAZ JUV NAP MIL CEL WHU*
Mario Balotelli;3;ITA;FW;INT MCI MIL LIV
Giorgio Chiellini;3;ITA;DF;FIO JUV*
Leonardo Bonucci;3;ITA;DF;INT JUV* MIL FEN
Marco Verratti;2;ITA;MF;PSG*
Gianluigi Donnarumma;4;ITA;GK;MIL PSG* MCI
Federico Chiesa;2;ITA;FW;FIO JUV LIV
Ciro Immobile;2;ITA;FW;JUV BVB SEV LAZ* BES
Jorginho;3;ITA;MF;NAP CHE ARS FLA
Nicolo Barella;3;ITA;MF;INT*
Daniele De Rossi;2;ITA;MF;ROM* BOC
Dino Zoff;2;ITA;GK;NAP JUV*
Paolo Rossi;3;ITA;FW;JUV MIL
Luca Toni;2;ITA;FW;PAR FIO BAY ROM JUV
Sandro Tonali;2;ITA;MF;MIL NEW
Riccardo Calafiori;1;ITA;DF;ROM ARS
Alessandro Bastoni;2;ITA;DF;ATA INT*
Moise Kean;2;ITA;FW;JUV EVE PSG FIO
Destiny Udogie;1;ITA;DF;TOT*
Guglielmo Vicario;2;ITA;GK;TOT*
Antonio Conte;2;ITA;MF;JUV*
Lorenzo Insigne;3;ITA;FW;NAP*
Giovanni Di Lorenzo;2;ITA;DF;NAP*
Vincenzo Montella;1;ITA;FW;ROM*
Antonio Cassano;2;ITA;FW;ROM RMA MIL INT
Lorenzo Pellegrini;2;ITA;MF;ROM*
Roberto Mancini;2;ITA;FW;LAZ LEI
Giuseppe Signori;1;ITA;FW;LAZ*
Cristiano Ronaldo|CR7|Ronaldo;5;POR;FW;SCP MUN* RMA* JUV NAS
Luis Figo;4;POR;MF;SCP BAR* RMA* INT
Eusebio;4;POR;FW;BEN*
Bruno Fernandes;4;POR;MF;SCP MUN*
Bernardo Silva;4;POR;MF;BEN ASM MCI*
Pepe;3;POR;DF;FCP RMA* BES
Ruben Dias;3;POR;DF;BEN MCI*
Joao Felix;3;POR;FW;BEN ATM CHE BAR MIL NAS
Deco;3;POR;MF;FCP BAR CHE
Ricardo Carvalho;2;POR;DF;FCP CHE RMA ASM
Nani;2;POR;FW;SCP MUN* VAL FEN LAZ
Rui Costa;3;POR;MF;BEN FIO* MIL
Joao Cancelo;3;POR;DF;BEN VAL INT JUV MCI BAY BAR HIL
Diogo Jota;3;POR;FW;FCP WOL LIV*
Rafael Leao;3;POR;FW;SCP LIL MIL*
Vitinha;3;POR;MF;FCP WOL PSG*
Joao Neves;3;POR;MF;BEN PSG*
Ruben Neves;2;POR;MF;FCP WOL* HIL
Ricardo Quaresma;2;POR;FW;SCP BAR FCP INT BES
Goncalo Ramos;2;POR;FW;BEN PSG
Nuno Mendes;3;POR;DF;SCP PSG*
Pedro Neto;2;POR;FW;LAZ WOL CHE
Joao Moutinho;1;POR;MF;SCP FCP ASM WOL
Pauleta;2;POR;FW;PSG*
Joao Palhinha;2;POR;MF;SCP FUL BAY TOT
Johan Cruyff;5;NED;FW;AJA* BAR* FEY
Marco van Basten;4;NED;FW;AJA MIL*
Ruud Gullit;4;NED;MF;FEY PSV MIL* CHE
Frank Rijkaard;3;NED;MF;AJA MIL*
Dennis Bergkamp;5;NED;FW;AJA INT ARS*
Robin van Persie|RVP;4;NED;FW;FEY ARS* MUN FEN
Arjen Robben;4;NED;FW;PSV CHE RMA BAY*
Wesley Sneijder;3;NED;MF;AJA RMA INT* GAL
Ruud van Nistelrooy;4;NED;FW;PSV MUN* RMA HSV
Virgil van Dijk|VVD;5;NED;DF;CEL SOU LIV*
Edwin van der Sar;3;NED;GK;AJA JUV FUL MUN*
Clarence Seedorf;3;NED;MF;AJA RMA INT MIL*
Patrick Kluivert;3;NED;FW;AJA MIL BAR* NEW
Frenkie de Jong;3;NED;MF;AJA BAR*
Matthijs de Ligt;2;NED;DF;AJA JUV BAY MUN
Jaap Stam;2;NED;DF;PSV MUN LAZ MIL AJA
Marc Overmars;2;NED;FW;AJA ARS BAR
Edgar Davids;3;NED;MF;AJA MIL JUV* BAR INT TOT
Memphis Depay|Memphis;3;NED;FW;PSV MUN OL BAR ATM
Cody Gakpo;3;NED;FW;PSV LIV*
Ryan Gravenberch;2;NED;MF;AJA BAY LIV*
Xavi Simons;2;NED;MF;PSG PSV RBL TOT
Dirk Kuyt;2;NED;FW;FEY LIV FEN
Rafael van der Vaart;2;NED;MF;AJA HSV RMA TOT
Giovanni van Bronckhorst;1;NED;DF;FEY RAN ARS BAR
Georginio Wijnaldum|Gini;2;NED;MF;FEY PSV NEW LIV PSG ROM
Denzel Dumfries;2;NED;DF;PSV INT
Nathan Ake;2;NED;DF;CHE BOU MCI
Jimmy Floyd Hasselbaink|Hasselbaink;2;NED;FW;LEE ATM CHE MID
Micky van de Ven;3;NED;DF;WOB TOT*
Ronald Koeman;3;NED;DF;AJA PSV BAR*
Frank de Boer;2;NED;DF;AJA* BAR RAN
Klaas-Jan Huntelaar;2;NED;FW;AJA* RMA MIL S04*
Luuk de Jong;1;NED;FW;PSV* BAR SEV
Sven Botman;1;NED;DF;LIL NEW
Kevin De Bruyne|KDB;5;BEL;MF;CHE WOB MCI* NAP
Eden Hazard;5;BEL;FW;LIL CHE* RMA
Romelu Lukaku;4;BEL;FW;CHE EVE MUN INT ROM NAP
Vincent Kompany;4;BEL;DF;HSV MCI*
Thibaut Courtois;4;BEL;GK;ATM CHE RMA*
Jan Vertonghen;2;BEL;DF;AJA TOT* BEN
Toby Alderweireld;2;BEL;DF;AJA ATM SOU TOT
Mousa Dembele;2;BEL;MF;FUL TOT*
Marouane Fellaini;2;BEL;MF;EVE MUN
Dries Mertens;2;BEL;FW;PSV NAP* GAL
Youri Tielemans;2;BEL;MF;ASM LEI AVL
Jeremy Doku;2;BEL;FW;MCI*
Leandro Trossard;2;BEL;FW;BHA ARS
Yannick Carrasco;1;BEL;FW;ASM ATM
Christian Benteke;1;BEL;FW;AVL LIV CRY
Radja Nainggolan;2;BEL;MF;ROM* INT
Pele;5;BRA;FW;SAN*
Ronaldo Nazario|R9;5;BRA;FW;PSV BAR INT* RMA* MIL
Ronaldinho;5;BRA;FW;PSG BAR* MIL FLA
Kaka;5;BRA;MF;MIL* RMA
Neymar;5;BRA;FW;SAN* BAR* PSG HIL
Rivaldo;4;BRA;MF;BAR* MIL
Roberto Carlos;4;BRA;DF;INT RMA* FEN
Cafu;4;BRA;DF;ROM MIL*
Romario;4;BRA;FW;PSV BAR FLA VAL
Zico;3;BRA;MF;FLA*
Socrates;2;BRA;MF;FIO
Vinicius Junior|Vinicius|Vini Jr|Vini|Vinicius Jr;5;BRA;FW;FLA RMA*
Rodrygo;3;BRA;FW;SAN RMA*
Casemiro;3;BRA;MF;RMA* FCP MUN
Marcelo;3;BRA;DF;RMA*
Thiago Silva;3;BRA;DF;MIL PSG* CHE
Alisson Becker|Alisson;4;BRA;GK;ROM LIV*
Ederson;3;BRA;GK;BEN MCI* FEN
Roberto Firmino|Bobby Firmino;3;BRA;FW;LIV*
Philippe Coutinho;3;BRA;MF;INT LIV* BAR BAY AVL
Fernandinho;2;BRA;MF;SHA MCI*
Willian;2;BRA;MF;SHA CHE* ARS FUL
Oscar;2;BRA;MF;CHE
Gabriel Jesus;3;BRA;FW;MCI ARS
Gabriel Martinelli|Martinelli;3;BRA;FW;ARS*
Gabriel Magalhaes|Gabriel;3;BRA;DF;LIL ARS*
Richarlison;3;BRA;FW;WAT EVE TOT
Raphinha;4;BRA;FW;LEE BAR*
Fabinho;2;BRA;MF;ASM LIV ITT
Bruno Guimaraes;3;BRA;MF;OL NEW*
Lucas Paqueta;2;BRA;MF;FLA MIL OL WHU
Robinho;2;BRA;FW;SAN RMA MCI MIL
Adriano;2;BRA;FW;INT* PAR ROM FLA
Juninho Pernambucano|Juninho;2;BRA;MF;OL*
Dani Alves;3;BRA;DF;SEV BAR* JUV PSG
Hulk;1;BRA;FW;FCP ZEN
Gilberto Silva;2;BRA;MF;ARS*
Lucas Moura;2;BRA;FW;PSG TOT*
Antony;2;BRA;FW;AJA MUN BET
Endrick;2;BRA;FW;RMA
Marquinhos;3;BRA;DF;ROM PSG*
Eder Militao|Militao;2;BRA;DF;FCP RMA
Bebeto;2;BRA;FW;FLA
Garrincha;3;BRA;FW;
Joao Pedro;2;BRA;FW;WAT BHA CHE
Matheus Cunha;2;BRA;FW;RBL ATM WOL MUN
Savinho;1;BRA;FW;MCI
Julio Cesar;2;BRA;GK;INT* QPR
Maicon;2;BRA;DF;INT* MCI ROM
Lucio;2;BRA;DF;LEV BAY INT JUV
Alexandre Pato|Pato;2;BRA;FW;MIL* CHE
Giovane Elber;2;BRA;FW;BAY*
Alex de Souza;2;BRA;MF;FEN*
Douglas Costa;2;BRA;FW;SHA BAY JUV
Paulo Roberto Falcao;2;BRA;MF;ROM*
Lionel Messi|Leo Messi;5;ARG;FW;BAR* PSG MIA*
Diego Maradona;5;ARG;MF;BOC* BAR NAP* SEV
Gabriel Batistuta|Batigol;4;ARG;FW;BOC RIV FIO* ROM
Sergio Aguero|Kun Aguero|Kun;4;ARG;FW;ATM MCI* BAR
Carlos Tevez;4;ARG;FW;BOC WHU MUN MCI JUV
Angel Di Maria;4;ARG;FW;BEN RMA MUN PSG* JUV
Juan Roman Riquelme;3;ARG;MF;BOC* BAR VIL
Javier Zanetti;3;ARG;DF;INT*
Hernan Crespo;3;ARG;FW;RIV PAR LAZ INT CHE MIL
Javier Mascherano;3;ARG;MF;RIV WHU LIV BAR
Gonzalo Higuain;3;ARG;FW;RIV RMA NAP JUV MIL CHE MIA
Emiliano Martinez|Emi Martinez|Dibu Martinez|Dibu;4;ARG;GK;ARS AVL*
Lautaro Martinez|Lautaro;4;ARG;FW;INT*
Julian Alvarez;4;ARG;FW;RIV MCI ATM*
Alexis Mac Allister|Mac Allister;3;ARG;MF;BOC BHA LIV*
Enzo Fernandez;3;ARG;MF;RIV BEN CHE*
Cristian Romero|Cuti Romero|Cuti;3;ARG;DF;JUV ATA TOT*
Paulo Dybala;3;ARG;FW;JUV* ROM
Ossie Ardiles;2;ARG;MF;TOT*
Ricky Villa;1;ARG;MF;TOT
Pablo Zabaleta;2;ARG;DF;MCI* WHU
Diego Simeone;3;ARG;MF;SEV ATM INT LAZ
Mauro Icardi;2;ARG;FW;INT PSG GAL
Alejandro Garnacho;3;ARG;FW;MUN CHE
Lisandro Martinez;2;ARG;DF;AJA MUN
Giovani Lo Celso;1;ARG;MF;PSG BET TOT VIL
Rodrigo De Paul;2;ARG;MF;VAL ATM MIA
Alfredo Di Stefano;4;ARG;FW;RIV RMA*
Mario Kempes;2;ARG;FW;VAL* RIV
Claudio Caniggia;1;ARG;FW;RIV ROM BOC RAN
Esteban Cambiasso;1;ARG;MF;RIV RMA INT LEI
Erik Lamela;2;ARG;FW;RIV ROM TOT SEV
Javier Saviola;1;ARG;FW;RIV BAR RMA BEN
Juan Sebastian Veron|Veron;2;ARG;MF;LAZ PAR MUN CHE INT
Fernando Redondo;2;ARG;MF;RMA* MIL
Diego Milito;2;ARG;FW;INT*
Nicolas Otamendi;2;ARG;DF;FCP VAL MCI BEN*
Javier Pastore;1;ARG;MF;PSG ROM
Luis Suarez;5;URU;FW;AJA LIV* BAR* ATM MIA
Edinson Cavani;4;URU;FW;NAP PSG* MUN VAL BOC
Diego Forlan;3;URU;FW;MUN VIL ATM INT
Federico Valverde|Fede Valverde;4;URU;MF;RMA*
Darwin Nunez|Darwin;3;URU;FW;BEN LIV HIL
Rodrigo Bentancur|Lolo;2;URU;MF;BOC JUV TOT*
Ronald Araujo;2;URU;DF;BAR*
Diego Godin;2;URU;DF;VIL ATM* INT
Enzo Francescoli;2;URU;FW;RIV* OM
Fernando Muslera;2;URU;GK;LAZ GAL*
Radamel Falcao;3;COL;FW;RIV FCP ATM* ASM CHE MUN GAL
James Rodriguez;4;COL;MF;FCP ASM RMA BAY EVE
Carlos Valderrama|El Pibe;3;COL;MF;
Luis Diaz|Lucho;4;COL;FW;FCP LIV BAY
Juan Cuadrado;2;COL;FW;FIO CHE JUV INT
Davinson Sanchez;1;COL;DF;AJA TOT GAL
Faustino Asprilla|Tino Asprilla;2;COL;FW;PAR NEW*
Rene Higuita;2;COL;GK;
Jhon Duran;1;COL;FW;AVL NAS FEN
Alfredo Morelos;1;COL;FW;RAN*
Alexis Sanchez;4;CHI;FW;BAR ARS* MUN INT OM
Arturo Vidal;3;CHI;MF;LEV JUV* BAY BAR INT FLA
Claudio Bravo;2;CHI;GK;RSO BAR MCI BET
Marcelo Salas;2;CHI;FW;RIV LAZ JUV
Javier Hernandez|Chicharito;3;MEX;FW;MUN* RMA LEV WHU SEV LAG
Hugo Sanchez;3;MEX;FW;ATM RMA*
Rafael Marquez;2;MEX;DF;ASM BAR*
Raul Jimenez;2;MEX;FW;ATM BEN WOL FUL
Guillermo Ochoa|Memo Ochoa;2;MEX;GK;
Hirving Lozano|Chucky Lozano;1;MEX;FW;PSV NAP
Carlos Vela;1;MEX;FW;ARS RSO
Santiago Gimenez;2;MEX;FW;FEY MIL
Christian Pulisic;3;USA;FW;BVB CHE MIL*
Landon Donovan;2;USA;FW;LEV LAG* EVE BAY
Clint Dempsey;2;USA;FW;FUL* TOT
Tim Howard;2;USA;GK;MUN EVE*
Brad Friedel;1;USA;GK;LIV BLB AVL TOT
Weston McKennie;2;USA;MF;S04 JUV*
Tyler Adams;1;USA;MF;RBL LEE BOU
Alphonso Davies;4;CAN;DF;BAY*
Jonathan David;2;CAN;FW;LIL JUV
Erling Haaland;5;NOR;FW;RBS BVB MCI*
Martin Odegaard;4;NOR;MF;RMA ARS*
Ole Gunnar Solskjaer|Ole;3;NOR;FW;MUN*
John Arne Riise;2;NOR;DF;ASM LIV* ROM FUL
Tore Andre Flo;1;NOR;FW;CHE RAN SUN
Alexander Sorloth;1;NOR;FW;CRY RBL RSO VIL ATM
Henning Berg;1;NOR;DF;BLB MUN RAN
Zlatan Ibrahimovic|Zlatan|Ibra;5;SWE;FW;AJA JUV INT* BAR MIL* PSG* MUN LAG
Henrik Larsson;3;SWE;FW;FEY CEL* BAR MUN
Freddie Ljungberg|Fredrik Ljungberg;2;SWE;MF;ARS* WHU CEL
Alexander Isak;4;SWE;FW;BVB RSO NEW* LIV
Viktor Gyokeres;4;SWE;FW;BHA SCP* ARS
Dejan Kulusevski|Deki;3;SWE;MF;ATA PAR JUV TOT*
Victor Lindelof;1;SWE;DF;BEN MUN AVL
Olof Mellberg;1;SWE;DF;AVL JUV
Tomas Brolin;1;SWE;FW;PAR LEE CRY
Peter Schmeichel;4;DEN;GK;MUN* SCP AVL MCI
Kasper Schmeichel;2;DEN;GK;MCI LEI* CEL
Michael Laudrup;3;DEN;MF;LAZ JUV BAR RMA AJA
Brian Laudrup;2;DEN;FW;BAY FIO MIL RAN* CHE AJA
Christian Eriksen;4;DEN;MF;AJA TOT* INT MUN
Rasmus Hojlund;2;DEN;FW;ATA MUN NAP
Pierre-Emile Hojbjerg;2;DEN;MF;BAY SOU TOT OM
Nicklas Bendtner;2;DEN;FW;ARS JUV
Daniel Agger;1;DEN;DF;LIV*
Simon Kjaer;1;DEN;DF;ROM SEV MIL
Thomas Gravesen;1;DEN;MF;HSV EVE RMA CEL
Robert Lewandowski|Lewy;5;POL;FW;BVB BAY* BAR
Wojciech Szczesny;3;POL;GK;ARS JUV* BAR
Jerzy Dudek;2;POL;GK;FEY LIV* RMA
Lukasz Fabianski;1;POL;GK;ARS WHU
Zbigniew Boniek;2;POL;FW;JUV ROM
Piotr Zielinski;1;POL;MF;NAP INT
Lukasz Piszczek;1;POL;DF;BVB*
Luka Modric;5;CRO;MF;TOT RMA* MIL
Ivan Rakitic;3;CRO;MF;S04 SEV BAR
Davor Suker;3;CRO;FW;SEV RMA ARS WHU
Mario Mandzukic;2;CRO;FW;WOB BAY ATM JUV MIL
Ivan Perisic;2;CRO;FW;BVB WOB INT BAY TOT PSV
Mateo Kovacic;3;CRO;MF;INT RMA CHE MCI
Josko Gvardiol;3;CRO;DF;RBL MCI*
Dejan Lovren;1;CRO;DF;OL SOU LIV ZEN
Slaven Bilic;1;CRO;DF;WHU EVE
Niko Kranjcar;1;CRO;MF;POM TOT QPR RAN
Marcelo Brozovic;2;CRO;MF;INT* NAS
Zvonimir Boban;2;CRO;MF;MIL*
Nemanja Vidic;3;SRB;DF;MUN* INT
Dusan Vlahovic;2;SRB;FW;FIO JUV
Aleksandar Mitrovic;2;SRB;FW;NEW FUL* HIL
Branislav Ivanovic;2;SRB;DF;CHE* ZEN WBA
Nemanja Matic;2;SRB;MF;CHE BEN MUN ROM OL
Sergej Milinkovic-Savic;2;SRB;MF;LAZ* HIL
Dejan Stankovic;1;SRB;MF;LAZ INT
Sinisa Mihajlovic;1;SRB;DF;ROM LAZ INT
Dusan Tadic;2;SRB;FW;SOU AJA* FEN
Granit Xhaka;3;SUI;MF;BMG ARS* LEV SUN
Xherdan Shaqiri;2;SUI;FW;BAY INT STK LIV OL
Yann Sommer;2;SUI;GK;BMG BAY INT
Manuel Akanji;2;SUI;DF;BVB MCI INT
Stephan Lichtsteiner;1;SUI;DF;LAZ JUV ARS
David Alaba;3;AUT;DF;BAY* RMA
Marko Arnautovic;2;AUT;FW;INT SVW STK WHU
Marcel Sabitzer;1;AUT;MF;RBL BAY MUN BVB
Pavel Nedved;4;CZE;MF;LAZ JUV*
Petr Cech;4;CZE;GK;CHE* ARS
Tomas Rosicky;2;CZE;MF;BVB ARS
Patrik Schick;2;CZE;FW;ROM RBL LEV
Tomas Soucek;2;CZE;MF;WHU*
Vladimir Smicer;1;CZE;MF;LIV
Hakan Sukur;2;TUR;FW;GAL* INT PAR
Arda Guler;3;TUR;MF;FEN RMA
Hakan Calhanoglu;3;TUR;MF;LEV MIL INT*
Kenan Yildiz;3;TUR;FW;JUV*
Arda Turan;2;TUR;MF;GAL ATM BAR
Kostas Tsimikas;1;GRE;DF;LIV ROM
Andriy Shevchenko|Sheva;4;UKR;FW;MIL* CHE
Oleksandr Zinchenko;2;UKR;DF;MCI ARS NFO
Mykhailo Mudryk;1;UKR;FW;SHA CHE
Andriy Yarmolenko;1;UKR;FW;BVB WHU
Andrey Arshavin;2;RUS;FW;ZEN* ARS
Lev Yashin;3;RUS;GK;
Roman Pavlyuchenko;1;RUS;FW;TOT
Jay-Jay Okocha;3;NGA;MF;PSG BOL* FEN
Nwankwo Kanu|Kanu;3;NGA;FW;AJA INT ARS* WBA POM
Victor Osimhen;4;NGA;FW;LIL NAP* GAL
Ademola Lookman;2;NGA;FW;EVE RBL LEI FUL ATA*
Wilfred Ndidi;1;NGA;MF;LEI BES
Alex Iwobi;2;NGA;MF;ARS EVE FUL
John Obi Mikel|Mikel John Obi;2;NGA;MF;CHE*
Yakubu;1;NGA;FW;POM MID EVE BLB
Odion Ighalo;1;NGA;FW;WAT MUN HIL
Michael Essien;3;GHA;MF;OL CHE* RMA MIL
Abedi Pele;2;GHA;MF;OM*
Thomas Partey;2;GHA;MF;ATM ARS VIL
Mohammed Kudus;3;GHA;MF;AJA WHU TOT*
Antoine Semenyo;3;GHA;FW;BOU MCI
Asamoah Gyan;2;GHA;FW;SUN
Sulley Muntari;1;GHA;MF;POM INT MIL
Jordan Ayew;1;GHA;FW;OM AVL CRY LEI
Andre Ayew;1;GHA;FW;OM WHU
Sadio Mane;5;SEN;FW;RBS SOU LIV* BAY NAS
Kalidou Koulibaly;3;SEN;DF;NAP* CHE HIL
Edouard Mendy;2;SEN;GK;CHE
El Hadji Diouf;2;SEN;FW;LIV BOL BLB RAN
Idrissa Gueye;2;SEN;MF;LIL AVL EVE* PSG
Nicolas Jackson;2;SEN;FW;VIL CHE BAY
Ismaila Sarr;2;SEN;FW;WAT OM CRY
Papiss Cisse;1;SEN;FW;NEW
Pape Matar Sarr;2;SEN;MF;TOT*
Didier Drogba;5;CIV;FW;OM CHE* GAL
Yaya Toure;4;CIV;MF;BAR MCI* OM
Kolo Toure;2;CIV;DF;ARS MCI LIV CEL
Salomon Kalou;1;CIV;FW;FEY CHE LIL
Gervinho;2;CIV;FW;LIL ARS ROM PAR
Wilfried Zaha;3;CIV;FW;CRY* MUN GAL
Franck Kessie;2;CIV;MF;ATA MIL BAR
Sebastien Haller;1;CIV;FW;WHU AJA BVB
Emmanuel Eboue;1;CIV;DF;ARS GAL
Nicolas Pepe;1;CIV;FW;LIL ARS
Samuel Eto'o|Etoo;5;CMR;FW;RMA BAR* INT CHE EVE
Roger Milla;3;CMR;FW;ASM
Alex Song;1;CMR;MF;ARS BAR WHU
Andre Onana;2;CMR;GK;AJA INT MUN
Bryan Mbeumo;3;CMR;FW;BRE* MUN
Rigobert Song;1;CMR;DF;LIV WHU GAL
Joel Matip;1;CMR;DF;S04 LIV
Frank Anguissa;1;CMR;MF;FUL NAP*
Mohamed Salah|Mo Salah;5;EGY;FW;CHE FIO ROM LIV*
Mohamed Elneny;1;EGY;MF;ARS
Omar Marmoush;2;EGY;FW;WOB SGE MCI
Mido;1;EGY;FW;AJA OM ROM TOT MID
Achraf Hakimi;4;MAR;DF;RMA BVB INT PSG*
Hakim Ziyech;2;MAR;MF;AJA* CHE GAL
Yassine Bounou|Bono;3;MAR;GK;SEV* HIL
Sofyan Amrabat;1;MAR;MF;FIO MUN FEN
Noussair Mazraoui;1;MAR;DF;AJA BAY MUN
Brahim Diaz;2;MAR;MF;MCI RMA MIL
Youssef En-Nesyri;1;MAR;FW;SEV FEN ITT
Riyad Mahrez;4;ALG;FW;LEI* MCI
Ismael Bennacer;1;ALG;MF;ARS MIL OM
Rabah Madjer;1;ALG;FW;FCP*
Islam Slimani;1;ALG;FW;SCP LEI
Kaoru Mitoma;3;JPN;FW;BHA*
Takefusa Kubo;2;JPN;FW;BAR RMA RSO*
Takehiro Tomiyasu;2;JPN;DF;ARS
Wataru Endo;2;JPN;MF;LIV
Shinji Kagawa;2;JPN;MF;BVB* MUN
Keisuke Honda;2;JPN;MF;MIL
Daichi Kamada;1;JPN;MF;SGE LAZ CRY
Hidetoshi Nakata;2;JPN;MF;ROM PAR BOL FIO
Shinji Okazaki;1;JPN;FW;LEI
Shunsuke Nakamura;2;JPN;MF;CEL*
Kyogo Furuhashi;1;JPN;FW;CEL*
Takumi Minamino;1;JPN;MF;RBS LIV ASM
Son Heung-min|Son|Sonny;5;KOR;FW;HSV LEV TOT*
Park Ji-sung;3;KOR;MF;PSV MUN* QPR
Kim Min-jae;3;KOR;DF;FEN NAP BAY
Hwang Hee-chan;2;KOR;FW;RBS RBL WOL
Lee Kang-in;2;KOR;MF;VAL PSG
Lee Young-pyo;1;KOR;DF;PSV TOT
Tim Cahill;3;AUS;MF;EVE* NYR
Harry Kewell;2;AUS;FW;LEE* LIV GAL
Mark Viduka;2;AUS;FW;CEL LEE MID NEW
Mark Schwarzer;2;AUS;GK;MID* FUL CHE LEI
Mile Jedinak;1;AUS;MF;CRY AVL
Pierre-Emerick Aubameyang|Aubameyang|Auba;4;GAB;FW;MIL ASM BVB* ARS* BAR CHE OM
Emmanuel Adebayor;3;TOG;FW;ASM ARS MCI RMA TOT
Frederic Kanoute;2;MLI;FW;OL WHU TOT SEV*
Seydou Keita;1;MLI;MF;SEV BAR
Yves Bissouma;1;MLI;MF;LIL BHA TOT
Naby Keita;1;GUI;MF;RBS RBL LIV SVW
Serhou Guirassy;2;GUI;FW;BVB
Edin Dzeko;3;BIH;FW;WOB MCI ROM* INT FEN FIO
Miralem Pjanic;2;BIH;MF;OL ROM JUV BAR
Hasan Salihamidzic;1;BIH;MF;HSV BAY JUV
Marek Hamsik;3;SVK;MF;NAP*
Martin Skrtel;2;SVK;DF;ZEN LIV* FEN
Milan Skriniar;2;SVK;DF;INT PSG FEN
Stanislav Lobotka;1;SVK;MF;NAP*
Khvicha Kvaratskhelia|Kvara;4;GEO;FW;NAP PSG*
Giorgi Mamardashvili;1;GEO;GK;VAL LIV
Georgi Kinkladze;1;GEO;MF;MCI AJA
Ferenc Puskas;4;HUN;FW;RMA*
Dominik Szoboszlai|Szobo;4;HUN;MF;RBS RBL LIV*
Milos Kerkez;2;HUN;DF;BOU LIV
Eidur Gudjohnsen;2;ISL;FW;PSV BOL CHE BAR TOT ASM FUL
Gylfi Sigurdsson;2;ISL;MF;LEV TOT EVE
Moises Caicedo;4;ECU;MF;BHA CHE*
Antonio Valencia;2;ECU;MF;MUN*
Pervis Estupinan;1;ECU;DF;VIL BHA MIL
Piero Hincapie;2;ECU;DF;LEV ARS
Enner Valencia;1;ECU;FW;WHU EVE FEN
Roque Santa Cruz;1;PAR;FW;BAY BLB MCI
Miguel Almiron;2;PAR;MF;NEW
Jose Luis Chilavert;2;PAR;GK;
Keylor Navas;3;CRC;GK;RMA* PSG
Bryan Ruiz;1;CRC;MF;FUL SCP
Leon Bailey;2;JAM;FW;LEV AVL ROM
Michail Antonio;2;JAM;FW;WHU*
George Weah;4;LBR;FW;ASM PSG MIL* CHE MCI
Sami Hyypia;2;FIN;DF;LIV* LEV
Jari Litmanen;2;FIN;FW;AJA* BAR LIV
Teemu Pukki;1;FIN;FW;S04 CEL NOR*
Hristo Stoichkov;4;BUL;FW;BAR* PAR
Dimitar Berbatov;3;BUL;FW;LEV TOT MUN* FUL ASM
Gheorghe Hagi;3;ROU;MF;RMA BAR GAL*
Adrian Mutu;1;ROU;FW;INT PAR CHE JUV FIO
Dan Petrescu;1;ROU;DF;CHE*
Jan Oblak;4;SVN;GK;BEN ATM*
Benjamin Sesko;3;SVN;FW;RBS RBL MUN
Henrikh Mkhitaryan|Micki;3;ARM;MF;SHA BVB MUN ARS ROM INT
Dwight Yorke;3;TRI;FW;AVL MUN* BLB SUN
Bruce Grobbelaar;2;ZIM;GK;LIV*
`;
