/* Eigenständig offline nutzbare historische Inhalte. Stand der Recherche: 21.11.2026. */
'use strict';
const TRAVEL = {
  start: '2027-08-08', end: '2027-08-15', base: 'Novi Vinodolski, Kroatien',
  dates: [
    ['2027-08-08','Anreise','arrive'],['2027-08-09','Senj · Nehaj · Ledenice','t1'],
    ['2027-08-10','Novi Vinodolski zu Fuß','t4'],['2027-08-11','Die Burgen des Vinodol','t2'],
    ['2027-08-12','Frei','free'],['2027-08-13','Haludovo','t3'],
    ['2027-08-14','Frei','free'],['2027-08-15','Abreise','depart']
  ],
  tours: [
    { id:'t1', name:'Senj & die Uskoken', subtitle:'Altstadt, Festung und das stille Ledenice', date:'2027-08-09', color:'#ce7055', duration:'6–7 Std. mit Pausen', drive:'Senj ca. 30–45 Min.; bei Augustverkehr mehr', stops:['senj','nehaj','ledenice'], optional:['svetijuraj','gradina','motelvratnik','utvrdavratnik'], schedule:[['09:00','Abfahrt ab Novi Vinodolski; Küstenstraße und Verkehr prüfen'],['09:40–11:10','Altstadt Senj: Cilnica, Dom, Stadtmauer und Kaffeepause'],['11:20–12:45','Festung Nehaj, Ausstellungen und Ausblick, wenn zugänglich'],['12:45–14:00','Mittagspause und entspannte Fahrt zurück Richtung Novi'],['14:15–15:00','Ledenice: Dorf und historische Schichten entdecken'],['optional','Gradina Ledenice über kurzen markierten Anstieg oder Sveti Juraj als separaten Abstecher'],['optional','Vratnik-Pass (Motel nur von außen, Bunker nur von der Straße): eigener Abstecher mit Zeitpuffer und Wetterprüfung']]},
    { id:'t2', name:'Burgen der Frankopanen', subtitle:'Bribir, Drivenik und das mächtige Grad Grobnik', date:'2027-08-11', color:'#238a89', duration:'6–8 Std. mit Pausen', drive:'Grad Grobnik ggf. mehr als 60 Min. ab Novi; Verkehr prüfen', stops:['bribir','drivenik','grobnik'], optional:['grizane'], schedule:[['09:00–09:55','Bribir: Turan, Altstadt und Vinodoler Rechtsgeschichte'],['10:30–11:50','Drivenik: Burghof, Türme, Gelände und Blick ins Tal'],['12:00–13:00','Mittagessen und Ruhepause auf der Strecke'],['13:45–15:30','Grad Grobnik: Burg, Frankopanen, Zrinski und Dorfplatz'],['optional','Grižane-Belgrad, nur wenn Rückfahrt und Tagesform passen']]},
    { id:'t3', name:'Haludovo: Glanz & Verfall', subtitle:'Ein Hotel zwischen Utopie, Casino und Ruine', date:'2027-08-13', color:'#2778a8', duration:'Halber Tag; mit Puffer', drive:'Krk-Brücke: ca. 45–70+ Min., Stau kann stark verlängern', stops:['haludovo'], optional:[], schedule:[['09:00','Abfahrt; Stau an der Krk-Brücke prüfen'],['10:00–11:30','Nur von öffentlichen, sicheren Bereichen an Strand und Promenade betrachten'],['11:30–12:30','Kaffeepause mit Blick aufs Meer, dann Rückfahrt'],['Hinweis','Keine Ruine betreten; Zustand und Zugangsregeln vor Ort beachten']]}
,
    { id:'t4', name:'Novi Vinodolski damals und heute', subtitle:'Von den Anfängen über die Achtziger und den Krieg bis in die Gegenwart', date:'2027-08-10', color:'#7a5aa6', duration:'ca. 3–4 Std. zu Fuß mit Pausen', drive:'Kein Auto nötig; Parkplatz in Zentrumsnähe vorab prüfen', stops:["noviankunft", "novikastel", "novikirche", "novialtstadt", "novihafen", "noviinsel", "novilisanj", "novistrand", "novipost", "novi80er", "novikrieg", "noviheute"], optional:[], schedule:[['09:30','Start im Zentrum: Überblick und Kaštel'],['10:15–11:15','Kirchen, Altstadt und Mažuranić-Haus'],['11:15–12:30','Hafen und Inselchen San Marino; Bootsfahrt nur nach vorheriger Prüfung'],['12:30–14:00','Mittagspause am Strand'],['14:00–16:00','Lišanj, Strand, Post, die Achtziger, der Krieg und heute'],['Hinweis','Zeiten sind Vorschläge. Öffnungszeiten von Museum, Kirchen und Booten vor Ort prüfen.']]}
  ]
};
const SOURCES = [
 ['s1','Stadtmuseum Senj – Geschichte Nehaj','https://www.muzej-senj.hr/povijest-tvrdava-nehaj/'],
 ['s2','Tourismus Senj – Festung Nehaj','https://visitsenj.com/en/attraction/nehaj-fortress/'],
 ['s3','Tourismus Senj – Kathedrale','https://visitsenj.com/en/attraction/st-mary-cathedral/'],
 ['s4','Tourismus Senj – Stadtmuseum','https://visitsenj.com/de/attraktion/stadtmuseum-senj/'],
 ['s5','Kroatische Enzyklopädie – Vinodoler Gesetz','https://www.enciklopedija.hr/clanak/vinodolski-zakon'],
 ['s6','Tourismus Vinodol – Bribir und Turan','https://tz-vinodol.hr/de/bribir/'],
 ['s7','Tourismus Vinodol – Turan','https://tz-vinodol.hr/en/tower-in-bribir/'],
 ['s8','Tourismus Vinodol – Drivenik, geschichtliche Details','https://tz-vinodol.hr/drivenik-info-engleski/'],
 ['s9','Tourismus Čavle – Burg Grobnik','https://tz-cavle.hr/en/what-to-do/history-and-heritage/castle-of-the-old-town-of-grobnik/'],
 ['s10','Frankopanen-Kulturroute – Burg Grobnik','https://ruta.frankopani.eu/en/loc/kastel-grobnik'],
 ['s11','Kroatische Enzyklopädie – Ledenice','https://www.enciklopedija.hr/clanak/ledenice'],
 ['s12','Tourismus Novi Vinodolski – Gradina Ledenice','https://tz-novi-vinodolski.hr/de/entdecken-und-erleben/kultur-und-geschichte/burganlage-ledenice/'],
 ['s13','Planinarskim putovima Frankopana – Zustieg Ledenice','https://ppf.com.hr/stari-grad-ledenice/'],
 ['s14','Heritage Map – Route zur Burganlage Ledenice (Näherung)','https://heritagemap.eu/hr/lokalitet/rusevine-staroga-grada-ledenica'],
 ['s15','Wissenschaftlicher Aufsatz – Remembering Haludovo','https://www.degruyterbrill.com/document/doi/10.1515/soeu-2021-0052/html'],
 ['s16','Tourismus Malinska – Strand Haludovo','https://www.visitmalinska.com/de/malinska-fur-alle/strande/'],
 ['s17','Tourismus Vinodol – Burg Grižane','https://tz-vinodol.hr/en/grizane-castle/'],
 ['s18','Kroatische Enzyklopädie – Bribir','https://www.enciklopedija.hr/clanak/bribir-novi-vinodolski'],
 ['s19','Wissenschaft: Catherine Wendy Bracewell, The Uskoks of Senj','https://www.jstor.org/stable/10.7591/j.ctv19x4v1'],
 ['s20','PPF – Standort Bribir (WGS84)','https://ppf.com.hr/kula-u-bribiru/'],
 ['s21','PPF – Standort Drivenik (WGS84)','https://ppf.com.hr/kastel-drivenik/'],
 ['s22','PPF – Standort Grobnik (WGS84)','https://ppf.com.hr/kastel-grobnik/'],
 ['s23','OpenStreetMap / Mapcarta – Haludovo (Gebäude, nicht Parkplatzzufahrt)','https://mapcarta.com/W176021052'],
 ['s24','OpenStreetMap / Mapcarta – Okruglo groblje','https://mapcarta.com/W234014811'],
 ['s25','Wikiloc – Alternativer Ledenice-Rundweg (nutzeraufgezeichnet)','https://www.wikiloc.com/walking-trails/gradina-ledenice-12495509'],
 ['s26','Kroatische Enzyklopädie – Grižane-Belgrad','https://enciklopedija.hr/clanak/grizane-belgrad'],
 ['s27','Tourismus Čavle – Altstadt Grobnik','https://tz-cavle.hr/en/what-to-do/history-and-heritage/grad-grobnik/'],
 ['s28','OpenStreetMap / Mapcarta – Sveti Juraj','https://mapcarta.com/18742756'],
 ['s29','PPF – Standort Grižane (WGS84)','https://ppf.com.hr/kastel-grizane/'],
 ['s30','Burgenwelt – Standort Nehaj','https://www.burgenwelt.org/kroatien/senj/object.php']
,
 ['v1',"Novi list: Motel Vratnik prepušten propadanju (2020)","https://www.novilist.hr/rijeka-regija/lika-senj/motel-vratnik-prepusten-propadanju-nekadasnji-senjski-biser-godinama-stoji-devastiran/"]
,
 ['v2',"Novi list, 15.12.2020: Zagrebačka tvrtka kupila Motel Vratnik","https://www.novilist.hr/rijeka-regija/lika-senj/zagrebacka-tvrtka-od-coninga-u-stecaju-kupila-motel-vratnik-planiraju-graditi-hotel-s-200-lezajeva/"]
,
 ['v3',"Glavičić, Aufsatz in Senjski zbornik 27 (2000) zu Vratnik – im Portal Hrčak suchen","https://hrcak.srce.hr/"]
,
 ['v4',"Levičnik, Darstellung der Schlacht um Vratnik am 9. April 1945 – im Portal Hrčak suchen","https://hrcak.srce.hr/"]
,
 ['v5',"Croatia Week 13.04.2026: Österreichisch-ungarischer Bunker von 1916 in Senj","https://www.croatiaweek.com/senj-hidden-history-bunker-ww1-restoration/"]
,
 ['v6',"Novi Vinodolski: Moj stari Novi (B. Zoričić) – Einsätze der Einheit Ajkule","https://novi-vinodolski.hr/wp-content/uploads/2023/03/Moj-stari-Novi-verzija-za-objavu.pdf"],
 ['n1',"Stadt Novi Vinodolski: Stadtgeschichte und Anfänge des Tourismus","https://novi-vinodolski.hr/en/town-history-and-the-beginnings-of-tourism/"],
 ['n2',"Stadt Novi Vinodolski: Sehenswürdigkeiten und Denkmäler","https://novi-vinodolski.hr/en/sights-and-monuments"],
 ['n3',"Tourismusverband Novi: Sakrale Bauwerke","https://tz-novi-vinodolski.hr/de/entdecken-und-erleben/kultur-und-geschichte/sakrale-bauwerke/"],
 ['n4',"Tourismusverband Novi: Die Familie Mažuranić","https://tz-novi-vinodolski.hr/en/explore-and-experience/culture-and-history/the-mazuranic-family/"],
 ['n5',"Tourismusverband Novi: Inselchen San Marino","https://tz-novi-vinodolski.hr/en/discover-the-riviera/san-marino-islet/"],
 ['n6',"Putnikofer: Inselchen San Marino (Sveti Marin)","https://putnikofer.hr/mjesta/otocic-san-marino-sveti-marin-otok-ljubavi-novi-vinodolski/"],
 ['n7',"B. Zoričić: Moj stari Novi (Chronik als PDF der Stadt)","https://novi-vinodolski.hr/wp-content/uploads/2023/03/Moj-stari-Novi-verzija-za-objavu.pdf"],
 ['n8',"Stadt Novi Vinodolski: Die Zeit nach dem Zweiten Weltkrieg","https://novi-vinodolski.hr/razdoblje-iza-ii-svjetskog-rata/"],
 ['n9',"Novi list, 16.09.2018: Preporod grada","https://www.novilist.hr/regija/preporod-grada-s-dusom-novi-vinodolski-postaje-destinacija-s-cetiri-i-pet-zvjezdica/"],
 ['n10',"Novi list, 14.07.2026: Obnovljeni kompleks (Mövenpick Kvarner Bay)","https://www.novilist.hr/?p=1720255"],
 ['n11',"Novi list, 25.07.2026: Turistička statistika Novi Vinodolski","https://www.novilist.hr/?p=1726624"],
 ['n12',"Tourismusverband Novi: Fotoausstellung und Vortrag zur Geschichte des Hotels Lišanj","https://tz-novi-vinodolski.hr/en/media/photography-exhibition-and-lecture-on-the-history-of-hotel-lisanj-held/"],
 ['n13',"Stadt Novi Vinodolski: Sakralerbe","https://novi-vinodolski.hr/en/sacral-heritage-in-the-area-of-the-town-of-novi-vinodolski/"]
];
const pic = (file,author,license) => ({file,author,license, link:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file).replaceAll('%2F','/')});
const PLACES = [
{
 id:'senj', name:'Altstadt Senj',label:'Uskokenstadt am Meer',tour:'t1',required:true,min:85,lat:44.98889,lon:14.90361,coordsNote:'Stadttor am Trg Cilnica, Koordinaten nach veröffentlichtem POI',nav:'Trg Cilnica, Senj, Croatia',image:'senj',photos:[pic('Trg Cilnica - Senj.jpg','Marko Jukić – Majkl','CC BY-SA 4.0'),pic('Senj Croatia City 090726a.JPG','Joadl','Lizenz siehe Dateiseite')],sources:['s3','s4','s19','s5'],
 intro:'Senj wirkt wie eine befestigte Küstenstadt ohne glatte Museumskulisse: enge Gassen, bewohnte Steinhäuser, ein Platz unmittelbar hinter dem Hafen und hoch darüber Nehaj. Der scheinbar kleine Ort war zugleich römischer Seehafen, bischöfliches Zentrum und Brennpunkt der europäischen Grenzpolitik.',
 history:[
 'Das antike Senia war ein Hafen an der östlichen Adria, ein Verbindungspunkt zwischen dem Meer und den Wegen über den Velebit ins Landesinnere. Römische Inschriften und Funde erinnern daran, dass an diesem Küstenabschnitt nicht erst mittelalterliche Schiffe anlegten. Die Lage war wertvoll, aber auch schwierig: wenig Raum zwischen Berg und Meer, dazu die berüchtigte Bora.',
 'Im Mittelalter entwickelte sich Senj als Handels-, Verwaltungs- und Kirchenstadt. Die Stadt erhielt städtische Rechte und wurde zeitweilig von den Fürsten von Krk, den späteren Frankopanen, beherrscht. Ihre Stellung als Bischofssitz und das Wirken glagolitischer Schreiber machten sie zu einem bedeutenden Kulturort. In der Druckgeschichte Senjs spielt die frühe glagolitische Druckerei des späten 15. Jahrhunderts eine besondere Rolle.',
 'Als die osmanische Expansion Teile des kroatischen Binnenlands unter Druck setzte, kamen Flüchtlinge und bewaffnete Grenzkämpfer nach Senj. Aus diesem Milieu entstanden die Uskoken, die in habsburgischen Diensten kämpften, zugleich aber mit ihren schnellen Booten die adriatische Handelsschifffahrt angriffen. Für die Bevölkerung waren sie Verteidiger und Erwerbsquelle; für Venedig oftmals Piraten. Beide Perspektiven gehören zu ihrer Geschichte.',
 'Der Konflikt verschärfte sich im frühen 17. Jahrhundert zum Uskokenkrieg zwischen Venedig und der habsburgischen Seite. Die Friedensregelung von 1617 führte zur Versetzung eines Teils der Uskoken aus Senj. Später verlor die Festungsstadt ihre frühere Grenzfunktion; der Hafen, Handwerk, Küstenverkehr und Tourismus traten stärker hervor. Die Bauwerke erzählen deshalb von mehreren, manchmal widersprüchlichen Identitäten.'
 ],
 sights:[
  {name:'Trg Cilnica und Altstadt',text:'Die Cilnica ist der räumliche Auftakt der Altstadt. In ihrer Umgebung führen verwinkelte Gassen von der Küste zu kirchlichen und bürgerlichen Gebäuden. Die heutigen Häuser zeigen Umbauten vieler Epochen statt eines einheitlich mittelalterlichen Ensembles.',look:'Am Rand des Platzes stehen bleiben: Welche Durchgänge wirken befestigt, wo zeigen die Hausfassaden spätere Fensterformen? Die kurze Distanz zwischen Hafenkante und Gassen macht die Enge der Stadt verständlich.',nav:'Trg Cilnica, Senj, Croatia'},
  {name:'Kathedrale Mariä Himmelfahrt',text:'Der Dom wird auf das 12. oder 13. Jahrhundert zurückgeführt und ist seit 1271 sicher belegt, wurde jedoch wiederholt verändert. Besonders bedeutend sind historische Grabdenkmäler; das Grabmal des Bischofs Ivan de Cardinalibus wurde 1392 von seinem Nachfolger angelegt. Der heute sichtbare Glockenturm entstand 1900.',look:'Achten Sie auf das Zusammenspiel mittelalterlicher Substanz und späterer Umbauten. Innen nur bei zugänglicher Kirche respektvoll besichtigen.',nav:'Katedrala Uznesenja Blažene Djevice Marije, Senj, Croatia'},
  {name:'Vukasović-Palast / Stadtmuseum',text:'Der Adelspalast aus dem späten Mittelalter oder der frühen Neuzeit verbindet gotische und Renaissanceformen und beherbergt heute das Stadtmuseum. Hier lassen sich Uskoken, Stadtadel und maritime Kultur besser einordnen als allein durch den Blick auf einzelne Mauern.',look:'Fassadengliederung und Steinrahmungen vergleichen: Repräsentation wird sichtbar, obwohl der Stadtraum eng ist. Öffnung 2027 prüfen.',nav:'Gradski muzej Senj, Senj, Croatia'},
  {name:'Stadtmauern, Türme und Tore',text:'Von der Befestigung sind Teile und Türme erhalten. In Tourismusinformationen werden unter anderem Lipica, Leonova, Šabac und Trybenad genannt. Das Verteidigungssystem wurde im Zeitalter der Feuerwaffen erweitert und schließlich von Nehaj überragt.',look:'An Mauerstücken nach unterschiedlichen Steinlagen, vermauerten Öffnungen und Schießscharten sehen. Nicht jede sichtbare Wand stammt aus derselben Bauphase.',nav:'Gradska vrata, Trg Cilnica, Senj, Croatia'},
  {name:'Uskoken-Gassen und Hafen',text:'Der Hafen zeigt die wirtschaftliche Kehrseite des Grenzkriegs. Fischer, Händler, Handwerker und bewaffnete Seeleute lebten vom Meer. Namen wie Uskokstraße erinnern bis heute an die bewegte Frühneuzeit.',look:'Am Wasser das Verhältnis von geschützter Hafenbucht, steilen Bergen und offenem Meer betrachten. Genau diese Geografie prägte die Beweglichkeit der Uskoken.',nav:'Luka Senj, Senj, Croatia'}
 ],
 stories:['Die Uskoken waren keine homogene „Piratenbande“. Die Gemeinschaft umfasste Flüchtlinge, Soldaten und Familien. Die Grenzen zwischen Militärdienst, Vergeltung, Beute und Kriminalität waren umstritten.','Senj ist ein Ort glagolitischer Kultur: Die Schrift ist nicht bloß dekorativ, sondern zeugt vom Gebrauch des Kirchenslawischen und einer eigenständigen schriftlichen Tradition.'],
 audio:[
 ['Am Hafen beginnt die Grenzgeschichte',`Stellen Sie sich vor, Sie stehen am Hafen von Senj, und statt der heutigen Urlauber hören Sie Seile, die an Holzpfählen schlagen. Die enge Bucht ist ein Tor vom Meer ins Hinterland. Auf den Wegen über die Berge werden Menschen, Waren und Nachrichten transportiert. Schon das römische Senia lebte von dieser Verbindung. An der Adriaküste trafen Handelsnetze, Sprachen und Machtgebiete aufeinander. Achten Sie auf die steilen Berge hinter den Hausdächern. Sie schützten Senj, machten die Versorgung aber auch schwierig. Die Bora konnte Schiffe festhalten, auf der anderen Seite bot die Küste geschickten Ortskundigen Möglichkeiten, größere Gegner auszumanövrieren. Heute ist der Übergang vom Hafenplatz in die Gassen fast beiläufig. In früheren Jahrhunderten bedeutete er das Betreten einer geschützten Stadt. Die Häuser stehen dicht, weil innerhalb der Mauern Platz kostbar war. Senj sieht also nicht zufällig mittelalterlich aus. Die Stadt ist das Ergebnis von Handel, Gefahr und einer strategischen Lage.`],
 ['Adel, Kirche und Schrift',`Gehen Sie in Gedanken einige Jahrhunderte zurück, in die Zeit vor der großen Festung auf dem Hügel. Senj war damals eine Stadt der Kaufleute, Kleriker und Stadtbürger. Die Fürsten von Krk, später Frankopanen genannt, spielten in diesem Küstenraum eine wichtige Rolle. Aber politische Herrschaft allein erklärt noch keine Stadt. Man braucht Kirchen, Rechtsgewohnheiten, Märkte und Menschen, die schreiben können. An der Kathedrale ist diese zweite Geschichte greifbar. Ihre mittelalterlichen Ursprünge und späteren Umbauten zeigen, dass Kirchen eine lange Baugeschichte haben. Das Grabmal des Bischofs Ivan de Cardinalibus von 1392 erinnert daran, wie angesehen kirchliche Würdenträger waren. Und Senj gehört zur Geschichte der glagolitischen Schrift, deren Formen im kroatischen Mittelalter weit über einzelne Kircheninschriften hinausgingen. Gegen Ende des fünfzehnten Jahrhunderts wurde hier sogar glagolitisch gedruckt. Wer durch die Gassen läuft, begegnet auch den Spuren von Lehrern, Priestern, Druckern, Händlern und Handwerkern. Sie prägten den Rang Senjs ebenso wie die Krieger.`],
 ['Die Uskoken zwischen Front und Meer',`Wir nähern uns der dramatischsten Epoche. Im sechzehnten Jahrhundert rückt das Osmanische Reich in das kroatische Binnenland vor. Menschen verlassen ihre Heimat und suchen in der habsburgisch kontrollierten Grenzregion Schutz. Unter ihnen wachsen die Gruppen heran, die als Uskoken bekannt werden. Ihr Name wird häufig mit dem Hinüberspringen oder Überwechseln in Verbindung gebracht. Sie bekämpfen osmanische Gegner, doch sie führen auch Angriffe auf Schiffe, die im Interesse Venedigs verkehren. Die Lage ist verwickelter als gute Verteidiger gegen böse Piraten. Für eine vertriebene Familie konnte Beute den Lebensunterhalt bedeuten. Für einen venezianischen Kaufmann war dieselbe Tat ein gewaltsamer Überfall. Für die habsburgischen Behörden waren die Uskoken zugleich notwendige Kämpfer und ein diplomatisches Problem. Senj wird zu einem jener Orte, an denen die großen Mächte Europas ihre Konflikte an den Küstenbewohnern austragen. Nehaj war ein militärischer Ausdruck dieser Zeit. Aber die eigentliche Geschichte spielte sich in Wohnungen, auf Booten, an Märkten und in Familien ab.`],
 ['Krieg, Frieden und der Blick auf die Stadt',`Der Streit zwischen den Uskoken, Venedig und der habsburgischen Macht eskaliert im frühen siebzehnten Jahrhundert. 1615 beginnt der Uskokenkrieg. Nach den Friedensvereinbarungen 1617 mussten viele Uskoken Senj verlassen; ihre Schiffe sollten als militärisches Problem verschwinden. Es wäre falsch, daraus eine geradlinige Geschichte des „Sieges“ einer Seite zu machen. Mehrere Mächte erzielten Kompromisse, und Menschen, die sich hier eine Existenz aufgebaut hatten, verloren ihren Ort. Wenn Sie nun den Blick auf das Hafenwasser richten, sehen Sie denselben engen Küstenraum, aber eine völlig andere Lebenswelt. Die Stadt blieb: ihre Kirchen, Häuser und Mauern wurden verändert, benutzt, restauriert. Das macht Senj interessant: Eine befestigte Stadt bleibt nicht in einem Jahrhundert stehen. Sie sammelt sehr unterschiedliche Erfahrungen – von römischem Handel über Frankopanenherrschaft und Uskokenkrieg bis zu den Menschen, die heute hier leben.`]
 ]
},
{
 id:'nehaj',name:'Festung Nehaj',label:'Bollwerk über Senj',tour:'t1',required:true,min:80,lat:44.98654,lon:14.90344,coordsNote:'Burgzentrum, Burgenwelt und OSM stimmen überein',nav:'Tvrđava Nehaj, Senj, Croatia',image:'nehaj',photos:[pic('Z-160 Tvrđava Nehaj - Senj 03.jpg','siehe Wikimedia-Dateiseite','Lizenz siehe Dateiseite'),pic('Festung Nehaj, Kroatien.jpg','siehe Wikimedia-Dateiseite','Lizenz siehe Dateiseite')],sources:['s1','s2','s30'],
 intro:'Nehaj ist kein romantisches Schloss, sondern eine kompakte Artilleriefestung. Sie entstand 1558 auf der Anhöhe über Senj, um einen verletzlichen Küsten- und Grenzraum mit einer weithin sichtbaren Verteidigungsanlage zu sichern.',
 history:[
 'Ivan Lenković, Hauptmann von Senj und erfahrener Kommandeur der habsburgischen Grenzverteidigung, trieb den Festungsbau voran. Die Stadt wurde zur Zeit der osmanischen Bedrohung immer stärker befestigt. Bereits vor dem Neubau war klar, dass ein isolierter Turm allein nicht mehr ausreichte: Kanonen veränderten die Anforderungen an Mauern, Sichtfelder und Verteidigung.',
 'Die heutige Festung wurde 1558 unter Lenković fertiggestellt. Das Gebäude ist in der Grundform quadratisch, ungefähr 23 Meter breit und 18 Meter hoch. Mächtige Wände, Schießöffnungen, wenige Zugänge und kleine Ecktürmchen prägen das Aussehen. Die Lage auf einem Hügel, nach Angaben des Museums rund 62 Meter über dem Meer, verschafft den Verteidigern Übersicht über Stadt, Hafen und Seeverkehr.',
 'Für den Bau wurden mit Zustimmung der damaligen Obrigkeit Gebäude außerhalb der mittelalterlichen Stadtmauern abgetragen. Das ist eine unbequeme, aber wichtige Tatsache: Die Sicherung der Stadt verlangte von ihr selbst erhebliche Opfer. Wer nur die eindrucksvolle Architektur bewundert, übersieht, dass Nehaj auch Ergebnis militärischer Prioritätensetzung war.',
 'Die Festung war Teil eines Verteidigungssystems, das Soldaten, Vorräte, Informationen und Signalbeobachtung benötigte. Sie bot keinen unbesiegbaren Schutz gegen jede Bedrohung, wohl aber einen außergewöhnlich wirksamen Beobachtungs- und Stützpunkt. In ihrem Inneren sind heute museale Sammlungen zu Uskoken und Küstenhauptmannschaft eingerichtet; Besuch und Zugang für 2027 vor Ort prüfen.'
 ],
 sights:[
 {name:'Außenmauern und Schießöffnungen',text:'Die kompakten, starken Außenwände und kleinen Öffnungen sind Reaktionen auf die Feuerwaffen der Frühen Neuzeit. Die Form ist bewusst funktional und weniger auf höfische Pracht als auf die Kontrolle der Annäherung ausgerichtet.',look:'Gehen Sie einmal um die zugänglichen Außenbereiche und vergleichen Sie die Sichtlinien zu Stadt, Küste und Hinterland. Nicht an Absturzkanten herantreten.',nav:'Tvrđava Nehaj, Senj, Croatia'},
 {name:'Historischer Eingang',text:'Ein gesicherter, gegenüber dem Umfeld schwer erreichbarer Zugang verminderte die Verwundbarkeit. Frühere Verbindungselemente konnten gezielt unterbrochen werden. Eine Festung begann nicht erst hinter dem Tor; schon der Weg war Teil des Verteidigungskonzepts.',look:'Achten Sie auf die Enge des Eingangs und die begrenzten Einfallswinkel. Überlegen Sie, wie ungeschützt ein Gegner hier gewesen wäre.',nav:'Tvrđava Nehaj ulaz, Senj, Croatia'},
 {name:'Wasserzisterne und Wappen',text:'Wasserversorgung war entscheidend, wenn eine Befestigung nicht jederzeit von außen beliefert werden konnte. Im Gebäude befindet sich eine Zisterne; Wappendarstellungen erinnern an die politischen und militärischen Auftraggeber.',look:'Wenn die Innenräume geöffnet sind: nach dem Brunnenschacht sowie Wappenschildern Ausschau halten; Tafeln unterscheiden originale von nachgebildeten Objekten.',nav:'Tvrđava Nehaj, Senj, Croatia'},
 {name:'Museumsräume der Uskoken',text:'Die Ausstellung behandelt Uskoken, Küstenhauptmannschaft und Stadtgeschichte. Sie verbindet die Architektur mit den Menschen, die diese Grenzgesellschaft ausmachten.',look:'Die Unterschiede zwischen militärischen Rangabzeichen, Alltagsgegenständen und späteren Erinnerungsbildern beachten.',nav:'Muzej tvrđava Nehaj, Senj, Croatia'},
 {name:'Dach und Aussicht',text:'Vom erhöhten Punkt lässt sich die strategische Wirkung von Nehaj unmittelbar erkennen. Seeverkehr vor dem Hafen und die schwierigen Routen zwischen Meer und Bergland liegen im Blickfeld.',look:'Vergleichen Sie Entfernungen zum Hafen und die Einsehbarkeit der Küstenlinie. Bei starkem Wind vorsichtig sein und eventuelle Sperrungen respektieren.',nav:'Tvrđava Nehaj, Senj, Croatia'}
 ],
 stories:['Der Name Nehaj wird in der lokalen Überlieferung mit „keine Sorge“ beziehungsweise „sorge dich nicht“ verbunden. Die volksetymologische Erklärung ist als Deutung zu verstehen, nicht als sicherer urkundlicher Herkunftsnachweis.','Für die Festung wurden Bauten vor den alten Mauern beseitigt: militärische Modernisierung konnte die eigene Kulturlandschaft beschädigen.'],
 audio:[
 ['Eine Festung für das Zeitalter der Kanonen',`Stellen Sie sich vor, Sie erreichen diesen Hügel im sechzehnten Jahrhundert. Unter Ihnen Senj, neben Ihnen das Gebirge und vor Ihnen das Meer. Hier oben zählt kein schöner Ausblick. Wer diesen Ort besetzt, kann Bewegungen beobachten, Signale geben und die Stadt bei einer Annäherung unterstützen. Die politische Lage ist angespannt. Das Osmanische Reich hat große Teile des Hinterlands unter Kontrolle gebracht. Habsburgische Befehlshaber müssen entscheiden, mit welchen Mitteln sie ihre Grenzstadt sichern. Gleichzeitig ist Venedig eine mächtige Seemacht mit eigenen Interessen. Ein mittelalterlicher Turm allein genügt den Anforderungen moderner Artillerie kaum noch. Ivan Lenković lässt daher ein kompaktes neues Bollwerk errichten. Gebaut wird für Menschen, die mit Waffen, Vorräten, Regen, Sturm und langen Wachtagen rechnen müssen. Ein Hofstaat ist nicht vorgesehen. An der Außenmauer sehen Sie diese Idee: wenig Schmuck, viel Stein.`],
 ['Lenković und das Opfer der Vorstadt',`Die Geschichte von Nehaj hat einen Preis, der von oben kaum zu erkennen ist. Um die Verteidigung zu verbessern, wurden außerhalb der alten Mauern Gebäude und sakrale Anlagen abgetragen. Ihre Steine konnten für den Festungsbau verwendet werden. Ein Befehlshaber verspricht Schutz und verlangt dafür den Verlust vertrauter Bauten. Das war in Grenzstädten nichts Ungewöhnliches. Militärische Sichtfelder und Schussbahnen standen gegen die gewachsene Lebenswelt. 1558 war Nehaj als außergewöhnlich starke Anlage errichtet. Im Hof erinnert zudem ein Wappen an Herbart von Auersperg, den Nachfolger Lenkovićs als Hauptmann von Senj. Die Wappen im Inneren erinnern an verschiedene Herrschaftsebenen. Hinter Nehaj stehen militärische Führer, Landesherrschaft und Stadtgesellschaft, kein einzelner romantischer Burgbauer.`],
 ['Mauern lesen wie einen Grundriss',`Betrachten Sie nun das Gebäude geometrisch. Der Grundriss ist quadratisch, ungefähr dreiundzwanzig Meter an jeder Seite. Die Höhe liegt bei etwa achtzehn Metern. Kleine Ecktürmchen, starke Mauern und begrenzte Öffnungen geben der Masse einen geradezu abweisenden Charakter. Bei einer Burg des Hochmittelalters würden wir vielleicht einen repräsentativen Rittersaal suchen. Hier interessiert zunächst etwas anderes: Wo kann ein Verteidiger hinsehen? Von welcher Seite wäre eine Annäherung gefährlich? Wie ließe sich ein Eingang verriegeln? Die Mauern mussten Beschuss aushalten, die Scharten den Einsatz von Waffen ermöglichen. Innen brauchen Soldaten Wasser, deshalb ist die Zisterne besonders wichtig. Ein wunderschöner Wappenstein ist im Ernstfall weniger lebensnotwendig als ein verlässlicher Wasservorrat. Um Nehaj zu verstehen, fragt man bei jedem Detail, was es im Festungsalltag bedeutete.`],
 ['Die Uskoken – Verteidiger und Problemfall',`Nehaj steht in der Erinnerung so eng bei den Uskoken, dass man beides leicht verwechselt. Die Uskoken waren eine Gemeinschaft von Flüchtlingen, Soldaten, Familien und Seeleuten in einer unruhigen Grenzregion. Sie kämpften gegen osmanische Truppen und griffen zugleich Schiffe an, die unter venezianischem Schutz fuhren. Für viele Bewohner Senjs gehörte ihre Tätigkeit zum Überleben. Für die Kaufleute, deren Schiffe überfallen wurden, war sie Gewalt. Für habsburgische Behörden konnte sie hilfreich und gleichzeitig gefährlich sein. Wenn Sie heute ein Geschützrohr, ein Wappen oder ein Modell in der Ausstellung betrachten, denken Sie deshalb an die Menschen hinter den militärischen Begriffen. Da waren Familien ohne sicheres Hinterland und Seeleute, die nur Küstenwasser und Winde kannten. Da waren Diplomaten, die Frieden verhandelten, und Bürger, die mit ihren mächtigen Nachbarn auskommen mussten.`],
 ['Vom Kriegsschauplatz zum Erinnerungsort',`Im frühen siebzehnten Jahrhundert wird die Spannung im Adriahandel unerträglich. Der Uskokenkrieg von 1615 bis 1617 und der Friedensschluss von Madrid ändern die Lage. Ein Teil der Kämpfer wird aus Senj versetzt; die Stadt bleibt, doch ihre politische Funktion wandelt sich. Nehaj verliert im Laufe der Zeit an unmittelbarer militärischer Bedeutung. Heute sind die Räume nicht mehr auf die Unterbringung von Waffen und Vorräten ausgerichtet, sondern auf Erinnerung und Forschung. Das ist ein großer Wandel. Eine Anlage, die einst Menschen fernhalten sollte, lädt heute zum Nachdenken über Geschichte ein. Wenn Sie nun hinunter zum Hafen schauen, sehen Sie die Geografie, die diese Geschichte möglich gemacht hat. Das Meer war Handelsweg und Konfliktraum. Die Berge waren Schutz und Hindernis. Dazwischen steht die Festung, ein Stück Stein gewordene Geschichte dieser Grenzgesellschaft.`]
 ]
},
{
 id:'ledenice',name:'Dorf Ledenice',label:'Altes Dorf und Frankopanenlandschaft',tour:'t1',required:true,min:45,lat:45.13688,lon:14.84286,coordsNote:'Postamt Ledenice, nach OpenStreetMap / Mapcarta; ungefähr 190 m von Dorfkirche',nav:'Ledenice, 51251 Novi Vinodolski, Croatia',image:'ledenice',photos:[pic('Kastel Ledenice.JPG','Croq','CC BY-SA 3.0'),pic('Ledenice Castle, Croatia.JPG','Podzemnik','Lizenz siehe Dateiseite')],sources:['s11','s12','s5'],
 intro:'Ledenice ist ein besonders stilles Stück Vinodol. Unter der weithin sichtbaren Gradina liegt das bewohnte Dorf mit seiner Pfarrkirche. Es ist der Ort, an dem man Alltagslandschaft, Grenzgeschichte und die Erinnerungen an die frühere Höhenstadt zusammendenken kann.',
 history:[
 'Ledenice wird 1248 erstmals schriftlich genannt, während der besiedelte Hügel wahrscheinlich ältere Wurzeln besitzt. Die Nähe zu historischen Verkehrswegen zwischen Küste und Hinterland macht seine Stellung plausibel.',
 '1288 gehörte Ledenice zu den neun Gemeinden des Vinodoler Rechtsbuchs. Dieses bedeutende Denkmal ist nicht einfach ein „Freiheitsbrief“, sondern hält in glagolitischer Schrift Rechtsgewohnheiten und die Beziehungen zwischen den Untertanengemeinden und den Fürsten von Krk fest. Die Frankopanen beherrschten das Gebiet über lange Zeit.',
 'Im 16. Jahrhundert wurde die Region wiederholt von osmanischen Angriffen heimgesucht. Die Höhenburg war deshalb ein Teil der regionalen Grenzsicherung. Der Angriff Venedigs auf Novi und Ledenice 1614 markiert nach der kroatischen Enzyklopädie den Beginn des Uskokenkriegs. Im späteren 17. Jahrhundert verlor die Burg ihre Bedeutung; das heutige Dorf entwickelte ein eigenes Zentrum.',
 'Die Kirche Unserer Lieben Frau vom Berge Karmel stammt in ihrer heutigen Gestalt aus dem 19. Jahrhundert. Ein 1930 erhöhter Kirchturm und eine Glocke aus dem 15. Jahrhundert, wohl aus der alten Kirche des heiligen Stephan, verknüpfen neuere Dorfgeschichte mit dem verschwundenen befestigten Ort.'
 ],
 sights:[
 {name:'Pfarrkirche der Karmelmuttergottes',text:'Die Pfarrkirche wurde 1827 errichtet und 1909 erneuert. Ihr Turm wurde 1930 erhöht; eine historische Glocke aus dem früheren befestigten Ort wurde übernommen. Hier zeigt sich, wie ein Dorf ältere religiöse Objekte in neue Gebäude trägt.',look:'Kirchturm und die Stellung der Kirche im gegenwärtigen Dorfkern ansehen; Innenbesichtigung nur bei freiem Zugang.',nav:'Crkva Blažene Djevice Marije Karmelske, Ledenice, Croatia'},
 {name:'Historische Dorfhäuser und Wege',text:'Die Häuser und landwirtschaftlichen Bereiche erzählen von einem Dorf, das nach der Aufgabe des alten befestigten Höhenorts weiterlebte. Die heutige Bebauung ist überwiegend jünger als die Burg und wurde laufend umgebaut.',look:'Achten Sie auf lokale Steinbauweise, Hofeingänge, schmale Gassen und die Beziehung zwischen Hang und Feldern. Privathäuser respektieren.',nav:'Ledenice, Novi Vinodolski, Croatia'},
 {name:'Blick zur Gradina',text:'Oberhalb des Dorfes stehen die Ruinen der befestigten mittelalterlichen Siedlung. Der Standort war für die Kontrolle des Durchgangsraums wichtig. Eine Besichtigung oben ist als eigenständiger optionaler Stopp beschrieben.',look:'Schon von unten die Trennung von heutigem Dorf und aufgelassener Höhenstadt erkennen: Die Siedlungsverlagerung ist Teil der Geschichte.',nav:'Ledenice, Novi Vinodolski, Croatia'}
 ],
 stories:['Eine Glocke aus der alten Stephanskirche wurde später im Dorf weiterverwendet: ein kleines Objekt mit einer außergewöhnlich langen Ortsbiografie.','Die überlieferten Gefahren der Grenzzeit sollten nicht als Beweis für jede lokale Legende verstanden werden; Dichtung und Dokumentation bleiben zu trennen.'],
 audio:[
 ['Ein Dorf unter einer verlassenen Stadt',`Ledenice wirkt zunächst wie ein ruhiges Dorf über der Küste. Der historische Schlüssel liegt jedoch oberhalb. Dort steht die Gradina, einst ein befestigter Ort und heute eine Ruine. Lassen Sie den Blick von den Steinhäusern zu den Mauern wandern. Das sind zwei Phasen einer langen Siedlungsgeschichte. Ein befestigter Höhenort bot Sicherheit und Kontrolle. Ein Dorf in tieferer Lage bot andere Möglichkeiten des alltäglichen Lebens. Von hier aus lassen sich Verkehrswege ins Hinterland erahnen, die bereits in älteren Epochen bedeutend waren. Der Ort erscheint in einer schriftlichen Quelle von 1248. Die Siedlung selbst kann aber älter sein als ihre erste Erwähnung. Historiker trennen sorgfältig zwischen dem Dokument und dem wirklichen Beginn einer Besiedlung.`],
 ['1288: Recht, Herrschaft und die Frankopanen',`Im Jahr 1288 entstand in Novi das Vinodoler Gesetzbuch. Vertreter von neun Gemeinden, darunter Ledenice, wirkten an der Festlegung der geltenden Rechtsgewohnheiten mit. Das Dokument wurde in kroatischer Sprache und glagolitischer Schrift geschrieben. Moderne Demokratien waren diese Gemeinden nicht: Sie standen unter der Herrschaft der Fürsten von Krk, die später als Frankopanen bekannt wurden. Das Gesetz beschreibt Pflichten, Strafen und Rechte. Es zeigt sehr konkret, wie Herrschaft im Alltag funktionierte. Andere Quellen erzählen davon oft nur aus Sicht der Großen. Wenn Sie heute durch das Dorf gehen, denken Sie an Bauern, Handwerker und Geistliche: Ihr Leben spiegelt sich indirekt in solchen Regelungen.`],
 ['Vom Grenzort zum heutigen Dorf',`Im sechzehnten Jahrhundert wird die Region wiederholt von osmanischen Angriffen erschüttert. Ledenice gehörte zum Verteidigungsraum zwischen Küste und Hinterland. 1614 griff Venedig Novi und Ledenice an, ein Ereignis, das mit dem Beginn des Uskokenkriegs verbunden ist. Als die Gefahr nachließ, verlor die alte Höhenbefestigung ihre Funktion. Im heutigen Dorf steht die Karmelkirche aus dem neunzehnten Jahrhundert. Bemerkenswert ist eine Glocke aus dem fünfzehnten Jahrhundert, die wohl einst zur alten Kirche des heiligen Stephan gehörte. So setzt sich Geschichte fort, selbst wenn der alte Ort verfällt. Hier muss niemand die Ruine besteigen, um diese Verbindung zu verstehen: Sie liegt bereits im Blick vom Dorf hinauf zum Berg.`]
 ]
},
{
 id:'gradina',name:'Burgruine Gradina Ledenice',label:'Optionaler Aufstieg · eigener Audioguide',tour:'t1',required:false,min:55,lat:45.1298667,lon:14.8363833,coordsNote:'Burgruine: GPS nach PPF, bestätigt durch OSM; Wegstart Parkplatz Okruglo groblje separat',nav:'Okruglo groblje, Ledenice, Novi Vinodolski, Croatia',endNav:'Gradina Ledenice, Croatia',image:'ledenice',photos:[pic('Stari grad Ledenice.jpg','TheFlag','CC BY-SA 4.0'),pic('Ledenice Castle, Croatia (9).JPG','Podzemnik','Lizenz siehe Dateiseite')],sources:['s11','s12','s13','s14','s24','s25'],
 intro:'Die verfallene Höhenstadt ist die eindrucksvollste historische Ergänzung zu Ledenice. Der kurze Aufstieg ist freiwillig und führt über unebenes Gelände. Am besten zunächst den mit dem Auto erreichbaren Startpunkt beim runden Friedhof ansteuern.',
 walk:{start:'Parkmöglichkeit bei Okruglo groblje und Aussichtspunkt Gradina; Zufahrts- und Parkplatzlage vor Ort prüfen.',fromParking:'Laut PPF markierter Weg von der Informationstafel am Parkplatz bis zur Ruine: „wenige Minuten“. Eine exakte Weglänge und Höhenmeterdifferenz ab genau diesem Parkplatz wurden nicht verlässlich publiziert.',alternative:'Die stangen-/wegenetzbasierte Route auf HeritageMap nennt 806 m einfach, +47 m, 13 Min. bergauf, 10 Min. zurück. Der berechnete Startpunkt ist NICHT nachweislich der PPF-Parkplatz; Werte gelten nur für diese alternative Berechnung.',osm:'OSM verzeichnet den runden Friedhof ungefähr 240 m Luftlinie nordwestlich der Ruine. Luftlinie ist keine Wegstrecke. Eine GPS-Aufzeichnung eines anderen Rundwegs nennt ca. 2,08 km hin und zurück und +87 m — ebenfalls anderer Startpunkt.',elevation:'Gipfel etwa 378–381 m über Meer. Die 260 m des heutigen Dorfes sind nicht die Höhe des Burghügels.',terrain:'Markierte, teils steinige und exponierte Pfade; rutschiger Schotter, Stufen/Steine und fehlende Geländer möglich. Kein Rollstuhlweg, bei Hitze oder Bora nicht geeignet.',recommended:'Vom Parkplatz etwa 5–15 Min. bergauf als großzügiger, nicht amtlicher Zeitpuffer; mit Ruine/Friedhof/Fotos rund 45–70 Min. einplanen. Bei Unsicherheit vor Ort umkehren.',sourceUrl:'https://ppf.com.hr/stari-grad-ledenice/'},
 history:[
 'Die befestigte Siedlung von Ledenice gehörte zur mittelalterlichen Vinodoler Landschaft. Der Ort wird erstmals 1248 schriftlich erwähnt, 1288 gehörten seine Vertreter zu den neun Gemeinden, deren Rechtsgewohnheiten im Vinodoler Gesetzbuch festgehalten wurden.',
 'Auf dem felsigen Hügel lagen eine befestigte Stadt und eine Burg der Krker Fürsten beziehungsweise Frankopanen. Der Zugang befand sich im Bereich der Stephanskirche; Teile der Turm- und Maueranlage sind erhalten. Die kleinen ehemaligen Häuser lassen sich als Terrassenlinien im Gelände ablesen.',
 'Als Angriffe aus dem osmanischen Machtbereich zunahmen, wurde Ledenice zum Teil eines Verteidigungssystems. Die Auseinandersetzungen zwischen Venedig und den Uskoken beeinflussten auch diese Gegend. 1614 war Ledenice mit Novi Schauplatz venezianischer Angriffe. Nach der militärischen Entspannung des ausgehenden 17. Jahrhunderts wurde der alte Ort aufgegeben.',
 'Unterhalb der Ruine liegt ein ungewöhnlicher runder Friedhof, dessen Einfriedung etwa 35 Meter Durchmesser besitzt. Hier befinden sich Reste der Georgskapelle. In und um die Burgruine begegnen sich Archäologie und spätere literarische Erzählungen, darunter August Šenoas „Pesthaus“. Diese Dichtung ist keine unmittelbare Dokumentation mittelalterlicher Ereignisse.'
 ],
 sights:[
 {name:'Aufstieg vom Okruglo groblje',text:'Beim kreisförmigen Friedhof und Aussichtspunkt liegt laut PPF eine markierte Weginformation. Von dort führt eine kurze, allerdings steinige Route zur Burgruine. Das ist der empfohlene kurze Ausgangspunkt – nicht die längere Wanderroute ab Povile.',look:'Vor dem Losgehen Wegmarkierung, Tragfähigkeit des Untergrunds, Rückweg und ausreichend Wasser prüfen. Kein Aufstieg bei Gewitter, starker Bora oder extremer Hitze.',nav:'Okruglo groblje, Ledenice, Croatia'},
 {name:'Burgtor, Stephanskirche und Glockenturm',text:'Die romanisch-gotische Stephanskirche und ein Turm, der einst mit dem Stadttor zusammenhing, zählen zu den besonders klar erkennbaren Resten. Das sakrale Gebäude markierte zugleich den Zugang zum geschützten Ort.',look:'Nur vom sicheren Pfad auf Maueranschlüsse und Torbeziehungen schauen. Nicht auf lose Mauerkronen steigen.',nav:'Gradina Ledenice, Croatia'},
 {name:'Frankopanenburg und Stadtmauer',text:'Im höheren Bereich lagen Burg und Verteidigungsanlagen; Turmreste und abschnittsweise sichtbare Mauern verdeutlichen den Umfang der einstigen Siedlung.',look:'Die Mauerzüge im Verhältnis zum Gelände ansehen: Wo übernimmt der Fels selbst die Verteidigung? Wo müssen Mauern Lücken schließen?',nav:'Gradina Ledenice, Croatia'},
 {name:'Terrassen der alten Wohnhäuser',text:'Unterhalb der Burg verlaufen Spuren kleiner Bauten annähernd horizontal entlang der Höhenlinien. Sie erinnern an den Wohnort und an den herrschaftlichen Wehrbau.',look:'Unregelmäßige Grundmauerlinien unterscheiden und nie in archäologisch empfindliche Bereiche abkürzen.',nav:'Gradina Ledenice, Croatia'},
 {name:'Kreisfriedhof und Georgskapelle',text:'Das Okruglo groblje ist von einer runden Trockensteinmauer umgeben; erhalten sind auch Reste einer dem heiligen Georg geweihten Kapelle. Viele Grabsteine gehören dem späten 19. Jahrhundert an.',look:'Vom öffentlichen Weg Form und Portal des Friedhofs betrachten. Die Gräber und Einfriedung respektieren.',nav:'Okruglo groblje, Ledenice, Croatia'}
 ],
 stories:['Die Pesthaus-Erzählungen, die mit Ledenice verbunden werden, gehören in den Bereich der Literatur und lokalen Überlieferung. Details über angebliche Geister oder spezifische Belagerungswunder sind nicht als historische Fakten belegt.','Der runde Friedhof ist kein „uralter heidnischer Kultplatz“ allein wegen seiner Form: Die tatsächlich beschriebenen Mauern, Grabsteine und Kapellenreste sind die belegbaren Beobachtungen.'],
 audio:[
 ['Vor dem Aufstieg: Landschaft lesen',`Sie stehen idealerweise am Parkplatz bei dem runden Friedhof, nicht am Strand von Povile. Ein mehrstündiger Wanderweg von der Küste ist für den heutigen Ausflug nicht nötig. Das Projekt Planinarskim putovima Frankopana beschreibt einen markierten Weg vom Parkplatz an der Informationstafel, der in wenigen Minuten zur Ruine führt. Trotzdem ist der Boden kein Altstadtpflaster. Er kann steinig und im Sommer rutschig sein. Wer unsicher geht oder sich bei Wind nicht wohlfühlt, kann beim Friedhof bleiben und den Hügel von außen betrachten. Achten Sie auf die Höhe: Der alte Ort liegt auf einem Felsen oberhalb des heutigen Dorfes. Der Blick verrät schon, warum Menschen früher lieber oben eine befestigte Siedlung anlegten. Von hier lassen sich mehrere Richtungen überwachen. Der Preis war ein beschwerlicher Alltag mit Wasser, Transport und Nahrung.`],
 ['An den Resten der mittelalterlichen Stadt',`Wenn Sie die Ruine erreichen, liegen vor Ihnen die Spuren einer ganzen befestigten Stadt. Das erklärt die Geschichte der Frankopanen besser als eine einzelne Turmruine. Ein Burgherr brauchte Bewohner, Handwerker, religiöse Einrichtungen und wirtschaftliche Verbindungen. Bei Ledenice sind kleine Gebäude an den Geländeformen ausgerichtet. Es lohnt sich, die Terrassenlinien zu verfolgen, ohne empfindliche Mauerreste zu betreten. Der Ort ist 1248 erwähnt; 1288 war er eine der neun Gemeinden des Vinodoler Gesetzbuchs. Dieses Rechtsdokument spricht indirekt von den Lebensverhältnissen der Menschen in diesen befestigten Siedlungen. Stellen Sie sich vor, Sie wohnten hier mit einer Familie. Für einen sicheren Platz innerhalb der Mauern nähmen Sie Wind, enge Wege und den täglichen Aufstieg in Kauf. Unser Bild bleibt eine Vorstellung, die historische Grundlage sind aber die Mauern und das Gesetzbuch.`],
 ['Kirche, Tor und die Grenzkriege',`Die Reste der Stephanskirche und der Turmbauten, die einst zum Tor gehörten, erzählen von einer Stadt, in der Religion und Sicherheit eng zusammenlagen. In einer kleinen befestigten Gemeinde war die Kirche Gottesdienstort und zugleich zentraler Orientierungspunkt. Im sechzehnten Jahrhundert traf die osmanische Expansion die Gebiete des kroatischen Binnenlands schwer. Ledenice gehörte zu den Grenzorten, deren Bewohner mit Angriffen rechnen mussten. Auch die Spannungen zwischen Venedig und den Uskoken erreichten den Ort. 1614 wurde Ledenice ebenso wie Novi von venezianischen Kräften angegriffen. Damit gehört dieser stille Hügel zu den Erzählungen über Senj. Wer am Montag erst Nehaj besucht hat, sieht hier die andere Seite derselben Küstengeschichte: ein Netz von kleinen befestigten Orten statt einer einzigen großen Festung.`],
 ['Der runde Friedhof und das Ende der Höhenstadt',`Unterhalb der alten Befestigung liegt der ungewöhnliche runde Friedhof. Seine Trockensteinmauer umschließt einen Bereich von ungefähr fünfunddreißig Metern Durchmesser. Die dortigen Reste der Georgskapelle und späteren Grabsteine zeigen, dass ein heiliger Ort weiter genutzt werden konnte, während die alte Stadt ihre Wehrfunktion verlor. Gegen Ende des siebzehnten Jahrhunderts ließ der militärische Druck nach, und die befestigte Höhensiedlung wurde allmählich aufgegeben. Geschichte endet nie von einem Tag auf den anderen. Mauern verfallen langsam, einzelne Steine und Glocken werden andernorts weiterverwendet, und die Nachkommen leben unten im Dorf. Nach Angaben des Tourismusverbands soll sich der Schriftsteller August Šenoa von Ledenice literarisch haben inspirieren lassen. Solche Geschichten dürfen unsere Vorstellung bereichern, aber sie ersetzen keinen Beleg. Beenden Sie den Rundgang, indem Sie vom sicheren Weg auf beide Ledenice hinabsehen: das verlassene, befestigte oben und das bis heute bewohnte unten.`]
 ]
},
{
 id:'svetijuraj',name:'Sveti Juraj',label:'Optional · kleiner Fischerhafen',tour:'t1',required:false,min:35,lat:44.92854,lon:14.91963,coordsNote:'Siedlungsmittelpunkt nach OpenStreetMap',nav:'Luka Sveti Juraj, Sveti Juraj, Senj, Croatia',image:'sea',photos:[],sources:['s28'],
 intro:'Ein kleiner Hafen südlich von Senj: weniger Denkmaldichte als in Senj, aber ein schöner Ort, um die Landschaft der Velebitküste ohne langen Spaziergang wahrzunehmen.',
 history:['Sveti Juraj liegt am Velebitkanal und entwickelte sich als Küstensiedlung mit Hafen- und Fischereifunktion. Der heutige Ort zeigt eher gewachsene Alltagslandschaft als ein geschlossenes mittelalterliches Monument.','Die Region gehörte lange zum Spannungsfeld zwischen Küstenhandel, Gebirgshinterland und politischen Grenzverschiebungen. Spezifische Baujahre einzelner Häuser sind ohne denkmalfachliche Einzelnachweise nicht seriös anzugeben.'],
 sights:[{name:'Hafen und Uferbereich',text:'Der Hafen verdeutlicht, wie kleine Küstensiedlungen Schutzbuchten nutzten. Das Meer war Transportweg und Lebensunterhalt.',look:'Am Kai den Blick nach Norden Richtung Senj und über den Kanal richten. Auf Verkehr am Hafen achten.',nav:'Luka Sveti Juraj, Croatia'},{name:'Kirche St. Georg',text:'Die Kirche ist dem heiligen Georg gewidmet, dem der Ort seinen Namen verdankt. Für genauere Bauphasen vor Ort die Hinweise an der Kirche beachten.',look:'Fassade und Stellung des Gotteshauses im Dorf betrachten.',nav:'Crkva svetog Jurja mučenika, Sveti Juraj, Croatia'}],
 stories:['Das ruhige Hafenbild ist ein guter Gegenpol zur kriegerischen Geschichte Senjs, aber dieselben Winde bestimmten auch hier den Alltag.'],
 audio:[['Ein Dorf am Velebitkanal',`Blicken Sie auf die Bucht von Sveti Juraj. Vor Ihnen liegt eine kleine Hafenlandschaft an einem großen historischen Verkehrsraum. Schiffe, Fischer und Küstenbewohner mussten mit den Bedingungen dieses Kanals leben. Besonders die Bora konnte den Rhythmus des Meeres von einem Augenblick auf den anderen verändern. Wo Senj eine Stadt mit mächtigen Mauern und einer Grenzfestung wurde, blieb Sveti Juraj ein kleinerer Ort. Unbedeutend ist seine Geschichte deshalb nicht. Sie erzählt vom Alltag in einer Küstenregion, in der Handel, Nahrung und Wetter jeden Tag Entscheidungen erzwangen. Sehen Sie sich die Kirche, den Kai und die dichten Häuser an. Eine lange Wanderung brauchen Sie dafür nicht. Es kommt auf das Zusammenspiel von Siedlung, Meer und Landschaft an. Wenn Sie aus Senj kommen, ist dies ein ruhiger Abschluss und keine vierte Pflichtstation.`]]
},
{
 "id": "motelvratnik",
 "name": "Motel Vratnik (Abandoned Hotel)",
 "label": "Optional · Lost Place nur von außen",
 "tour": "t1",
 "required": false,
 "min": 20,
 "lat": 44.98,
 "lon": 14.99,
 "coordsNote": "Ungefähre Koordinate der Passhöhe Vratnik (ca. 44,98 N / 14,99 E nach Passverzeichnis); genaue Lage des Gebäudes vor Ort per Navigation prüfen",
 "nav": "Vratnik, Senj, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "v1",
  "v2",
  "v3"
 ],
 "intro": "Das verlassene Motel an der Passhöhe des Vratnik ist ein klassischer Lost Place: ein früheres Gästehaus über Senj, das jahrelang leer stand. Dieser Stopp ist freiwillig und ausdrücklich nur zum Anschauen von der Straße gedacht.",
 "history": [
  "Nach Berichten der Zeitung Novi list galt das Motel Vratnik einst als Senjer Gästebetrieb mit Aussicht, stand aber über Jahre leer und verfiel. Zuletzt gehörte es laut Zeitung der Firma Coning, die ihre Senjer Immobilien durch die Privatisierung des früheren Gastronomiebetriebs Velebit Senj erworben hatte. Gegen Coning wurde 2018 ein Insolvenzverfahren eröffnet.",
  "Im Dezember 2020 meldete Novi list den Verkauf bei der ersten elektronischen Versteigerung für 1,6 Millionen Kuna an die Zagreber Firma Ergasia. Geplant war ein Hotel mit bis zu 200 Betten für Radfahrer, Wanderer und Naturgäste. Ob und wie weit das umgesetzt wurde, ist für diesen Führer nicht geprüft; der aktuelle Zustand muss vor Ort beurteilt werden.",
  "Nach einem Aufsatz in der Zeitschrift Senjski zbornik gab es unter dem Motelgelände Reste einer österreichisch-ungarischen Schutzstellung von etwa 1916. Wie viel davon heute sichtbar oder zugänglich ist, ist unklar."
 ],
 "sights": [
  {
   "name": "Die Motelruine von der Straße",
   "text": "Das Gebäude steht an der Passstraße oberhalb von Senj. Es ist als Ruine oder leerstehender Bau ein Fotomotiv, aber kein Ort zum Betreten.",
   "look": "Nur von der Straße oder einer ausdrücklich erlaubten Haltebucht anschauen. Nicht hineingehen, keine Treppen, Keller oder Dächer. Verkehr beachten.",
   "nav": "Vratnik, Senj, Croatia",
   "audioText": "Sie sind am Motel Vratnik. Sehen Sie es sich bitte nur von der Straße oder von einer sicheren Haltebucht aus an. Ein leerstehendes Gebäude verändert sich: Fenster fehlen, Böden können durchgerostet sein, Treppen und Keller sind oft nicht mehr tragfähig. Schauen Sie sich an, wie das Haus an der Passstraße liegt. Es war ein Gebäude für Durchreisende, die auf dem Weg zwischen Küste und Hinterland eine Pause einlegten. Wenn Sie fotografieren, achten Sie auf den Verkehr. Gehen Sie nicht über Absperrungen und nicht auf das Grundstück, wenn es umzäunt ist. Wenn Sie heute eine Baustelle, ein Gerüst oder ein ganz anderes Gebäude sehen, dann hat sich seit den Zeitungsberichten von 2020 etwas verändert. Das ist in Ordnung. Dieser Führer beschreibt nur, was zuverlässig belegt ist."
  },
  {
   "name": "Passhöhe und Rückblick",
   "text": "Die Passhöhe ist ein windiger Übergang zwischen Küste und Lika. Der Stopp lohnt vor allem wegen der Landschaft und der Lage des Motels.",
   "look": "An einer sicheren, erlaubten Stelle kurz halten und den Blick über das Gebirge richten. Wetter und Wind prüfen.",
   "nav": "Vratnik, Senj, Croatia",
   "audioText": "Bleiben Sie noch einen Moment an einer sicheren Stelle stehen und achten Sie auf den Wind. Der Vratnik ist ein Pass über den Kamm des Gebirges, und die Bora kann hier sehr heftig sein. Schon das erklärt, warum ein Gasthaus an dieser Stelle zugleich eine gute Lage und eine harte Umgebung hatte. Auf der einen Seite führt die Straße hinunter nach Senj, auf der anderen ins Hinterland. Für Reisende war dies jahrhundertelang der Weg zwischen Meer und Binnenland, und wer hier eine Unterkunft betrieb, lebte vom Verkehr auf dieser Linie. Wenn der Verkehr nachließ oder die Eigentümer wechselten, blieb das Haus zurück. Nehmen Sie das als Bild mit: Orte an Pässen leben von Durchgang. Nach diesem kurzen Halt geht es weiter, am besten gleich zum nächsten Stopp, dem Verteidigungsort Utvrda Vratnik."
  }
 ],
 "stories": [
  "Für diese Tour wurde der Ort als Abandoned Hotel Vratnik vorgeschlagen. In den kroatischen Zeitungsberichten heißt das Haus schlicht Motel Vratnik."
 ],
 "audio": [
  [
   "Die Passhöhe über Senj",
   "Sie sind an der Passhöhe des Vratnik, nordöstlich von Senj. Hier überquert die Straße den Kamm des Gebirges und verbindet die Küste mit dem Hinterland von Lika. Diese Linie war seit Jahrhunderten ein Durchgangsraum. Wer von der Küste ins Landesinnere wollte oder umgekehrt, musste über diesen Sattel. Das erklärt, warum hier immer wieder Straßen, Gasthäuser und militärische Anlagen entstanden. Und es erklärt, warum der Ort so rau ist. Der Wind kann hier stark wehen, und im Winter kann Schnee die Straße schwierig machen. Dies ist ein freiwilliger Stopp. Bleiben Sie auf der Straße und an erlaubten Haltebuchten, und sehen Sie das Motel nur von außen an."
  ],
  [
   "Das Motel: Aufstieg, Verfall und Pläne",
   "Das verlassene Gebäude an der Passhöhe ist das Motel Vratnik. Die Zeitung Novi list beschrieb es 2020 als früheres Juwel von Senj, das jahrelang dem Verfall überlassen war. Nach diesen Berichten gehörte es zuletzt der Firma Coning, die ihre Senjer Immobilien über die Privatisierung des früheren Gastronomiebetriebs Velebit Senj erworben hatte. 2018 wurde gegen Coning ein Insolvenzverfahren eröffnet. Im Dezember 2020 meldete dieselbe Zeitung, das Motel sei bei der ersten elektronischen Versteigerung für 1,6 Millionen Kuna verkauft worden, etwa 210 000 Euro, und zwar an die Zagreber Firma Ergasia. Die neuen Eigentümer kündigten ein Hotel mit bis zu 200 Betten für Radfahrer, Wanderer und Naturgäste an. Als Zeitplan nannten sie damals ein Gutachten bis Februar 2021 und eine mögliche Fertigstellung ab Ende 2021 oder später. Wie es heute aussieht, hat dieser Führer nicht geprüft. Sie sehen vielleicht eine Ruine, ein Baugerüst oder schon etwas ganz anderes. Entscheiden Sie vor Ort nach dem, was Sie tatsächlich sehen."
  ],
  [
   "Eine ältere Schicht unter dem Motel",
   "Unter und neben dem Motel liegt eine Schicht, die man nicht sieht. In einem Aufsatz in der Zeitschrift Senjski zbornik werden Reste einer österreichisch-ungarischen Schutzstellung beschrieben, die um das Jahr 1916 unter dem Motelgelände angelegt wurde. Das passt zu dem, was man aus Senj kennt: Dort wurde 1916 ebenfalls ein österreichisch-ungarischer Bunker über dem Hafen gebaut, der heute wiederentdeckt und restauriert wird. Der Pass wurde im Ersten Weltkrieg also ebenfalls gesichert. Ob und wie viel davon heute sichtbar ist, ist unklar. Gehen Sie bitte nicht auf die Suche danach. Verlassene Gebäude und Stellungen sind gefährlich: Böden können einbrechen, Schächte sind verdeckt, und in Gegenden mit Kriegsgeschichte gilt grundsätzlich, die Wege nicht zu verlassen."
  ]
 ]
},
{
 "id": "utvrdavratnik",
 "name": "Utvrda Vratnik (Bunker und Schlacht 1945)",
 "label": "Optional · Kriegsgeschichte an der Passhöhe",
 "tour": "t1",
 "required": false,
 "min": 30,
 "lat": 44.98,
 "lon": 14.99,
 "coordsNote": "Ungefähre Koordinate der Passhöhe Vratnik; die einzelnen Bunkerreste sind in den genutzten Quellen nicht mit genauen Koordinaten belegt, deshalb keine Zielführung ins Gelände",
 "nav": "Vratnik, Senj, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "v3",
  "v4",
  "v5",
  "v6"
 ],
 "intro": "Die Passhöhe des Vratnik war über Senj der entscheidende Riegel zwischen Küste und Hinterland. Die Reste von Bunkern und Stellungen stammen vor allem aus dem Zweiten Weltkrieg, zum Teil mit älteren Schichten. Dieser Stopp ist freiwillig und für den Blick von der Straße gedacht.",
 "history": [
  "Der Pass war über Jahrhunderte der Weg von Senj ins Landesinnere. Im späten 18. Jahrhundert wurde dort die Josephina-Straße von Senj Richtung Karlovac angelegt, benannt nach Kaiser Joseph II.; Schutzmauern gegen Schnee werden in der Literatur mit General Vukasović verbunden.",
  "Nach einem Aufsatz in Senjski zbornik errichteten italienische Truppen ab April 1941 am Pass Bunker und Drahtsperren. Vom 8. September 1943 bis zum 20. Januar 1944 hielten Partisanen den Pass; danach lag er im Bereich der deutsch-kroatischen 392. Division. Gefallene sollen unter dem westlichen Bunker bestattet worden sein, die Stelle wurde 1992 asphaltiert.",
  "Am 9. April 1945 gab es einen Kampf um den Vratnik: Nach der Darstellung von Levičnik begann um sieben Uhr Artilleriefeuer, die deutsche 392. Division unter General Johann Mickl verteidigte, die 12. Brigade der 26. Division der Partisanen griff an. Gegen elf Uhr war der Pass genommen, gegen achtzehn Uhr wurde Senj betreten.",
  "Im Heimatkrieg der Neunzigerjahre wird der Vratnik ebenfalls unter den Einsätzen der Spezialpolizei-Einheit Ajkule aus Breze genannt."
 ],
 "sights": [
  {
   "name": "Bunkerreste an der Passhöhe (nur von außen)",
   "text": "Im Umfeld der Passhöhe liegen Reste von Bunkern und Stellungen. Sie sind nicht als gepflegter Besucherort eingerichtet; die Lage einzelner Reste ist in den genutzten Quellen nicht genau belegt.",
   "look": "Nur sehen, was von der Straße oder einer erlaubten Haltebucht sichtbar ist. Keine Bunker betreten, nicht ins Gelände abseits der Wege gehen.",
   "nav": "Vratnik, Senj, Croatia",
   "audioText": "Hier an der Passhöhe haben mehrere Zeiten ihre Spuren hinterlassen. Nach dem Historiker, der im Senjer Jahrbuch über den Vratnik schreibt, bauten italienische Truppen ab April 1941 Bunker und Drahtsperren an den Pass. Später wechselte die Kontrolle mehrfach. Die Betonreste, die Sie sehen können, sind nicht eingerichtet wie ein Museum. Es gibt keine geprüften Wege und keine Absicherung. Deshalb gilt hier eine klare Regel: Bleiben Sie auf der Straße, betreten Sie keine Bunker und gehen Sie nicht abseits der Wege. Bunker können einstürzen, Schächte sind verdeckt, und in Gegenden mit Kriegsgeschichte kann es Altlasten geben. Sehen Sie sich an, wie die Anlagen auf die Straße ausgerichtet sind. Wer den Pass kontrollierte, kontrollierte den Zugang von und nach Senj. Mehr müssen Sie nicht entdecken. Der Ort erklärt sich über die Lage."
  },
  {
   "name": "Gedenken und Blick Richtung Senj",
   "text": "Die Schlacht von 1945 und frühere Kämpfe machen den Pass zu einem Ort des Gedenkens. Ein respektvoller Halt reicht.",
   "look": "Kurz stehen bleiben, den Verlauf der Straße Richtung Senj ansehen und weiterfahren. Keine Grabstellen oder Gedenkorte betreten, ohne dass klar ist, dass es erlaubt ist.",
   "nav": "Vratnik, Senj, Croatia",
   "audioText": "Ein letzter Gedanke an diesem Ort. Der Vratnik ist auch ein Ort, an dem Menschen gestorben sind. Nach dem Aufsatz im Senjer Jahrbuch sollen Gefallene unter dem westlichen Bunker bestattet worden sein; die Stelle wurde 1992 asphaltiert. Das sagt etwas darüber, wie sehr sich die Landschaft über die Jahrzehnte verändert hat. Am neunten April 1945 kam es hier zu einem Kampf. Nach der Darstellung einer Quelle war der Pass gegen elf Uhr genommen, und am Abend wurde Senj erreicht. In den Neunzigerjahren wird der Pass erneut als Einsatzraum genannt. Sie müssen nichts davon bewerten. Es genügt, den Ort mit Respekt zu betrachten und zu wissen, warum er wichtig war. Fahren Sie jetzt vorsichtig weiter, und denken Sie an den Rückweg über die kurvige Passstraße."
  }
 ],
 "stories": [
  "Die deutsche 392. Division wird in der Literatur als kroatische Legionsdivision der Wehrmacht beschrieben. Die Quellen verwenden dafür unterschiedliche Bezeichnungen, deshalb nennt der Führer hier nur die Nummer."
 ],
 "audio": [
  [
   "Der Pass als Schlüssel zu Senj",
   "Der Vratnik ist ein Pass, aber vor allem ein Riegel. Wer von der Küste bei Senj ins Landesinnere wollte, musste hier hinauf. Deshalb wurde die Straße über den Pass im späten achtzehnten Jahrhundert als Josephina ausgebaut, benannt nach Kaiser Joseph dem Zweiten, und deshalb war der Pass in Kriegszeiten immer wieder umkämpft. Auch das Wetter zählt zur Geschichte: Schnee und Wind machten die Strecke im Winter schwierig. In der Literatur werden Schutzmauern gegen Schnee mit General Vukasović verbunden. Wer die Landschaft von dieser Höhe aus betrachtet, versteht, warum Verteidiger hier Bunker und Sperren gebaut haben. Der Stopp ist freiwillig. Bleiben Sie auf der Straße und sehen Sie die Reste nur von außen an."
  ],
  [
   "Bunker, Besatzung und Partisanen 1941 bis 1944",
   "Nach einem Aufsatz im Senjer Jahrbuch bauten italienische Truppen ab April 1941 am Pass Bunker und legten Drahtsperren an. Im September 1943 änderte sich die Lage. Vom achten September 1943 bis zum zwanzigsten Januar 1944 hielten Partisanen den Pass. Danach lag er im Bereich der deutsch-kroatischen dreihundertzweiundneunzigsten Division. Der Aufsatz nennt auch Bestattungen unter dem westlichen Bunker. Die Stelle wurde 1992 asphaltiert. Das ist eine ruhige, aber wichtige Information: Hinter der Landschaft stehen Menschen, die hier gekämpft haben und gestorben sind. Behandeln Sie den Ort respektvoll. Gehen Sie nicht in die Anlagen und nicht abseits der Straße."
  ],
  [
   "Die Schlacht um den Vratnik am 9. April 1945",
   "Am neunten April 1945 begann um sieben Uhr morgens Artilleriefeuer auf den Pass. Nach der Darstellung von Levičnik verteidigte die deutsche dreihundertzweiundneunzigste Division unter General Johann Mickl, die zwölfte Brigade der sechsundzwanzigsten Division der Partisanen griff an. Gegen elf Uhr war der Vratnik genommen, und gegen achtzehn Uhr zogen die Partisanen in Senj ein. Der Pass war damit das Tor, das über Senj entschied. Auch im Heimatkrieg der Neunzigerjahre wird der Vratnik genannt: Die Spezialpolizei-Einheit Ajkule aus Breze zählt ihn zu ihren Einsatzorten. Wer heute hier steht, sieht eine unspektakuläre Passhöhe. Die Ereignisse dieser Quellen sind sehr einseitig dokumentiert, und manche Einzelheiten sind unsicher. Nehmen Sie sie als Hinweise, nicht als vollständige Geschichte."
  ]
 ]
},
{
 "id": "noviankunft",
 "name": "1 · Ankommen: Lage und Anfänge",
 "label": "Station 1 · Überblick",
 "tour": "t4",
 "required": true,
 "min": 15,
 "lat": 45.1285,
 "lon": 14.888,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Novi Vinodolski centar, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n2"
 ],
 "intro": "Novi Vinodolski liegt an der Küste des Vinodol zwischen Crikvenica und Senj. Die Tour führt Sie in zwölf Stationen durch rund 2000 Jahre Stadtgeschichte, mit Schwerpunkt auf den achtziger Jahren, dem Krieg und der Zeit danach.",
 "history": [
  "Nach den Angaben der Stadt gibt es steinzeitliche und bronzezeitliche Funde in der Höhle Vlaška peć bei Kozica. Später errichteten Liburner und Japoden einen Wehrbau auf dem Hügel Veli Osap.",
  "In römischer Zeit entstand die Festung Lopar bei den Quellen in der Bucht von Lišanj, gegenüber dem Inselchen Školjić. Reste davon liegen im heutigen Park Ivan Mažuranić.",
  "Im frühen dreizehnten Jahrhundert zogen die Herren von Krk, später Frankopanen genannt, auf das Festland und bauten Burg und befestigte Stadt oberhalb der Mündung der Ričina."
 ],
 "sights": [
  {
   "name": "Orientierung am Startpunkt",
   "text": "Sie starten im Stadtzentrum. Behalten Sie die Himmelsrichtungen im Blick: Altstadt und Burg liegen oberhalb des Hafens, der Strand und das Hotel Lišanj weiter östlich.",
   "look": "Die ganze Tour ist zu Fuß machbar. Nehmen Sie Wasser mit, tragen Sie feste Schuhe, und planen Sie für die Insel zusätzliche Zeit ein.",
   "nav": "Novi Vinodolski centar, Croatia",
   "audioText": "Stellen Sie sich jetzt hin und drehen Sie sich einmal um die eigene Achse. Dort, wo Sie stehen, liegt der Kern einer Stadt, die über Jahrhunderte zwischen Gebirge und Meer ihren Platz suchte. Hinter der Altstadt steigt das Land an, vor Ihnen liegt die Bucht. Merken Sie sich diese Linie: oben die Burg, unten der Hafen, dazwischen die Altstadt. Daran lässt sich fast die ganze Geschichte ablesen. Die Burg stand für Macht und Recht, der Hafen für Fischfang, Handel und später Urlaub. Und im Osten, in der Bucht von Lišanj, folgen die Hotels, der Strand und das Inselchen, das heute wie ein Symbol der Stadt wirkt."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Die Stadt zwischen Gebirge und Meer",
   "Novi Vinodolski liegt im Vinodol, einem schmalen Tal zwischen Gebirge und Adria. Die Straße an der Küste und das Hinterland haben die Stadt über Jahrhunderte geprägt. Funde in der Höhle Vlaška peć bei Kozica reichen nach den Angaben der Stadt bis in die Jungsteinzeit und Bronzezeit zurück. Später errichteten Liburner und Japoden einen Wehrbau auf dem Hügel Veli Osap. In römischer Zeit entstand die Festung Lopar bei den Quellen in der Bucht von Lišanj, gegenüber dem Inselchen Školjić. Ihre Reste liegen heute im Park Ivan Mažuranić. Nach dem Ende der Römer ließen sich dort Slawen und frühe Kroaten nieder, ohne dass die Quellen ein genaues Datum nennen. Im frühen dreizehnten Jahrhundert zogen die Herren von Krk, später Frankopanen genannt, von der Insel auf das Festland. Sie erhielten durch eine königliche Urkunde Modruš und das Vinodol. Oberhalb der Mündung der Ričina bauten sie eine Burg und befestigten die Stadt. Mit diesem Schritt beginnt die Geschichte, die Sie auf dieser Tour Station für Station durchwandern, von der Burg über die Kirchen bis zum Strand."
  ]
 ]
},
{
 "id": "novikastel",
 "name": "2 · Kaštel und das Vinodoler Gesetzbuch",
 "label": "Station 2 · Mittelalter",
 "tour": "t4",
 "required": true,
 "min": 30,
 "lat": 45.1283,
 "lon": 14.8885,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Kaštel Frankopan, Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n2"
 ],
 "intro": "Der Kaštel ist das Herz der Altstadt. Hier wurde 1288 das Vinodoler Gesetzbuch aufgeschrieben, in kroatischer Sprache und glagolitischer Schrift.",
 "history": [
  "Die Burg stammt aus dem 13. Jahrhundert, aus der Zeit der Herren von Krk. Osmanische Truppen zerstörten und verbrannten die befestigte Stadt 1527 und 1530.",
  "Am 29. August 1615 griffen Venezianer die Stadt an und zerstörten nach den Angaben der Stadt den Hauptturm. 1761 wurden zwei Drittel der Burg abgerissen, um Unterhalt zu sparen.",
  "Das Stadttor Vela vrata und die anschließende Mauer verschwanden 1875, der Rundturm 1892. Die letzte große Renovierung fand 1922 und 1923 statt und gab der Burg ihre heutige Form."
 ],
 "sights": [
  {
   "name": "Der Kaštel von außen und innen",
   "text": "Von der alten Burg sind vor allem der Turm Turnac und ein gotisches Zwillingsfenster aus dem 15. Jahrhundert an der Hoffassade erhalten. Heute sitzen im Gebäude Stadtmuseum mit Galerie, Lesehalle mit Bibliothek und die Stadtverwaltung.",
   "look": "Gehen Sie in den Hof, wenn er offen ist, und suchen Sie das gotische Fenster. Öffnungszeiten von Museum und Galerie vor Ort prüfen.",
   "nav": "Kaštel Frankopan, Novi Vinodolski, Croatia",
   "audioText": "Sie stehen vor dem Kaštel. Was Sie sehen, ist nicht mehr die mittelalterliche Burg, sondern das Ergebnis vieler Zerstörungen und Umbauten. Ursprünglich war sie größer. 1761 wurden zwei Drittel abgetragen, um Unterhalt zu sparen. Die heutige Form stammt aus den Jahren 1922 und 1923. Suchen Sie am Hof das gotische Zwillingsfenster aus dem fünfzehnten Jahrhundert. Es gehört zu den wenigen Bauteilen, die noch aus der Zeit der Frankopanen stammen, zusammen mit dem Turm Turnac. Überlegen Sie, was hier alles geschehen ist: Recht gesprochen, Angriffe abgewehrt, Burg geplündert. Und heute arbeiten dort Bürgermeister und Verwaltung, und es gibt ein Museum, eine Galerie und eine Bibliothek."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Das Vinodoler Gesetzbuch von 1288",
   "Am sechsten Januar 1288 wurde im Kaštel von Novi das Vinodoler Gesetzbuch niedergeschrieben. Es regelt das Zusammenleben im Vinodol: Rechte und Pflichten der Bewohner, Abgaben, Strafen und das Verhältnis zu den Herren von Krk. Es gilt als ältestes Rechtsdenkmal in kroatischer Sprache und glagolitischer Schrift. Das ist für die Kroaten ein Stück Nationalgeschichte, aber auch für Außenstehende ein seltener Einblick in das Leben im Mittelalter. Der Text zeigt, wie Dörfer organisiert waren und wie Konflikte geregelt wurden. Der Kaštel war damit nicht nur Befestigung, sondern auch der Ort, an dem dieses Recht aufgeschrieben wurde. Im neunzehnten Jahrhundert gab der Sprachforscher Antun Mažuranić, ein gebürtiger Novljaner, eine kritische Ausgabe des Gesetzbuchs heraus. Mehr zu ihm hören Sie bei der vierten Station."
  ],
  [
   "Der Kaštel im Wandel der Zeit",
   "Der Kaštel hat viel erlebt. Osmanische Truppen zerstörten und verbrannten die befestigte Stadt 1527 und 1530. Am neunundzwanzigsten August 1615 griffen Venezianer Novi an. Nach den Angaben der Stadt zerstörten sie den Hauptturm und setzten die Stadt in Brand. Nach der Festnahme von Fran Krsto Frankapan im Jahr 1670 wurde die Burg geplündert. 1761 wurden zwei Drittel der Burg abgerissen, um Unterhalt zu sparen. 1875 verschwand das Stadttor Vela vrata mit der anschließenden Mauer, und 1892 wurde der Rundturm abgebrochen. Die letzte große Renovierung fand 1922 und 1923 statt. Sie gab dem Kaštel die Form, die Sie heute sehen. In den achtziger Jahren, nach der Stadtchronik um das Jahr 1988 zum siebenhundertjährigen Jubiläum des Gesetzbuchs, wurden Kaštel und Platz restauriert. Heute sitzen in der Burg ein Museum mit Galerie, die Lesehalle mit Bibliothek und die Stadtverwaltung."
  ]
 ]
},
{
 "id": "novikirche",
 "name": "3 · Kirche und Glockenturm",
 "label": "Station 3 · Kirchen",
 "tour": "t4",
 "required": true,
 "min": 30,
 "lat": 45.1281,
 "lon": 14.8892,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Crkva sv. Filipa i Jakova, Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n3",
  "n7",
  "n13"
 ],
 "intro": "Die Pfarrkirche Sv. Filip i Jakov war lange Bischofskirche. Nebenan steht die kleine gotische Kirche Sv. Trojstvo mit einer kleinen Sammlung seltener Handschriften.",
 "history": [
  "Nach dem Tourismusverband wurde 1551 eine Votivkirche für die Heiligen Fabian und Sebastian errichtet; an der Westwand der heutigen Basilika steht die Jahreszahl 1520, vermutlich ein Umbau oder eine Erweiterung. Die Datierung ist uneinheitlich.",
  "Bischof Kristofor Dubrovčanin, genannt Petančić, starb 1499 und ist hier begraben. Der Bischofssitz von Modruš und Krbava war von 1493 bis 1969 in Novi.",
  "Der freistehende Glockenturm wurde zwischen 1909 und 1911 gebaut und ist 36 Meter hoch. Die kleine Kirche Sv. Trojstvo ist gotisch und hat Fresken aus der ersten Hälfte des 15. Jahrhunderts."
 ],
 "sights": [
  {
   "name": "Kirche, Turm und Dreifaltigkeitskirche",
   "text": "Der Glockenturm von 36 Metern ist das Wahrzeichen der Stadt. Im Inneren der Kirche liegt das Grab von Bischof Petančić und steht eine gotische Holzmadonna aus dem 15. Jahrhundert.",
   "look": "Respektieren Sie Gottesdienste und Kleiderordnung. Öffnungszeiten der Kirchen und der Sammlung vor Ort prüfen.",
   "nav": "Crkva sv. Filipa i Jakova, Novi Vinodolski, Croatia",
   "audioText": "Sie stehen vor der Pfarrkirche Sv. Filip i Jakov und ihrem Glockenturm. Der Turm ist sechsunddreißig Meter hoch und wurde zwischen 1909 und 1911 gebaut. Davor gab es nur einen Dachreiter. Im Inneren liegt das Grab des Bischofs Kristofor Dubrovčanin, den man Petančić nennt. Er starb 1499. Dazu gehört eine gotische Holzmadonna aus dem fünfzehnten Jahrhundert. Die Chorstühle stammen aus der zweiten Hälfte des siebzehnten Jahrhunderts, die Altäre aus dem neunzehnten Jahrhundert. Zur Datierung der Kirche gibt es unterschiedliche Angaben: eine Votivkirche für die Heiligen Fabian und Sebastian von 1551, dazu die Jahreszahl 1520 an der Westwand. Nehmen Sie das als Hinweis darauf, dass die Kirche mehrfach umgebaut wurde."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Die Bischofskirche von Novi",
   "Dass diese Kirche heute so bedeutend wirkt, hat mit einer Flucht zu tun. 1493 kam der Bischof von Modruš und Krbava, Kristofor Dubrovčanin, den man Petančić nennt, auf der Flucht vor den Osmanen nach Novi. Der Bischofssitz blieb bis 1969 in der Stadt. Petančić starb 1499 und wurde in der Kirche beigesetzt. Die heutige Kirche ist eine dreischiffige Basilika. Zur Datierung gibt es unterschiedliche Angaben: eine Votivkirche für die Heiligen Fabian und Sebastian von 1551, dazu die Jahreszahl 1520 an der Westwand, die vermutlich einen Umbau markiert. Zur Ausstattung gehören eine gotische Holzmadonna aus dem fünfzehnten Jahrhundert, Chorstühle aus der zweiten Hälfte des siebzehnten Jahrhunderts und Altäre aus dem neunzehnten Jahrhundert. Der freistehende Glockenturm ist sechsunddreißig Meter hoch und wurde zwischen 1909 und 1911 errichtet, der ältere Dachreiter wurde dafür abgerissen."
  ],
  [
   "Sv. Trojstvo und die alten Handschriften",
   "Ganz in der Nähe steht die kleine Kirche der Heiligen Dreifaltigkeit, Sv. Trojstvo. Sie ist gotisch, hat ein einziges Schiff mit rechteckiger Apsis, ein spitzes Steingewölbe und Fresken aus der ersten Hälfte des fünfzehnten Jahrhunderts. In einer kleinen Sammlung werden unter anderem ein Brevier von 1459, ein Messbuch von 1474, ein zweites Brevier von 1494 und ein silbernes Reliquiar der Heiligen Ursula gezeigt. Das sind Zeugnisse der glagolitischen Buchkultur in dieser Gegend. Nach der Stadtchronik wurde die Kirche Mitte der achtziger Jahre renoviert. Wann Sie sie besichtigen können, prüfen Sie am besten vor Ort, denn kleine Kirchen und Sammlungen sind nicht immer geöffnet."
  ]
 ]
},
{
 "id": "novialtstadt",
 "name": "4 · Altstadt, Park und Mažuranić-Haus",
 "label": "Station 4 · 19. Jahrhundert",
 "tour": "t4",
 "required": true,
 "min": 35,
 "lat": 45.1279,
 "lon": 14.8898,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Park Ivana Mažuranića, Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n2",
  "n4"
 ],
 "intro": "Die Altstadt ist durch das 19. Jahrhundert geprägt: Schule, Lesehalle, Straßen und die berühmten Brüder Mažuranić. Der Park Ivan Mažuranić birgt zudem Reste der römischen Festung Lopar.",
 "history": [
  "Der Park Ivan Mažuranić entstand Anfang 1904 und enthält die Reste der antiken Festung Lopar.",
  "Ivan Mažuranić (1814 bis 1890) wurde in Novi geboren, war Dichter und Jurist und von 1873 bis 1880 Ban von Kroatien, als erster Nichtadeliger in diesem Amt. Antun Mažuranić (1805 bis 1888) war Sprachforscher. Matija Mažuranić (1817 bis 1881) war Unternehmer und Bauherr und ab 1856 Bürgermeister von Novi.",
  "Das große Mažuranić-Haus in der Antun-Mažuranić-Straße vollendete Matija 1864. Es diente ab 1921 als Schule, ab 1945 als Schülerwohnheim und später als Kinderheim bis zur Auflösung 2016. Heute finden im Hof Theateraufführungen und Freiluftkino statt."
 ],
 "sights": [
  {
   "name": "Park Ivan Mažuranić und das Haus der Brüder",
   "text": "Im Park finden Sie Reste der römischen Festung Lopar. Das Haus der Brüder Mažuranić steht in der Antun-Mažuranić-Straße; sein Hof wird für Theater und Freiluftkino genutzt.",
   "look": "Das Haus ist ein Gebäude mit wechselnder Nutzung; was geöffnet ist, sehen Sie vor Ort. Öffentliche Wege nicht verlassen.",
   "nav": "Park Ivana Mažuranića, Novi Vinodolski, Croatia",
   "audioText": "Sie sind im Bereich von Park und Altstadt. Der Park Ivan Mažuranić entstand Anfang 1904. Er enthält die Reste der antiken Festung Lopar, die in römischer Zeit in der Bucht von Lišanj gebaut wurde. Machen Sie sich klar: Im Park liegt eine Schicht, die älter ist als die Stadt, wie wir sie heute kennen. Wenn Sie durch die Straße gehen, die nach Antun Mažuranić benannt ist, kommen Sie am großen Haus der Brüder Mažuranić vorbei. Matija Mažuranić vollendete es 1864. Es war später Schule, dann Schülerwohnheim und bis 2016 ein Kinderheim. Heute finden im Hof Theater und Freiluftkino statt."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Die Brüder Mažuranić",
   "Novi Vinodolski hat im neunzehnten Jahrhundert Menschen hervorgebracht, die weit über die Stadt hinaus wirkten. Antun Mažuranić wurde am dreizehnten Juni 1805 in Novi geboren. Er war Sprachforscher und Lexikograf, half bei der Gründung der Matica Ilirska und gab eine kritische Ausgabe des Vinodoler Gesetzbuchs heraus. Ivan Mažuranić, geboren 1814, war Dichter, Jurist und von 1873 bis 1880 Ban von Kroatien, als erster Nichtadeliger in diesem Amt. Sein Epos über den Tod von Smail-aga Čengić erschien 1846. Matija Mažuranić, geboren 1817, war Unternehmer, Bauherr und Reiseschriftsteller. Er war ab 1856 Bürgermeister von Novi und baute die Straße am Meer von Lukavica aus. Sein größtes Haus in der Stadt vollendete er 1864. Weitere Brüder waren Petar Luka und Josip. Nach den Angaben des Tourismusverbands steht das Geburtshaus der Brüder in der Antun-Mažuranić-Straße."
  ],
  [
   "Der Ausbau der Stadt im neunzehnten Jahrhundert",
   "Im neunzehnten Jahrhundert veränderte sich Novi stark. 1845 öffnete eine öffentliche Lesehalle. 1861 wurde die Straße am Meer von Lukavica aus gebaut, 1863 begann der Bau der Mole Vela riva. 1873 bis 1874 entstand die Rudolfina-Straße nach Ogulin. 1875 zog das Bezirksgericht von Crikvenica nach Novi, und die Stadtmauer wurde abgerissen. 1884 bekam die Stadt ihre erste Wasserleitung von der Quelle Ivanj, 1886 wurde Novi Sitz des Bezirks. Und 1878 baute die Familie Mrzljak das erste hölzerne Badehaus auf Pfählen im Hafen. Dieses Badehaus gilt nach den Angaben der Stadt als Beginn des Tourismus in Novi. Das heißt: Die Stadt wuchs zuerst als Verwaltungs- und Handelsort, und erst dann kamen die Gäste."
  ]
 ]
},
{
 "id": "novihafen",
 "name": "5 · Hafen und Mole Vela riva",
 "label": "Station 5 · Hafen",
 "tour": "t4",
 "required": true,
 "min": 25,
 "lat": 45.1272,
 "lon": 14.8878,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Vela riva, Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n3",
  "n9"
 ],
 "intro": "Der Hafen war Arbeitsplatz, Anlegestelle und später Badebucht. Hier begann auch der Tourismus mit dem ersten Badehaus auf Pfählen.",
 "history": [
  "1863 begann der Bau der Mole Vela riva. 1878 baute die Familie Mrzljak ein hölzernes Badehaus auf Pfählen im Hafen. 1886 baute die Gemeinde ein öffentliches Badehaus im Hafen, 1889 wurde es in die Bucht von Lišanj versetzt.",
  "Das Pauliner-Kloster oberhalb der Stadt hatte laut Tourismusverband einen eigenen Hafen, den Fratarski porat.",
  "Nach einem Bericht im Novi list von 2018 wurden in den Jahren davor zwei Yachthäfen eröffnet: Novi mit fünf Ankern und Mitan."
 ],
 "sights": [
  {
   "name": "Mole, Hafenbecken und Blick auf die Insel",
   "text": "Von der Mole sehen Sie die Bucht und das Inselchen San Marino. Der Hafen war und ist Kai für Fischer, Boote und Ausflugsschiffe.",
   "look": "Beachten Sie Boots- und Fahrzeugverkehr. Gehen Sie nicht auf Anlagen, die abgesperrt sind.",
   "nav": "Vela riva, Novi Vinodolski, Croatia",
   "audioText": "Sie stehen am Hafen. Seit der Mole Vela riva, deren Bau 1863 begann, war dies das Tor zum Meer. Fischer, Handelsboote, später auch Badegäste und Ausflugsschiffe legten hier an. 1878 baute die Familie Mrzljak ein hölzernes Badehaus auf Pfählen im Hafenbecken. Nach den Angaben der Stadt war das der Anfang des Tourismus in Novi. Das Badehaus der Gemeinde von 1886 wurde 1889 in die Bucht von Lišanj versetzt, wo bald darauf auch die ersten Hotels entstanden. Wenn Sie nach Osten blicken, sehen Sie schon das Inselchen. Darüber sprechen wir an der nächsten Station."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Hafen, Badehaus und die ersten Gäste",
   "Der Hafen von Novi war lange nur Arbeitsplatz. Fischer legten hier an, Boote brachten Waren, im Mittelalter gab es zudem den Pauliner-Hafen. Mit dem Bau der Mole Vela riva, die 1863 begonnen wurde, bekam die Stadt eine feste Anlegestelle. Dann kam eine neue Idee: 1878 baute die Familie Mrzljak ein hölzernes Badehaus auf Pfählen in den Hafen. Es war ein Ort zum Baden, noch ohne Hotelinfrastruktur, und gilt nach der Stadtgeschichte als Beginn des Tourismus in Novi. 1886 baute die Gemeinde ein öffentliches Badehaus, das 1889 in die Bucht von Lišanj versetzt wurde. Dort entstanden bald die ersten Hotels. Der Hafen blieb Arbeitsort, die Badegäste zogen weiter. Heute gibt es in Novi laut einem Bericht von 2018 zwei Yachthäfen, Novi mit fünf Ankern und Mitan."
  ]
 ]
},
{
 "id": "noviinsel",
 "name": "6 · Das Inselchen San Marino",
 "label": "Station 6 · Insel",
 "tour": "t4",
 "required": true,
 "min": 45,
 "lat": 45.1262,
 "lon": 14.8925,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Otočić San Marino, Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n3",
  "n5",
  "n6",
  "n1",
  "n7"
 ],
 "intro": "Das Inselchen liegt rund 200 Meter vor der Küste und trägt eine kleine Steinkirche. Offizielle Quellen nennen es San Marino oder Sveti Marin, das Inselchen heißt in der Stadtchronik zudem Školjić.",
 "history": [
  "Die Insel liegt nach dem Tourismusverband 205 Meter vor der östlichen Küste. Die Kirche des heiligen Marin stammt in ihrer heutigen Form aus dem 17. oder 18. Jahrhundert und steht auf älteren Fundamenten. Der Ursprung gilt als gotisch.",
  "Eine Marmorstele aus dem 3. oder 4. Jahrhundert mit der Inschrift zu Ehren der Kaiserin Helena fand sich in den Fundamenten. Sie liegt heute im Archäologischen Museum Zagreb.",
  "Die Kirche wurde 1818 restauriert. Spätere Instandsetzungen sind in den genutzten Quellen nicht belegt."
 ],
 "sights": [
  {
   "name": "Kirche, Thunfischturm und Windrose",
   "text": "Auf dem Inselchen stehen die Steinkirche, ein früherer Ausguck für den Thunfischfang und acht Bänke, die nach den lokalen Winden benannt sind. Die Insel wird auch für Trauungen und Feiern mit bis zu 150 Gästen angeboten.",
   "look": "Nur kleine Boote können anlegen; Zugang und Preise vor Ort oder beim Tourismusverband erfragen. Die Kirche nur betreten, wenn sie offen ist.",
   "nav": "Otočić San Marino, Novi Vinodolski, Croatia",
   "audioText": "Sie stehen vor dem Inselchen San Marino. Es liegt etwa zweihundert Meter vor der Küste und ist an der breitesten Stelle rund hundert Meter breit. Auf der Insel steht die kleine Kirche des heiligen Marin, mit Steingewölbe, schlichtem Eingang und einem kleinen Glockengiebel. Ihre heutige Form stammt aus dem siebzehnten oder achtzehnten Jahrhundert. Sie steht auf älteren Fundamenten, in denen man eine Marmorstele aus dem dritten oder vierten Jahrhundert fand, mit einer Inschrift zu Ehren der Kaiserin Helena. Die Stele liegt heute im Archäologischen Museum in Zagreb. Außerdem gab es auf der Insel einen Ausguck für den Thunfischfang, die Tunera, und heute stehen dort acht Bänke, die nach den lokalen Winden benannt sind."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Die Insel: Name, Kirche und Stele",
   "Der Name des Inselchens ist nicht einheitlich. Offiziell heißt es San Marino oder Sveti Marin. Das Inselchen wird in der Stadtchronik auch Školjić genannt. Eine Quelle erwähnt eine Legende, nach der es eigentlich Sveti Marina heißen müsse, weil sich dort einmal eine Frau unter Priestern versteckt habe. Der Tourismusverband nennt als Patron den heiligen Marin, in Klammern Marina. Die Kirche hat gotischen Ursprung. Die Verehrung des heiligen Marin verbreitete sich nach den Angaben des Tourismusverbands unter venezianischem Einfluss am Ende des dreizehnten und im vierzehnten Jahrhundert. Die heutige Kirche entstand im siebzehnten oder achtzehnten Jahrhundert auf älteren Fundamenten. In diesen Fundamenten fand man eine Marmorstele aus dem dritten oder vierten Jahrhundert mit einer Inschrift zu Ehren der Kaiserin Helena. Sie liegt heute im Archäologischen Museum Zagreb. Merken Sie sich diesen Namenswirrwarr: Er zeigt, wie viele Schichten dieses kleine Stück Fels hat."
  ],
  [
   "Thunfischfang und Fischerhütte",
   "Die Insel war lange Teil des Alltags der Fischer. Nach der Stadtchronik gab es hier eine Thunfischfangstation, die Tunera, die ab 1663 betrieben wurde und bis zum Zweiten Weltkrieg bestand. Der Ausguck, von dem aus die Thunfischschwärme beobachtet wurden, steht noch. Um 1970 wurde auf der Insel nach der Chronik eine Fischerhütte eingerichtet, die später als Ribarska koliba bekannt wurde. Auch ein Tourismusportal betont, dass die Insel für die Fischer wichtig war, bevor sie zum Ausflugsziel wurde."
  ],
  [
   "Die Insel heute und die offene Frage der Renovierung",
   "Heute ist die Insel ein beliebtes Ausflugsziel. 2012 wurden nach der Stadtchronik acht Steinbänke in Form einer Windrose angelegt, jede ist nach einem lokalen Wind benannt. Es gibt Wege, einen Anleger für kleine Boote, und das Inselchen wird als Ort für Trauungen und Feiern mit bis zu 150 Gästen angeboten. Besucher legen an der Kirche Blumen, Fotos und Wünsche nieder. Zur Frage, wann die Kirche zuletzt renoviert wurde, ist die Lage knapp. Belegt ist eine Restaurierung im Jahr 1818. Spätere Instandsetzungen finden sich in den genutzten Quellen nicht. Für eine verlässliche Antwort müsste man das Pfarramt von Novi oder die Denkmalschutzbehörde in Rijeka fragen. Ich möchte daher nichts erfinden, was ich nicht belegen kann."
  ]
 ]
},
{
 "id": "novilisanj",
 "name": "7 · Hotel Lišanj",
 "label": "Station 7 · Hotel am Strand",
 "tour": "t4",
 "required": true,
 "min": 40,
 "lat": 45.1268,
 "lon": 14.8915,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Hotel Lišanj, Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n7",
  "n9",
  "n12"
 ],
 "intro": "Das Hotel Lišanj ist das Gesicht des alten Tourismus in Novi. Es wurde 1894 eröffnet und in den achtziger Jahren stark ausgebaut.",
 "history": [
  "Nach den Angaben der Stadt öffnete das Hotel 1894 mit acht Zimmern und einem Gesellschaftsraum, gebaut von der Familie Potočnjak. Die Erweiterung folgte 1906.",
  "Nach dem Zweiten Weltkrieg diente das Haus zunächst als Erholungsheim, dann als Hotel der örtlichen Gastronomiefirma Lišanj. Die Dependance Horizont folgte 1964/65.",
  "1983 wurde das Hotel erweitert, unter anderem mit Kongresssaal und Pools. 1991 bis 1996 lebten dort Flüchtlinge. 2018 öffnete es als Vier-Sterne-Hotel nach einer Renovierung."
 ],
 "sights": [
  {
   "name": "Das Hotel und seine Anbauten",
   "text": "Das heutige Hotel Lišanj ist ein Vier-Sterne-Familienhotel am Strand. Es steht in einer Bucht mit Promenade und Blick auf das Inselchen San Marino.",
   "look": "Betreten Sie nur den öffentlichen Bereich der Promenade. Hotelbereiche sind nur für Gäste.",
   "nav": "Hotel Lišanj, Novi Vinodolski, Croatia",
   "audioText": "Sie stehen vor dem Hotel Lišanj. Es wurde 1894 mit acht Zimmern und einem Gesellschaftsraum eröffnet, gebaut von der Familie Potočnjak. Seitdem wurde es vielfach erweitert. Betrachten Sie das Gebäude: Es ist gewachsen, Teil für Teil, und trägt Schichten aus mehreren Jahrzehnten. In den achtziger Jahren kamen Kongresssaal und Pools dazu. Nach dem Krieg wurde es 2018 nach einer Renovierung als Vier-Sterne-Hotel wiedereröffnet. Von hier aus sehen Sie das Inselchen, und vor dem Hotel liegt der Strand, den wir als Nächstes betrachten."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Von 1894 bis zum Zweiten Weltkrieg",
   "Die Geschichte des Hotels Lišanj beginnt 1894. Es öffnete mit acht Zimmern und einem Gesellschaftsraum, gebaut von der Familie Potočnjak. Es war das erste der drei Hotels, die bis 1900 in Novi entstanden. Der Tourismus in Novi war zu dieser Zeit noch jung. 1896 folgte das Hotel Slavuj, das Hotel San Marino wird nach unterschiedlichen Angaben auf 1896 oder 1900 datiert. 1906 wurde das Lišanj erweitert. Nach der Stadtchronik wurde es in den Jahren 1922 und 1923 zum Palace Hotel ausgebaut, mit etwa sechzig Zimmern. Die Gästezahlen steigen: 1931 zählte die Stadt zweitausendvierhundertsechs Touristen, 1939 fast viertausend mit etwa dreiundsechzigtausend Übernachtungen."
  ],
  [
   "Die großen Jahre bis 1990",
   "Nach 1945 änderte sich der Besitz: Nach der Stadtchronik diente das Haus 1950 zunächst als Erholungsheim der Armee und wurde 1951 Teil der örtlichen Gastronomiefirma Lišanj. Die Dependance Horizont, mit 58 Doppel- und 14 Einzelzimmern, folgte 1964 und 1965. Der große Ausbau kam in den achtziger Jahren. 1983 wurde der Horizont umgebaut und das Lišanj erweitert, mit einem Kongresssaal für 400 Plätze, etwa 80 Zimmern und Pools. 1985 kam ein Westflügel mit 36 Zimmern dazu. Vor dem Krieg beschäftigte die Firma nach der Chronik rund 280 Festangestellte und in der Saison bis zu 500 weitere Kräfte. Das ist eine bemerkenswerte Zahl für eine Stadt dieser Größe, und sie zeigt, wie sehr Novi in dieser Zeit vom Tourismus lebte."
  ],
  [
   "Krieg, Verkauf und Wiedereröffnung",
   "Im Krieg diente das Hotel einem ganz anderen Zweck. Von 1991 bis 1996 wohnten Flüchtlinge im Lišanj und im Horizont, wie die Stadtchronik berichtet. Die Hotels dienten in diesen Jahren also einem anderen Zweck. Nach dem Krieg wurde das Haus wieder Hotel. Die Chronik nennt für das Jahr 2016 einen Verkauf. 2018 öffnete es nach einer Renovierung als Vier-Sterne-Familienhotel, der Tourismusverband berichtet zudem über eine Fotoausstellung und einen Vortrag zur Geschichte des Hauses. Heute wird es als Familienhotel am Strand betrieben, mit Blick auf die Insel."
  ]
 ]
},
{
 "id": "novistrand",
 "name": "8 · Strand und Meerwasserbecken",
 "label": "Station 8 · Strand",
 "tour": "t4",
 "required": true,
 "min": 25,
 "lat": 45.1264,
 "lon": 14.892,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Plaža Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n7",
  "n1"
 ],
 "intro": "Der Strand vor dem Hotel Lišanj wurde über Jahrzehnte umgebaut: von der Holzbadeanstalt über Betonplatten und Sonnendeck bis zum Meerwasserbecken.",
 "history": [
  "Nach der Stadtchronik wurde 1949 eine hölzerne Badeanlage abgerissen und 1950 eine neue Badeanlage vor dem Hotel Lišanj gebaut. 1953 kam ein Sonnendeck von 700 Quadratmetern dazu.",
  "1981 wurde ein neuer Strand angelegt, 1983 ein Meerwasserbecken von 25 mal 12,5 Metern. Der Sprungturm wurde 2017 abgerissen."
 ],
 "sights": [
  {
   "name": "Strandabschnitt und Promenade",
   "text": "Hier verlaufen Strand und Promenade zwischen Hotel und Inselbucht. Die Chronik nennt Meerwasserbecken, Sonnendeck und Sprungturm als frühere Elemente.",
   "look": "Baden nur an dafür vorgesehenen Stellen; Strömung, Bootsverkehr und Steinufer beachten.",
   "nav": "Plaža Novi Vinodolski, Croatia",
   "audioText": "Sie stehen am Strand. Was Sie sehen, ist das Ergebnis mehrerer Umbauten. 1949 wurde eine Holzbadeanlage abgerissen, 1950 entstand eine neue Badeanlage vor dem Hotel, 1953 ein Sonnendeck mit siebenhundert Quadratmetern. 1981 wurde ein neuer Strand angelegt, 1983 ein Meerwasserbecken mit fünfundzwanzig mal zwölfeinhalb Metern. Es gab einen Sprungturm, der erst 2017 abgerissen wurde. So zeigen Strand und Promenade, wie sich der Urlaub veränderte: von hölzernen Badehäusern über Beton und Becken bis zum heutigen Strandabschnitt mit Blick auf die Insel."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Vom Holzsteg zum Becken",
   "Der Strand war nie bloß Naturstrand. Der Strand wurde über die Jahrzehnte immer wieder für Gäste umgebaut. Nach der Stadtchronik wurde 1949 eine hölzerne Badeanlage vor dem Hotel Lišanj abgerissen und 1950 durch eine neue ersetzt. 1953 kam ein Sonnendeck von siebenhundert Quadratmetern dazu. 1981 legte man einen neuen Strand an, und 1983, im selben Jahr wie der große Hotelausbau, wurde ein Meerwasserbecken von fünfundzwanzig mal zwölfeinhalb Metern gebaut. Auch ein Sprungturm gehörte dazu, der 2017 abgerissen wurde. Wie der Strand im Alltag der achtziger Jahre genau aussah, ist in den Quellen nicht im Einzelnen beschrieben."
  ]
 ]
},
{
 "id": "novipost",
 "name": "9 · Post und Touristenbüro",
 "label": "Station 9 · Dienste und Verkehr",
 "tour": "t4",
 "required": true,
 "min": 20,
 "lat": 45.1275,
 "lon": 14.889,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Pošta Novi Vinodolski, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n7",
  "n1"
 ],
 "intro": "Post, Telefon und Touristenbüro waren für Gäste und Einheimische wichtige Anlaufstellen. Hier erfahren Sie, was die Chronik zu ihrem Aufbau sagt.",
 "history": [
  "Nach der Chronik war die Post bis 1965 im Ferković-Haus untergebracht. 1965 entstanden eine neue Post und ein neuer Busbahnhof.",
  "Das Touristische Gesellschaftsbüro wurde 1953 gegründet. Sein eigenes Bürogebäude entstand 1966/67. 1974 bekam Novi eine automatische Telefonzentrale."
 ],
 "sights": [
  {
   "name": "Post und Touristenbüro",
   "text": "Die genaue Lage heutiger Gebäude prüfen Sie vor Ort. Die Chronik nennt neue Gebäude von 1965 für Post und Busbahnhof und von 1966/67 für das Touristenbüro.",
   "look": "Öffnungszeiten von Post und Touristenbüro vor Ort prüfen; das Touristenbüro kann bei Anfragen zur Stadtgeschichte helfen.",
   "nav": "Pošta Novi Vinodolski, Croatia",
   "audioText": "Sie sind im Bereich von Post und Touristenbüro. Beide hatten für Gäste und Einheimische eine besondere Bedeutung, denn hier lief die Verbindung nach draußen. Nach der Stadtchronik war die Post bis 1965 im Ferković-Haus. Dann entstand ein neues Gebäude, zusammen mit dem Busbahnhof. Das Touristenbüro war 1953 gegründet worden und bekam 1966 oder 1967 sein eigenes Haus. 1974 erhielt Novi eine automatische Telefonzentrale. Wo genau die Gebäude von damals stehen und was heute darin ist, sehen Sie vor Ort. Hier sage ich nichts, was ich nicht belegen kann."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Wie Novi erreichbar wurde",
   "Für Gäste war Novi nicht nur ein schöner Ort, sondern auch einer, den man erreichen und von dem man Nachricht senden konnte. Nach der Stadtchronik war die Post bis 1965 im Ferković-Haus. 1965 entstanden eine neue Post und ein neuer Busbahnhof. Das Touristische Gesellschaftsbüro wurde 1953 gegründet und bekam sein eigenes Bürogebäude 1966 oder 1967. 1974 erhielt Novi eine automatische Telefonzentrale. Für die Küste insgesamt war das Jahr 1980 wichtig, als die Brücke zur Insel Krk eröffnet wurde. Wo genau Telefonzellen oder Schalter standen und wie sich der Alltag dort anfühlte, ist in den genutzten Quellen nicht beschrieben."
  ]
 ]
},
{
 "id": "novi80er",
 "name": "10 · Novi in den achtziger Jahren",
 "label": "Station 10 · Die 80er",
 "tour": "t4",
 "required": true,
 "min": 40,
 "lat": 45.1271,
 "lon": 14.8905,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Novi Vinodolski promenada, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n7",
  "n8"
 ],
 "intro": "Die achtziger Jahre waren die große Ausbauzeit des Tourismus in Novi. Die Chronik nennt viele Baujahre, aber den Alltag dieser Jahre beschreibt sie kaum.",
 "history": [
  "Nach der Stadtchronik gab es 1974 eine automatische Telefonzentrale, 1981 einen neuen Strand und 1983 einen großen Ausbau des Hotels Lišanj. 1985 kam ein Westflügel dazu. Die Kirche Sv. Trojstvo wurde Mitte der achtziger Jahre renoviert.",
  "Um 1988, zum siebenhundertjährigen Jubiläum des Vinodoler Gesetzbuchs, wurden Kaštel und Platz restauriert. Ab 1989 entstanden ein Wohn- und Geschäftskomplex, ein neuer Platz und eine überdachte Markthalle.",
  "Das touristische Zentrum Zagori mit Autocamp entstand nach dem Tourismusverband zwischen 1960 und 1980."
 ],
 "sights": [
  {
   "name": "Spurensuche in den Achtzigern",
   "text": "Vieles aus den achtziger Jahren ist umgebaut. Achten Sie auf Platz, Markthalle und die Promenade in der Nähe von Hafen und Altstadt.",
   "look": "Ein Alltagsbild der Achtziger lässt sich nicht aus Quellen vollständig rekonstruieren. Fragen Sie ältere Einheimische, wenn sich eine Gelegenheit ergibt.",
   "nav": "Novi Vinodolski promenada, Croatia",
   "audioText": "Wenn Sie in diesem Bereich stehen, sehen Sie mehrere Schichten der achtziger Jahre. 1981 gab es einen neuen Strand, 1983 den großen Hotelausbau, 1985 den Westflügel, und um 1988 wurden Burg und Platz restauriert. Ab 1989 baute man einen Wohn- und Geschäftskomplex, einen neuen Platz und eine überdachte Markthalle. Davor hatte man schon Zagori mit Autocamp gebaut. Wie das Leben der Urlauber aussah, wo sie aßen, welche Läden und Kioske es gab, das beschreibt die Stadtchronik kaum. Fragen Sie, wenn Sie Gelegenheit haben, ältere Einheimische. Aus ihren Erinnerungen entsteht oft ein Bild, das in keinem Archiv steht."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Der Bauboom der Achtziger",
   "Die achtziger Jahre waren für Novi eine Zeit des Bauens. Die Stadtchronik nennt für 1974 die automatische Telefonzentrale. 1980 wurde die Brücke zur Insel Krk eröffnet, was den Verkehr an der gesamten Küste veränderte. 1981 legte man einen neuen Strand an, 1983 wurden das Hotel Lišanj ausgebaut und ein Meerwasserbecken gebaut, 1985 kam der Westflügel. Die Kirche Sv. Trojstvo wurde Mitte der achtziger Jahre renoviert. Um das Jahr 1988, zum siebenhundertjährigen Jubiläum des Vinodoler Gesetzbuchs, wurden Kaštel und Platz restauriert. Ab 1989 entstanden ein Wohn- und Geschäftskomplex, ein neuer Platz und eine überdachte Markthalle. Das touristische Zentrum Zagori mit Autocamp, das zwischen 1960 und 1980 gebaut wurde, war schon vorher entstanden. Vor dem Krieg beschäftigte allein das Hotel Lišanj nach der Chronik rund 280 Festangestellte und in der Saison bis zu 500 weitere Kräfte."
  ],
  [
   "Was die Quellen nicht sagen",
   "Zu den achtziger Jahren in Novi gibt es viele Daten zu Bauten, aber wenig zum Alltag. Welche Läden, Kioske, Eisdielen und privaten Pensionen es gab, wie voll der Strand war und was die Gäste abends taten, lässt sich aus den Quellen, die ich für diese Tour auswerten konnte, nicht belegen. Private Zimmervermietung war in dieser Zeit allgemein verbreitet, ist aber selten in Quellen festgehalten. Das heißt: Vieles aus dieser Zeit lebt nur in Erinnerungen und Fotografien. Wenn Sie Gelegenheit haben, fragen Sie ältere Einheimische, schauen Sie sich alte Postkarten an oder besuchen Sie das Stadtmuseum im Kaštel. Dort lässt sich vielleicht mehr finden, als ich online belegen konnte. Und eine Anfrage beim Touristenbüro kann sich lohnen."
  ]
 ]
},
{
 "id": "novikrieg",
 "name": "11 · Der Krieg 1991 bis 1995",
 "label": "Station 11 · Krieg",
 "tour": "t4",
 "required": true,
 "min": 35,
 "lat": 45.1277,
 "lon": 14.8883,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Novi Vinodolski centar, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n7",
  "n8"
 ],
 "intro": "Novi Vinodolski wurde im Heimatkrieg nach den genutzten Quellen nicht zum Kampfgebiet. Die Stadt nahm viele Flüchtlinge auf, und Menschen aus der Gemeinde fielen.",
 "history": [
  "Nach der Stadtchronik wurde im Juni 1991 verdunkelt. Die Spezialpolizei-Einheit Ajkule wurde in der Gegend ausgebildet, unter anderem in Povile und Zagori.",
  "Von 1991 bis 1996 lebten Flüchtlinge im Hotel Lišanj und im Horizont, 1992 auch in Povile. Die Zahl der Flüchtlingsschüler sank von 76 im Schuljahr 1991/92 auf 11 im Schuljahr 1997/98.",
  "Aus der Gemeinde fielen acht Zivilisten und sechs Verteidiger. Partnerstädte wie Verbania, Würzburg, San Diego und Mailand schickten Hilfe. Am 28. Dezember 1992 erhielt Novi wieder Stadtrecht."
 ],
 "sights": [
  {
   "name": "Ein Ort des Gedenkens",
   "text": "Die Quellen nennen Opfer, Flüchtlinge und Hilfe aus Partnerstädten. Ein bestimmtes Denkmal ist in den genutzten Quellen nicht belegt.",
   "look": "Nehmen Sie sich einen Moment Zeit. Fragen Sie im Touristenbüro, welche Orte des Gedenkens es heute gibt.",
   "nav": "Novi Vinodolski centar, Croatia",
   "audioText": "Sie stehen im Zentrum. Dies ist eine ernste Station. Nach der Stadtchronik gab es im Juni 1991 die ersten Verdunkelungen. Die Stadt wurde nach den genutzten Quellen nicht beschossen, aber sie war vom Krieg betroffen. Das Hotel Lišanj und der Horizont beherbergten von 1991 bis 1996 Flüchtlinge. Acht Zivilisten und sechs Verteidiger aus der Gemeinde fielen. Und Partnerstädte wie Verbania, Würzburg, San Diego und Mailand schickten Hilfe. Nehmen Sie sich einen Moment Zeit. Ich nenne hier bewusst keine Orte, die ich nicht belegen kann. Wenn Sie wissen wollen, wo heute Gedenkorte liegen, fragen Sie das Touristenbüro."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Die ersten Kriegsjahre in Novi",
   "Der Krieg erreichte Novi nach den genutzten Quellen vor allem indirekt. Die Stadtchronik berichtet von einer Verdunkelung im Juni 1991. Die Spezialpolizei-Einheit Ajkule wurde in dieser Gegend ausgebildet, unter anderem in Povile und in Zagori, und war später in der Umgebung im Einsatz. Zu ihren Einsatzorten wird der Vratnik gezählt, den Sie in der Senj-Tour kennenlernen. Ich habe keine Quelle gefunden, die einen Beschuss der Stadt selbst belegt. Aber die Folgen waren zu spüren: Die Hotels wurden anders genutzt."
  ],
  [
   "Flüchtlinge in Hotels und Schulen",
   "Novi nahm viele Menschen auf, die ihre Heimat verlassen mussten. Nach der Stadtchronik lebten von 1991 bis 1996 Flüchtlinge im Hotel Lišanj und im Horizont, 1992 auch in Povile. Die Zahl der Flüchtlingsschüler in den Schulen betrug im Schuljahr 1991/92 sechsundsiebzig und sank bis 1997/98 auf elf. Das zeigt, wie sich die Lage über die Jahre änderte. Arbeiter der Firma Vupik aus Vukovar wurden 1992 in Pavlomir untergebracht, und im Kinderheim der Brüder Mažuranić lebten 1992 Kinder aus Vinkovci und Mostar. Für die gesamte Region um Crikvenica wird von mehr als zehntausend Flüchtlingen gesprochen. Zwischen Hotelzimmern, Schulbänken und Heimen entstand ein anderer Alltag als der des Tourismus."
  ],
  [
   "Verluste, Hilfe und die Zeit danach",
   "Die Gemeinde Novi verlor im Krieg Menschen: Nach der Stadtchronik fielen acht Zivilisten und sechs Verteidiger. Zugleich kam Hilfe aus Partnerstädten, darunter Verbania, Würzburg, San Diego und Mailand. Am achtundzwanzigsten Dezember 1992 erhielt Novi nach einer Entscheidung des Parlaments wieder den Status einer eigenen Stadt. Den Tourismus aufzubauen dauerte länger. Das Hotel Lišanj blieb bis 1996 belegt. Wenn Sie hier stehen, denken Sie an diese Menschen. Dies ist kein Ort für schnelle Fotos, sondern für einen Moment der Ruhe."
  ]
 ]
},
{
 "id": "noviheute",
 "name": "12 · Novi heute",
 "label": "Station 12 · Gegenwart",
 "tour": "t4",
 "required": true,
 "min": 35,
 "lat": 45.1273,
 "lon": 14.8895,
 "coordsNote": "Ungefähre Position, nicht vor Ort geprüft; bei Zweifel nach Namen navigieren und Straßenschilder beachten",
 "nav": "Novi Vinodolski korzo, Croatia",
 "image": "senj",
 "photos": [],
 "sources": [
  "n1",
  "n9",
  "n10",
  "n11"
 ],
 "intro": "Heute ist Novi ein Urlaubsort mit Hotels, Yachthäfen und neuen Plänen. Die Tour endet mit einem Blick auf Zahlen, Neubauten und offene Fragen.",
 "history": [
  "1992 erhielt Novi wieder Stadtrecht. Von 1997 bis 2006 entstand das Novi Resort mit 1806 Betten. 2018 öffnete das Hotel Lišanj nach der Renovierung als Vier-Sterne-Hotel.",
  "Nach dem Novi list kaufte der Investmentfonds ECM Partners das frühere Novi Resort und begann im Herbst 2024 mit dem Umbau. Im Dezember 2024 wurde ein Franchisevertrag mit Accor geschlossen, das Haus wurde als Mövenpick Hotel und Residences Kvarner Bay mit 198 Zimmern und 304 Residenzen wieder eröffnet.",
  "Für den Zeitraum 1. Januar bis 13. Juli 2026 meldete der Novi list 56.162 Ankünfte und 224.281 Übernachtungen. Deutschland blieb der wichtigste Herkunftsmarkt."
 ],
 "sights": [
  {
   "name": "Promenade und Blick zurück",
   "text": "Von der Promenade aus sehen Sie Hafen, Strand und Insel. Die großen Hotels liegen außerhalb der Altstadt.",
   "look": "Planen Sie für Abendspaziergang und Gastronomie Zeit ein. Preise und Öffnungszeiten vor Ort prüfen.",
   "nav": "Novi Vinodolski korzo, Croatia",
   "audioText": "Sie sind am Ende der Tour. Von hier sehen Sie, wie Novi heute aussieht: Hafen, Strand, Insel, Hotels. 2018 öffnete das Hotel Lišanj nach seiner Renovierung als Vier-Sterne-Hotel. Das frühere Novi Resort, das von 1997 bis 2006 mit eintausendachthundertsechs Betten gebaut wurde, wurde vom Investmentfonds ECM Partners gekauft, ab Herbst 2024 umgebaut und als Mövenpick Hotel und Residences Kvarner Bay neu eröffnet. Nach einem Bericht von Juli 2026 gab es von Januar bis zum dreizehnten Juli sechsundfünfzigtausendeinhundertzweiundsechzig Ankünfte und zweihundertvierundzwanzigtausendzweihunderteinundachtzig Übernachtungen, wobei Deutschland der wichtigste Markt blieb. Nehmen Sie sich jetzt Zeit, den Blick auf die Bucht noch einmal zu genießen."
  }
 ],
 "stories": [],
 "audio": [
  [
   "Wiederaufbau und neue Hotels",
   "Nach dem Krieg erhielt Novi 1992 wieder Stadtrecht. Von 1997 bis 2006 wurde das Novi Resort mit eintausendachthundertsechs Betten gebaut. Es entstand nach dem Novi list aus der früheren Anlage Zagori. Nach einem Bericht von 2018 gab es Probleme mit der Investition. 2018 öffnete das Hotel Lišanj nach der Renovierung als Vier-Sterne-Hotel. Nach der Stadtchronik wurde das Hotel Klek 2012 abgerissen. Zu den Hotels San Marino und Slavuj habe ich keinen aktuellen Stand. Für San Marino wurde 2018 ein baldiger Baubeginn erwartet. Den heutigen Zustand sehen Sie vor Ort. Ein Raumordnungsplan von 2018 sah zwischen Hafen und Lišanj eine Zone für Vier-Sterne-Hotels vor, mit zwei geplanten Häusern von je zweihundert Zimmern. Ob diese Pläne umgesetzt wurden, habe ich nicht geprüft."
  ],
  [
   "Novi 2026: Zahlen und Hotels",
   "Das frühere Novi Resort ist nach dem Novi list heute das Mövenpick Hotel und Residences Kvarner Bay. Der Investmentfonds ECM Partners kaufte die Anlage und begann im Herbst 2024 mit dem Umbau. Im Dezember 2024 wurde ein Franchisevertrag mit Accor geschlossen. Das Haus hat 198 Hotelzimmer und 304 Residenzen. Der Novi list bezifferte die Investition auf rund 250 Millionen Euro, und im Sommer 2026 wurde das Hotel wiedereröffnet. Für den Zeitraum vom ersten Januar bis zum dreizehnten Juli 2026 meldete der Novi list sechsundfünfzigtausendeinhundertzweiundsechzig Ankünfte und zweihundertvierundzwanzigtausendzweihunderteinundachtzig Übernachtungen, plus acht und plus drei Prozent. Deutschland blieb der wichtigste Herkunftsmarkt, trotz eines Rückgangs von vier Prozent. Die Hotels legten bei den Ankünften um zwanzig Prozent zu. Im Jahr 2018 gab es laut dem Novi list etwa 850 private Vermieter mit rund 5800 Betten."
  ]
 ]
},
{
 id:'bribir',name:'Bribir & Turan',label:'Frankopanen-Turm und Rechtsgeschichte',tour:'t2',required:true,min:55,lat:45.16225,lon:14.7599167,coordsNote:'Turan nach PPF N45°09.735′ E14°45.595′',nav:'Kula Turan, Bribir, Vinodolska općina, Croatia',image:'bribir',photos:[pic('Bribir.JPG','Croq','Lizenz siehe Dateiseite')],sources:['s5','s6','s7','s18','s20'],
 intro:'Bribir ist ein Schlüsselort für das Verständnis des Vinodol. Wo früher eine befestigte Stadt der Frankopanen stand, sind heute Dorfleben, Turmrest und Erinnerungen an eine abgebrochene Burg eng miteinander verwoben.',
 history:['Bribir zählte 1288 zu den neun Gemeinden des Vinodoler Gesetzbuchs. Die Fürsten von Krk beziehungsweise Frankopanen kontrollierten die Region, und das schriftliche Recht machte Pflichten und Ansprüche zwischen ihnen und den Gemeinden sichtbar.','Auf dem Gelände der mittelalterlichen Stadt entstand eine Burg; der heute erhaltene quadratische Turm Turan wird auf 1302 datiert. In der Zeit Bernardin Frankopans wurden Befestigungen und Stadtmauern verstärkt. Gerade in einer bedrohten Grenzlandschaft war Kontrolle der Verkehrswege im Vinodol von großem Wert.','Nach dem Ende der alten Grundherrschaft 1848 riss die örtliche Gemeinde bedeutende Teile der Festung sowie die Tore Vela und Mala vrata ab. Schule und Verwaltungsbauten sollten nun modernere Aufgaben erfüllen. Turan überlebte als materieller Rest.','Im Turm erinnert eine Ausstellung zur Kulturroute der Frankopanen an Recht, Waffen, Siegel und Wappen. Baulich bemerkenswert ist die Erinnerung an seine spätere Verwendung als Gefängnis. Der Ort zeigt daher, wie sich Macht gewandelt hat.'],
 sights:[
 {name:'Wehrturm Turan',text:'Ein aus dem frühen 14. Jahrhundert stammender quadratischer Turm, heute der markanteste Rest des einstigen Frankopanenkomplexes. Im Inneren sind historische Schichten der Umnutzung zum Gefängnis und Ausstellungsinhalte zur Vinodoler Rechtsgeschichte zu sehen, sofern geöffnet.',look:'Quadratischen Grundriss, Mauerdicke und Verhältnis zu angrenzenden jüngeren Gebäuden betrachten.',nav:'Kula Turan, Bribir, Croatia'},
 {name:'Reste der Befestigung',text:'Von der historischen Stadtmauer blieben nur Abschnitte. Die früheren Tore und große Teile der Burg wurden im 19. Jahrhundert abgebrochen.',look:'Suchen Sie nicht nach einer vollständigen Burg: Gerade die Lücken im historischen Grundriss sind hier aussagekräftig.',nav:'Bribir, Croatia'},
 {name:'Ehemaliger Burgbereich und Ortskern',text:'Im Bereich der früheren Burg entstanden Schule und kommunale Gebäude. Dieser Wandel lässt sich als Übergang von Feudalherrschaft zu modernerer Gemeindeverwaltung lesen.',look:'Turm, Straße, moderne Nutzung und alte Steinbauten im Zusammenhang wahrnehmen.',nav:'Bribir, Vinodol, Croatia'}
 ],
 stories:['Bernardin Frankopan ist eine der markanten Gestalten der spätesten mittelalterlichen Phase Vinodols. Die Verstärkung von Befestigungen ist Ausdruck der wachsenden Bedrohungen des ausgehenden 15. und frühen 16. Jahrhunderts.','Das Vinodoler Gesetzbuch von 1288 ist kein heutiges Verfassungsgesetz; es erlaubt einen seltenen Blick auf mittelalterliche Gerichts- und Herrschaftsverhältnisse.'],
 audio:[
 ['Vom Recht einer Landschaft',`Wir stehen in Bribir, einer der neun Gemeinden, deren Vertreter 1288 an der Aufzeichnung des Vinodoler Gesetzbuchs beteiligt waren. Das ist mehr als eine stolze Jahreszahl. Ein Gesetzbuch entsteht, weil Menschen wissen müssen, wer welchen Anspruch hat. Welche Abgaben darf der Herr verlangen? Wie werden Streitfälle geregelt? Welche Strafen gelten? Die Fürsten von Krk, die spätere Familie Frankopan, verfügten über Herrschaftsmacht. Gleichzeitig besaßen die Gemeinden lang geübte Gewohnheiten. Das in glagolitischer Schrift niedergelegte Vinodoler Gesetz hält fest, wie beide Seiten ihre Ansprüche aushandelten. Am Turm vor Ihnen sehen Sie also zwei Arten von Macht: den Stein der Burg und die geschriebenen Regeln des Alltags. Im Mittelalter gehörten beide zusammen.`],
 ['Turan: Überleben eines abgerissenen Kastells',`Der Turm Turan ist auffallend kompakt und quadratisch. Sein Bau wird auf das frühe vierzehnte Jahrhundert, genauer 1302, datiert. Er war einmal Teil eines wesentlich größeren befestigten Komplexes. Doch diese größere Anlage sieht man heute nicht mehr. Das hat Gründe jenseits von Krieg und Verfall. Nachdem 1848 die alte Grundherrschaft aufgehoben war, wurden Tore und Festung großenteils abgetragen. An ihrer Stelle entstanden Gebäude für Schule und Gemeinde. Dieser Vorgang erzählt viel über das neunzehnte Jahrhundert: Eine Burg, einst Ausdruck privater adeliger Herrschaft, schien nicht mehr den Bedürfnissen des Gemeinwesens zu entsprechen. So wurde historische Substanz bewusst für neue Funktionen geopfert. Der Turm überstand diesen Wandel und wurde später selbst für andere Zwecke genutzt, darunter als Gefängnis. Wenn der Innenraum geöffnet ist, achten Sie besonders auf diese Umnutzung.`],
 ['Bernardin Frankopan und das bedrohte Vinodol',`Im ausgehenden Mittelalter und in der frühen Neuzeit veränderte sich die Welt der Frankopanen. Sie waren mehr als lokale Burgherren: eine mächtige Familie mit Verbindungen in die gesamte kroatische Politik. Bernardin Frankopan ließ Bribirs Befestigungen verstärken. Das hing mit einer Zeit zusammen, in der die osmanische Expansion viele Räume des Binnenlands bedrohte. Eine befestigte Stadt im Vinodol schützte die eigene Bevölkerung und konnte dazu Handelswege, Abgaben und die Bewegung von Menschen kontrollieren. Bevor Sie weiter nach Drivenik fahren, sehen Sie sich die Richtung der Täler an. Bribir war Teil eines Systems. Die Burgen dieser Reise stehen nicht wegen der schönen Landschaft dort, sondern wegen der Wege zwischen Küste, Tal und Hinterland.`]
 ]
},
{
 id:'drivenik',name:'Burg Drivenik',label:'Tore, Türme und mittelalterliches Vinodol',tour:'t2',required:true,min:75,lat:45.2379833,lon:14.6466,coordsNote:'PPF N45°14.279′ E14°38.796′',nav:'Kaštel Drivenik, Drivenik, Croatia',image:'drivenik',photos:[pic('GradDrivenik1.jpg','Sl-Ziga','Public Domain'),pic('Croatia Drivenik castle.jpg','Andrzej Walczak','Lizenz siehe Dateiseite')],sources:['s8','s21','s5'],
 intro:'Drivenik ist eine besonders anschauliche Vinodoler Wehrburg: Der quadratische Burgkörper mit rundlichen Eckbastionen, innerem Burghof und den Resten des Zugangs zeigt, wie Befestigungen angepasst wurden.',
 history:['Drivenik liegt an einer strategischen Stelle über dem Vinodol. Der Ort gehörte 1288 zu den Gemeinden des Vinodoler Gesetzes und damit zu einer regionalen Herrschafts- und Rechtslandschaft unter den Fürsten von Krk beziehungsweise Frankopanen.','Baugeschichtlich lässt sich ein älterer quadratischer Turm erkennen, wahrscheinlich aus dem 13. Jahrhundert. Später entstand die umgebende vierseitige Anlage mit kräftigen runden Ecktürmen. Die Burg war mehr als ein Wehrturm: Im Inneren befanden sich Wohnräume, Magazine, Keller und eine Zisterne.','Der Zugang war früher durch einen Graben und eine bewegliche Brücke gesichert. Dies wurde durch spätere Umbauten verändert. Der Ort ist zugleich Zeugnis glagolitischer Schriftkultur; schriftliche Besitz- und Rechtsdokumente aus der frühen Neuzeit sind überliefert.','Der heutige Burghof öffnet einen Blick in die Tal- und Küstenlandschaft. Nicht alle Bereiche müssen zu jeder Zeit begehbar sein; die Aussicht ist schön, aber Absperrungen und ungesicherte Mauerstellen sind zu respektieren.'],
 sights:[
 {name:'Vierseitiger Burgkörper',text:'Die im Grundriss vierseitige Befestigung mit kräftigen runden Ecktürmen wurde im Lauf der Zeit erweitert. Teile des frühen Kernbaus gingen in späteren Verteidigungsbauten auf.',look:'Bastionen, Eckformen und Sichtschneisen vergleichen; unterschiedliche Bauphasen nicht zu einer Jahreszahl vereinfachen.',nav:'Kaštel Drivenik, Croatia'},
 {name:'Ehemaliger Brücken- und Toreingang',text:'Historische Beschreibungen nennen eine Zugbrücke über einen Graben. Sie schützte den Weg in den Hof. Das heutige Torbild ist Ergebnis historischer Veränderungen.',look:'Auf die Annäherungsseite und die natürliche Hangkante achten, an der sich der Verteidiger besonders gegen Zugänge konzentrierte.',nav:'Kaštel Drivenik, Croatia'},
 {name:'Burghof und Zisterne',text:'Im Burginneren befanden sich Wohn- und Vorratsräume, Keller und eine Zisterne. Verteidigung war ohne Versorgung keine dauerhafte Option.',look:'Überlegen, wie Menschen hier Wasser sammelten und Lebensmittel lagerten; kein Betreten tiefer oder abgesperrter Bereiche.',nav:'Kaštel Drivenik, Croatia'},
 {name:'Kirche und Dorf',text:'Rund um die Burg entstand ein kleiner historischer Siedlungsraum mit sakralen Gebäuden. Er macht deutlich, dass die Befestigung die Mitte einer Gemeinschaft bildete.',look:'Den Burgkörper vom Ortsweg aus betrachten: Wie orientieren sich andere Bauten an ihm?',nav:'Drivenik, Croatia'}
 ],
 stories:['Eine Befestigung war mehr als eine militärische Maschine: Wasser und Vorräte bestimmten, wie lange ein Ort Widerstand leisten konnte.','Glagolitische Dokumente aus Drivenik belegen, dass der Ort Teil einer rechtskundigen, schriftlich organisierten Gesellschaft war.'],
 audio:[
 ['Vor dem Tor: Warum hier eine Burg steht',`Gehen Sie gedanklich an die Schwelle des früheren Burgtores. Im Mittelalter wäre dieser Zugang nicht so einfach zu passieren gewesen. Ein Graben und eine bewegliche Brücke konnten den Einlass kontrollieren. Heute erscheinen solche Bauwerke als pittoreske Details. Damals entschieden sie darüber, ob eine Handvoll Verteidiger den Zutritt verzögern konnte. Drivenik lag über einem Abschnitt des Vinodol, durch den Verkehr und Nachrichten liefen. Wer einen solchen Ort hielt, kontrollierte eine wichtige Landschaft. Schon 1288 gehörte die Gemeinde zur Gemeinschaft jener Orte, deren Recht im Vinodoler Gesetzbuch festgehalten wurde. Die Burg ist daher Teil einer größeren Geschichte der Frankopanen. Im Laufe des Tages besuchen Sie mehrere Plätze mit ähnlichen politischen Verbindungen, aber unterschiedlicher Architektur. Vergleichen Sie einmal die Reste von Bribir mit den kräftigen Mauern von Drivenik.`],
 ['Bauformen – vom Kernbau zur Eckwehr',`Im Inneren von Drivenik steckt vermutlich ein älterer quadratischer Turm aus dem dreizehnten Jahrhundert. Ihm wurden spätere Befestigungselemente zugeordnet; besonders eindrucksvoll sind die runden Ecktürme. Solche Türme lassen eine Anlage aus mehreren Blickrichtungen verteidigen. Doch auch hier verändert sich Architektur. Wer irgendwann eine Mauer erhöhte oder eine Scharte anpasste, reagierte auf neue Waffen, eine andere politische Lage oder veränderte Bedürfnisse. Ein vermeintlich einheitliches Burgenbild kann aus vielen Bauphasen bestehen. Versuchen Sie, die Ecken des Grundrisses zu entdecken. An welchen Stellen war die Anlage natürlich geschützt? Wo musste sie mit mehr Stein verstärkt werden? Mauern erzählen nur dann wirklich Geschichte, wenn wir sie als Antworten auf praktische Probleme verstehen.`],
 ['Leben im Burghof',`Im Burghof müssen Sie die militärischen Bilder kurz beiseitelegen. Hier lebten und arbeiteten Menschen. Überlieferte Beschreibungen nennen Wohngebäude, Lager, Keller und eine Zisterne. Eine Wasserzisterne ist weniger spektakulär als ein Turm, für die Verteidigung aber oft wichtiger. Denken Sie an eine längere Sperrung der Wege: Womit hätten die Bewohner gekocht? Wo lagerten sie Getreide? Wie wurde Regenwasser gesammelt? Solche Fragen verwandeln eine Ruine in einen ehemaligen Lebensraum. Auch Schrift gehörte zum Alltag. Aus Drivenik sind glagolitische Rechts- und Besitzdokumente bekannt. Sie zeigen, dass die lokale Gesellschaft mit Kauf, Eigentum und rechtlichen Verhältnissen beschäftigt war. Diese stille Verwaltungswelt bildet einen schönen Kontrast zu den großen Erzählungen über Belagerungen und Adelsfamilien.`],
 ['Von Drivenik nach Grobnik',`Bevor Sie weiterfahren, werfen Sie einen Blick über das Tal. Die Frankopanen verfügten über mehrere befestigte Orte, deren Bedeutung sich nur gemeinsam erschließt. Bribir stand für einen befestigten Verwaltungsmittelpunkt, Drivenik zeigt einen gut nachvollziehbaren Burgkörper, Grobnik weiter nordwestlich kontrollierte die Öffnung zu einer großen Ebene. Man sollte die Burgen nicht als eine einzige zentral geplante Verteidigungslinie sehen. Sie haben unterschiedliche Entstehungsphasen und wurden mehrfach angepasst. Doch als Orte einer mittelalterlichen Herrschaftslandschaft waren sie miteinander verflochten. Wenn Sie heute mit dem Auto von Burg zu Burg fahren, legen Sie in kurzer Zeit Verbindungen zurück, die für mittelalterliche Menschen mit erheblich größerem Aufwand verbunden waren.`]
 ]
},
{
 id:'grobnik',name:'Grad Grobnik',label:'Große Frankopanenburg und alter Ortskern',tour:'t2',required:true,min:100,lat:45.3713333,lon:14.4605833,coordsNote:'PPF N45°22.280′ E14°27.635′',nav:'Trg Zrinskih i Frankopana 1, Grad Grobnik, Čavle, Croatia',image:'grobnik',photos:[pic('Grad Grobnik1.JPG','Croq','CC BY-SA 3.0')],sources:['s9','s10','s22','s27','s5'],
 intro:'Grad Grobnik thront hoch über dem Grobnik-Feld. Die Burg und der bewohnte alte Ort sind eines der dichtesten Geschichtsensembles dieser Reise: mittelalterliche Herrschaft, osmanische Gefahr, Frankopanen und Zrinski treffen hier auf Ausstellungs- und Kulturleben.',
 history:['Die Anfänge des befestigten Grobnik reichen weit zurück. Die örtliche Tourismusverwaltung beschreibt frühe Befestigungen in der Zeit um das Jahr 1000, während die heute sichtbaren Burgteile hauptsächlich aus dem 15. bis 17. Jahrhundert stammen. Die genau rekonstruierte Baugeschichte ist komplex; vermeintlich sichere römische Details sollten nicht ohne archäologischen Beleg behauptet werden.','Grobnik gehörte zur mittelalterlichen Vinodoler Herrschaftslandschaft und wird als eine der neun Gemeinden des Gesetzbuchs von 1288 genannt. Die Frankopanen wurden wichtige Eigentümer und Bauträger. Die Burg kontrollierte den Zugang zur Ebene und bot einen weiten Ausblick bis an die Kvarnerbucht.','Nach der Niederlage kroatischer Truppen auf dem Krbava-Feld 1493 verschärfte sich die osmanische Bedrohung. Bernardin Frankopan hielt sich zeitweise in Grobnik auf. Seine Persönlichkeit verbindet Krieg, Diplomatie, Adelsmacht und das Mäzenatentum der kroatischen Schriftkultur.','Später ging die Burg im Rahmen dynastischer Verbindungen an die Familie Zrinski über. Heute erinnern die Burgmauern und das Kulturzentrum an diese vielschichtige Geschichte. Ausstellungen, Galerien und örtliche Veranstaltungen können den Aufenthalt bereichern, falls geöffnet.'],
 sights:[
 {name:'Burgmauern, Türme und Hof',text:'Die erhaltenen Bauteile stammen überwiegend aus spätmittelalterlichen und frühneuzeitlichen Ausbauphasen. Der Hof verknüpft wehrhafte Außenansicht und repräsentative Funktionen.',look:'Maueranschlüsse, Fensterrahmungen, Durchgänge und Innenhof vergleichen; die Burg ist nicht „ein Baujahr“.',nav:'Kaštel Grobnik, Čavle, Croatia'},
 {name:'Frankopanen-Interpretationszentrum',text:'Eine Ausstellung erläutert die Rolle der Familie Frankopan, die osmanische Bedrohung und die kroatische Schriftkultur. Öffnung und Angebote für 2027 prüfen.',look:'Besonders auf die Unterscheidung zwischen originalen Objekten, Reproduktionen und historischen Deutungen achten.',nav:'Kaštel Grobnik, Čavle, Croatia'},
 {name:'Trg Zrinskih i Frankopana',text:'Der Platz vor der Burg erinnert im Namen an die beiden Familien, die für die Geschichte des Ortes prägend waren. Die gegenwärtige Dorfstruktur bewahrt den Zusammenhang von Burg und Siedlung.',look:'Auf die engen Zugänge und die Stellung der Burg zum Dorf achten.',nav:'Trg Zrinskih i Frankopana, Grad Grobnik, Croatia'},
 {name:'Historische Gassen und Steinhäuser',text:'Die alte Siedlung ist kein unbewohnter Burgpark. Ihre Gassen, Höfe und Häuser dokumentieren die Fortsetzung des Lebens jenseits der Machtgeschichte.',look:'Kurze Schleife durch öffentliche Gassen; Privatgrundstücke respektieren und Steigungen einkalkulieren.',nav:'Grad Grobnik, Čavle, Croatia'},
 {name:'Blick über Grobničko polje',text:'Von den zugänglichen erhöhten Bereichen erschließt sich die militärische und wirtschaftliche Bedeutung des Standorts: Ebene, Fernwege und Küste stehen miteinander in Verbindung.',look:'Vom sicheren Aussichtspunkt die offenen Raumrichtungen identifizieren. Nicht auf Mauerkronen steigen.',nav:'Kaštel Grobnik, Čavle, Croatia'}
 ],
 stories:['Die Schlacht auf dem Grobnik-Feld gegen Tataren im Jahr 1242 ist Teil einer weithin erzählten regionalen Tradition. Historiker behandeln die verbreiteten epischen Schilderungen mit Vorsicht; konkrete Details einer großen entscheidenden Schlacht sind nicht gesichert.','Mit Bernardin Frankopan verbinden sich auch Berichte über ein Skriptorium und eine frühe kroatische Bibelübertragung. Die heute oft erzählte Fassung ist teilweise unsicher und sollte nicht als erhaltenes vollständiges Bibelmanuskript dargestellt werden.'],
 audio:[
 ['Die Burg auf der Schwelle zweier Landschaften',`Wenn Sie Grad Grobnik erreichen, prüfen Sie zuerst die Lage. Unter Ihnen breitet sich das Grobnik-Feld aus, ein weiter Raum zwischen Gebirge und Kvarnerbucht. Für die Bewohner früherer Jahrhunderte hieß dieser Überblick: Wege kontrollieren und Bewegungen früher erkennen. Der befestigte Ort besitzt sehr alte Wurzeln; die örtliche Tourismusorganisation spricht von einer frühen Burg um das Jahr 1000. Wer sich heute umsieht, erkennt aber vor allem Architektur aus dem fünfzehnten bis siebzehnten Jahrhundert. Das ist ein wichtiger Unterschied. Eine Burg kann jahrhundertelang an derselben Stelle bestehen und sich dabei mehrfach verwandeln. Sie sehen einen historischen Prozess in Stein, und die Burg sieht längst nicht mehr so aus wie bei ihrer Gründung.`],
 ['Die Frankopanen als Herren vieler Burgen',`Das Thema, das Ihren Burgen-Tag verbindet, sind die Frankopanen. Die Frankopanen gingen aus den Fürsten von Krk hervor und gehörten über lange Zeit zur bedeutendsten Adelswelt des kroatischen Raums. Im Vinodol stützte sich ihre Macht auf verschiedene befestigte Orte. Grobnik war einer davon, und seine Gemeinde gehörte zu den neun Orten des Rechtsbuchs von 1288. Bribir und Drivenik, die Sie heute ebenfalls besuchen, unterschieden sich in Lage und Baugeschichte von dieser Burg. Aber alle waren Teil einer Landschaft, in der Burgherren Abgaben, Gerichte, Wege und Verteidigung organisieren konnten. Sehen Sie in der Burg mehr als eine imposante Mauermasse. Sie war ein politisches Zentrum – dort, wo Entscheidungen getroffen, Untertanenpflichten geregelt, Vorräte gesammelt und bewaffnete Männer untergebracht wurden.`],
 ['Bernardin Frankopan und die Bedrohung von 1493',`Am Ende des fünfzehnten Jahrhunderts gerät die kroatische Adelswelt unter gewaltigen Druck. 1493 erleiden kroatische Kräfte auf dem Krbava-Feld eine katastrophale Niederlage gegen osmanische Truppen. Bernardin Frankopan überlebt diese Epoche politischer und militärischer Krisen und hält sich zeitweise in Grobnik auf. Er ist mehr als ein kriegerischer Burgherr. Adelige seiner Stellung verhandeln mit Herrschern, organisieren Besitz, fördern geistliche Einrichtungen und unterstützen Schriftkultur. In der Grobnik-Überlieferung erscheint auch eine Schreibwerkstatt, mit der eine frühe Bibelübersetzung verbunden wird. Die konkrete Überlieferungslage ist unvollständig; ein vollständiges erhaltenes Manuskript dieser Erzählung existiert nicht. Das Spannende daran: Hier überlagern sich historische Forschung und regionales Gedächtnis.`],
 ['Zwischen Legende und belegter Geschichte',`In der Region wird gern von einer großen Schlacht gegen die Tataren auf dem Grobnik-Feld im Jahr 1242 erzählt. Solche Erzählungen wurden zu einem wichtigen Bestandteil des lokalen Gedächtnisses. Doch die dramatischen, später ausgestalteten Details sind nicht in der Sicherheit belegt, die man einer genauen Schlachtbeschreibung wünschen würde. Zu einem guten Reiseführer gehört beides: die Legende als Teil der Kultur und Vorsicht beim historischen Nachweis. Schauen Sie vom Burghof auf das Feld. Sie müssen hier keine unsichtbaren Schlachtformationen rekonstruieren. Die tatsächliche, aus der Geografie gut verständliche strategische Lage ist bereits eindrucksvoll. Geschichten sind ein Zugang zur Vergangenheit, aber sie dürfen Belege nicht ersetzen.`],
 ['Von den Zrinski zur heutigen Kulturburg',`Die Geschichte der Burg endete nicht mit den Frankopanen. Durch dynastische Verbindungen und politische Veränderungen gelangten Besitz und Einfluss an die Zrinski. Der Name des Platzes vor der Burg erinnert an beide Familien. In späteren Jahrhunderten verändern sich die Bedürfnisse: Befestigungen verlieren ihre alte Rolle; Räume werden anders genutzt, einige verfallen, andere werden erhalten. Die heutige Burg ist auch Ort von Ausstellungen und Kultur. Das ist eine besonders schöne Schlusswendung. In einem Gebäude, das einst Zugang kontrollieren sollte, können Besucher nun Kultur und Geschichte erschließen. Gehen Sie zum Abschluss durch die öffentlichen Gassen des alten Ortes. Grad Grobnik ist mehr als ein Monument: eine bis heute bewohnte Siedlung, deren Bewohner mit dieser langen Geschichte leben.`]
 ]
},
{
 id:'grizane',name:'Grižane-Belgrad',label:'Optional · Dorf und Burgreste',tour:'t2',required:false,min:40,lat:45.2046333,lon:14.7185,coordsNote:'PPF Koordinate für Festungsbereich Grižane',nav:'Grižane-Belgrad, Vinodolska općina, Croatia',image:'bribir',photos:[],sources:['s17','s26','s29'],
 intro:'Ein zusätzliches historisches Dorf mit Burgresten, das ebenfalls zum Frankopanen-Vinodol gehört. Als optionaler Stopp lohnt es vor allem, wenn genügend Zeit bleibt; unebene Zugänge zur Ruine sind kein Muss.',
 history:['Grižane gehörte 1288 wie Bribir und Drivenik zu den neun Orten des Vinodoler Gesetzbuchs. Die Herrschaft der Fürsten von Krk und späteren Frankopanen prägte seine befestigte Gestalt.','Der mittelalterliche Befestigungsbereich wurde im Lauf der Jahrhunderte verändert und ist heute nur noch teilweise erhalten. Der Ortsname und die Architektur sind mit der Topografie des Vinodol eng verbunden.','Grižane-Belgrad steht auch für kirchliche Ortsgeschichte und die gewachsene Siedlungsstruktur; nicht jeder historisch interessante Punkt muss eine vollständig erhaltene Burg sein.'],
 sights:[{name:'Ruinenbereich Grižane',text:'Reste der mittelalterlichen Befestigung; die Wegverhältnisse zur Ruine können steil und steinig sein.',look:'Nur von bequem und legal erreichbaren Stellen schauen; kein Aufstieg bei schlechter Trittsicherheit.',nav:'Kaštel Grižane, Croatia'},{name:'Historischer Dorfkern',text:'Steinhäuser und Kirchenumfeld veranschaulichen den ländlichen Alltag im ehemaligen Herrschaftsgebiet.',look:'Öffentliche Dorfwege nutzen und Bauformen mit Bribir vergleichen.',nav:'Grižane-Belgrad, Croatia'}],
 stories:['Das Netz der neun Vinodoler Gemeinden bestand aus sehr unterschiedlichen Orten: Die Rechtsgemeinschaft ist älter als manche ihrer heute sichtbaren Bauformen.'],
 audio:[['Die neunteilige Landschaft von 1288',`Sie stehen in Grižane-Belgrad, einem Ort, der leicht zu übersehen wäre, wenn man nur nach großen Burgen sucht. Dafür passt er gut zu einer Reise durch das Vinodol. 1288 gehörte Grižane zu neun Gemeinden, deren Rechtsverhältnisse in einem bedeutenden glagolitischen Dokument festgehalten wurden. Für die Frankopanen hatte die Landschaft keinen einzelnen Mittelpunkt. Sie umfasste Gemeinden, Wehrbauten, Felder, Kirchen und Wege. Ein Teil der Bausubstanz ist verschwunden; andere Spuren stehen noch heute. Wenn Sie das Dorf mit Bribir vergleichen, verbindet beide weniger das Aussehen als das historische Rechtssystem. Das macht den Reiz dieses optionalen Stopps aus.`]]
},
{
 id:'haludovo',name:'Haludovo Palace Hotel',label:'Lost Place: nur sicher von außen',tour:'t3',required:true,min:100,lat:45.13113,lon:14.52762,coordsNote:'OSM-Gebäudepolygon; kein legaler Eingang, Navigation daher zu öffentlichem Strand',nav:'Plaža Haludovo, Malinska, Croatia',image:'haludovo',photos:[pic('Haludovo Hotel Palace by architect Boris Magaš.jpg','Boris Magaš / Michelamagas','CC BY-SA 4.0'),pic('Haludovo Palace Hotel krk.jpg','siehe Wikimedia-Dateiseite','Lizenz siehe Dateiseite')],sources:['s15','s16','s23'],
 intro:'Haludovo erzählt eine der unwahrscheinlichsten Geschichten der jugoslawischen Adriaküste: ambitionierte moderne Ferienarchitektur, ein spektakuläres Glücksspiel- und Luxusprojekt, Umbrüche nach 1990 und eine heute weitgehend verlassene Anlage. Besichtigung ausschließlich von öffentlichen Wegen und dem Strand; das Gebäude selbst ist gefährlich und nicht zur Besichtigung freigegeben.',
 history:[
 'In den Jahrzehnten nach dem Zweiten Weltkrieg investierte das sozialistische Jugoslawien stark in internationalen Tourismus. Haludovo entstand auf Krk als großzügiger Urlaubskomplex, der die natürlichen Küstenräume mit einer modernen Freizeitarchitektur verknüpfte. Der Architekt Boris Magaš entwarf den zentralen Hotelbereich. Die Anlage wurde in der Bauphase um 1969 bis 1972 umgesetzt; erste Teile nahmen schon vor dem berühmten Casino-Projekt Gäste auf.',
 '1972 machte eine Kooperation mit dem amerikanischen Penthouse-Gründer Bob Guccione Haludovo international bekannt. Ein Penthouse Adriatic Club mit Glücksspiel und exklusiver Unterhaltung wurde zur medienwirksamen Sensation: Ein westlicher Luxus- und Jetset-Traum sollte mitten im sozialistischen Jugoslawien funktionieren. Die wirtschaftliche Episode war kurz. Sie ist jedoch nur ein Ausschnitt aus der gesamten Hotelgeschichte.',
 'Die Architektur war größer gedacht als ein einzelnes spektakuläres Casino. Öffentliche Räume, Hoteltrakte, Landschaft und Meerzugang sollten ein modernes Urlaubserlebnis schaffen. Historiker der jugoslawischen Architektur betonen, dass diese Anlage die Lebenswelt von Malinska veränderte: Arbeitsplätze, internationale Gäste und neue Formen des Konsums kamen in eine zuvor stark landwirtschaftlich geprägte Umgebung.',
 'Mit dem Zerfall Jugoslawiens, dem Krieg und den ökonomischen Umwälzungen der 1990er Jahre änderten sich die Voraussetzungen grundlegend. Teile des Komplexes dienten zeitweise der Unterbringung von Flüchtlingen. Privatisierung, Eigentümerwechsel und erfolglose Umnutzungspläne folgten. Das zentrale Palace-Hotel empfing nach wissenschaftlicher Darstellung um den Jahreswechsel 2001/2002 seine letzten Gäste.',
 'Heute ist das Palace-Hotel eine Ruine. Der Zustand kann sich bis 2027 stark verändern. Einsturzgefährdete Decken, Scherben, Schadstoffe und privater Grund sind ernsthafte Gründe, es nicht zu betreten. Der öffentliche Strand Haludovo liegt unterhalb des ehemaligen Hotels und wird durch die Tourismusorganisation dokumentiert. Der genaue Zustand der Wege und die Zugangslage sind am Besuchstag zu prüfen.'
 ],
 sights:[
 {name:'Palace-Hauptbau von der öffentlichen Küstenseite',text:'Der zentrale Hotelkörper ist das architektonische Herzstück des Komplexes. Entworfen von Boris Magaš, zeigt er gestaffelte Ebenen, weit auskragende Betonformen und die Verbindung von Hotel und Außenraum. Nicht alle Fassaden müssen vom erlaubten Weg sichtbar sein.',look:'Aus sicherem Abstand die horizontalen Linien, Balkone und mächtigen Betonträger betrachten. Niemals Absperrungen umgehen.',nav:'Plaža Haludovo, Malinska, Croatia'},
 {name:'Ehemaliger Pool- und Terrassenbereich',text:'Der Pool- und Terrassenbereich gehörte zum öffentlichkeitswirksamen Inszenierungsraum des Luxushotels. Sein heutiger Zustand illustriert den Bruch zwischen einstiger Nutzung und Verfall.',look:'Ausschließlich von freigegebenen Wegen aus betrachten. Kein Betreten leerer Becken oder beschädigter Betondecken.',nav:'Plaža Haludovo, Malinska, Croatia'},
 {name:'Strand Haludovo',text:'Der öffentliche Küstenbereich unterhalb des Hotels ist ein legaler Ausgangspunkt für den Außenblick. Der Strand und die Promenade sind eigenständige Teile der Küstenlandschaft.',look:'Von der Promenade aus die Beziehung von Gebäude und Adria erkennen; Badebetrieb und private Flächen respektieren.',nav:'Plaža Haludovo, Malinska, Croatia'},
 {name:'Rajska cesta / Küstenpromenade',text:'Die Spazierverbindung nördlich von Malinska ist als Promenadenlandschaft historisch gewachsen. Wer den öffentlichen Abschnitt nutzt, sieht, wie die Hotelarchitektur in die Küstenlandschaft eingepasst wurde.',look:'Nur einen kurzen, ebenen Abschnitt wählen; die gesamte Promenade ist für diesen Ausflug nicht erforderlich.',nav:'Rajska cesta, Malinska, Croatia'}
 ],
 stories:['Die Erzählungen von berühmten Gästen werden oft stark ausgeschmückt. Eine verlässliche, vollständige Liste prominenter Besucher lässt sich aus seriösen Quellen nicht bestätigen; im Guide werden deshalb keine unbelegten Gäste-Namen als Tatsachen wiederholt.','Das Klischee von Haludovo als „gescheiterter Luxuspalast“ unterschlägt die Arbeitsplätze, die gesellschaftliche Rolle in Malinska und die Flüchtlingsunterbringung während des Krieges.'],
 audio:[
 ['Ein sozialistisches Urlaubsversprechen',`Stellen Sie sich vor, Sie blicken auf eine fast neue Anlage der frühen siebziger Jahre, nicht auf eine Ruine. Die Adriaküste ist zu einer der großen Urlaubsregionen Europas geworden. Das sozialistische Jugoslawien bietet Ferienmöglichkeiten für die eigenen Bürger und öffnet sich zugleich für zahlende Gäste aus Westeuropa und anderen Teilen der Welt. Haludovo entsteht als besonders ambitioniertes Projekt auf der Insel Krk. Der Architekt Boris Magaš entwirft mehr als ein einzelnes Hotelgebäude: ein Zusammenspiel von großen Gemeinschaftsbereichen, Zimmertrakt, Terrassen, Landschaft und Meer. Für Malinska war der Resortkomplex ein massiver Eingriff und zugleich ein Motor wirtschaftlicher Veränderung. Arbeitsplätze entstehen, neue Besucher kommen, die zuvor stärker landwirtschaftlich geprägte Umgebung wandelt sich. Wenn Sie heute Beton und Vegetation nebeneinander sehen, bedenken Sie die anfängliche Absicht: Eine moderne Ferienlandschaft sollte mit der Adria arbeiten und deren Anblick in ein neues Urlaubserlebnis übersetzen.`],
 ['Boris Magaš: Raum statt Fassade',`Die Architektur von Haludovo wird gern unter dem Sammelbegriff Brutalismus eingeordnet. Hilfreicher ist es, nach Räumen zu fragen. Wie bewegen sich Gäste zwischen Eingang, Halle, Terrasse und Meer? Welche Wege sind offen, welche Bereiche privat? Wie erzeugt eine breite Betonplatte Schatten? Was bewirkt die Staffelung von Geschossen? Boris Magaš war ein wichtiger kroatischer Architekt. Ihn beschäftigte, wie moderne Bauten Räume für Gemeinschaft schaffen können. Historische Fotos zeigen ein weit stärker integriertes, elegantes Gesamtkonzept, als der heutige Verfall vermuten lässt. Die Ruine gibt dramatische Bilder her. Aber die beschädigten Terrassen und Träger waren Teile eines kalkulierten räumlichen Erlebnisses. Der Gegensatz zwischen Idee und Zustand macht heute einen Teil der Faszination aus. Die ursprüngliche Architektur sollte darüber nicht aus dem Blick geraten.`],
 ['Die Penthouse-Jahre von 1972',`Dann folgt jene Episode, die Haludovo berühmt gemacht hat. Bob Guccione, Gründer des Männermagazins Penthouse, geht 1972 eine Partnerschaft mit dem Resort ein. Der Penthouse Adriatic Club soll eine internationale Welt aus Glücksspiel, Luxus und spektakulärer Unterhaltung an die jugoslawische Küste bringen. Das wirkt paradox: westlicher Jetset in einem sozialistischen Staat. Die mediale Inszenierung war enorm. Sie verdeckt leicht, dass der Resortbau bereits geplant war. Das Hotel entstand nicht als Kulisse für Guccione. Die Partnerschaft war von kurzer Dauer und wirtschaftlich problematisch. Die populären Geschichten über Stars und millionenschwere Spieler sollten Sie deshalb mit Skepsis hören. Manche Gastlisten werden online oft wiederholt, aber nicht seriös belegt. Gut dokumentiert ist die Sensation der Zusammenarbeit selbst, die das Bild von Haludovo in der internationalen Öffentlichkeit für Jahrzehnte prägen sollte.`],
 ['Arbeit, Alltag und die Menschen hinter dem Luxus',`Ein Resort ist nie nur sein Eigentümer und sein Architekt. Tausende Urlaubstage erfordern Küchenpersonal, Reinigung, Technik, Rezeption, Unterhaltung, Lieferketten und Verwaltung. Die Geschichte von Haludovo wird in einer wissenschaftlichen Untersuchung auch durch Erinnerungen früherer Mitarbeiter und leitender Angestellter erzählt. Sie zeigen, wie stark das Hotel das Leben vor Ort prägte. Menschen fanden hier Beschäftigung und neue Kontakte zu einer internationalen Kundschaft. Die großzügigen öffentlichen Räume zeigten Wohlstand und waren zugleich Orte der Begegnung. Dass Besucher später vor allem das verfallene Gebäude fotografierten, veränderte den öffentlichen Blick. Aus einem sozialen Projekt mit vielen widersprüchlichen Erfahrungen wurde ein einziges Bild des Untergangs. Ein guter historischer Rundgang holt die Personen hinter diesem Bild wieder hervor.`],
 ['Krise, Krieg und Privatisierung',`Als das sozialistische Jugoslawien auseinanderbricht, verändern sich auch die Grundlagen des Tourismus. Der Krieg in den neunziger Jahren stört internationale Reisemuster und beschädigt wirtschaftliche Strukturen. Teile des Haludovo-Komplexes dienen zeitweise der Unterbringung von Flüchtlingen. Dieses Kapitel ist wichtig, und die Kasinogeschichte sollte es nicht überdecken. Danach folgen komplizierte Eigentums- und Privatisierungsprozesse. Pläne zur Wiederbelebung scheitern oder bleiben unvollständig. Das zentrale Palace-Hotel nimmt um den Jahreswechsel 2001 auf 2002 seine letzten regulären Hotelgäste auf. Sein heutiger Zustand geht auf mehrere aufeinanderfolgende Brüche zurück. Fragen Sie sich beim Blick auf die Ruine, welche Entscheidungen über Jahrzehnte nötig gewesen wären, um ein solches Gebäude weiter sinnvoll und sicher zu nutzen.`],
 ['Was von Haludovo bleibt – sicher betrachtet',`Zum Abschluss bleiben Sie auf dem öffentlichen Uferweg. Hier können Sie den Gegensatz zwischen dem weiterlebenden Badeort und der verlassenen Hotelanlage betrachten, ohne das Risiko einer Ruinenbegehung einzugehen. Haludovo ist Privatbesitz, und die beschädigten Gebäude sind für Besucher nicht frei zugänglich. Zerbrochenes Glas, instabile Decken und lose Bauteile machen ein Eindringen gefährlich. Sie brauchen die Innenräume nicht zu betreten, um die Geschichte zu verstehen. Die Architektur lässt sich von außen lesen; historische Aufnahmen ergänzen das, was heute zerstört oder verdeckt ist. Der Ort stellt eine offene Frage, die über Kroatien hinausreicht: Was geschieht mit den großen touristischen Zukunftsversprechen vergangener Gesellschaften, wenn Wirtschaft, Besitz und politische Wirklichkeit sich grundlegend verändern? Eine einfache Antwort gibt es nicht. Lohnend ist der Blick von außen trotzdem.`]
 ]
}
];
