/* CricketInsider.au dashboard: routing that works inside the dashboard and on the website */
window.CI_HASH=!!window.CI_SITE;
let CI_PAGE="home";
const ciGet=()=>window.CI_HASH?location.hash.slice(1):CI_PAGE;
const ciGo=p=>{if(window.CI_HASH)location.hash=p;else{CI_PAGE=p;if(window.ciRoute)window.ciRoute()}};
document.addEventListener("click",e=>{if(window.CI_HASH)return;const a=e.target.closest&&e.target.closest('.ci a[href^="#"]');if(!a)return;const p=a.getAttribute("href").slice(1);if(["home","clubs","fixtures","ladder","finals","news","signings"].includes(p)){e.preventDefault();ciGo(p)}});
/* data: news, results and tests come from the dashboard's datasets */
const ciData=(id,ok,err)=>{let last;dash.onData(()=>{const r=dash.data(id);if(r.status==="ok"&&r.data&&!Array.isArray(r.data)&&r.data!==last){last=r.data;try{ok(r.data)}catch(e){console.error(e)}}else if((r.status==="error"||r.status==="missing")&&err&&last===undefined){last=null;err()}})};

{
const T={
 SCO:{n:"Perth Scorchers",s:"Scorchers",c:"#F26522",home:"Optus Stadium",coach:"Adam Voges",cap:"Ashton Turner",odds:"$4.50",ins:"Zak Crawley, Aneurin Donald, Calvin Harrison, Will Malajczuk, Albert Esterhuysen",outs:"Finn Allen (Stars), Nick Hobson (Hurricanes), Corey Rocchiccioli (Sixers), Matthew Kelly (retired)"},
 HUR:{n:"Hobart Hurricanes",s:"Hurricanes",c:"#8E44C9",home:"Ninja Stadium",coach:"Jeff Vaughan",cap:"Nathan Ellis",odds:"$5.00",ins:"Adam Zampa (Renegades), Shai Hope, Nick Hobson (Scorchers)",outs:"Matthew Wade (retired), Chris Jordan (Sixers)"},
 SIX:{n:"Sydney Sixers",s:"Sixers",c:"#E5007D",home:"SCG",coach:"Matthew Mott",cap:"Jack Edwards",odds:"$6.00",ins:"Tim Seifert (Renegades), Chris Jordan (Hurricanes), Fergus O'Neill (Renegades), Ollie Davies (Thunder), Corey Rocchiccioli (Scorchers)",outs:"Moises Henriques (retired), Kane Richardson (retired), Todd Murphy (Stars), Ben Manenti (Renegades)"},
 STR:{n:"Adelaide Strikers",s:"Strikers",c:"#16A6E8",home:"Adelaide Oval",coach:"Tim Paine",cap:"Matt Short",odds:"$7.50",ins:"Ben Stokes, Haris Rauf, Mark Chapman, Nathan McAndrew (Thunder), Lachie Bangs",outs:"Jamie Overton (Stars)"},
 STA:{n:"Melbourne Stars",s:"Stars",c:"#00B358",home:"MCG",coach:"Cameron White",cap:"Peter Siddle",odds:"$7.50",ins:"Finn Allen (Scorchers), Todd Murphy (Sixers), Jamie Overton (Strikers), Craig Overton",outs:"Tom Curran (Heat), Haris Rauf (Strikers)"},
 HEA:{n:"Brisbane Heat",s:"Heat",c:"#00B5AD",home:"The Gabba",coach:"James Hopes",cap:"Nathan McSweeney",odds:"$10.00",ins:"Tom Curran (Stars), Tim Robinson, Bevon Jacobs",outs:"Shaheen Shah Afridi, Colin Munro, Tom Alsop, Zaman Khan, Paddy Dooley, Liam Haskett, Jack Wood"},
 REN:{n:"Melbourne Renegades",s:"Renegades",c:"#E8323F",home:"MCG and Junction Oval",coach:"Luke Ronchi",cap:"Will Sutherland",odds:"$10.00",ins:"Jonny Bairstow, Michael Bracewell, Mustafizur Rahman, Chris Lynn (Strikers), Ben Manenti (Sixers), Matt Hennig, Michael Archer",outs:"Adam Zampa (Hurricanes), Tim Seifert (Sixers), Fergus O'Neill (Sixers), Will Salzmann (Thunder), Muhammad Rizwan, Hassan Khan, Nathan Lyon, Gurinder Sandhu, Matthew Spoors, Andrew Tye (retired)"},
 THU:{n:"Sydney Thunder",s:"Thunder",c:"#A6CE39",home:"ENGIE Stadium",coach:"Andrew Flintoff",cap:"David Warner",odds:"$12.00",ins:"Trent Boult, Will Salzmann (Renegades), Hugo Burdon, Harry Hoekstra; Lockie Ferguson back after a season away",outs:"Ollie Davies (Sixers), Nathan McAndrew (Strikers)"}
};
/* squads: [name, role, flags]  role BAT batter, WK wicketkeeper, AR all-rounder, BWL bowler, "" not confirmed. flags: o overseas, c captain, r replacement player */
const SQ={
 SCO:[["Ashton Agar","AR"],["Mahli Beardman","BWL"],["Cooper Connolly","AR"],["Brody Couch","BWL"],["Zak Crawley","BAT","o"],["Joel Curtis","WK"],["Aneurin Donald","WK","o"],["Albert Esterhuysen","BWL"],["Aaron Hardie","AR"],["Calvin Harrison","BWL","o"],["Will Malajczuk","BAT"],["Mitch Marsh","AR"],["Lance Morris","BWL"],["Joel Paris","BWL"],["Jhye Richardson","BWL"],["Ashton Turner","BAT","c"]],
 HUR:[["Marcus Bean","BWL"],["Iain Carlisle","BWL"],["Nikhil Chaudhary","AR"],["Tim David","BAT"],["Nathan Ellis","BWL","c"],["Nick Hobson","BAT"],["Shai Hope","WK","o"],["Rishad Hossain","BWL","o"],["Ben McDermott","WK"],["Riley Meredith","BWL"],["Mitch Owen","AR"],["Will Prestwidge","AR"],["Billy Stanlake","BWL"],["Tim Ward","BAT"],["Jake Weatherald","BAT"],["Beau Webster","AR"],["Adam Zampa","BWL"]],
 SIX:[["Sean Abbott","BWL"],["Jafer Chohan","BWL","o"],["Joel Davies","BWL"],["Ollie Davies","BAT"],["Ben Dwarshuis","BWL"],["Jack Edwards","AR","c"],["Chris Jordan","AR","o"],["Hayden Kerr","AR"],["Riley Kingsell","BAT"],["Fergus O'Neill","BWL"],["Josh Philippe","WK"],["Corey Rocchiccioli","BWL"],["Jake Scott",""],["Tim Seifert","WK","o"],["Lachlan Shaw","BAT"],["Jordan Silk","BAT"],["Steve Smith","BAT"]],
 STR:[["Lachie Bangs","AR"],["Alex Carey","WK"],["Mark Chapman","BAT","o"],["Mackenzie Harvey","BAT"],["Thomas Kelly","AR"],["Nathan McAndrew","BWL"],["Lloyd Pope","BWL"],["Haris Rauf","BWL","o"],["Jason Sangha","BAT"],["Liam Scott","AR"],["Matt Short","AR","c"],["Harjas Singh","BAT"],["Ben Stokes","AR","o"],["Tom Straker","BWL"],["Henry Thornton","BWL"],["Jerrssis Wadia","AR"]],
 STA:[["Finn Allen","BAT","o"],["Austin Anlezark","BWL"],["Hilton Cartwright","AR"],["Sam Harper","WK"],["Liam Hatcher","BWL"],["Campbell Kellaway","BAT"],["Blake Macdonald","AR"],["Glenn Maxwell","AR"],["Todd Murphy","BWL"],["Craig Overton","AR","o"],["Jamie Overton","AR","o"],["Tom Rogers","AR"],["Peter Siddle","BWL","c"],["Mark Steketee","BWL"],["Marcus Stoinis","AR","x"],["Mitch Swepson","BWL"],["Tom Whitney","BWL"]],
 HEA:[["Tom Balkin","AR"],["Xavier Bartlett","BWL"],["Max Bryant","BAT"],["Tom Curran","AR","o"],["Lachlan Hearne","BAT"],["Bevon Jacobs","BAT","or"],["Spencer Johnson","BWL"],["Usman Khawaja","BAT"],["Matt Kuhnemann","BWL"],["Marnus Labuschagne","BAT"],["Nathan McSweeney","BAT","c"],["Michael Neser","AR"],["Oli Patterson","BWL"],["Jimmy Peirson","WK"],["Matthew Renshaw","BAT"],["Tim Robinson","BAT","o"],["Callum Vidler","BWL"],["Hugh Weibgen","BAT"],["Jack Wildermuth","AR"]],
 REN:[["Michael Archer","BWL"],["Jonny Bairstow","WK","o"],["Jason Behrendorff","BWL"],["Michael Bracewell","AR","o"],["Josh Brown","BAT"],["Harry Dixon","BAT"],["Brendan Doggett","BWL"],["Sam Elliott","BWL"],["Jake Fraser-McGurk","BAT"],["Matt Hennig","BWL"],["Caleb Jewell","BAT"],["Chris Lynn","BAT"],["Ben Manenti","AR"],["Ollie Peake","BAT"],["Mustafizur Rahman","BWL","o"],["Tom Rogers","AR"],["Callum Stow","BWL"],["Will Sutherland","AR","c"]],
 THU:[["Wes Agar","BWL"],["Cameron Bancroft","BAT"],["Sam Billings","WK","o"],["Trent Boult","BWL","o"],["Hugo Burdon","AR"],["Lockie Ferguson","BWL","o"],["Matt Gilkes","WK"],["Chris Green","AR"],["Ryan Hadley","BWL"],["Harry Hoekstra",""],["Sam Konstas","BAT"],["Nic Maddinson","BAT"],["Aidan O'Connor","AR"],["Will Salzmann","AR"],["Daniel Sams","AR"],["Tanveer Sangha","BWL"],["David Warner","BAT","c"]]
};
const ROLES=[["BAT","Batters","#60A5FA"],["WK","Wicketkeepers","#F5B800"],["AR","All-rounders","#4ADE80"],["BWL","Bowlers","#F87171"],["","Role not confirmed","#A9B8CC"]];
const V={CHE:"MA Chidambaram Stadium, Chennai",GAB:"The Gabba, Brisbane",MAN:"Manuka Oval, Canberra",NIN:"Ninja Stadium, Hobart",MCG:"MCG, Melbourne",ENG:"ENGIE Stadium, Sydney",OPT:"Optus Stadium, Perth",JUN:"Junction Oval, Melbourne",SCG:"SCG, Sydney",ADL:"Adelaide Oval",UTS:"UTAS Stadium, Launceston"};
const F=[
[1,"12/12","REN","SCO","CHE","8:10pm","First BBL game overseas"],[2,"15/12","HEA","SIX","GAB","7:15pm","First game in Australia"],[3,"16/12","THU","STR","MAN","7:15pm","Stokes' first game"],[4,"17/12","HUR","HEA","NIN","7:15pm",""],
[5,"18/12","STA","STR","MCG","7:15pm",""],[6,"19/12","THU","SIX","ENG","7:15pm","Sydney Smash"],[7,"20/12","SCO","HUR","OPT","7:15pm",""],[8,"21/12","STA","HEA","JUN","7:15pm",""],
[9,"22/12","SIX","REN","SCG","7:15pm",""],[10,"23/12","STR","THU","ADL","7:15pm",""],[11,"24/12","REN","HUR","JUN","7:15pm","Christmas Eve"],[12,"26/12","SIX","HEA","SCG","6:05pm","Boxing Day"],
[13,"26/12","SCO","STA","OPT","9:15pm","Boxing Day"],[14,"27/12","THU","REN","ENG","7:15pm",""],[15,"28/12","HEA","STR","GAB","7:15pm",""],[16,"29/12","HUR","STA","NIN","7:15pm","Finals rematch"],
[17,"30/12","SCO","THU","OPT","7:15pm",""],[18,"31/12","STR","STA","ADL","7:15pm","New Year's Eve"],[19,"1/1","REN","SIX","MCG","4:00pm","New Year's Day"],[20,"1/1","HEA","HUR","GAB","7:15pm","New Year's Day"],
[21,"2/1","THU","SCO","ENG","7:15pm",""],[22,"3/1","SIX","STR","MAN","7:15pm",""],[23,"4/1","STA","REN","MCG","6:05pm","Melbourne Derby"],[24,"4/1","SCO","HEA","OPT","9:15pm",""],
[25,"5/1","HUR","THU","NIN","7:15pm",""],[26,"6/1","STR","REN","ADL","7:15pm",""],[27,"7/1","STA","SIX","MCG","7:15pm",""],[28,"8/1","HEA","SCO","GAB","7:15pm",""],
[29,"9/1","HUR","STR","UTS","7:15pm","Launceston"],[30,"10/1","SIX","SCO","SCG","2:10pm",""],[31,"10/1","REN","HEA","JUN","7:15pm",""],[32,"11/1","THU","STA","MAN","7:15pm",""],
[33,"12/1","STR","HUR","ADL","7:15pm",""],[34,"13/1","SCO","REN","OPT","7:15pm",""],[35,"14/1","STA","HUR","MCG","7:15pm","Finals rematch"],[36,"15/1","SIX","THU","SCG","7:15pm","Sydney Smash"],
[37,"16/1","STR","SCO","ADL","4:00pm",""],[38,"16/1","REN","STA","MCG","7:15pm","Melbourne Derby"],[39,"17/1","HUR","SIX","NIN","1:40pm","Final round"],[40,"17/1","HEA","THU","GAB","7:15pm","Final round"]
];
/* past results BBL|12 to BBL|15, newest first: [date, season, stage, teamA, scoreA, teamB, scoreB, winner, margin] */
const H2H=[["2026-01-25","BBL|15","Final","SIX","132","SCO","133/4","SCO","6 wickets"],["2026-01-23","BBL|15","Challenger","SIX","198/8","HUR","141","SIX","57 runs"],["2026-01-21","BBL|15","Knockout","HUR","114/5 (10)","STA","81/4 (7)","HUR","3 runs (DLS)"],["2026-01-20","BBL|15","Qualifier","SCO","147/9","SIX","99","SCO","48 runs"],["2026-01-18","BBL|15","","HEA","171/9","SIX","177/5","SIX","5 wickets"],["2026-01-17","BBL|15","","STA","130","SCO","134/4","SCO","6 wickets"],["2026-01-17","BBL|15","","REN","99","STR","100/2","STR","8 wickets"],["2026-01-16","BBL|15","","THU","189/6","SIX","191/5","SIX","5 wickets"],["2026-01-15","BBL|15","","SCO","219/7","REN","169/7","SCO","50 runs"],["2026-01-14","BBL|15","","HEA","160/8","HUR","157/8","HEA","3 runs"],["2026-01-13","BBL|15","","STR","83","STA","86/4","STA","6 wickets"],["2026-01-12","BBL|15","","REN","170/8","THU","140/6 (15.2)","THU","4 wickets (DLS)"],["2026-01-11","BBL|15","","SIX","0/32 (5)","HUR","\u2014","","No result (rain)"],["2026-01-11","BBL|15","","SCO","232/4","STR","200/8","SCO","32 runs"],["2026-01-10","BBL|15","","THU","180/6","HEA","183/3","HEA","7 wickets"],["2026-01-10","BBL|15","","REN","166/7","STA","170/2","STA","8 wickets"],["2026-01-09","BBL|15","","HUR","178/6","STR","141/9","HUR","37 runs"],["2026-01-08","BBL|15","","STA","128","SIX","129/4","SIX","6 wickets"],["2026-01-07","BBL|15","","SCO","127","REN","130/6","REN","4 wickets"],["2026-01-06","BBL|15","","STR","165/8","THU","159/7","STR","6 runs"],["2026-01-05","BBL|15","","HEA","114/9","SIX","118/7","SIX","3 wickets"],["2026-01-04","BBL|15","","STA","173/9","REN","177/6","REN","4 wickets"],["2026-01-04","BBL|15","","SCO","153/8","STR","120","SCO","33 runs"],["2026-01-03","BBL|15","","THU","205/4","HUR","207/4","HUR","6 wickets"],["2026-01-02","BBL|15","","STA","195/6","HEA","199/6","HEA","4 wickets"],["2026-01-01","BBL|15","","SCO","229/3","HUR","189/9","SCO","40 runs"],["2026-01-01","BBL|15","","REN","164/9","SIX","168/4","SIX","6 wickets"],["2025-12-31","BBL|15","","HEA","121","STR","125/3","STR","7 wickets"],["2025-12-30","BBL|15","","SCO","202/8","THU","131","SCO","71 runs"],["2025-12-29","BBL|15","","REN","162/9","HUR","163/6","HUR","4 wickets"],["2025-12-28","BBL|15","","THU","128","STA","132/1","STA","9 wickets"],["2025-12-27","BBL|15","","HEA","179/9","STR","172","HEA","7 runs"],["2025-12-26","BBL|15","","SIX","144","STA","145/3","STA","7 wickets"],["2025-12-26","BBL|15","","SCO","150/8","HUR","153/6","HUR","4 wickets"],["2025-12-23","BBL|15","","STR","155/8","STA","161/4","STA","6 wickets"],["2025-12-22","BBL|15","","THU","193/4","HEA","159/6","THU","34 runs"],["2025-12-21","BBL|15","","REN","145/9","HUR","149/3","HUR","7 wickets"],["2025-12-20","BBL|15","","SIX","198/5","THU","151","SIX","47 runs"],["2025-12-19","BBL|15","","SCO","257/6","HEA","258/2","HEA","8 wickets"],["2025-12-18","BBL|15","","HUR","158/9","STA","159/2","STA","8 wickets"],["2025-12-17","BBL|15","","SIX","159/9","STR","160/7","STR","3 wickets"],["2025-12-16","BBL|15","","THU","180/6","HUR","181/6","HUR","4 wickets"],["2025-12-15","BBL|15","","REN","212/5","HEA","198/8","REN","14 runs"],["2025-12-14","BBL|15","","SIX","113/5 (11)","SCO","117/5","SCO","5 wickets"],["2025-01-27","BBL|14","Final","HUR","185/3","THU","182/7","HUR","7 wickets"],["2025-01-24","BBL|14","Challenger","SIX","151/7","THU","157/6","THU","4 wickets"],["2025-01-22","BBL|14","Knockout","THU","135/7","STA","114","THU","21 runs"],["2025-01-21","BBL|14","Qualifier","HUR","173/7","SIX","161/5","HUR","12 runs"],["2025-01-19","BBL|14","","STA","219/5","HUR","179","STA","40 runs"],["2025-01-18","BBL|14","","SCO","163/5","STR","161","SCO","5 wickets"],["2025-01-18","BBL|14","","REN","199/7","HEA","196/4","REN","3 wickets"],["2025-01-17","BBL|14","","SIX","\u2014","THU","\u2014","","Abandoned"],["2025-01-16","BBL|14","","HEA","201/6","HUR","207/5","HUR","5 wickets"],["2025-01-15","BBL|14","","STR","182/5","SIX","183/7","SIX","3 wickets"],["2025-01-14","BBL|14","","HUR","155/6","REN","154/7","HUR","4 wickets"],["2025-01-13","BBL|14","","THU","158/7","SCO","97","THU","61 runs"],["2025-01-12","BBL|14","","REN","123","STA","165","STA","42 runs"],["2025-01-11","BBL|14","","STR","251/5","HEA","195","STR","56 runs"],["2025-01-11","BBL|14","","SIX","220/3","SCO","206/7","SIX","14 runs"],["2025-01-10","BBL|14","","HUR","165/4","THU","164/6","HUR","6 wickets"],["2025-01-09","BBL|14","","STA","156/5","SIX","140/9","STA","16 runs"],["2025-01-08","BBL|14","","THU","\u2014","HUR","\u2014","","Abandoned"],["2025-01-07","BBL|14","","SCO","147/8","REN","150/6","REN","4 wickets"],["2025-01-06","BBL|14","","HEA","174/5","THU","173/8","HEA","5 wickets"],["2025-01-05","BBL|14","","HUR","187/5","STR","186/5","HUR","5 wickets"],["2025-01-04","BBL|14","","STA","171/5","REN","168/7","STA","5 wickets"],["2025-01-03","BBL|14","","SIX","\u2014","HEA","\u2014","","Abandoned"],["2025-01-03","BBL|14","","SCO","177/4","THU","179/6","THU","4 wickets"],["2025-01-02","BBL|14","","REN","142/9","STR","143/5","STR","5 wickets"],["2025-01-01","BBL|14","","HUR","161/6","SIX","111","HUR","50 runs"],["2025-01-01","BBL|14","","HEA","149/7","STA","153/5","STA","5 wickets"],["2024-12-31","BBL|14","","STR","142/8","SCO","146/3","SCO","7 wickets"],["2024-12-30","BBL|14","","THU","156/4","REN","148/8","THU","8 runs"],["2024-12-29","BBL|14","","HEA","138/9","SIX","142/2","SIX","8 wickets"],["2024-12-28","BBL|14","","STA","164/8","THU","182/8","THU","18 runs"],["2024-12-27","BBL|14","","STR","203/6","HUR","214/5","HUR","11 runs"],["2024-12-26","BBL|14","","SIX","198/2","STA","194/9","SIX","8 wickets"],["2024-12-26","BBL|14","","SCO","165/6","HEA","132","SCO","33 runs"],["2024-12-23","BBL|14","","REN","144/8","SCO","143/8","REN","2 wickets"],["2024-12-22","BBL|14","","HEA","175/7","STR","174/6","HEA","3 wickets"],["2024-12-21","BBL|14","","THU","163/5","SIX","164/5","SIX","5 wickets"],["2024-12-21","BBL|14","","HUR","156/2","SCO","155/6","HUR","8 wickets"],["2024-12-20","BBL|14","","STR","165/6","STA","150/9","STR","15 runs"],["2024-12-19","BBL|14","","REN","78/4","HUR","74","REN","6 wickets"],["2024-12-18","BBL|14","","STA","162/6","HEA","163/2","HEA","8 wickets"],["2024-12-17","BBL|14","","THU","183/8","STR","182/8","THU","2 wickets"],["2024-12-16","BBL|14","","SIX","172/5","REN","169/7","SIX","5 wickets"],["2024-12-15","BBL|14","","SCO","150/4","STA","146/9","SCO","6 wickets"],["2024-01-24","BBL|13","Final","HEA","166/8","SIX","112","HEA","54 runs"],["2024-01-22","BBL|13","Challenger","HEA","214/7","STR","160","HEA","54 runs"],["2024-01-20","BBL|13","Knockout","STR","155/7","SCO","105","STR","50 runs"],["2024-01-19","BBL|13","Qualifier","SIX","152/8","HEA","113","SIX","39 runs"],["2024-01-17","BBL|13","","THU","\u2014","REN","\u2014","","Abandoned"],["2024-01-16","BBL|13","","SCO","197/4","SIX","201/7","SIX","3 wickets"],["2024-01-15","BBL|13","","HUR","187/8","STA","180/4","HUR","7 runs"],["2024-01-14","BBL|13","","THU","140","STR","141/1","STR","9 wickets"],["2024-01-13","BBL|13","","STA","137/8","REN","139/4","REN","6 wickets"],["2024-01-13","BBL|13","","SCO","163/6","HEA","128","SCO","35 runs"],["2024-01-12","BBL|13","","SIX","151/7","THU","132","SIX","19 runs"],["2024-01-11","BBL|13","","HUR","167/6","STR","169/2","STR","8 wickets"],["2024-01-10","BBL|13","","HEA","191/6","SCO","168/9","HEA","23 runs"],["2024-01-09","BBL|13","","HUR","165/7","STR","168/5","STR","5 wickets"],["2024-01-08","BBL|13","","THU","137/8","SCO","140/3","SCO","7 wickets"],["2024-01-07","BBL|13","","HEA","132/7","HUR","116/9 (16)","HEA","1 run (DLS)"],["2024-01-06","BBL|13","","STA","156/4","SIX","160/3","SIX","7 wickets"],["2024-01-05","BBL|13","","SCO","153/7","STR","154/1","STR","9 wickets"],["2024-01-04","BBL|13","","REN","147/4","HUR","148/4","HUR","6 wickets"],["2024-01-03","BBL|13","","SIX","141/8","HEA","104/4 (14.3)","HEA","3 runs (DLS)"],["2024-01-03","BBL|13","","SCO","211/4","STR","169","SCO","42 runs"],["2024-01-02","BBL|13","","REN","97/7 (14)","STA","98/2","STA","8 wickets"],["2024-01-01","BBL|13","","THU","150/8","HUR","151/3","HUR","7 wickets"],["2024-01-01","BBL|13","","HEA","\u2014","SIX","\u2014","","Abandoned"],["2023-12-31","BBL|13","","STR","205/4","STA","211/3","STA","7 wickets"],["2023-12-30","BBL|13","","THU","151/7","SIX","34/1 (4)","","No result"],["2023-12-29","BBL|13","","STR","177/6","REN","178/6","REN","4 wickets"],["2023-12-28","BBL|13","","HUR","155","STA","67/3 (6.3)","STA","7 wickets (DLS)"],["2023-12-27","BBL|13","","HEA","172","THU","157/9","HEA","15 runs"],["2023-12-26","BBL|13","","SIX","154/8","STA","155/6","STA","4 wickets"],["2023-12-26","BBL|13","","SCO","162","REN","149/8","SCO","13 runs"],["2023-12-23","BBL|13","","STA","172","THU","176/5","THU","5 wickets"],["2023-12-23","BBL|13","","REN","183/5","HUR","187/4","HUR","6 wickets"],["2023-12-22","BBL|13","","SIX","155/7","STR","154/6","SIX","1 run"],["2023-12-21","BBL|13","","REN","162/8","HEA","163/4","HEA","6 wickets"],["2023-12-20","BBL|13","","HUR","172/8","SCO","173/1","SCO","9 wickets"],["2023-12-19","BBL|13","","THU","200/7","STR","205/4","STR","6 wickets"],["2023-12-13","BBL|13","","STA","101","SCO","102/3","SCO","7 wickets"],["2023-12-12","BBL|13","","HEA","151/7","THU","131","HEA","20 runs"],["2023-12-11","BBL|13","","HUR","135/8","SIX","139/4","SIX","6 wickets"],["2023-12-10","BBL|13","","SCO","30/2 (6.5)","REN","\u2014","","No result"],["2023-12-09","BBL|13","","STR","\u2014","HEA","\u2014","","Abandoned"],["2023-12-08","BBL|13","","SIX","175/6","REN","167/7","SIX","8 runs"],["2023-12-07","BBL|13","","HEA","214/3","STA","111","HEA","103 runs"],["2023-02-04","BBL|12","Final","HEA","175/7","SCO","178/5","SCO","5 wickets"],["2023-02-02","BBL|12","Challenger","SIX","116/9","HEA","117/6","HEA","4 wickets"],["2023-01-29","BBL|12","Knockout","REN","162/5","HEA","164/3","HEA","7 wickets"],["2023-01-28","BBL|12","Qualifier","SIX","151/8","SCO","154/3","SCO","7 wickets"],["2023-01-27","BBL|12","Eliminator","HEA","203/5","THU","52/1 (6.5)","HEA","8 runs (DLS)"],["2023-01-25","BBL|12","","STA","119/7","THU","120/7","THU","3 wickets"],["2023-01-25","BBL|12","","HUR","120/9","HEA","118/8","HUR","2 runs"],["2023-01-24","BBL|12","","STR","142/7","REN","143/4","REN","6 wickets"],["2023-01-23","BBL|12","","SIX","180/7","HUR","156/8","SIX","24 runs"],["2023-01-22","BBL|12","","SCO","212/5","REN","202/5","SCO","10 runs"],["2023-01-22","BBL|12","","HEA","188/4","STA","184/3","HEA","4 runs"],["2023-01-21","BBL|12","","SIX","187/2 (19)","THU","62","SIX","125 runs"],["2023-01-20","BBL|12","","STR","92","SCO","94/3","SCO","7 wickets"],["2023-01-20","BBL|12","","HEA","162/6","HUR","150/6","HEA","12 runs"],["2023-01-19","BBL|12","","REN","142/9","THU","144/2","THU","8 wickets"],["2023-01-18","BBL|12","","HUR","146/9","SCO","147/3","SCO","7 wickets"],["2023-01-17","BBL|12","","SIX","203/5","STR","144","SIX","59 runs"],["2023-01-16","BBL|12","","STA","159/7","HEA","160/7","HEA","3 wickets"],["2023-01-15","BBL|12","","SIX","151/5","SCO","145/7","SIX","6 runs"],["2023-01-15","BBL|12","","HUR","","THU","","HUR","5 wickets"],["2023-01-14","BBL|12","","REN","162/7","STA","156/7","REN","6 runs"],["2023-01-14","BBL|12","","HEA","154","STR","137/9","HEA","17 runs"],["2023-01-13","BBL|12","","THU","111","SCO","112/1","SCO","9 wickets"],["2023-01-12","BBL|12","","STR","108","STA","109/1","STA","9 wickets"],["2023-01-11","BBL|12","","HEA","155/6","SCO","157/2","SCO","8 wickets"],["2023-01-10","BBL|12","","STR","202/4","REN","182/6","STR","20 runs"],["2023-01-09","BBL|12","","STA","131/7","HUR","133/8","HUR","2 wickets"],["2023-01-08","BBL|12","","THU","133/8","SIX","134/3","SIX","7 wickets"],["2023-01-07","BBL|12","","HUR","162/8","REN","164/4","REN","6 wickets"],["2023-01-07","BBL|12","","HEA","171/9","SCO","173/3","SCO","7 wickets"],["2023-01-06","BBL|12","","STA","173/5","SIX","176/4","SIX","6 wickets"],["2023-01-05","BBL|12","","HUR","229/4","STR","230/3","STR","7 wickets"],["2023-01-04","BBL|12","","SCO","142/9","THU","143/4","THU","6 wickets"],["2023-01-04","BBL|12","","HEA","147/6 (13)","SIX","\u2014","","No result"],["2023-01-03","BBL|12","","REN","141/7","STA","108/9","REN","33 runs"],["2023-01-02","BBL|12","","STR","177/6","HUR","178/3","HUR","7 wickets"],["2023-01-01","BBL|12","","REN","155/6","SCO","156/5","SCO","5 wickets"],["2023-01-01","BBL|12","","HEA","224/5","SIX","209","HEA","15 runs"],["2022-12-31","BBL|12","","THU","228/6","HUR","166","THU","62 runs"],["2022-12-31","BBL|12","","STA","186/7","STR","178/5","STA","8 runs"],["2022-12-30","BBL|12","","REN","124/7","SIX","126/4","SIX","6 wickets"],["2022-12-29","BBL|12","","THU","182/6","HEA","171/9","THU","11 runs"],["2022-12-29","BBL|12","","STA","135","SCO","136/4","SCO","6 wickets"],["2022-12-28","BBL|12","","SIX","149/8","REN","115","SIX","34 runs"],["2022-12-27","BBL|12","","HEA","121/6","THU","124/0","THU","10 wickets"],["2022-12-26","BBL|12","","STR","133/7","SCO","136/7","SCO","3 wickets"],["2022-12-26","BBL|12","","STA","150/5","SIX","151/3","SIX","7 wickets"],["2022-12-24","BBL|12","","HUR","122","REN","114","HUR","8 runs"],["2022-12-23","BBL|12","","SCO","229/7","STA","168/8","SCO","61 runs"],["2022-12-23","BBL|12","","HEA","166/9","STR","160/9","HEA","6 runs"],["2022-12-22","BBL|12","","SIX","137/6 (14)","HUR","131/7 (14)","SIX","6 runs"],["2022-12-21","BBL|12","","HEA","137/8","REN","139/6","REN","4 wickets"],["2022-12-20","BBL|12","","STR","","THU","","STR","6 wickets"],["2022-12-19","BBL|12","","HUR","172/8","SCO","164/8","HUR","8 runs"],["2022-12-18","BBL|12","","THU","174/6","REN","175/6","REN","4 wickets"],["2022-12-17","BBL|12","","SCO","155/9","SIX","117","SCO","38 runs"],["2022-12-16","BBL|12","","STR","139/9","THU","15","STR","124 runs"],["2022-12-16","BBL|12","","STA","183/5","HUR","145/9","STA","38 runs"],["2022-12-15","BBL|12","","REN","166/7","HEA","144/6","REN","22 runs"],["2022-12-14","BBL|12","","STR","184/6","SIX","133/7","STR","51 runs"],["2022-12-13","BBL|12","","STA","122/8","THU","123/9","THU","1 wicket"]];
const DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// kickoff as a real instant: AEDT is UTC+11
const ko=f=>{const[d,m]=f[1].split("/").map(Number),y=m===12?2026:2027;let[hm,ap]=[f[5].slice(0,-2),f[5].slice(-2)];let[h,mi]=hm.split(":").map(Number);if(ap==="pm"&&h<12)h+=12;return Date.UTC(y,m-1,d,h-11,mi)};
const lday=f=>{const[d,m]=f[1].split("/").map(Number);const dt=new Date(Date.UTC(m===12?2026:2027,m-1,d));return `${DAYS[dt.getUTCDay()]} ${d} ${MON[m-1]}`};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* home */
/* season calendar: every game by day, months Dec 2026 and Jan 2027 */
{const FIN=[["2027-01-19","The Qualifier","1st v 2nd"],["2027-01-20","The Knockout","3rd v 4th"],["2027-01-23","The Challenger","Qualifier loser v Knockout winner"],["2027-01-26","The Final","Qualifier winner v Challenger winner"]];
 const MONTHS=[[2026,11,"December"],[2027,0,"January"]];
 const key=(y,m,d)=>`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
 const byDay={};for(const f of F){const[d,m]=f[1].split("/").map(Number),y=m===12?2026:2027;(byDay[key(y,m-1,d)]||(byDay[key(y,m-1,d)]=[])).push(f)}
 const fin={};for(const x of FIN)fin[x[0]]=x;
 const todayK=(()=>{try{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Australia/Sydney",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());return p}catch(e){return ""}})();
 let mi=todayK.startsWith("2027-")?1:0;
 const tabs=document.getElementById("cal-tabs");
 const gameHtml=f=>{const r=RES[f[0]];const w=r&&r.winner;
  const team=k=>`<span class="cg-t${w?(w===k?" won":" lost"):""}"><i style="background:${T[k].c}"></i>${T[k].s}</span>`;
  return `<button type="button" class="cg" data-m="${f[0]}" aria-label="Match ${f[0]}: ${T[f[2]].n} v ${T[f[3]].n}, ${f[5]}, ${V[f[4]]}"><span class="cg-top"><b>${f[5]}</b>${f[6]?`<em>${esc(f[6])}</em>`:""}</span>${team(f[2])}<span class="cg-v">v</span>${team(f[3])}<span class="cg-ven">${V[f[4]]}</span>${r?`<span class="cg-res">${w&&T[w]?T[w].s+" won":esc(r.margin||"No result")}</span>`:""}</button>`};
 const testCg=({s,m,n})=>{const tk=s.s+"|"+m[0],td=TST[tk],dd=td&&td.days.find(x=>x.d===n),[a,b]=s.c,last=dd&&n===td.days.length&&!td.live;
  return `<button type="button" class="cg tcg" data-tk="${esc(tk)}" aria-label="${esc(s.s)}, ${esc(m[0])}, day ${n}, ${esc(m[3])}. Open in Fixtures"><span class="cg-top"><b>Test · Day ${n}</b>${n===1?`<em>${stT(m[1])}</em>`:""}</span><span class="cg-t"><i style="background:${CTRY[a][1]}"></i>${cName(a)}</span><span class="cg-v">v</span><span class="cg-t"><i style="background:${CTRY[b][1]}"></i>${cName(b)}</span><span class="cg-ven">${esc(m[0])} · ${esc(m[3])}</span>${dd?`<span class="cg-res">${last?"Result":"Stumps"}: ${esc(dd.sc.map(i=>cName(i[0])+" "+i[1]).join(", "))}</span>`:""}</button>`};
 window.drawCal=()=>{const[y,m,name]=MONTHS[mi];
  const tdays={};for(const s of INTL.filter(x=>x.k==="TEST"))for(const mt of s.m){const a=mt[1].slice(0,10),b=(mt[2]||a).slice(0,10);let t=Date.parse(a+"T00:00:00Z"),n=1;
   while(new Date(t).toISOString().slice(0,10)<=b&&n<8){const k=new Date(t).toISOString().slice(0,10);(tdays[k]||(tdays[k]=[])).push({s,m:mt,n});t+=864e5;n++}}
  tabs.innerHTML=MONTHS.map((x,i)=>`<button type="button" class="rchip" data-i="${i}" aria-pressed="${i===mi}">${x[2]} ${x[0]}</button>`).join("");
  const first=new Date(Date.UTC(y,m,1)),lead=(first.getUTCDay()+6)%7,days=new Date(Date.UTC(y,m+1,0)).getUTCDate();
  let html="";for(let i=0;i<lead;i++)html+=`<div class="cd pad" aria-hidden="true"></div>`;
  for(let d=1;d<=days;d++){const k=key(y,m,d),gs=byDay[k]||[],fx=fin[k],dow=DAYS[new Date(Date.UTC(y,m,d)).getUTCDay()];
   const ts=tdays[k]||[],on=gs.length||fx||ts.length;
   html+=`<div class="cd${on?" on":" off"}${k<"2026-12-12"||k>"2027-01-26"?" out":""}${k===todayK?" today":""}"><div class="cd-n"><b>${d}</b><span class="cd-w">${dow} ${d} ${name.slice(0,3)}</span>${k===todayK?'<span class="cd-today">Today</span>':""}</div>
    <div class="cd-g">${gs.map(gameHtml).join("")}${ts.map(testCg).join("")}${fx?`<div class="cg fin"><span class="cg-top"><b>Finals</b></span><span class="cg-fn">${fx[1]}</span><span class="cg-ven">${fx[2]}</span><span class="cg-ven">Venue to be confirmed</span></div>`:""}${on?"":'<span class="cd-none">No games</span>'}</div></div>`}
  document.getElementById("cal-grid").innerHTML=html};
 tabs.addEventListener("click",e=>{const b=e.target.closest(".rchip");if(!b)return;mi=+b.dataset.i;window.drawCal()});
 document.getElementById("cal-grid").addEventListener("click",e=>{const tb=e.target.closest(".cg.tcg[data-tk]");if(tb){if(window.openTestFx)window.openTestFx(tb.dataset.tk);return}const b=e.target.closest(".cg[data-m]");if(b)window.openGame(+b.dataset.m)});
}
/* open one BBL game in Fixtures, from anywhere on the page */
window.openGame=m=>{club="ALL";comp="BBL";sel.value="ALL";stF="ALL";for(const c of stc.children)c.setAttribute("aria-pressed",c.dataset.s==="ALL");try{localStorage.setItem("bbl16club","ALL");localStorage.setItem("bbl16comp","BBL")}catch(e){}openRow=m;drawFx();ciGo("fixtures");
 setTimeout(()=>{const t=document.querySelector(`.fxc[data-m="${m}"]`);if(t){t.scrollIntoView({block:"center"});t.focus({preventScroll:true})}},80)};
const fxCard=f=>`<button type="button" class="fx" data-m="${f[0]}" aria-label="Match ${f[0]}: ${T[f[2]].n} v ${T[f[3]].n}, ${lday(f)} ${f[5]}. Open in Fixtures"><span class="fxk">Match ${f[0]}${f[6]?" · "+esc(f[6]):""}</span><span class="fxd">${lday(f)} · ${f[5]}</span>
 <div class="fxt"><i style="background:${T[f[2]].c}"></i>${T[f[2]].s}</div><div class="fxt"><i style="background:${T[f[3]].c}"></i>${T[f[3]].s}</div><span class="fxv">${V[f[4]]}</span><span class="fxgo">Match details →</span></button>`;
let shownNext=-1;
document.getElementById("strip").addEventListener("click",e=>{const b=e.target.closest(".fx[data-m]");if(b)window.openGame(+b.dataset.m)});
document.getElementById("nx-open").addEventListener("click",e=>{const m=+e.currentTarget.dataset.m;if(m)window.openGame(m)});
const tick=()=>{const now=Date.now();const i=F.findIndex(f=>ko(f)>now);
 const box=document.getElementById("next-game");
 if(i<0){box.innerHTML=`<span class="kick">Regular season done</span><div class="cdm"><b>Finals: 19–26 January</b></div>`;return}
 const f=F[i];
 if(i!==shownNext){shownNext=i;
  document.getElementById("nx-k").textContent=`Match ${f[0]}${f[6]?" · "+f[6]:""}`;
  document.getElementById("nx-when").textContent=`${lday(f)}, ${f[5]} AEDT`;
  document.getElementById("nx-match").textContent=`${T[f[2]].n} v ${T[f[3]].n}`;document.getElementById("nx-open").dataset.m=f[0];
  document.getElementById("nx-venue").textContent=V[f[4]];
  document.getElementById("strip").innerHTML=F.slice(i+1,i+6).map(fxCard).join("");}
 let s=Math.floor((ko(f)-now)/1000);
 document.getElementById("cd-d").textContent=Math.floor(s/86400);
 document.getElementById("cd-h").textContent=String(Math.floor(s/3600)%24).padStart(2,"0");
 document.getElementById("cd-m").textContent=String(Math.floor(s/60)%60).padStart(2,"0");
 document.getElementById("cd-s").textContent=String(s%60).padStart(2,"0");};
tick();const clock=setInterval(tick,1000);

/* clubs */
let roleF="ALL";
let TEAM=null;try{const v=localStorage.getItem("bbl16team");if(v&&T[v])TEAM=v}catch(e){}
/* my team: the Clubs page opens on it, the ladder highlights it, Fixtures has a My team button */
let MYTEAM=null;try{const v=localStorage.getItem("bbl16myteam");if(v&&T[v])MYTEAM=v}catch(e){}
if(MYTEAM)TEAM=MYTEAM;
const drawFav=()=>{const b=document.getElementById("fav-btn");if(!b)return;const on=MYTEAM===TEAM;b.setAttribute("aria-pressed",on);document.getElementById("fav-lbl").textContent=on?"My team":"Make this my team";
 document.getElementById("fav-note").textContent=on?"The Clubs page opens on the "+T[TEAM].s+" each time you visit, on this device. Tap again to clear.":MYTEAM?"Your team is the "+T[MYTEAM].s+". Tap to switch to the "+T[TEAM].s+".":"The Clubs page opens on your team each time you visit, on this device.";
 if(window.drawFxMine)window.drawFxMine()};
document.getElementById("fav-btn").addEventListener("click",()=>{MYTEAM=MYTEAM===TEAM?null:TEAM;try{if(MYTEAM)localStorage.setItem("bbl16myteam",MYTEAM);else localStorage.removeItem("bbl16myteam")}catch(e){}drawFav();if(window.drawLadder)window.drawLadder()});
if(!TEAM)TEAM=Object.keys(T).sort((a,b)=>T[a].n.localeCompare(T[b].n))[0];
function drawClubs(){const k=TEAM,sq=SQ[k];
 const groups=ROLES.filter(([r])=>roleF==="ALL"||r===roleF).map(([r,lab,col])=>{const ps=sq.filter(p=>p[1]===r);if(!ps.length)return "";
  return `<div class="rgrp"><span class="rl"><i style="background:${col}"></i>${lab} <em>${ps.length}</em></span><ul class="pl">${ps.map(([nm,,f=""])=>`<li><b>${esc(nm)}</b>${f.includes("c")?'<span class="tg cap">Captain</span>':""}${f.includes("o")?'<span class="tg os">Overseas</span>':""}${f.includes("r")?'<span class="tg rp">Replacement</span>':""}${f.includes("x")?'<span class="tg inj">Injured: out for the season</span>':""}</li>`).join("")}</ul></div>`}).join("");
 document.getElementById("club-list").innerHTML=`<div class="club tsquad">${groups||'<p class="none">None in this role.</p>'}</div>`;
 if(window.drawTeam)window.drawTeam();drawFav()}
const rchips=document.getElementById("role-chips");
rchips.innerHTML=[["ALL","All players"],["BAT","Batters"],["WK","Wicketkeepers"],["AR","All-rounders"],["BWL","Bowlers"]].map(([v,l])=>`<button type="button" class="rchip" data-r="${v}" aria-pressed="${v==="ALL"}">${l}</button>`).join("");
rchips.addEventListener("click",e=>{const b=e.target.closest("button[data-r]");if(!b)return;roleF=b.dataset.r;for(const c of rchips.children)c.setAttribute("aria-pressed",c===b);drawClubs()});

/* fixtures */
const sel=document.getElementById("team-sel");
sel.innerHTML=`<option value="ALL">All clubs</option>`+Object.entries(T).map(([k,t])=>`<option value="${k}">${t.n}</option>`).join("");
let club="ALL";try{const v=localStorage.getItem("bbl16club");if(v&&(v==="ALL"||T[v]))club=v}catch(e){}
sel.value=club;
const isoD=f=>new Date(ko(f)).toLocaleDateString("en-CA",{timeZone:"Australia/Sydney"});
/* every known result, newest first: this season's games from results.json, then H2H (BBL|12 to BBL|15) */
const allM=()=>F.filter(f=>RES[f[0]]).map(f=>{const r=RES[f[0]],inn=r.inn||[],a=inn[0]?inn[0][0]:f[2],b=a===f[2]?f[3]:f[2],sc=k=>(inn.find(x=>x[0]===k)||[,""])[1];
  return [isoD(f),"BBL|16","",a,sc(a),b,sc(b),r.winner||"",r.winner?r.margin+(r.note?" "+r.note.replace(/ left$/," remaining"):""):(r.margin||"No result")]}).sort((x,y)=>y[0].localeCompare(x[0])).concat(H2H);
const h2h=(a,b,cut)=>allM().filter(m=>(!cut||m[0]<cut)&&((m[3]===a&&m[5]===b)||(m[3]===b&&m[5]===a))).slice(0,5);
const form=(k,cut)=>allM().filter(m=>(!cut||m[0]<cut)&&(m[3]===k||m[5]===k)).slice(0,5).reverse();
const MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const fmtD=d=>{const[y,m,dd]=d.split("-").map(Number);return `${dd} ${MN[m-1]} ${y}`};
const h2hHtml=(a,b,cut)=>{const ms=h2h(a,b,cut);const wa=ms.filter(m=>m[7]===a).length,wb=ms.filter(m=>m[7]===b).length,nr=ms.length-wa-wb;
 const stg=m=>`${m[1]}${m[2]?" "+m[2]:""}`,scs=m=>[[m[3],m[4]],[m[5],m[6]]].filter(x=>x[1]&&x[1]!=="—").map(x=>`${T[x[0]].s} ${esc(x[1])}`).join(" · ");
 const item=m=>{const w=m[7],sc=scs(m);return `<li class="rm"><span class="rm-b" style="--c:${w?T[w].c:"#5E7896"}">${w||"NR"}</span><span class="rm-t"><b>${w?`${T[w].n} won by ${esc(m[8])}`:esc(m[8]||"No result")}</b><small>${fmtD(m[0])} · ${stg(m)}${sc?` · ${sc}`:""}</small></span></li>`};
 const res=(m,k)=>!m[7]?"N":m[7]===k?"W":"L",pill=(r,c)=>`<span class="fp ${r}${c||""}">${r==="N"?"–":r}</span>`;
 const fr=k=>{const g=form(k,cut);if(!g.length)return "";
  return `<details class="fm-row"><summary><i class="dot" style="background:${T[k].c}"></i><b>${T[k].n}</b><span class="fm-pills" aria-label="Last ${g.length} results, latest last: ${g.map(m=>({W:"won",L:"lost",N:"no result"})[res(m,k)]).join(", ")}">${g.map(m=>pill(res(m,k))).join("")}</span><svg class="fm-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>
   <ol class="fm-list">${g.slice().reverse().map(m=>{const o=m[3]===k?m[5]:m[3],r=res(m,k);return `<li>${pill(r," sm")}<span>${r==="W"?"Beat":r==="L"?"Lost to":"No result v"} <b>${T[o].n}</b>${m[7]?` · won by ${esc(m[8])}`:""}<small>${fmtD(m[0])} · ${stg(m)}${scs(m)?` · ${scs(m)}`:""}</small></span></li>`}).join("")}</ol></details>`};
 return `<div class="h2h"><div class="h-top"><span class="kick">Recent meetings</span>
  <div class="h-tally"><span><i class="dot" style="background:${T[a].c}"></i>${T[a].s} <b>${wa}</b></span><span><i class="dot" style="background:${T[b].c}"></i>${T[b].s} <b>${wb}</b></span>${nr?`<span>No result <b>${nr}</b></span>`:""}</div></div>
  ${ms.length?`<ol class="rm-list">${ms.map(item).join("")}</ol>`:`<p class="nempty">No previous meetings.</p>`}
  <div class="h-top fm-top"><span class="kick">Form</span><span class="fm-key">Last 5 games · latest on the right · tap a club for details</span></div>
  <div class="fm-box">${fr(a)}${fr(b)}</div></div>`};
let openRow=null;
let stF="ALL";
const stc=document.getElementById("st-chips");
stc.innerHTML=[["ALL","All games"],["NEXT","Still to come"],["DONE","Results"]].map(([v,l])=>`<button type="button" class="rchip" data-s="${v}" aria-pressed="${v==="ALL"}">${l}</button>`).join("");
stc.addEventListener("click",e=>{const b=e.target.closest("button[data-s]");if(!b)return;stF=b.dataset.s;openRow=null;for(const c of stc.children)c.setAttribute("aria-pressed",c===b);drawFx()});
/* competition filter: BBL|16, Tests, ODIs and T20Is (Australian men) */
const CTRY={AUS:["Australia","#FFCD00"],NZ:["New Zealand","#E5E7EB"],ENG:["England","#CF142B"],IND:["India","#2F80ED"],BAN:["Bangladesh","#00A651"]};
/* series: {s title, k TEST|WB, c [home, away], tag, m [[label, start ISO with venue offset, last day, venue, note]]} */
const INTL=[
 {s:"Australia v Bangladesh",k:"TEST",c:["AUS","BAN"],tag:"Two Tests in the Top End · August 2026",m:[
  ["1st Test","2026-08-13T10:00+09:30","2026-08-17","Marrara Stadium, Darwin",""],
  ["2nd Test","2026-08-22T10:00+10:00","2026-08-26","Great Barrier Reef Arena, Mackay",""]]},
 {s:"Australia v England ODIs",k:"WB",c:["AUS","ENG"],tag:"Three ODIs · November 2026",m:[
  ["1st ODI","2026-11-13T14:30+11:00","","Perth Stadium",""],
  ["2nd ODI","2026-11-15T14:30+11:00","","Adelaide Oval","Day-night"],
  ["3rd ODI","2026-11-18T14:30+11:00","","Bellerive Oval, Hobart","Day-night"]]},
 {s:"Australia v England T20Is",k:"WB",c:["AUS","ENG"],tag:"Five T20Is · November to December 2026",m:[
  ["1st T20I","2026-11-21T19:15+11:00","","MCG, Melbourne",""],
  ["2nd T20I","2026-11-24T19:15+11:00","","Gold Coast Stadium",""],
  ["3rd T20I","2026-11-27T19:15+11:00","","The Gabba, Brisbane",""],
  ["4th T20I","2026-11-29T19:15+11:00","","SCG, Sydney",""],
  ["5th T20I","2026-12-02T19:15+11:00","","Manuka Oval, Canberra",""]]},
 {s:"Australia v New Zealand",k:"TEST",c:["AUS","NZ"],tag:"Four Tests · December 2026 to January 2027",m:[
  ["1st Test","2026-12-09T13:20+11:00","2026-12-13","Perth Stadium",""],
  ["2nd Test","2026-12-17T11:30+11:00","2026-12-21","Adelaide Oval",""],
  ["3rd Test","2026-12-26T10:30+11:00","2026-12-30","MCG, Melbourne","Boxing Day"],
  ["4th Test","2027-01-04T10:30+11:00","2027-01-08","SCG, Sydney","New Year"]]},
 {s:"India v Australia",k:"TEST",c:["IND","AUS"],tag:"Border-Gavaskar Trophy · five Tests · January to March 2027",m:[
  ["1st Test","2027-01-21T15:00+11:00","2027-01-25","VCA Stadium, Nagpur",""],
  ["2nd Test","2027-01-29T15:00+11:00","2027-02-02","MA Chidambaram Stadium, Chennai",""],
  ["3rd Test","2027-02-11T15:00+11:00","2027-02-15","ACA Stadium, Guwahati",""],
  ["4th Test","2027-02-19T15:00+11:00","2027-02-23","JSCA International Stadium, Ranchi",""],
  ["5th Test","2027-02-27T15:00+11:00","2027-03-03","Narendra Modi Stadium, Ahmedabad",""]]},
 {s:"Australia v England",k:"TEST",c:["AUS","ENG"],tag:"150th anniversary Test · March 2027",m:[
  ["150th anniversary Test","2027-03-11T14:00+11:00","2027-03-15","MCG, Melbourne","Day-night"]]}
];
const COMPS=[["BBL","BBL|16"],["TEST","Tests"],["WB","ODIs & T20Is"]];
const FXT={
 BBL:["The regular season","All 40 regular-season games, 10 per club, week by week. Tap a game to see how the last five meetings between those clubs went, plus the result and a match summary once it has been played. Pick a club to see just its games.","Every game","Sydney time (AEDT), Perth games included. Past meetings cover BBL|12 to BBL|15, finals included."],
 TEST:["Australia's Test year","Every men's Test of 2026–27: Bangladesh in the Top End, New Zealand at home over summer, the Border-Gavaskar Trophy in India and the 150th anniversary Test at the MCG.","Every Test","Start times in Sydney time, including the Tests in India. Tap a finished Test for its result and a day-by-day summary, with Instagram graphics and captions for each day."],
 WB:["White-ball internationals","Australia's men's ODIs and T20Is for 2026–27. The England series in November and December is the only white-ball cricket in the published home schedule.","Every game","Start times in Sydney time. Played games are greyed out."]
};
let comp="BBL";try{const v=localStorage.getItem("bbl16comp");if(COMPS.some(c=>c[0]===v))comp=v}catch(e){}
const cchips=document.getElementById("comp-chips");
cchips.innerHTML=COMPS.map(([v,l])=>`<button type="button" class="rchip" data-c="${v}" aria-pressed="${v===comp}">${l}</button>`).join("");
const setComp=v=>{comp=v;openRow=null;try{localStorage.setItem("bbl16comp",v)}catch(e){}drawFx()};
cchips.addEventListener("click",e=>{const b=e.target.closest("button[data-c]");if(b)setComp(b.dataset.c)});
const isoDay=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(Date.UTC(y,m-1,d))};
const dLab=dt=>`${DAYS[dt.getUTCDay()]} ${dt.getUTCDate()} ${MON[dt.getUTCMonth()]}`;
const dSpan=m=>{const a=m[1].slice(0,10);return m[2]&&m[2]!==a?`${dLab(isoDay(a))} – ${dLab(isoDay(m[2]))}`:dLab(isoDay(a))};
const stT=iso=>{try{const p=new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Sydney",hour:"numeric",minute:"2-digit",hour12:true,timeZoneName:"short"}).formatToParts(new Date(iso));const g=t=>(p.find(x=>x.type===t)||{}).value||"";return `${g("hour")}:${g("minute")}${g("dayPeriod").toLowerCase().replace(/[^apm]/g,"")} ${g("timeZoneName")}`.trim()}catch(e){return ""}};
const mEnd=m=>Date.parse((m[2]||m[1].slice(0,10))+"T23:59:59"+m[1].slice(-6));
/* Test results by day: loaded from tests.json */
let TST={},openTest=null;
const cName=k=>(CTRY[k]||[k])[0];
const testHtml=(t,s,m)=>{const safeU=/^https?:\/\//.test(t.url||"")?t.url:"";const k=esc(t.key);
 return `<div class="msum"><div class="h-top"><span class="kick">${t.live?`Live · after day ${t.days.length}`:"Test summary"}</span>${t.pom?`<span class="m-pom">Player of the match <b>${esc(t.pom)}</b></span>`:""}</div>
 <div class="m-sc">${t.final.map(i=>`<div class="m-inn${i[0]===t.winner?" win":""}"><span><i class="dot" style="background:${CTRY[i[0]][1]}"></i>${cName(i[0])}</span><b>${esc(i[1])}</b></div>`).join("")}</div>
 <p class="m-res"><b>${esc(t.result)}</b>${t.toss?` · ${esc(t.toss)}`:""}</p>${t.summary?`<p class="m-txt">${esc(t.summary)}</p>`:""}
 ${safeU?`<div class="sacts"><a class="slink" href="${esc(safeU)}" target="_blank" rel="noopener">Full report${t.source?" on "+esc(t.source):""}</a></div>`:""}</div>
 <div class="tdays">${t.days.map(d=>`<div class="msum tday"><div class="h-top"><span class="kick">Day ${d.d} · ${dLab(isoDay(d.date))}</span><span class="m-pom">${(d.d===t.days.length&&!t.live)?"<b>Result</b>":"<b>Stumps</b>"}</span></div>
  <p class="m-res"><b>${esc(d.head)}</b></p>
  <div class="m-sc">${d.sc.map(i=>`<div class="m-inn${d.win&&i[0]===d.win?" win":""}"><span><i class="dot" style="background:${CTRY[i[0]][1]}"></i>${cName(i[0])}</span><b>${esc(i[1])}</b>${i[2]?`<small>${esc(i[2])}</small>`:""}</div>`).join("")}</div>
  <p class="m-txt">${esc(d.sum)}</p>${(d.top||[]).length?`<div class="m-top">${d.top.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}
  <div class="sacts"><button type="button" class="ig-btn" data-igt="${k}" data-day="${d.d}" data-fmt="post">Post graphic</button><button type="button" class="ig-btn" data-igt="${k}" data-day="${d.d}" data-fmt="story">Story graphic</button></div><div class="ig-panel" hidden></div></div>`).join("")}</div>`};
const testCaption=(t,s,m,d)=>{const last=(d.d===t.days.length&&!t.live),[a,b]=s.c;const L=[];
 L.push(`${cName(a)} v ${cName(b)} · ${m[0]} · Day ${d.d} ${last?"🏆":"🏏"}`,"",`${d.head}`,"");
 d.sc.forEach(i=>L.push(`${cName(i[0])} ${i[1]}${i[2]?` (${i[2]})`:""}`));L.push(`📍 ${m[3]}`);
 if(last){L.push("",`✅ ${t.result}`);if(t.pom)L.push(`⭐ Player of the match: ${t.pom}`)}
 if((d.top||[]).length)L.push(`🔥 ${d.top.join(" · ")}`);
 L.push("",d.sum,"",last?"Who was your standout? 👇":`Who's on top after Day ${d.d}? 👇`,"");
 L.push([`#${a}v${b}`,"#TestCricket","#Cricket",window.tagOf(cName(a)),window.tagOf(cName(b))].join(" "));return L.join("\n")};
ciData("tests",j=>{TST={};for(const t of (j.tests||[]))if(t&&t.key&&Array.isArray(t.days))TST[t.key]=t;if(comp==="TEST")drawFx();drawHomeTests();if(window.drawCal)window.drawCal()},()=>{});
/* Upcoming page: the Test on now (or the last one played) and the next Test, with the day-by-day summary */
let homeTest=null;
const drawHomeTests=()=>{const box=document.getElementById("home-tests");if(!box)return;const now=Date.now(),list=[];
 for(const s of INTL.filter(x=>x.k==="TEST"))for(const m of s.m)list.push({s,m,st:Date.parse(m[1]),en:mEnd(m),td:TST[s.s+"|"+m[0]]});
 const cur=list.filter(x=>(x.td&&x.td.live)||(x.st<=now&&x.en>=now)),nxt=list.filter(x=>x.st>now&&!cur.includes(x)).sort((a,b)=>a.st-b.st)[0],
  done=list.filter(x=>x.en<now&&x.td&&!x.td.live&&!cur.includes(x)).sort((a,b)=>b.en-a.en)[0],show=[...(cur.length?cur:done?[done]:[]),...(nxt?[nxt]:[])];
 if(!show.length){box.hidden=true;return}box.hidden=false;
 box.innerHTML=`<h2>Tests</h2><p class="sub">Australia's men's Tests. Tap a Test for its day-by-day summary, with a post and story graphic for each day.</p><div class="fxg">`+show.map(({s,m,st,en,td})=>{
  const k=s.s+"|"+m[0],op=!!td&&homeTest===k,live=td?!!td.live:(st<=now&&en>=now);
  const teams=s.c.map(c=>{const sc=td&&((td.final||[]).find(i=>i[0]===c)||[])[1];return `<span class="fc-t${td&&td.winner?(td.winner===c?" won":" lost"):""}"><i style="background:${CTRY[c][1]}"></i><span><small>&nbsp;</small>${cName(c)}</span>${sc?`<em>${esc(sc)}</em>`:""}</span>`}).join('<span class="fc-v">v</span>');
  const inner=`<span class="fc-top"><b>${esc(s.s.replace(/^Australia v /,"v "))} · ${esc(m[0])}</b><span>${dSpan(m)} · ${stT(m[1])}</span></span>${teams}<span class="fc-ven">${esc(m[3])}</span>`;
  if(td)return `<button type="button" class="fxc tst played${op?" open":""}" data-htk="${esc(k)}" aria-expanded="${op}" aria-label="${esc(s.s)}, ${esc(m[0])}. Show the day-by-day summary">${inner}${live?'<span class="ibadge live">On now</span>':""}<span class="fc-res"><b>${esc(td.result)}</b></span><span class="fc-go">${op?"Hide days":"Day-by-day summary"}</span></button>${op?`<div class="fx-det">${testHtml(td,s,m)}</div>`:""}`;
  return `<div class="fxc">${inner}${live?'<span class="ibadge live">On now</span>':'<span class="badge">Next Test</span>'}</div>`}).join("")+"</div>"};
document.getElementById("home-tests").addEventListener("click",e=>{const b=e.target.closest(".fxc.tst[data-htk]");if(!b)return;const k=b.dataset.htk;homeTest=homeTest===k?null:k;drawHomeTests();const t=[...document.querySelectorAll("#home-tests .fxc[data-htk]")].find(x=>x.dataset.htk===k);if(t)t.focus({preventScroll:true})});
drawHomeTests();
const drawIntl=()=>{const now=Date.now();const ss=INTL.filter(s=>s.k===comp);let n=0,left=0,html="";
 for(const s of ss){
  html+=`<h3 class="rh">${s.c.map(k=>`<span class="dot" style="background:${CTRY[k][1]}"></span>`).join("")}${esc(s.s)}</h3><p class="isub">${esc(s.tag)}</p><div class="fxg">`;
  for(const m of s.m){n++;const st=Date.parse(m[1]),en=mEnd(m),past=en<now,live=!past&&st<=now;if(!past)left++;
   const tk=s.s+"|"+m[0],td=TST[tk],op=td&&openTest===tk;
   const teams=s.c.map(k=>`<span class="fc-t"><i style="background:${CTRY[k][1]}"></i><span><small>&nbsp;</small>${cName(k)}</span></span>`).join('<span class="fc-v">v</span>');
   const inner=`<span class="fc-top"><b>${esc(m[0])}</b><span>${dSpan(m)} · ${stT(m[1])}</span></span>${teams}<span class="fc-ven">${esc(m[3])}</span>`;
   if(td){html+=`<button type="button" class="fxc tst played${op?" open":""}" data-tk="${esc(tk)}" aria-expanded="${op}" aria-label="${esc(s.s)}, ${esc(m[0])}. Show the day-by-day summary">${inner}${td.live?'<span class="ibadge live">On now</span>':""}<span class="fc-res"><b>${esc(td.result)}</b></span><span class="fc-go">${op?"Hide days":"Day-by-day summary"}</span></button>`;
    if(op)html+=`<div class="fx-det">${testHtml(td,s,m)}</div>`;continue}
   html+=`<div class="fxc${past?" past":""}">${inner}${live?'<span class="ibadge live">On now</span>':""}${m[4]?`<span class="badge">${esc(m[4])}</span>`:""}</div>`}
  html+="</div>"}
 document.getElementById("fx-body").innerHTML=html;
 const w=comp==="TEST"?(n===1?"Test":"Tests"):(n===1?"game":"games");
 document.getElementById("fx-count").textContent=`${n} ${w} · ${left?left+" still to come":"all played"}`};
window.tagOf=n=>"#"+n.replace(/[^A-Za-z0-9]/g,"");
const firstSent=t=>{const m=String(t||"").match(/^.*?[.!?](?=\s+[A-Z0-9"']|$)/);return m?m[0]:String(t||"")};
const resCaption=(r,f)=>{const w=T[r.winner];const L=[];
 L.push(w?`${w.s} win by ${r.margin}${r.note?" "+r.note:""} 🏏`:`${r.margin||"No result"} 🏏`);
 L.push("");(r.inn||[]).filter(i=>T[i[0]]).forEach(i=>L.push(`${T[i[0]].s} ${i[1]}${i[2]?` (${i[2]} ov)`:""}`));
 L.push(`📍 ${V[f[4]]}`);
 if(r.pom){L.push("");L.push(`⭐ Player of the match: ${r.pom}`)}
 if((r.top||[]).length)L.push(`🔥 ${r.top.join(" · ")}`);
 if(r.summary){L.push("");L.push(firstSent(r.summary))}
 L.push("");L.push(w?"Who was your standout? 👇":"Thoughts? 👇");
 L.push("");L.push(["#BBL16","#BigBash","#Cricket",window.tagOf(T[f[2]].n),window.tagOf(T[f[3]].n)].join(" "));return L.join("\n")};
window.newsCaption=(st,cl)=>{const L=[`${st.headline} 🏏`,""];if(st.summary)L.push(st.summary,"");L.push(`Via ${st.source||"the source"}`,"","Thoughts? 👇","");
 L.push(["#BBL16","#BigBash","#Cricket",...(cl||[])].join(" "));return L.join("\n")};
/* results of played BBL|16 games: loaded from results.json, kept current by the news task */
let RES={};
const resLine=r=>{if(!r.winner)return `<span class="fx-res"><b>${esc(r.margin||"No result")}</b></span>`;
 const w=T[r.winner];return `<span class="fx-res"><b><i class="dot" style="background:${w.c}"></i>${w.s} won by ${esc(r.margin)}</b>${(r.inn||[]).map(i=>T[i[0]]?` · ${T[i[0]].s} ${esc(i[1])}${i[2]&&i[2]!=="20"?` (${esc(i[2])} ov)`:""}`:"").join("")}</span>`};
const sumHtml=r=>{const safeU=/^https?:\/\//.test(r.url||"")?r.url:"";
 return `<div class="msum"><div class="h-top"><span class="kick">Match summary</span>${r.pom?`<span class="m-pom">Player of the match <b>${esc(r.pom)}</b></span>`:""}</div>
 <div class="m-sc">${(r.inn||[]).filter(i=>T[i[0]]).map(i=>`<div class="m-inn${i[0]===r.winner?" win":""}"><span><i class="dot" style="background:${T[i[0]].c}"></i>${T[i[0]].n}</span><b>${esc(i[1])}</b><small>${esc(i[2]||"")} ov</small></div>`).join("")}</div>
 <p class="m-res">${r.winner&&T[r.winner]?`<b>${T[r.winner].s} won by ${esc(r.margin)}</b>${r.note?" "+esc(r.note):""}`:`<b>${esc(r.margin||"No result")}</b>`}</p>
 ${r.summary?`<p class="m-txt">${esc(r.summary)}</p>`:""}
 ${(r.top||[]).length?`<div class="m-top">${r.top.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:""}
 <div class="sacts">${safeU?`<a class="slink" href="${esc(safeU)}" target="_blank" rel="noopener">Full report${r.source?" on "+esc(r.source):""}</a>`:""}<button type="button" class="ig-btn" data-igm="${r.m}" data-fmt="post">Post graphic</button><button type="button" class="ig-btn" data-igm="${r.m}" data-fmt="story">Story graphic</button></div><div class="ig-panel" hidden></div></div>`};
ciData("results",j=>{RES={};for(const r of (j.results||[]))if(r&&r.m)RES[r.m]=r;drawFx();if(window.drawLadder)window.drawLadder();if(window.drawCal)window.drawCal();if(window.drawTeam)window.drawTeam()},()=>{});
const drawFx=()=>{const t=FXT[comp];document.getElementById("fx-title").textContent=t[0];document.getElementById("fx-intro").textContent=t[1];document.getElementById("fx-h").textContent=t[2];document.getElementById("fx-sub").textContent=t[3];
 for(const c of cchips.children)c.setAttribute("aria-pressed",c.dataset.c===comp);
 sel.hidden=comp!=="BBL";stc.style.display=comp!=="BBL"?"none":"";if(comp!=="BBL"){drawIntl();return}
 const now=Date.now();const all=F.filter(f=>club==="ALL"||f[2]===club||f[3]===club);
 const isDone=f=>!!RES[f[0]]||ko(f)<now;
 const ofx=openRow&&F.find(f=>f[0]===openRow);if(ofx&&isDone(ofx))window.fxShowRes=true;
 const doneN=all.filter(isDone).length,hideRes=stF==="ALL"&&!window.fxShowRes&&doneN>0;
 const rows=all.filter(f=>stF==="ALL"?(!hideRes||!isDone(f)):(stF==="NEXT"?!isDone(f):isDone(f)));
 const nextM=(F.find(f=>!isDone(f))||[])[0];
 const wk=f=>{const[d,m]=f[1].split("/").map(Number),dt=new Date(Date.UTC(m===12?2026:2027,m-1,d));const mon=new Date(dt);mon.setUTCDate(dt.getUTCDate()-((dt.getUTCDay()+6)%7));return mon.getTime()};
 const W0=wk(F[0]);
 const groups=[];for(const f of rows){const k=wk(f);let g=groups[groups.length-1];if(!g||g.k!==k){g={k,fs:[]};groups.push(g)}g.fs.push(f)}
 const dl=f=>{const[d,m]=f[1].split("/").map(Number);return `${d} ${m===12?"Dec":"Jan"}`};
 let html=stF==="ALL"&&doneN?`<button type="button" class="fx-resbtn" id="fx-resbtn" aria-expanded="${!hideRes}"><span>${hideRes?"View results":"Hide results"}</span><em>${doneN} ${doneN===1?"game":"games"} played</em><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${hideRes?"M6 9l6 6 6-6":"M6 15l6-6 6 6"}"/></svg></button>`:"";
 for(const g of groups){const a=g.fs[0],b=g.fs[g.fs.length-1],wn=Math.round((g.k-W0)/6048e5)+1;
  html+=`<h3 class="rh wkh"><span class="wk-n">Week ${wn}</span>${dl(a)}${a!==b&&dl(a)!==dl(b)?" – "+dl(b):""}<span class="wk-c">${g.fs.length} ${g.fs.length===1?"game":"games"}</span></h3><div class="fxg">`;
  for(const f of g.fs){const isOpen=openRow===f[0],rs=RES[f[0]],w=rs&&rs.winner,past=ko(f)<now&&!rs,nx=f[0]===nextM;
   const team=k=>{const t=T[k];return `<span class="fc-t${w?(w===k?" won":" lost"):""}${club===k?" me":""}"><i style="background:${t.c}"></i><span><small>${t.n.slice(0,t.n.length-t.s.length).trim()}</small>${t.s}</span>${rs?`<em>${esc(((rs.inn||[]).find(x=>x[0]===k)||[,""])[1])}</em>`:""}</span>`};
   html+=`<button type="button" class="fxc${rs?" played":""}${past?" past":""}${nx?" nx":""}${isOpen?" open":""}" data-m="${f[0]}" aria-expanded="${isOpen}" aria-label="Match ${f[0]}, ${T[f[2]].n} v ${T[f[3]].n}, ${lday(f)} ${f[5]}. ${rs?"Show the match summary and last 5 meetings":"Show form and last 5 meetings"}">
    <span class="fc-top"><b>Match ${f[0]}</b><span>${lday(f)} · ${f[5]}</span></span>
    ${nx?'<span class="fc-nx">Next up</span>':""}${f[6]?`<span class="fc-tag">${esc(f[6])}</span>`:""}
    ${team(f[2])}<span class="fc-v">v</span>${team(f[3])}
    <span class="fc-ven">${V[f[4]]}${club!=="ALL"?` · ${f[2]===club?"Home":"Away"}`:""}</span>
    ${rs?`<span class="fc-res"><b>${w&&T[w]?`${T[w].s} won by ${esc(rs.margin)}`:esc(rs.margin||"No result")}</b></span>`:""}
    <span class="fc-go">${isOpen?"Hide details":rs?"Match summary":"Form & meetings"}</span></button>`;
   if(isOpen)html+=`<div class="fx-det">${rs?sumHtml(rs):""}${h2hHtml(f[2],f[3],rs?isoD(f):null)}</div>`}
  html+="</div>"}
 if(!groups.length)html=`<p class="nempty">${stF==="DONE"?"No results yet for this filter.":"No games left for this filter."}</p>`;
 document.getElementById("fx-body").innerHTML=html;
 const lft=all.filter(f=>!isDone(f)).length;
 document.getElementById("fx-count").textContent=(club==="ALL"?`${all.length} games`:`${all.length} games · ${all.filter(f=>f[2]===club).length} at home`)+` · ${lft} to come`;};
document.getElementById("fx-body").addEventListener("click",e=>{if(!e.target.closest("#fx-resbtn"))return;window.fxShowRes=!window.fxShowRes;if(!window.fxShowRes&&openRow){const of=F.find(f=>f[0]===openRow);if(of&&(RES[of[0]]||ko(of)<Date.now()))openRow=null}drawFx();const b=document.getElementById("fx-resbtn");if(b)b.focus({preventScroll:true})});
const toggleRow=tr=>{const n=+tr.dataset.m;openRow=openRow===n?null:n;drawFx();const t=document.querySelector(`.fxc[data-m="${n}"]`);if(t)t.focus({preventScroll:true})};
document.getElementById("fx-body").addEventListener("click",e=>{const tr=e.target.closest(".fxc[data-m]");if(tr)toggleRow(tr)});
const toggleTest=tr=>{const k=tr.dataset.tk;openTest=openTest===k?null:k;drawFx();const t=[...document.querySelectorAll(".fxc.tst")].find(x=>x.dataset.tk===k);if(t)t.focus({preventScroll:true})};
document.getElementById("fx-body").addEventListener("click",e=>{const tr=e.target.closest(".fxc.tst");if(tr)toggleTest(tr)});
/* open one Test in Fixtures (Tests view), from the calendar */
window.openTestFx=k=>{comp="TEST";try{localStorage.setItem("bbl16comp","TEST")}catch(e){}openTest=TST[k]?k:null;drawFx();ciGo("fixtures");
 setTimeout(()=>{const t=[...document.querySelectorAll(".fxc.tst")].find(x=>x.dataset.tk===k);if(t){t.scrollIntoView({block:"center"});t.focus({preventScroll:true})}},80)};
const igtClick=e=>{const b=e.target.closest(".ig-btn[data-igt]");if(!b||!window.igMake)return;const t=TST[b.dataset.igt];if(!t)return;
 const s=INTL.find(x=>t.key.startsWith(x.s+"|")),m=s&&s.m.find(x=>s.s+"|"+x[0]===t.key),d=t.days.find(x=>x.d===+b.dataset.day);if(!s||!m||!d)return;
 const last=(d.d===t.days.length&&!t.live),[a,c]=s.c;
 const inn=d.sc.map(i=>({city:"",nick:cName(i[0]),color:CTRY[i[0]][1],score:i[1],sub:i[2]||"",win:!!d.win&&i[0]===d.win}));
 window.igMake("result",b.dataset.fmt,{kicker:`${a} v ${c} · ${m[0].toUpperCase()} · DAY ${d.d}`,brandSub:"TESTS · BBL|16 · FIXTURES · CLUBS",date:d.date,headline:d.head,colors:s.c.map(k=>CTRY[k][1]),inn,
  resultLine:last?t.result:`Stumps, Day ${d.d}`,venue:m[3],pom:last?t.pom:"",top:d.top||[],summary:d.sum,footer:"Scores: "+(t.source||"ESPNcricinfo"),file:(a+c+m[0]+"day"+d.d).replace(/\W/g,""),caption:testCaption(t,s,m,d)},b.closest(".tday").querySelector(".ig-panel"))};
document.getElementById("fx-body").addEventListener("click",igtClick);document.getElementById("home-tests").addEventListener("click",igtClick);
document.getElementById("fx-body").addEventListener("click",e=>{const b=e.target.closest(".ig-btn[data-igm]");if(!b)return;const r=RES[+b.dataset.igm],f=F.find(x=>x[0]===+b.dataset.igm);if(!r||!f||!window.igMake)return;
 const[dd,mm]=f[1].split("/").map(Number),date=`${mm===12?2026:2027}-${String(mm).padStart(2,"0")}-${String(dd).padStart(2,"0")}`;
 const inn=(r.inn||[]).filter(i=>T[i[0]]).map(i=>{const t=T[i[0]];return{city:t.n.slice(0,t.n.length-t.s.length).trim(),nick:t.s,color:t.c,score:i[1],overs:i[2],win:i[0]===r.winner}});
 const w=T[r.winner];
 window.igMake("result",b.dataset.fmt,{kicker:`BBL|16 · MATCH ${r.m} RESULT`,date,headline:w?`${w.s} win by ${r.margin}`:(r.margin||"No result"),colors:[f[2],f[3]].map(k=>T[k].c),inn,
  resultLine:w?`${w.n} won by ${r.margin}${r.note?" "+r.note:""}`:(r.margin||""),venue:V[f[4]],pom:r.pom||"",top:r.top||[],summary:r.summary||"",footer:r.source?`Full scorecard at ${r.source}`:"Full scorecard at cricket.com.au",file:`match${r.m}`,caption:resCaption(r,f)},b.closest(".msum").querySelector(".ig-panel"))});
const pick=k=>{club=k;comp="BBL";try{localStorage.setItem("bbl16comp","BBL")}catch(e){}sel.value=k;try{localStorage.setItem("bbl16club",k)}catch(e){}drawFx()};
sel.addEventListener("change",()=>pick(sel.value));
const fxMine=document.getElementById("fx-mine");
window.drawFxMine=()=>{fxMine.setAttribute("aria-pressed",!!MYTEAM&&club===MYTEAM);fxMine.title=MYTEAM?"Show the "+T[MYTEAM].s+"'s games":"Pick your team on the Clubs page";fxMine.querySelector("span").textContent=MYTEAM?"My team · "+T[MYTEAM].s:"My team"};
fxMine.addEventListener("click",()=>{if(!MYTEAM){ciGo("clubs");return}pick(club===MYTEAM?"ALL":MYTEAM);window.drawFxMine()});
sel.addEventListener("change",()=>window.drawFxMine());
window.drawFxMine();

drawFx();


/* finals history BBL|01–BBL|15 */
const FINALS=[
["2011–12","01","SIX","SCO","Sixers by 7 wickets","WACA Ground, Perth"],
["2012–13","02","HEA","SCO","Heat by 34 runs","WACA Ground, Perth"],
["2013–14","03","SCO","HUR","Scorchers by 39 runs","WACA Ground, Perth"],
["2014–15","04","SCO","SIX","Scorchers by 4 wickets","Manuka Oval, Canberra"],
["2015–16","05","THU","STA","Thunder by 3 wickets","MCG, Melbourne"],
["2016–17","06","SCO","SIX","Scorchers by 9 wickets","WACA Ground, Perth"],
["2017–18","07","STR","HUR","Strikers by 25 runs","Adelaide Oval"],
["2018–19","08","REN","STA","Renegades by 13 runs","Docklands Stadium, Melbourne"],
["2019–20","09","SIX","STA","Sixers by 19 runs","SCG, Sydney"],
["2020–21","10","SIX","SCO","Sixers by 27 runs","SCG, Sydney"],
["2021–22","11","SCO","SIX","Scorchers by 79 runs","Docklands Stadium, Melbourne"],
["2022–23","12","SCO","HEA","Scorchers by 5 wickets","Perth Stadium"],
["2023–24","13","HEA","SIX","Heat by 54 runs","SCG, Sydney"],
["2024–25","14","HUR","THU","Hurricanes by 7 wickets","Bellerive Oval, Hobart"],
["2025–26","15","SCO","SIX","Scorchers by 6 wickets","Perth Stadium"]];
{const rows=Object.keys(T).map(k=>({k,won:FINALS.filter(f=>f[2]===k),lost:FINALS.filter(f=>f[3]===k).length})).sort((a,b)=>b.won.length-a.won.length||b.lost-a.lost);
 document.getElementById("honours").innerHTML=rows.map(r=>`<div class="hrow${r.won.length?"":" zero"}"><div class="hname"><i style="background:${T[r.k].c}"></i>${T[r.k].n}</div>
 <div class="hnum">${r.won.length}<small>${r.won.length===1?"title":"titles"}</small></div>
 <div class="hseas">${r.won.length?r.won.map(f=>`<span><b>BBL|${f[1]}</b>${f[0]}</span>`).join(""):`<em>No title yet · ${r.lost} lost ${r.lost===1?"final":"finals"}</em>`}</div></div>`).join("");
 document.getElementById("finals-list").innerHTML=FINALS.slice().reverse().map(f=>`<tr><td class="dt"><b>BBL|${f[1]}</b> <span class="muted">${f[0]}</span></td><td class="ch"><span class="dot" style="background:${T[f[2]].c}"></span>${T[f[2]].s}</td><td><span class="dot" style="background:${T[f[3]].c}"></span>${T[f[3]].s}<span class="fm">${f[4].replace(/^\S+ /,"")}</span></td><td class="hide-sm">${f[4].replace(/^\S+ /,"")}</td><td class="hide-sm muted">${f[5]}</td></tr>`).join("");}


/* news: loaded from news.json, which an hourly task refreshes */
{const NICK={};for(const k in T)NICK[T[k].s]=k;
 const list=document.getElementById("news-list"),sel2=document.getElementById("news-club"),more=document.getElementById("news-more");
 let stories=[],shown=15;
 sel2.innerHTML=`<option value="">All clubs</option>`+Object.values(T).map(t=>`<option value="${t.s}">${t.n}</option>`).join("");
 const ago=d=>{const t=new Date(d+"T12:00:00+11:00");const days=Math.round((Date.now()-t)/864e5);return days<=0?"Today":days===1?"Yesterday":days<7?days+" days ago":fmtD(d)};
 const safe=u=>/^https?:\/\//.test(u)?u:"#";
 const selL=document.getElementById("news-league");
 const LORD=["BBL","WBBL","Test","ODI","T20I","International","Sheffield Shield","One-Day Cup"];
 const fillL=()=>{const have=[...new Set(stories.map(s=>s.league).filter(Boolean))].sort((a,b)=>{const i=LORD.indexOf(a),j=LORD.indexOf(b);return (i<0?99:i)-(j<0?99:j)||a.localeCompare(b)});
  selL.innerHTML=`<option value="">All competitions</option>`+have.map(l=>`<option value="${esc(l)}">${esc(l)}</option>`).join("")};
 const draw=()=>{const c=sel2.value,lg=selL.value;const rows=stories.filter(s=>(!c||(s.teams||[]).includes(c))&&(!lg||s.league===lg));
  document.getElementById("news-count").textContent=`${rows.length} ${rows.length===1?"story":"stories"}`;
  if(!rows.length){list.innerHTML=`<li class="nempty">No stories${c||lg?" for this filter":""} yet.</li>`;more.hidden=true;return}
  list.innerHTML=rows.slice(0,shown).map(s=>`<li class="story2"><div class="smeta">${s.league?`<span class="lg">${esc(s.league)}</span>`:""}<span class="src ${s.source==="cricket.com.au"?"ca":"ot"}">${esc(s.source)}</span><span>${esc(ago(s.date))}</span>
   <span class="chips2">${(s.teams||[]).filter(n=>NICK[n]).map(n=>`<span class="chip2"><i style="background:${T[NICK[n]].c}"></i>${esc(n)}</span>`).join("")}</span></div>
   <details class="sm"><summary><span class="hd">${esc(s.headline)}</span></summary><div class="sbody"><p>${esc(s.summary||"")}</p><div class="sacts"><a class="slink" href="${esc(safe(s.url))}" target="_blank" rel="noopener">Read the full story</a><button type="button" class="ig-btn" data-igp="${esc(s.id||"")}">Post graphic</button><button type="button" class="ig-btn" data-ig="${esc(s.id||"")}">Story graphic</button></div><div class="ig-panel" hidden></div></div></details></li>`).join("");
  more.hidden=rows.length<=shown};
 list.addEventListener("click",e=>{const b=e.target.closest(".ig-btn[data-igp]");if(!b||!window.igMake)return;const st=stories.find(x=>String(x.id||"")===b.dataset.igp);if(!st)return;
  const ch=(st.teams||[]).filter(n=>NICK[n]).map(n=>({label:n,color:T[NICK[n]].c}));
  window.igMake("news","post",{kicker:String(st.league||"Cricket").toUpperCase()+" NEWS",date:st.date,headline:st.headline,summary:st.summary,source:st.source,chips:ch,colors:ch.map(c=>c.color),footer:"Full story at "+(st.source||"the source"),file:st.id,caption:window.newsCaption(st,(st.teams||[]).filter(n=>NICK[n]).slice(0,2).map(n=>window.tagOf(T[NICK[n]].n)))},b.closest(".sbody").querySelector(".ig-panel"))});
 list.addEventListener("click",e=>{const b=e.target.closest(".ig-btn[data-ig]");if(!b)return;const st=stories.find(x=>String(x.id||"")===b.dataset.ig);if(!st)return;
  const panel=b.closest(".sbody").querySelector(".ig-panel");panel.hidden=false;
  window.igStory({first:"Cricket",second:"Insider",pill:".au",tagline:"BBL|16 · FIXTURES · CLUBS · FINALS",kicker:String(st.league||"Cricket").toUpperCase()+" NEWS",handle:"@cricketinsider.au",glyph:"stumps",font:"Inter, system-ui, sans-serif",fileBase:"cricketinsider-story"},
   {id:st.id,headline:st.headline,summary:st.summary,date:st.date,source:st.source,author:st.author,chips:(st.teams||[]).filter(n=>NICK[n]).map(n=>({label:n,color:T[NICK[n]].c}))},panel)});
 sel2.addEventListener("change",()=>{shown=15;draw()});
 selL.addEventListener("change",()=>{shown=15;draw()});
 more.addEventListener("click",()=>{shown+=15;draw()});
 ciData("news",j=>{
  stories=(j.stories||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  if(j.updated){const d=new Date(j.updated);document.getElementById("upd-at").textContent=d.toLocaleString("en-AU",{timeZone:"Australia/Sydney",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}
  fillL();draw()},()=>{list.innerHTML=`<li class="nempty">News couldn't load right now. Try again shortly.</li>`});
}

/* signings: ins [name, from, last contract season, overseas?, note]; outs [name, to, note] */
const SG={
 STR:{ins:[["Ben Stokes","England","BBL|16",1,"Full season, reported around $500,000. Expected to open the batting."],["Mark Chapman","New Zealand","BBL|16",1,""],["Haris Rauf","Melbourne Stars","BBL|16",1,""],["Nathan McAndrew","Sydney Thunder","BBL|16",0,""],["Mitch Perry","Sydney Sixers","BBL|16",0,""],["Lachie Bangs","New contract","BBL|16",0,""]],
  outs:[["Jamie Overton","Melbourne Stars",""],["Chris Lynn","Melbourne Renegades",""]]},
 HEA:{ins:[["Tom Curran","Melbourne Stars","BBL|16",1,"Misses the first three games for family reasons."],["Tim Robinson","New Zealand","BBL|16",1,""],["Bevon Jacobs","New Zealand","BBL|16",1,"Signed to cover Curran, then kept for the full season."]],
  outs:[["Shaheen Shah Afridi","Pakistan",""],["Colin Munro","New Zealand",""],["Tom Alsop","England",""],["Zaman Khan","Pakistan",""],["Paddy Dooley","",""],["Liam Haskett","",""],["Jack Wood","",""]]},
 HUR:{ins:[["Adam Zampa","Melbourne Renegades","BBL|17",0,""],["Shai Hope","West Indies","BBL|16",1,"Back after five games for Hobart in BBL|14."],["Nick Hobson","Perth Scorchers","BBL|17",0,""]],
  outs:[["Chris Jordan","Sydney Sixers",""],["Rehan Ahmed","England",""],["Matthew Wade","Retired",""],["Jackson Bird","",""],["Charlie Wakim","",""],["Mac Wright","",""]]},
 REN:{ins:[["Jonny Bairstow","England","BBL|16",1,"First Big Bash season, available for all of it."],["Michael Bracewell","New Zealand","BBL|16",1,"Whole season, on a casual contract."],["Mustafizur Rahman","Bangladesh","BBL|16",1,"Missed only the opener in Chennai, on Bangladesh duty."],["Chris Lynn","Adelaide Strikers","BBL|16",0,""],["Ben Manenti","Sydney Sixers","BBL|17",0,""],["Matt Hennig","New contract","BBL|16",0,""],["Michael Archer","New contract","BBL|16",0,""]],
  outs:[["Adam Zampa","Hobart Hurricanes",""],["Tim Seifert","Sydney Sixers",""],["Fergus O'Neill","Sydney Sixers",""],["Will Salzmann","Sydney Thunder",""],["Muhammad Rizwan","Pakistan",""],["Hassan Khan","Pakistan",""],["Andrew Tye","Retired",""],["Nathan Lyon","",""],["Gurinder Sandhu","",""],["Matthew Spoors","",""]]},
 STA:{ins:[["Finn Allen","Perth Scorchers","BBL|18",1,"Last season's top run-scorer, with 466."],["Jamie Overton","Adelaide Strikers","BBL|16",1,"Committed to at least six games."],["Craig Overton","England","BBL|16",1,"Joins his twin brother Jamie."],["Todd Murphy","Sydney Sixers","BBL|16",0,""],["Liam Blackford","New contract","BBL|16",0,""]],
  outs:[["Tom Curran","Brisbane Heat",""],["Haris Rauf","Adelaide Strikers",""]]},
 SCO:{ins:[["Zak Crawley","England","BBL|16",1,""],["Aneurin Donald","England","BBL|16",1,""],["Calvin Harrison","England","BBL|16",1,""],["Will Malajczuk","New contract","BBL|17",0,""],["Albert Esterhuysen","New contract","BBL|16",0,""],["Corey Wasley","New contract","BBL|16",0,""]],
  outs:[["Finn Allen","Melbourne Stars",""],["Nick Hobson","Hobart Hurricanes",""],["Corey Rocchiccioli","Sydney Sixers",""],["Bryce Jackson","Sydney Sixers",""],["Laurie Evans","England",""],["David Payne","England",""],["Matthew Kelly","Retired",""],["Luke Holt","",""],["Josh Inglis","",""]]},
 SIX:{ins:[["Tim Seifert","Melbourne Renegades","BBL|16",1,""],["Chris Jordan","Hobart Hurricanes","BBL|16",1,""],["Ollie Davies","Sydney Thunder","BBL|18",0,""],["Fergus O'Neill","Melbourne Renegades","BBL|17",0,""],["Corey Rocchiccioli","Perth Scorchers","BBL|16",0,""],["Bryce Jackson","Perth Scorchers","BBL|16",0,""]],
  outs:[["Todd Murphy","Melbourne Stars",""],["Ben Manenti","Melbourne Renegades",""],["Mitch Perry","Adelaide Strikers",""],["Kane Richardson","Retired",""],["Moises Henriques","Retired",""]]},
 THU:{ins:[["Trent Boult","New Zealand","BBL|16",1,""],["Will Salzmann","Melbourne Renegades","BBL|16",0,""],["Hugo Burdon","New contract","BBL|16",0,""],["Harry Hoekstra","New contract","BBL|16",0,""],["James Bazley","New contract","BBL|16",0,""],["Tom Andrews","Replacement","BBL|16",0,"Replacement for Ryan Hadley, out for the season with a back stress fracture."]],
  outs:[["Ollie Davies","Sydney Sixers",""],["Nathan McAndrew","Adelaide Strikers",""],["Pat Cummins","",""],["Ravichandran Ashwin","India",""],["Shadab Khan","Pakistan",""],["Reece Topley","England",""],["David Willey","England",""],["Charlie Anderson","",""],["Blake Nikitaras","",""]]}
};
const SG_HL=[["Ben Stokes","STR","England","Full season on a deal reported at around $500,000, above the old draft's top band of $420,000."],["Jonny Bairstow","REN","England","His first Big Bash, and available for the whole season."],["Finn Allen","STA","Perth Scorchers","Last season's top run-scorer swaps the champions for the Stars on a deal to BBL|18."],["Trent Boult","THU","New Zealand","The left-arm quick brings new-ball swing to the Thunder."],["Adam Zampa","HUR","Melbourne Renegades","The leg-spinner joins the BBL|14 champions on a two-season deal."],["Tom Curran","HEA","Melbourne Stars","Crosses to Brisbane, though he misses the first three games."]];
{const ORDER=Object.keys(SG).sort((a,b)=>T[a].n.localeCompare(T[b].n));const KEY={};for(const k in T)KEY[T[k].n]=k;
 document.getElementById("sg-hl").innerHTML=SG_HL.map(([n,k,f,p])=>`<div class="sg-card" style="--c:${T[k].c}"><b>${esc(n)}</b><span class="mv">${esc(f)} → ${T[k].n}</span><p>${esc(p)}</p></div>`).join("");
 const csel=document.getElementById("sg-club"),chips=document.getElementById("sg-chips");let ty="ALL";
 csel.innerHTML=`<option value="ALL">All clubs</option>`+ORDER.map(k=>`<option value="${k}">${T[k].n}</option>`).join("");
 const TY=[["ALL","All moves"],["OS","Overseas"],["CLUB","Between clubs"],["NEW","New contracts"]];
 chips.innerHTML=TY.map(([v,l])=>`<button type="button" class="rchip" data-t="${v}" aria-pressed="${v==="ALL"}">${l}</button>`).join("");
 const keepIn=i=>ty==="ALL"||(ty==="OS"&&i[3])||(ty==="CLUB"&&KEY[i[1]])||(ty==="NEW"&&!i[3]&&!KEY[i[1]]);
 const keepOut=o=>ty==="ALL"||(ty==="CLUB"&&KEY[o[1]])||(ty==="OS"&&o[1]&&!KEY[o[1]]&&o[1]!=="Retired");
 const fr=f=>{const k=KEY[f];return k?`<span class="dot" style="background:${T[k].c}"></span>${esc(T[k].s)}`:esc(f)};
 const draw=()=>{const ks=csel.value==="ALL"?ORDER:[csel.value];let ni=0,no=0;
  document.getElementById("sg-list").innerHTML=ks.map(k=>{const c=SG[k],ins=c.ins.filter(keepIn),outs=ty==="NEW"?[]:c.outs.filter(keepOut);ni+=ins.length;no+=outs.length;
   return `<div class="sg-club"><h3><span class="dot" style="background:${T[k].c}"></span>${T[k].n}<small>${c.ins.filter(i=>i[3]).length} of 3 overseas spots</small></h3><div class="sg-cols">
   <div class="sg-col in"><h4>In · ${ins.length}</h4><ul>${ins.length?ins.map(i=>`<li><b>${esc(i[0])}</b>${i[3]?'<span class="sg-t os">OS</span>':""}<span class="sg-t">Until ${esc(i[2])}</span><br><span class="fr">From ${fr(i[1])}</span>${i[4]?`<span class="nt">${esc(i[4])}</span>`:""}</li>`).join(""):'<li class="none">None for this filter.</li>'}</ul></div>
   <div class="sg-col out"><h4>Out · ${outs.length}</h4><ul>${outs.length?outs.map(o=>`<li><b>${esc(o[0])}</b>${o[1]?`<br><span class="fr">${o[1]==="Retired"?"Retired":"To "+fr(o[1])}</span>`:""}</li>`).join(""):`<li class="none">${ty==="NEW"?"Departures are hidden for this filter.":"None for this filter."}</li>`}</ul></div></div></div>`}).join("");
  document.getElementById("sg-count").textContent=`${ni} ${ni===1?"player":"players"} in · ${no} out`};
 csel.addEventListener("change",draw);
 chips.addEventListener("click",e=>{const b=e.target.closest(".rchip");if(!b)return;ty=b.dataset.t;for(const c of chips.children)c.setAttribute("aria-pressed",c===b);draw()});
 draw();
 document.getElementById("reset-btn").addEventListener("click",()=>{ty="ALL";csel.value="ALL";for(const c of chips.children)c.setAttribute("aria-pressed",c.dataset.t==="ALL");draw()});
}

/* clubs page: picker, banner, games, news, signings, squad */
{const grid=document.getElementById("team-grid"),ORD=Object.keys(T).sort((a,b)=>T[a].n.localeCompare(T[b].n));
 let tnews=[],tnAll=false;
 const ago2=d=>{const t=new Date(d+"T12:00:00+11:00");const days=Math.round((Date.now()-t)/864e5);return days<=0?"Today":days===1?"Yesterday":days<7?days+" days ago":fmtD(d)};
 const safeU=u=>/^https?:\/\//.test(u||"")?u:"";
 grid.innerHTML=ORD.map(k=>`<button type="button" class="tbtn" data-tk="${k}" style="--c:${T[k].c}" aria-pressed="false"><i></i><span><small>${T[k].n.slice(0,T[k].n.length-T[k].s.length).trim()}</small>${T[k].s}</span></button>`).join("");
 const gRow=(f,res)=>{const home=f[2]===TEAM,opp=home?f[3]:f[2],r=res&&RES[f[0]];
  let out="";if(r){const won=r.winner===TEAM,nr=!r.winner;out=`<span class="tg-out ${nr?"nr":won?"w":"l"}">${nr?"NR":won?"W":"L"}</span><span class="tg-sc">${r.winner&&T[r.winner]?`${T[r.winner].s} won by ${esc(r.margin)}`:esc(r.margin||"No result")}</span>`}
  return `<li><button type="button" class="tg-row" data-m="${f[0]}"><span class="tg-d"><b>${lday(f)}</b><small>${f[5]}</small></span>
   <span class="tg-v"><span class="tg-ha">${home?"v":"@"}</span><i class="dot" style="background:${T[opp].c}"></i><b>${T[opp].n}</b>${f[6]?`<span class="badge">${esc(f[6])}</span>`:""}<small>${V[f[4]]}</small></span>${out}</button></li>`};
 const drawNews=()=>{const L=document.getElementById("tn-list"),M=document.getElementById("tn-more"),nk=T[TEAM].s;
  const rows=tnews.filter(st=>(st.teams||[]).includes(nk));
  document.getElementById("tn-count").textContent=`${rows.length} ${rows.length===1?"story":"stories"}`;
  if(!rows.length){L.innerHTML=`<li class="nempty">No ${esc(nk)} stories in the news feed yet.</li>`;M.hidden=true;return}
  const show=tnAll?rows:rows.slice(0,5);
  L.innerHTML=show.map(st=>{const u=safeU(st.url);return `<li class="tn-item"><div class="smeta">${st.league?`<span class="lg">${esc(st.league)}</span>`:""}<span class="src ${st.source==="cricket.com.au"?"ca":"ot"}">${esc(st.source||"")}</span><span>${esc(ago2(st.date))}</span></div>
   ${u?`<a class="tn-h" href="${esc(u)}" target="_blank" rel="noopener">${esc(st.headline)}</a>`:`<b class="tn-h">${esc(st.headline)}</b>`}${st.summary?`<p>${esc(firstSent(st.summary))}</p>`:""}</li>`}).join("");
  M.hidden=rows.length<=5;M.textContent=tnAll?"Show fewer":`Show all ${rows.length} stories`};
 const drawMoves=()=>{const c=SG[TEAM],B=document.getElementById("tm-body");if(!c){B.innerHTML='<p class="none">No moves recorded.</p>';return}
  const KEY={};for(const k in T)KEY[T[k].n]=k;const fr=f=>{const k=KEY[f];return k?`<i class="dot" style="background:${T[k].c}"></i>${esc(T[k].s)}`:esc(f)};
  B.innerHTML=`<p class="sub">${c.ins.filter(i=>i[3]).length} of 3 overseas spots filled · ${c.ins.length} in · ${c.outs.length} out</p><div class="sg-cols tm-cols">
   <div class="sg-col in"><h4>In · ${c.ins.length}</h4><ul>${c.ins.map(i=>`<li><b>${esc(i[0])}</b>${i[3]?'<span class="sg-t os">OS</span>':""}<span class="sg-t">Until ${esc(i[2])}</span><br><span class="fr">From ${fr(i[1])}</span>${i[4]?`<span class="nt">${esc(i[4])}</span>`:""}</li>`).join("")}</ul></div>
   <div class="sg-col out"><h4>Out · ${c.outs.length}</h4><ul>${c.outs.map(o=>`<li><b>${esc(o[0])}</b>${o[1]?`<br><span class="fr">${o[1]==="Retired"?"Retired":"To "+fr(o[1])}</span>`:""}</li>`).join("")||'<li class="none">None.</li>'}</ul></div></div>`};
 window.drawTeam=()=>{const k=TEAM,t=T[k],sq=SQ[k],now=Date.now();
  for(const b of grid.children)b.setAttribute("aria-pressed",b.dataset.tk===k);
  const mine=F.filter(f=>f[2]===k||f[3]===k),next=mine.filter(f=>ko(f)>now&&!RES[f[0]]),done=mine.filter(f=>RES[f[0]]),nx=next[0];
  const cnt=r=>sq.filter(p=>p[1]===r).length,os=sq.filter(p=>(p[2]||"").includes("o")).length;
  const w=done.filter(f=>RES[f[0]].winner===k).length,l=done.filter(f=>RES[f[0]].winner&&RES[f[0]].winner!==k).length;
  const opp=f=>f[2]===k?f[3]:f[2];
  document.getElementById("team-banner").innerHTML=`<div class="tb-in" style="--c:${t.c}"><div class="tb-name"><div><span class="kick">BBL|16</span><h2>${t.n}</h2></div></div>
   <div class="tb-meta"><span>Coach <b>${esc(t.coach)}</b></span><span>Captain <b>${esc(t.cap||"not named yet")}</b></span><span>Home <b>${esc(t.home)}</b></span>${done.length?`<span>Record <b>${w}–${l}</b></span>`:""}</div>
   <div class="mix"><span><b>${sq.length}</b> players</span><span><b>${cnt("BAT")}</b> bat</span><span><b>${cnt("WK")}</b> keep</span><span><b>${cnt("AR")}</b> all-round</span><span><b>${cnt("BWL")}</b> bowl</span><span><b>${os}</b> overseas</span></div>
   ${nx?`<div class="tb-next"><span class="kick">Next game</span><b>${lday(nx)} · ${nx[5]}</b> ${nx[2]===k?"v":"@"} <i class="dot" style="background:${T[opp(nx)].c}"></i>${T[opp(nx)].n} <small>${V[nx[4]]}</small></div>`:""}</div>`;
  document.getElementById("tg-next").innerHTML=next.length?next.map(f=>gRow(f,false)).join(""):'<li class="nempty">No regular-season games left.</li>';
  document.getElementById("tg-res-wrap").hidden=!done.length;document.getElementById("tg-res").innerHTML=done.slice().reverse().map(f=>gRow(f,true)).join("");
  drawNews();drawMoves()};
 grid.addEventListener("click",e=>{const b=e.target.closest(".tbtn");if(!b)return;TEAM=b.dataset.tk;tnAll=false;try{localStorage.setItem("bbl16team",TEAM)}catch(e){}drawClubs()});
 document.getElementById("tn-more").addEventListener("click",()=>{tnAll=!tnAll;drawNews()});
 document.getElementById("team-games").addEventListener("click",e=>{const b=e.target.closest(".tg-row");if(!b)return;pick(TEAM);openRow=+b.dataset.m;drawFx();ciGo("fixtures")});
 ciData("news",j=>{tnews=(j.stories||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));drawNews()},()=>{document.getElementById("tn-list").innerHTML='<li class="nempty">News couldn\'t load right now.</li>'});
 drawClubs();
}

/* ladder: worked out from F and RES */
{const parse=(sc,ov)=>{const[r,w]=String(sc).split("/");const runs=parseInt(r,10)||0,wk=w===undefined?10:parseInt(w,10);let o=String(ov||"20").split(".");let balls=(+o[0]||0)*6+(+o[1]||0);if(wk>=10)balls=120;return{runs,balls}};
 window.drawLadder=()=>{const now=Date.now(),L={};for(const k in T)L[k]={k,p:0,w:0,l:0,nr:0,rf:0,bf:0,ra:0,ba:0,form:[],left:0,next:null};
  for(const f of F){const r=RES[f[0]],a=f[2],b=f[3];
   if(!r){L[a].left++;L[b].left++;if(!L[a].next)L[a].next=f;if(!L[b].next)L[b].next=f;continue}
   for(const k of [a,b])L[k].p++;
   if(!r.winner){L[a].nr++;L[b].nr++;L[a].form.push("N");L[b].form.push("N");continue}
   const win=r.winner,los=win===a?b:a;L[win].w++;L[los].l++;L[win].form.push("W");L[los].form.push("L");
   const inn=r.inn||[];if(inn.length===2){for(const[t,sc,ov]of inn){const x=parse(sc,ov),o=t===a?b:a;if(!L[t]||!L[o])continue;L[t].rf+=x.runs;L[t].bf+=x.balls;L[o].ra+=x.runs;L[o].ba+=x.balls}}}
  const rows=Object.values(L).map(x=>({...x,pts:x.w*2+x.nr,nrr:(x.bf?x.rf/(x.bf/6):0)-(x.ba?x.ra/(x.ba/6):0)}));
  rows.sort((a,b)=>b.pts-a.pts||b.w-a.w||b.nrr-a.nrr||T[a.k].n.localeCompare(T[b.k].n));
  const played=F.filter(f=>RES[f[0]]).length;window.LAD={rows,played};
  document.getElementById("lad-sub").textContent=played?`After ${played} of 40 regular-season games. Sydney time.`:"No games played yet: every club is on zero.";
  const fmtN=n=>(n>0?"+":n<0?"−":"")+Math.abs(n).toFixed(3);
  document.getElementById("lad-body").innerHTML=rows.map((x,i)=>{const t=T[x.k],nx=x.next;const opp=nx?(nx[2]===x.k?nx[3]:nx[2]):null;
   return `<tr class="${i===3?"cut":""}${i<4?" in":""}${x.k===MYTEAM?" is-mine":""}"><td class="c pos">${i+1}</td><td class="lclub"><a href="#clubs" data-team="${x.k}"><i style="background:${t.c}"></i><span><b>${t.s}</b><small>${t.n.slice(0,t.n.length-t.s.length).trim()}</small></span></a></td>
    <td class="n">${x.p}</td><td class="n">${x.w}</td><td class="n">${x.l}</td><td class="n">${x.nr}</td><td class="n pts"><b>${x.pts}</b></td><td class="n nrr ${x.nrr>0?"up":x.nrr<0?"dn":""}">${x.p-x.nr?fmtN(x.nrr):"—"}</td>
    <td class="n left"><b>${x.left}</b></td>
    <td class="hide-sm form">${x.form.length?x.form.slice(-5).map(r=>`<span class="fm-${r}" title="${r==="W"?"Won":r==="L"?"Lost":"No result"}">${r}</span>`).join(""):'<span class="muted">—</span>'}</td>
    <td class="hide-sm nxt">${nx?`${nx[2]===x.k?"v":"@"} <i class="dot" style="background:${T[opp].c}"></i>${T[opp].s} <small>${lday(nx)}</small>`:"—"}</td></tr>`}).join("")};
 document.getElementById("lad-body").addEventListener("click",e=>{const a=e.target.closest("a[data-team]");if(!a)return;TEAM=a.dataset.team;try{localStorage.setItem("bbl16team",TEAM)}catch(_){}drawClubs()});
 window.drawLadder();
 const fmtN=n=>(n>0?"+":n<0?"−":"")+Math.abs(n).toFixed(3);
 const ladCaption=()=>{const{rows,played}=window.LAD,lastM=Math.max(0,...Object.keys(RES).map(Number).filter(m=>F.some(f=>f[0]===m)));
  const L=[played?`BBL|16 ladder after Match ${lastM} 🏏`:"BBL|16 ladder: everyone starts on zero 🏏",""];
  rows.forEach((x,i)=>{L.push(`${i+1}. ${T[x.k].s} · ${x.pts} pts${x.p-x.nr?` (${fmtN(x.nrr)})`:""} · ${x.left} left`);if(i===3)L.push("— top four make the finals —")});
  const lead=rows[0],left=F.filter(f=>!RES[f[0]]).length;
  L.push("");if(played)L.push(`${T[lead.k].s} lead the way with ${lead.pts} points. ${left} regular-season ${left===1?"game":"games"} to go.`);
  L.push("Who finishes on top? 👇","","#BBL16 #BigBash #Cricket #BBLLadder #CricketInsider");return L.join("\n")};
 document.querySelector(".lad-acts").addEventListener("click",e=>{const b=e.target.closest("button[data-igl]");if(!b||!window.igMake)return;const{rows,played}=window.LAD;
  const lastF=F.filter(f=>RES[f[0]]).pop(),date=lastF?(()=>{const[dd,mm]=lastF[1].split("/").map(Number);return `${mm===12?2026:2027}-${String(mm).padStart(2,"0")}-${String(dd).padStart(2,"0")}`})():"2026-12-12";
  const lead=rows[0],left=F.filter(f=>!RES[f[0]]).length;
  window.igMake("ladder",b.dataset.igl,{kicker:played?`BBL|16 · AFTER MATCH ${lastF[0]}`:"BBL|16 · LADDER",date,headline:played?`${T[lead.k].s} on top`:"The BBL|16 ladder",colors:rows.slice(0,3).map(x=>T[x.k].c),
   rows:rows.map(x=>({nick:T[x.k].s,color:T[x.k].c,p:x.p,w:x.w,l:x.l,pts:x.pts,nrr:x.nrr,nrrText:x.p-x.nr?fmtN(x.nrr):"—",left:x.left})),
   summary:played?`${played} of 40 regular-season games played, ${left} to go. The top four make the finals.`:"",footer:"Top four make the finals · 2 pts a win",file:`ladder-m${lastF?lastF[0]:0}`,caption:ladCaption()},document.getElementById("lad-ig"))});
}

window.drawCal();
/* pages */
const PAGES=["home","clubs","fixtures","ladder","finals","news","signings"];
addEventListener("load",()=>{if(PAGES.includes(ciGet()))setTimeout(()=>scrollTo(0,0),0)});
const route=()=>{let p=ciGet();if(!PAGES.includes(p))p="home";
 for(const id of PAGES){document.getElementById(id).hidden=id!==p;const n=document.getElementById("nav-"+id);if(id===p)n.setAttribute("aria-current","page");else n.removeAttribute("aria-current")}
 try{window.scrollTo(0,0)}catch(e){}};
window.addEventListener("hashchange",route);window.ciRoute=route;route();

/* reset: clear saved club, filters and open panels, back to Upcoming */
document.getElementById("reset-btn").addEventListener("click",()=>{
 try{localStorage.removeItem("bbl16club")}catch(e){}
 roleF="ALL";for(const c of rchips.children)c.setAttribute("aria-pressed",c.dataset.r==="ALL");drawClubs();
 try{localStorage.removeItem("bbl16comp")}catch(e){}
 openRow=null;club="ALL";comp="BBL";sel.value="ALL";drawFx();
 const nl=document.getElementById("news-league"),nc=document.getElementById("news-club");nl.value="";nc.value="";nc.dispatchEvent(new Event("change"));
 for(const d of document.querySelectorAll("details[open]"))d.open=false;
 ciGo("home");route();
});
}

;

// ---------- Instagram story graphic (1080 x 1920) for a news story ----------
// window.igStory(cfg, story, panel) draws a 1080x1920 story image into `panel` with a Save button.
// cfg: { first, second, pill, tagline, kicker, handle, glyph: 'podium'|'stumps', font, fileBase }
// story: { id, headline, summary, date (YYYY-MM-DD), source, author?, chips: [{ label, color }] }
(function () {
  const W = 1080, H = 1920;
  const NAVY = '#0A1A2F', PANEL = '#10243F', LINE = '#24406A', FG = '#F4F6F8', MUTED = '#A9B8CC', GOLD = '#F5B800', GREEN = '#12804A';
  const SHIELD = 'M66 4 L124 22 V78 C124 114 98 138 66 152 C34 138 8 114 8 78 V22 Z';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const fmtDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); if (!m) return ''; const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };

  function wrap(ctx, text, maxW) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = []; let line = '';
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width <= maxW || !line) line = t; else { lines.push(line); line = w; } });
    if (line) lines.push(line);
    return lines;
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function logo(ctx, x, y, s, glyph) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const p = new Path2D(SHIELD);
    ctx.fillStyle = GREEN; ctx.fill(p); ctx.lineWidth = 7; ctx.strokeStyle = GOLD; ctx.stroke(p);
    if (glyph === 'stumps') {
      ctx.fillStyle = '#FFFFFF'; [40, 61, 82].forEach(px => ctx.fillRect(px, 56, 10, 62));
      ctx.fillStyle = GOLD; ctx.fillRect(38, 48, 28, 6); ctx.fillRect(68, 48, 26, 6);
    } else {
      ctx.fillStyle = GOLD; ctx.fillRect(33, 80, 18, 38); ctx.fillRect(81, 92, 18, 26);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(57, 58, 18, 60); ctx.fillRect(28, 118, 76, 5);
    }
    ctx.restore();
  }

  async function render(cfg, r) {
    const fam = cfg.font || 'Inter, system-ui, sans-serif';
    try { await document.fonts.ready; } catch (e) { /* draw with what is loaded */ }
    const chips = (r.chips && r.chips.length) ? r.chips : [{ label: 'General', color: MUTED }];
    const cols = chips.map(c => c.color).filter(c => /^#[0-9a-f]{6}$/i.test(c || ''));
    const main = cols[0] || GOLD;

    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');

    // background
    ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * 0.85, H * 0.12, 40, W * 0.85, H * 0.12, 1100);
    g.addColorStop(0, main + '55'); g.addColorStop(1, main + '00');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const g2 = ctx.createLinearGradient(0, H * 0.55, 0, H);
    g2.addColorStop(0, 'rgba(18,128,74,0)'); g2.addColorStop(1, 'rgba(18,128,74,0.28)');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W - 60, -40); ctx.rotate(Math.PI / 5);
    (cols.length ? cols : [GOLD]).slice(0, 3).forEach((c, i) => { ctx.globalAlpha = 0.85 - i * 0.2; ctx.fillStyle = c; ctx.fillRect(-20 + i * 56, -200, 36, 640); });
    ctx.restore(); ctx.globalAlpha = 1;
    ctx.save(); ctx.globalAlpha = 0.05; ctx.translate(W - 560, H - 980); ctx.scale(5, 5); ctx.fillStyle = '#FFFFFF'; ctx.fill(new Path2D(SHIELD)); ctx.restore();
    const bar = cols.length ? cols : [GOLD];
    const top = 420, barH = 1080;
    bar.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, top + (barH / bar.length) * i, 18, barH / bar.length); });

    const X = 88, MAXW = W - X * 2;

    // brand row
    logo(ctx, X, 200, 0.82, cfg.glyph);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = FG; ctx.font = `900 58px ${fam}`;
    ctx.fillText(cfg.first, X + 140, 268);
    let bx = X + 140 + ctx.measureText(cfg.first).width;
    ctx.fillStyle = GOLD; ctx.fillText(cfg.second, bx, 268);
    bx += ctx.measureText(cfg.second).width + 14;
    ctx.font = `900 30px ${fam}`; const pw = ctx.measureText(cfg.pill).width + 24;
    rr(ctx, bx, 232, pw, 44, 10); ctx.fillStyle = GREEN; ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(cfg.pill, bx + 12, 265);
    ctx.font = `700 24px ${fam}`; ctx.fillStyle = MUTED;
    ctx.fillText(cfg.tagline, X + 142, 310);

    // kicker + date
    let y = 470;
    ctx.font = `800 30px ${fam}`;
    const kw = ctx.measureText(cfg.kicker).width + 40;
    rr(ctx, X, y - 38, kw, 54, 27); ctx.fillStyle = GOLD; ctx.fill();
    ctx.fillStyle = NAVY; ctx.fillText(cfg.kicker, X + 20, y - 1);
    const day = fmtDay(r.date);
    if (day) { ctx.fillStyle = MUTED; ctx.font = `700 30px ${fam}`; ctx.fillText(day.toUpperCase(), X + kw + 22, y - 1); }

    // headline, sized to fit
    y += 70;
    let hs = 100, hl;
    for (; hs >= 60; hs -= 4) { ctx.font = `900 ${hs}px ${fam}`; hl = wrap(ctx, r.headline, MAXW); if (hl.length <= 5) break; }
    const hLead = Math.round(hs * 1.1);
    ctx.fillStyle = FG;
    hl.forEach((ln, i) => ctx.fillText(ln, X, y + hs + i * hLead));
    y += hs + (hl.length - 1) * hLead + 48;

    ctx.fillStyle = GOLD; ctx.fillRect(X, y, 140, 8); y += 70;

    // summary: whole sentences only. Tries the full summary at shrinking sizes, then drops the
    // last sentence and tries again, so the graphic never stops mid-sentence.
    const sumBottom = 1330;
    if (r.summary) {
      const raw = String(r.summary).replace(/\s+/g, ' ').trim();
      // a sentence ends at . ! or ? followed by a space and a capital (so numbers like "$1.2m" stay whole)
      const sents = raw.split(/(?<=[.!?]["'’”)]*)\s+(?=["'‘“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
      const ends = (s) => /[.!?]["'’”)]*$/.test(s);
      let n = sents.length;
      while (n > 1 && !ends(sents[n - 1])) n--;
      let ss = 46, sl = [], fit = false;
      for (; n >= 1 && !fit; n--) {
        const txt = sents.slice(0, n).join(' ');
        for (ss = 46; ss >= 32; ss -= 2) {
          ctx.font = `500 ${ss}px ${fam}`; sl = wrap(ctx, txt, MAXW);
          if (y + sl.length * ss * 1.4 <= sumBottom) { fit = true; break; }
        }
      }
      if (!fit) { ss = 32; ctx.font = `500 ${ss}px ${fam}`; }
      const sLead = ss * 1.4;
      ctx.fillStyle = '#DCE4EE';
      sl.forEach((ln, i) => { if (y + (i + 1) * sLead <= sumBottom + sLead * 0.3) ctx.fillText(ln, X, y + ss + i * sLead); });
      y += Math.min(sl.length * sLead, sumBottom - y + sLead * 0.3) + 50;
    }

    // byline
    y = Math.max(y, 1380);
    const author = (r.author || '').trim(), src = r.source || '';
    ctx.font = `700 32px ${fam}`; ctx.fillStyle = MUTED;
    const by = author && author !== src ? 'By ' : 'Via ';
    ctx.fillText(by, X, y);
    let ax = X + ctx.measureText(by).width;
    ctx.fillStyle = FG; ctx.font = `800 32px ${fam}`;
    const who = author && author !== src ? author : src;
    ctx.fillText(who, ax, y); ax += ctx.measureText(who).width;
    if (author && author !== src && src) { ctx.fillStyle = MUTED; ctx.font = `700 32px ${fam}`; ctx.fillText('  ·  ' + src, ax, y); }
    y += 46;

    // tags
    ctx.font = `800 30px ${fam}`;
    let px = X;
    chips.forEach(c => {
      const w = ctx.measureText(c.label).width + 82;
      if (px + w > X + MAXW) { px = X; y += 76; }
      rr(ctx, px, y, w, 60, 30); ctx.fillStyle = PANEL; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = LINE; ctx.stroke();
      ctx.beginPath(); ctx.arc(px + 32, y + 30, 11, 0, Math.PI * 2); ctx.fillStyle = c.color || MUTED; ctx.fill();
      ctx.fillStyle = FG; ctx.fillText(c.label, px + 54, y + 41);
      px += w + 14;
    });

    // footer
    ctx.fillStyle = LINE; ctx.fillRect(X, 1600, MAXW, 2);
    ctx.font = `700 28px ${fam}`; ctx.fillStyle = MUTED;
    ctx.fillText('Full story at ' + (src || 'the source'), X, 1652);
    ctx.font = `900 30px ${fam}`; ctx.fillStyle = GOLD;
    ctx.fillText(cfg.handle, X + MAXW - ctx.measureText(cfg.handle).width, 1652);
    return cv;
  }

  window.igStory = async function (cfg, r, panel) {
    const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    panel.replaceChildren();
    const note = mk('p', 'ig-note', 'Making the graphic…');
    panel.append(note);
    let cv;
    try { cv = await render(cfg, r); } catch (e) { note.textContent = 'Could not make the graphic.'; return; }
    const img = mk('img', 'ig-img'); img.src = cv.toDataURL('image/png');
    img.alt = 'Instagram story graphic: ' + (r.headline || '');
    const row = mk('div', 'ig-actions');
    const save = mk('button', 'ig-save', 'Save image'); save.type = 'button';
    const close = mk('button', 'ig-close', 'Close'); close.type = 'button';
    row.append(save, close);
    note.textContent = '1080 × 1920 Instagram story.';
    panel.replaceChildren(img, row, note);
    close.addEventListener('click', () => { panel.replaceChildren(); panel.hidden = true; });
    let dl = null;
    try { dl = (typeof claude !== 'undefined' && claude.use) ? await claude.use('downloads') : null; } catch (e) { dl = null; }
    if (!dl) { save.hidden = true; note.textContent = 'Press and hold (or right-click) the image to save it.'; return; }
    save.addEventListener('click', () => {
      save.disabled = true;
      cv.toBlob(async (blob) => {
        const name = (cfg.fileBase || 'story') + '-' + String(r.id || 'news').replace(/[^\w-]/g, '') + '.png';
        try { await dl.save({ filename: name, data: blob }); note.textContent = 'Saved ' + name + '.'; }
        catch (e) { note.textContent = e && e.code === 'declined' ? 'Not saved.' : 'Could not save here: press and hold (or right-click) the image to save it.'; }
        save.disabled = false;
      }, 'image/png');
    });
  };
})();

;

// ---------- Instagram post (1080 x 1350) and story (1080 x 1920) graphics ----------
// window.igMake(kind, fmt, d, panel): kind 'result' | 'news'; fmt 'post' | 'story'. Draws into `panel` with a Save button.
(function () {
  const NAVY = '#0A1A2F', PANEL = '#10243F', LINE = '#24406A', FG = '#F4F6F8', MUTED = '#A9B8CC', GOLD = '#F5B800', GREEN = '#12804A';
  const SHIELD = 'M66 4 L124 22 V78 C124 114 98 138 66 152 C34 138 8 114 8 78 V22 Z';
  const FAM = 'Inter, system-ui, sans-serif';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const fmtDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); if (!m) return ''; const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; };
  const hex = (c) => /^#[0-9a-f]{6}$/i.test(c || '') ? c : null;
  function wrap(ctx, text, maxW) {
    const words = String(text || '').split(/\s+/).filter(Boolean); const lines = []; let line = '';
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width <= maxW || !line) line = t; else { lines.push(line); line = w; } });
    if (line) lines.push(line); return lines;
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function sentencesThatFit(ctx, text, maxW, maxH, big, small, weight) {
    const raw = String(text || '').replace(/\s+/g, ' ').trim(); if (!raw) return { lines: [], size: small };
    const sents = raw.split(/(?<=[.!?]["'’”)]*)\s+(?=["'‘“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
    for (let n = sents.length; n >= 1; n--) {
      const txt = sents.slice(0, n).join(' ');
      for (let s = big; s >= small; s -= 2) { ctx.font = `${weight} ${s}px ${FAM}`; const l = wrap(ctx, txt, maxW); if (l.length * s * 1.4 <= maxH) return { lines: l, size: s }; }
    }
    return { lines: [], size: small };
  }

  async function render(kind, fmt, d) {
    try { await document.fonts.ready; } catch (e) { /* draw with what is loaded */ }
    const W = 1080, H = fmt === 'story' ? 1920 : 1350, S = fmt === 'story';
    const cols = (d.colors || []).map(hex).filter(Boolean); const main = cols[0] || GOLD;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
    // background: same house look as the news story graphic
    ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * 0.85, H * 0.12, 40, W * 0.85, H * 0.12, 1100); g.addColorStop(0, main + '55'); g.addColorStop(1, main + '00'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const g2 = ctx.createLinearGradient(0, H * 0.55, 0, H); g2.addColorStop(0, 'rgba(18,128,74,0)'); g2.addColorStop(1, 'rgba(18,128,74,0.28)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W - 60, -40); ctx.rotate(Math.PI / 5);
    (cols.length ? cols : [GOLD]).slice(0, 3).forEach((c, i) => { ctx.globalAlpha = 0.85 - i * 0.2; ctx.fillStyle = c; ctx.fillRect(-20 + i * 56, -200, 36, 640); });
    ctx.restore(); ctx.globalAlpha = 1;
    ctx.save(); ctx.globalAlpha = 0.05; ctx.translate(W - 560, H - 980); ctx.scale(5, 5); ctx.fillStyle = '#FFFFFF'; ctx.fill(new Path2D(SHIELD)); ctx.restore();
    const bar = cols.length ? cols : [GOLD], bTop = S ? 420 : 280, bH = S ? 1080 : 860;
    bar.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, bTop + (bH / bar.length) * i, 18, bH / bar.length); });
    const X = 88, MAXW = W - X * 2;
    // brand row
    const by0 = S ? 200 : 90;
    ctx.save(); ctx.translate(X, by0); ctx.scale(0.82, 0.82); const p = new Path2D(SHIELD); ctx.fillStyle = GREEN; ctx.fill(p); ctx.lineWidth = 7; ctx.strokeStyle = GOLD; ctx.stroke(p);
    ctx.fillStyle = '#FFFFFF'; [40, 61, 82].forEach(px => ctx.fillRect(px, 56, 10, 62)); ctx.fillStyle = GOLD; ctx.fillRect(38, 48, 28, 6); ctx.fillRect(68, 48, 26, 6); ctx.restore();
    ctx.textBaseline = 'alphabetic'; ctx.fillStyle = FG; ctx.font = `900 58px ${FAM}`; ctx.fillText('Cricket', X + 140, by0 + 68);
    let bx = X + 140 + ctx.measureText('Cricket').width; ctx.fillStyle = GOLD; ctx.fillText('Insider', bx, by0 + 68); bx += ctx.measureText('Insider').width + 14;
    ctx.font = `900 30px ${FAM}`; const pw = ctx.measureText('.au').width + 24; rr(ctx, bx, by0 + 32, pw, 44, 10); ctx.fillStyle = GREEN; ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.fillText('.au', bx + 12, by0 + 65);
    ctx.font = `700 24px ${FAM}`; ctx.fillStyle = MUTED; ctx.fillText(d.brandSub || 'BBL|16 · FIXTURES · CLUBS · FINALS', X + 142, by0 + 110);
    // kicker + date
    let y = S ? 470 : 330;
    ctx.font = `800 30px ${FAM}`; const kw = ctx.measureText(d.kicker).width + 40; rr(ctx, X, y - 38, kw, 54, 27); ctx.fillStyle = GOLD; ctx.fill(); ctx.fillStyle = NAVY; ctx.fillText(d.kicker, X + 20, y - 1);
    let day = (fmtDay(d.date) || '').toUpperCase(); if (day) { ctx.fillStyle = MUTED; ctx.font = `700 30px ${FAM}`; const lim = W - 330 - (X + kw + 22); if (ctx.measureText(day).width > lim) day = day.replace(/([A-Z]{3})[A-Z]+$/, '$1'); if (ctx.measureText(day).width <= lim) ctx.fillText(day, X + kw + 22, y - 1); }
    const footY = H - (S ? 268 : 70), bottom = footY - (S ? 70 : 50);
    // headline
    y += S ? 70 : 50;
    const maxLines = kind === 'result' || kind === 'ladder' ? 2 : (S ? 5 : 4); let hs = kind === 'result' ? (S ? 104 : 92) : kind === 'ladder' ? (S ? 96 : 76) : (S ? 100 : 84), hl;
    for (; hs >= 56; hs -= 4) { ctx.font = `900 ${hs}px ${FAM}`; hl = wrap(ctx, d.headline, MAXW); if (hl.length <= maxLines) break; }
    const hLead = Math.round(hs * 1.08); ctx.fillStyle = FG; hl.forEach((ln, i) => ctx.fillText(ln, X, y + hs + i * hLead));
    y += hs + (hl.length - 1) * hLead + (S ? 48 : 36);

    if (kind === 'ladder') {
      const rows = d.rows || [], n = rows.length || 1;
      const headH = 44, rh = Math.min(S ? 118 : 84, Math.floor((bottom - y - headH - 16) / n)), gap = Math.max(6, Math.round(rh * 0.1));
      const cx = { pos: X + 40, club: X + 96, p: X + 450, w: X + 512, l: X + 574, pts: X + 648, nrr: X + 752, left: X + MAXW - 48 };
      ctx.font = `800 22px ${FAM}`; ctx.fillStyle = MUTED; ctx.textAlign = 'center';
      [['#', cx.pos], ['P', cx.p], ['W', cx.w], ['L', cx.l], ['NRR', cx.nrr], ['LEFT', cx.left]].forEach(([t, x]) => ctx.fillText(t, x, y + 26));
      ctx.fillStyle = GOLD; ctx.fillText('PTS', cx.pts, y + 26); ctx.textAlign = 'left'; ctx.fillStyle = MUTED; ctx.fillText('CLUB', cx.club, y + 26);
      y += headH;
      const big = Math.round(rh * (S ? 0.36 : 0.4)), mid = Math.round(rh * (S ? 0.3 : 0.33));
      rows.forEach((r, i) => {
        const ry = y + i * rh, h = rh - gap;
        rr(ctx, X, ry, MAXW, h, 18); ctx.fillStyle = i < 4 ? '#12294A' : PANEL; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = i === 0 ? GOLD : LINE; ctx.stroke();
        ctx.fillStyle = hex(r.color) || MUTED; rr(ctx, cx.club - 22, ry + h * 0.2, 9, h * 0.6, 4); ctx.fill();
        const base = ry + h / 2 + mid * 0.36;
        ctx.textAlign = 'center'; ctx.font = `900 ${mid}px ${FAM}`; ctx.fillStyle = i < 4 ? GOLD : MUTED; ctx.fillText(String(i + 1), cx.pos, base);
        ctx.textAlign = 'left'; ctx.font = `italic 900 ${big}px ${FAM}`; ctx.fillStyle = FG; ctx.fillText(String(r.nick).toUpperCase(), cx.club, ry + h / 2 + big * 0.36);
        ctx.textAlign = 'center'; ctx.font = `700 ${mid}px ${FAM}`; ctx.fillStyle = '#DCE4EE';
        ctx.fillText(String(r.p), cx.p, base); ctx.fillText(String(r.w), cx.w, base); ctx.fillText(String(r.l), cx.l, base);
        ctx.font = `900 ${big}px ${FAM}`; ctx.fillStyle = GOLD; ctx.fillText(String(r.pts), cx.pts, ry + h / 2 + big * 0.36);
        ctx.font = `700 ${Math.round(mid * 0.85)}px ${FAM}`; ctx.fillStyle = r.nrr > 0 ? '#4ADE80' : r.nrr < 0 ? '#F87171' : MUTED; ctx.fillText(r.nrrText, cx.nrr, base);
        ctx.font = `800 ${Math.round(mid * 0.9)}px ${FAM}`; const lt = String(r.left), lw = Math.max(ctx.measureText(lt).width + 30, h * 0.62);
        rr(ctx, cx.left - lw / 2, ry + h * 0.19, lw, h * 0.62, h * 0.31); ctx.fillStyle = 'rgba(245,184,0,0.16)'; ctx.fill(); ctx.fillStyle = FG; ctx.fillText(lt, cx.left, base);
        ctx.textAlign = 'left';
        if (i === 3 && rows.length > 4) { ctx.save(); ctx.setLineDash([16, 10]); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X, ry + rh - gap / 2); ctx.lineTo(X + MAXW, ry + rh - gap / 2); ctx.stroke(); ctx.restore(); }
      });
      y += n * rh + 18;
      if (S && d.summary && bottom - y > 80) { const f = sentencesThatFit(ctx, d.summary, MAXW, bottom - y, 36, 28, 500); ctx.font = `500 ${f.size}px ${FAM}`; ctx.fillStyle = '#DCE4EE'; f.lines.forEach((ln, i) => ctx.fillText(ln, X, y + f.size + i * f.size * 1.4)); }
    } else if (kind === 'result') {
      // score cards
      const ch = S ? 150 : 128;
      (d.inn || []).forEach(inn => {
        rr(ctx, X, y, MAXW, ch, 26); ctx.fillStyle = PANEL; ctx.fill(); ctx.lineWidth = inn.win ? 4 : 2; ctx.strokeStyle = inn.win ? GOLD : LINE; ctx.stroke();
        ctx.fillStyle = hex(inn.color) || MUTED; rr(ctx, X + 26, y + 30, 12, ch - 60, 6); ctx.fill();
        ctx.font = `800 26px ${FAM}`; ctx.fillStyle = MUTED; ctx.fillText(String(inn.city || '').toUpperCase(), X + 62, y + ch / 2 - 10);
        ctx.font = `900 ${S ? 52 : 46}px ${FAM}`; ctx.fillStyle = inn.win ? FG : '#C9D3DF'; ctx.fillText(inn.nick, X + 62, y + ch / 2 + 40);
        const sc = String(inn.score || ''); let fs = S ? 84 : 72; ctx.font = `italic 900 ${fs}px ${FAM}`; while (fs > 40 && ctx.measureText(sc).width > MAXW * 0.5) { fs -= 4; ctx.font = `italic 900 ${fs}px ${FAM}`; } const sw = ctx.measureText(sc).width;
        ctx.fillStyle = inn.win ? GOLD : FG; ctx.fillText(sc, X + MAXW - 30 - sw, y + ch / 2 + 14);
        if (inn.overs || inn.sub) { ctx.font = `700 24px ${FAM}`; ctx.fillStyle = MUTED; const ot = inn.sub || (inn.overs + ' overs'); ctx.fillText(ot, X + MAXW - 30 - ctx.measureText(ot).width, y + ch / 2 + 50); }
        y += ch + 18;
      });
      y += 10;
      // result line + venue
      ctx.font = `800 34px ${FAM}`; ctx.fillStyle = GOLD; const rl = wrap(ctx, d.resultLine, MAXW); rl.forEach((ln, i) => ctx.fillText(ln, X, y + 34 + i * 44)); y += 34 + (rl.length - 1) * 44 + 14;
      if (d.venue) { ctx.font = `600 28px ${FAM}`; ctx.fillStyle = MUTED; ctx.fillText(d.venue, X, y + 34); y += 56; }
      // player of the match
      if (d.pom) {
        y += 10; ctx.font = `800 26px ${FAM}`; const lab = 'PLAYER OF THE MATCH'; const lw = ctx.measureText(lab).width;
        ctx.font = `800 32px ${FAM}`; const nw = ctx.measureText(d.pom).width; const w = Math.min(MAXW, lw + nw + 70);
        rr(ctx, X, y, w, 66, 33); ctx.fillStyle = GREEN; ctx.fill();
        ctx.font = `800 26px ${FAM}`; ctx.fillStyle = '#CDEFD9'; ctx.fillText(lab, X + 26, y + 43); ctx.font = `800 32px ${FAM}`; ctx.fillStyle = '#FFFFFF'; ctx.fillText(d.pom, X + 46 + lw, y + 44);
        y += 66 + 28;
      }
      // standout figures as chips
      if ((d.top || []).length) {
        ctx.font = `700 28px ${FAM}`; let px = X; let rows = 1; const maxRows = S ? 3 : 2;
        for (const t of d.top) { const w = ctx.measureText(t).width + 44; if (px + w > X + MAXW) { if (rows >= maxRows) break; px = X; y += 70; rows++; }
          if (y + 56 > bottom) break; rr(ctx, px, y, w, 56, 28); ctx.fillStyle = PANEL; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = LINE; ctx.stroke(); ctx.fillStyle = FG; ctx.fillText(t, px + 22, y + 38); px += w + 12; }
        y += 56 + 34;
      }
      // summary (story only, whole sentences)
      if (S && d.summary && bottom - y > 120) { const f = sentencesThatFit(ctx, d.summary, MAXW, bottom - y, 38, 30, 500); ctx.font = `500 ${f.size}px ${FAM}`; ctx.fillStyle = '#DCE4EE'; f.lines.forEach((ln, i) => ctx.fillText(ln, X, y + f.size + i * f.size * 1.4)); }
    } else {
      ctx.fillStyle = GOLD; ctx.fillRect(X, y, 140, 8); y += S ? 70 : 50;
      const chipsH = (d.chips || []).length ? 90 : 0, byH = 60;
      const f = sentencesThatFit(ctx, d.summary, MAXW, bottom - y - chipsH - byH, S ? 46 : 40, 30, 500);
      ctx.font = `500 ${f.size}px ${FAM}`; ctx.fillStyle = '#DCE4EE'; f.lines.forEach((ln, i) => ctx.fillText(ln, X, y + f.size + i * f.size * 1.4));
      y += f.lines.length * f.size * 1.4 + 40;
      ctx.font = `700 32px ${FAM}`; ctx.fillStyle = MUTED; ctx.fillText('Via ', X, y + 30); ctx.fillStyle = FG; ctx.font = `800 32px ${FAM}`; ctx.fillText(d.source || '', X + ctx.measureText('Via ').width + 4, y + 30); y += 60;
      ctx.font = `800 30px ${FAM}`; let px = X;
      (d.chips || []).forEach(c => { const w = ctx.measureText(c.label).width + 82; if (px + w > X + MAXW) return; rr(ctx, px, y, w, 60, 30); ctx.fillStyle = PANEL; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = LINE; ctx.stroke(); ctx.beginPath(); ctx.arc(px + 32, y + 30, 11, 0, Math.PI * 2); ctx.fillStyle = hex(c.color) || MUTED; ctx.fill(); ctx.fillStyle = FG; ctx.fillText(c.label, px + 54, y + 41); px += w + 14; });
    }
    // footer
    ctx.fillStyle = LINE; ctx.fillRect(X, footY - 52, MAXW, 2);
    ctx.font = `700 28px ${FAM}`; ctx.fillStyle = MUTED; ctx.fillText(d.footer || '', X, footY);
    ctx.font = `900 30px ${FAM}`; ctx.fillStyle = GOLD; const hd = '@cricketinsider.au'; ctx.fillText(hd, X + MAXW - ctx.measureText(hd).width, footY);
    return cv;
  }

  window.igMake = async function (kind, fmt, d, panel) {
    const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    panel.hidden = false; panel.replaceChildren(); const note = mk('p', 'ig-note', 'Making the graphic…'); panel.append(note);
    let cv; try { cv = await render(kind, fmt, d); } catch (e) { note.textContent = 'Could not make the graphic.'; return; }
    const img = mk('img', 'ig-img'); img.src = cv.toDataURL('image/png'); img.alt = 'Instagram ' + fmt + ' graphic: ' + (d.headline || '');
    const row = mk('div', 'ig-actions'); const save = mk('button', 'ig-save', 'Save image'); save.type = 'button'; const close = mk('button', 'ig-close', 'Close'); close.type = 'button'; row.append(save, close);
    note.textContent = fmt === 'story' ? '1080 × 1920 Instagram story.' : '1080 × 1350 Instagram post.';
    if (fmt === 'post' && d.caption) {
      const wrapEl = mk('div', 'ig-row'); const left = mk('div', 'ig-left'); left.append(img, row, note);
      const box = mk('div', 'ig-cap'); const lab = mk('label', 'ig-cap-l', 'Caption'); const ta = mk('textarea', 'ig-cap-t');
      const id = 'igcap-' + String(d.file || 'x').replace(/[^\w-]/g, ''); ta.id = id; lab.htmlFor = id; ta.value = d.caption; ta.rows = 12; ta.spellcheck = true;
      const crow = mk('div', 'ig-actions'); const copy = mk('button', 'ig-save', 'Copy caption'); copy.type = 'button'; const cnote = mk('span', 'ig-note', ''); crow.append(copy, cnote);
      box.append(lab, ta, crow); wrapEl.append(left, box); panel.replaceChildren(wrapEl);
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(ta.value); cnote.textContent = 'Copied.'; }
        catch (e) { ta.focus(); ta.select(); cnote.textContent = 'Press Ctrl+C (or Copy) to copy the selected text.'; }
        setTimeout(() => { cnote.textContent = ''; }, 3000);
      });
    } else panel.replaceChildren(img, row, note);
    close.addEventListener('click', () => { panel.replaceChildren(); panel.hidden = true; });
    let dl = null; try { dl = (typeof claude !== 'undefined' && claude.use) ? await claude.use('downloads') : null; } catch (e) { dl = null; }
    if (!dl) { save.hidden = true; note.textContent = 'Press and hold (or right-click) the image to save it.'; return; }
    save.addEventListener('click', () => { save.disabled = true;
      cv.toBlob(async (blob) => { const name = 'cricketinsider-' + fmt + '-' + String(d.file || 'graphic').replace(/[^\w-]/g, '') + '.png';
        try { await dl.save({ filename: name, data: blob }); note.textContent = 'Saved ' + name + '.'; }
        catch (e) { note.textContent = e && e.code === 'declined' ? 'Not saved.' : 'Could not save here: press and hold (or right-click) the image to save it.'; }
        save.disabled = false; }, 'image/png'); });
  };
})();
