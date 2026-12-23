// Contenu rédigé à la main : aventure, carte et conseils par zone.
// [Nom de zone] dans un texte devient un lien.
const CHAPITRES = [
 {t:"Le départ de Bonaugure", niv:"5 à 9", z:["Bonaugure","Route 201","Rive du Lac Vérité","Lac Vérité","Littorella","Route 202","Féli-Cité","Route 203","Entrée de Charbourg"], e:[
  "Sortez de chez vous à [Bonaugure], retrouvez votre rival René et suivez-le par la [Route 201] jusqu'au [Lac Vérité].",
  "Dans la mallette du Professeur Sorbier, choisissez Tortipouss (Plante), Ouisticram (Feu) ou Tiplouf (Eau), puis battez l'Étourmi sauvage.",
  "Allez à [Littorella] : le Professeur Sorbier vous remet le Pokédex. Revenez voir votre mère, qui vous donne les Notes d'Aventure, et prenez le Colis chez la mère de René.",
  "Sur la [Route 202], Aurore ou Louka montre comment capturer un Pokémon et vous offre 20 Poké Balls.",
  "À [Féli-Cité], donnez le Colis à René dans l'École des Dresseurs : vous recevez la Carte. Répondez aux trois Arlequins pour échanger leurs Bons contre la Pokémontre.",
  "Battez René à l'entrée de la [Route 203] (deux Pokémon, niveaux 7 et 9), puis rejoignez l'[Entrée de Charbourg] : le Montagnard donne la CT98 Éclate-Roc."]},
 {t:"Badge Charbon", niv:"10 à 14", b:"Pierrick", ville:"Charbourg", cs:"Éclate-Roc", z:["Charbourg","Mine de Charbourg","Musée Minier de Charbourg","Route 207"], e:[
  "Le Champion Pierrick n'est pas à l'Arène de [Charbourg] : allez le chercher au fond de la [Mine de Charbourg].",
  "Battez Pierrick (type Roche). Un Pokémon Eau ou Plante suffit ; avec Ouisticram, entraînez-le jusqu'à Chimpenfeu ou capturez un Machoc sur la [Route 207].",
  "Le badge permet d'utiliser Éclate-Roc hors combat."]},
 {t:"Floraville et la Team Galaxie", niv:"14 à 18", z:["Route 204","Chemin Rocheux (Sinnoh)","Floraville","Pré de Floraville","Parc Éolien","Route 205","Forêt de Vestigion"], e:[
  "Retournez à [Féli-Cité] : Aurore ou Louka se bat à vos côtés en duo contre deux Sbires de la Team Galaxie. Le président de Pokémontre S.A. donne aussi le Mémo.",
  "Montez par la [Route 204] et traversez le [Chemin Rocheux (Sinnoh)] avec Éclate-Roc pour atteindre [Floraville].",
  "Chassez les Sbires du [Pré de Floraville] : le vieil homme vous donne la Clé Parc Éolien et du Miel.",
  "Entrez dans la centrale du [Parc Éolien] et battez l'Admin Mars (Chaffreux niveau 16).",
  "Par la [Route 205], gagnez la [Forêt de Vestigion], que Sara traverse avec vous en soignant votre équipe après chaque combat."]},
 {t:"Badge Forêt", niv:"18 à 22", b:"Flo", ville:"Vestigion", cs:"Coupe", z:["Vestigion","Centre Galaxie de Vestigion","Vieux Château","Grands Souterrains"], e:[
  "À [Vestigion], voyez l'Homme des Souterrains à côté du Centre Pokémon : il donne l'Explorakit, qui ouvre les [Grands Souterrains].",
  "Battez Flo (type Plante). Feu, Vol et Insecte sont efficaces ; méfiez-vous de Roserade niveau 22.",
  "Avec la CT93 Coupe donnée par Cynthia, dégagez l'entrée du [Centre Galaxie de Vestigion] et battez l'Admin Jupiter (Moufflair niveau 20).",
  "Le patron de la boutique de vélos, libéré, vous offre la Bicyclette.",
  "Facultatif : avec Coupe, visitez le [Vieux Château] dans la forêt."]},
 {t:"Du Mont Couronné à Voilaroc", niv:"20 à 26", z:["Route 206","Grotte des Égarés","Mont Couronné","Route 208","Unionpolis","Square Paisible","Route 209","Tour Perdue","Bonville","Ruines de Bonville","Route 210","Route 215"], e:[
  "Descendez la piste cyclable de la [Route 206]. Sur la [Route 207], Aurore ou Louka vous remet le Cherch'Combat et le Radar à Objets.",
  "Traversez la partie sud du [Mont Couronné], puis la [Route 208] jusqu'à [Unionpolis].",
  "Battez René à la sortie d'[Unionpolis] (niveaux 19 à 21). L'Arène ne se fera que plus tard.",
  "Au [Square Paisible], promenez un Pokémon : il pourra ensuite vous suivre partout.",
  "Suivez la [Route 209] : le Pêcheur donne la Super Canne. En haut de la [Tour Perdue], récupérez la CT96 Force et la Rune Purifiante.",
  "Passez par [Bonville] (Pension Pokémon), la [Route 210] puis la [Route 215] vers l'est. Des Psykokwak bloquent encore le nord de la Route 210."]},
 {t:"Badge Pavé", niv:"26 à 30", b:"Mélina", ville:"Voilaroc", cs:"Vol", z:["Voilaroc","Centre Commercial de Voilaroc","Hangar Galaxie"], e:[
  "Battez Mélina à [Voilaroc] (type Combat, Lucario niveau 30). Les types Vol et Psy sont conseillés ; contre Lucario, utilisez Feu ou Sol.",
  "Aidez Aurore ou Louka devant le [Hangar Galaxie] contre les Sbires, puis ramassez la CT94 Vol à l'intérieur."]},
 {t:"Badge Palustre", niv:"27 à 32", b:"Lovis", ville:"Verchamps", cs:"Anti-Brume", z:["Route 214","Grotte du Ruinophile","Rive du Lac Courage","Route 213","Verchamps","Grand Marais"], e:[
  "Prenez la [Route 214] vers le sud, longez la [Rive du Lac Courage] et descendez la plage de la [Route 213] jusqu'à [Verchamps].",
  "Battez Lovis (type Eau, Mustéflott niveau 30). Plante et Électrik marchent bien, sauf contre Maraiste, qui craint seulement Plante.",
  "Battez René à [Verchamps] (niveaux 26 à 31) et prenez la CT97 Anti-Brume à l'entrée du [Grand Marais].",
  "Poursuivez le Sbire jusqu'à la [Rive du Lac Courage] et battez-le : Cynthia vous confie le Remède Secret."]},
 {t:"Badge Fantôme", niv:"32 à 36", b:"Kiméra", ville:"Unionpolis", cs:"Surf", z:["Célestia","Route 211","Route 212","Manoir Pokémon (Sinnoh)"], e:[
  "Sur la [Route 210], soignez les Psykokwak avec le Remède Secret. Cynthia vous donne le Vieux Grigri. Traversez le brouillard avec Anti-Brume.",
  "À [Célestia], battez le Sbire devant les ruines et montrez le Vieux Grigri à la grand-mère de Cynthia : elle vous donne la CT95 Surf.",
  "Retournez à [Unionpolis] et battez Kiméra (type Spectre, Magirêve niveau 36). Utilisez Ténèbres ou Spectre ; les attaques Normal et Combat ne font rien.",
  "Avec Surf, complétez la [Route 212], son [Manoir Pokémon (Sinnoh)] et les zones d'eau déjà visitées."]},
 {t:"Badge Mine", niv:"36 à 39", b:"Charles", ville:"Joliberges", cs:"Force", z:["Route 218","Joliberges","Île de Fer","Forge Fuego","Route 219","Chenal 220","Route 221"], e:[
  "Depuis [Féli-Cité], traversez la [Route 218] en surfant. René vous attend sur le pont de [Joliberges] (niveaux 32 à 37).",
  "Facultatif mais conseillé : prenez le bateau pour l'[Île de Fer]. Faites équipe avec Armand, qui vous offre un Œuf de Riolu.",
  "Battez Charles (type Acier, Bastiodon niveau 39). Combat et Sol sont redoutables ; Bastiodon prend quatre fois les dégâts des deux.",
  "Retrouvez le Professeur Sorbier à la bibliothèque : une secousse frappe la région."]},
 {t:"Les trois lacs et le Badge Glaçon", niv:"38 à 42", b:"Gladys", ville:"Frimapic", cs:"Escalade", z:["Lac Courage","Route 216","Route 217","Frimapic","Rive du Lac Savoir","Lac Savoir"], e:[
  "Le [Lac Courage] est à sec : entrez dans la grotte et battez l'Admin Saturne (Coatox niveau 37).",
  "Au [Lac Vérité], battez l'Admin Mars (Chaffreux niveau 39) pour secourir Aurore ou Louka.",
  "Par le nord du [Mont Couronné], affrontez la neige des [Route 216] et [Route 217]. Ramassez la CT100 Escalade derrière la première maison.",
  "Battez Gladys à [Frimapic] (type Glace, Blizzaroi niveau 42). Feu est le meilleur choix, avec Acier et Roche en renfort.",
  "Allez voir René au [Lac Savoir] : la Team Galaxie est déjà repartie avec le dernier Pokémon des lacs."]},
 {t:"Contre la Team Galaxie", niv:"40 à 48", z:["Centre Galaxie de Voilaroc","Colonnes Lances"], e:[
  "À [Voilaroc], trouvez la Clé Galaxie dans le [Hangar Galaxie], puis entrez dans le [Centre Galaxie de Voilaroc].",
  "Battez Hélio, qui vous laisse la Master Ball, puis l'Admin Saturne. Libérez Créhelf, Créfollet et Créfadet.",
  "Montez au sommet du [Mont Couronné] par l'accès sud. Il faut Surf, Force, Éclate-Roc et Escalade.",
  "Aux [Colonnes Lances], combattez Mars et Jupiter aux côtés de René, puis Hélio (Dimoret niveau 48).",
  "Capturez Dialga (Diamant Étincelant) ou Palkia (Perle Scintillante), niveau 47. Sauvegardez avant."]},
 {t:"Badge Phare", niv:"46 à 50", b:"Tanguy", ville:"Rivamar", cs:"Cascade", z:["Route 222","Rivamar"], e:[
  "Après les Colonnes Lances, la [Route 222] est ouverte. Suivez-la jusqu'à [Rivamar].",
  "Adrien vous envoie au Phare Panorama pour rendre sa motivation à Tanguy.",
  "Battez Tanguy (type Électrik, Luxray niveau 49). Sol règle presque tout, mais Octillery (Eau) demande Plante ou Électrik.",
  "Jasmine vous donne la CT99 Cascade."]},
 {t:"Route Victoire et Ligue Pokémon", niv:"50 à 66", z:["Chenal 223","Route Victoire (Sinnoh)","Ligue Pokémon (Sinnoh)"], e:[
  "Remontez le [Chenal 223] et la cascade, puis traversez la [Route Victoire (Sinnoh)]. Toutes les CS sont utiles.",
  "Devant la [Ligue Pokémon (Sinnoh)], achetez des Guérisons et des Rappels, puis battez René une dernière fois (niveaux 49 à 55).",
  "Enchaînez le Conseil 4 : Aaron (Insecte), Terry (Sol), Adrien (Feu) et Lucio (Psy). Vous pouvez vous soigner entre deux salles, seulement avec vos objets.",
  "Battez Cynthia. Gardez une attaque Glace ou Fée pour Carchacrok niveau 66, et de quoi battre Milobellus et Spiritomb."]},
 {t:"Après la Ligue", niv:"50 et plus", z:["Parc Rosa Rugosa","Route 224","Paradis Fleuri","Source des Adieux","Grotte du Retour","Temple de Frimapic","Île Pleine Lune","Aire de Combat","Parc des Combats","Route 225","Aire de Survie","Chenal 226","Route 227","Mont Abrupt","Route 228","Route 229","Aire de Détente","Chenal 230","Île Nouvellune","Salle Originelle"], e:[
  "Voyez tous les Pokémon du Pokédex de Sinnoh (les voir suffit), puis allez au laboratoire de [Littorella] : vous obtenez le Pokédex National et le Poké Radar.",
  "À [Frimapic], prenez le bateau pour l'[Aire de Combat] : de nouvelles routes et la Tour de Combat vous attendent.",
  "Au bout de la [Route 221], le [Parc Rosa Rugosa] permet de capturer les légendaires de Kanto, Johto et Hoenn contre des Éclats Étranges trouvés dans les [Grands Souterrains].",
  "Capturez Créfadet au [Lac Courage], Créhelf au [Lac Savoir], et réveillez Créfollet au [Lac Vérité] : il parcourt ensuite Sinnoh.",
  "Trouvez Giratina dans la [Grotte du Retour], Heatran au [Mont Abrupt], Cresselia sur l'[Île Pleine Lune] et Regigigas au [Temple de Frimapic] (avec Regirock, Regice et Registeel dans l'équipe).",
  "Réaffrontez chaque jour les huit Champions, avec des équipes de niveau 64 à 75, puis la Ligue, plus forte à la deuxième et à la troisième victoire."]}
];

// nom, x, y, type : v ville, r route, m eau, g grotte ou montagne, l lac, b bâtiment, p parc
const LIEUX = [
["Bonaugure",12,66,"v"],["Route 201",12,60,"r"],["Rive du Lac Vérité",6,60,"r"],["Lac Vérité",6,54.5,"l"],["Littorella",19,60,"v"],["Route 202",19,54,"r"],["Féli-Cité",19,48,"v"],["Route 203",24.5,48,"r"],["Entrée de Charbourg",29.5,48,"g"],["Charbourg",35,48,"v"],["Mine de Charbourg",35,54,"g"],["Musée Minier de Charbourg",40,50.5,"b"],["Route 207",35,41,"r"],["Route 204",19,42,"r"],["Chemin Rocheux (Sinnoh)",24.5,42,"g"],["Floraville",19,36,"v"],["Pré de Floraville",13,36,"p"],["Route 205",25,31,"r"],["Parc Éolien",27,36.5,"b"],["Forge Fuego",15,30.5,"b"],["Forêt de Vestigion",25,25,"p"],["Vieux Château",19,22.5,"b"],["Vestigion",33,23,"v"],["Centre Galaxie de Vestigion",31,17.5,"b"],["Route 206",35,32,"r"],["Grotte des Égarés",40,33,"g"],["Mont Couronné",47,36,"g"],["Route 208",54,41,"r"],["Unionpolis",61,41,"v"],["Square Paisible",60,35.5,"p"],["Route 209",67,41,"r"],["Tour Perdue",72.5,38,"b"],["Bonville",67,33,"v"],["Ruines de Bonville",72.5,33,"g"],["Route 210",66,23,"r"],["Route 215",75,24,"r"],["Voilaroc",83,24,"v"],["Centre Commercial de Voilaroc",78,18.5,"b"],["Centre Galaxie de Voilaroc",83,18.5,"b"],["Hangar Galaxie",88,20.5,"b"],["Route 214",83,32,"r"],["Grotte du Ruinophile",78,30,"g"],["Source des Adieux",89,32,"l"],["Grotte du Retour",90,27,"g"],["Rive du Lac Courage",83,41,"r"],["Lac Courage",77.5,43.5,"l"],["Route 213",82,50,"r"],["Verchamps",75,55,"v"],["Grand Marais",74.5,49.5,"p"],["Route 212",63,55,"r"],["Manoir Pokémon (Sinnoh)",57.5,51,"b"],["Célestia",55,23,"v"],["Route 211",41,23,"r"],["Colonnes Lances",47,29,"b"],["Salle Originelle",51.5,27.5,"b"],["Route 218",12,48,"m"],["Joliberges",5,46,"v"],["Île de Fer",5,37,"g"],["Île Pleine Lune",4,28,"p"],["Île Nouvellune",9.5,23,"p"],["Route 219",19,66,"m"],["Chenal 220",26,69,"m"],["Route 221",34,69,"r"],["Parc Rosa Rugosa",42,68,"p"],["Route 216",42,15,"r"],["Route 217",37,10,"r"],["Rive du Lac Savoir",37,4.5,"r"],["Lac Savoir",31,4.5,"l"],["Frimapic",44,4.5,"v"],["Temple de Frimapic",50,3.5,"b"],["Route 222",90,42,"r"],["Rivamar",97,45,"v"],["Chenal 223",99,38,"m"],["Route Victoire (Sinnoh)",99,31.5,"g"],["Ligue Pokémon (Sinnoh)",98,25,"b"],["Route 224",105,30,"r"],["Paradis Fleuri",105,23.5,"p"],["Aire de Combat",64,12,"v"],["Parc des Combats",63,6,"b"],["Route 225",71,6.5,"r"],["Aire de Survie",78,6.5,"v"],["Chenal 226",85,7.5,"m"],["Route 227",86,2.5,"r"],["Mont Abrupt",93,2.5,"g"],["Route 228",93,8,"r"],["Route 229",93,13.5,"r"],["Aire de Détente",100,13.5,"v"],["Chenal 230",78,13,"m"]];

// A|direction de B vue de A|B   (N S E O, ou I pour un lieu à l'intérieur ou accessible sur place, B pour bateau)
const LIENS = `Bonaugure|N|Route 201
Route 201|O|Rive du Lac Vérité
Rive du Lac Vérité|N|Lac Vérité
Route 201|E|Littorella
Littorella|N|Route 202
Littorella|S|Route 219
Route 219|S|Chenal 220
Chenal 220|E|Route 221
Route 221|E|Parc Rosa Rugosa
Route 202|N|Féli-Cité
Féli-Cité|O|Route 218
Route 218|O|Joliberges
Joliberges|B|Île de Fer
Joliberges|B|Île Pleine Lune
Joliberges|B|Île Nouvellune
Féli-Cité|E|Route 203
Route 203|E|Entrée de Charbourg
Entrée de Charbourg|E|Charbourg
Charbourg|S|Mine de Charbourg
Charbourg|I|Musée Minier de Charbourg
Charbourg|N|Route 207
Route 207|N|Route 206
Route 207|E|Mont Couronné
Féli-Cité|N|Route 204
Route 204|I|Chemin Rocheux (Sinnoh)
Route 204|N|Floraville
Floraville|N|Pré de Floraville
Floraville|E|Route 205
Pré de Floraville|N|Forge Fuego
Route 205|O|Forge Fuego
Route 205|I|Parc Éolien
Route 205|N|Forêt de Vestigion
Forêt de Vestigion|I|Vieux Château
Route 205|E|Vestigion
Vestigion|N|Centre Galaxie de Vestigion
Vestigion|S|Route 206
Vestigion|E|Route 211
Route 206|I|Grotte des Égarés
Route 211|I|Mont Couronné
Route 211|E|Célestia
Mont Couronné|E|Route 208
Mont Couronné|N|Route 216
Mont Couronné|I|Colonnes Lances
Colonnes Lances|I|Salle Originelle
Route 208|E|Unionpolis
Unionpolis|N|Square Paisible
Unionpolis|E|Route 209
Unionpolis|S|Route 212
Route 209|I|Tour Perdue
Route 209|N|Bonville
Bonville|I|Ruines de Bonville
Bonville|N|Route 210
Route 210|O|Célestia
Route 210|E|Route 215
Route 215|E|Voilaroc
Voilaroc|I|Centre Commercial de Voilaroc
Voilaroc|N|Centre Galaxie de Voilaroc
Voilaroc|I|Hangar Galaxie
Hangar Galaxie|I|Centre Galaxie de Voilaroc
Voilaroc|S|Route 214
Route 214|I|Grotte du Ruinophile
Route 214|E|Source des Adieux
Source des Adieux|I|Grotte du Retour
Route 214|S|Rive du Lac Courage
Rive du Lac Courage|O|Lac Courage
Rive du Lac Courage|S|Route 213
Rive du Lac Courage|E|Route 222
Route 213|O|Verchamps
Verchamps|N|Grand Marais
Verchamps|O|Route 212
Route 212|I|Manoir Pokémon (Sinnoh)
Route 222|E|Rivamar
Rivamar|N|Chenal 223
Chenal 223|N|Ligue Pokémon (Sinnoh)
Ligue Pokémon (Sinnoh)|I|Route Victoire (Sinnoh)
Route Victoire (Sinnoh)|E|Route 224
Route 224|N|Paradis Fleuri
Route 216|N|Route 217
Route 217|N|Rive du Lac Savoir
Rive du Lac Savoir|N|Lac Savoir
Rive du Lac Savoir|E|Frimapic
Frimapic|N|Temple de Frimapic
Frimapic|B|Aire de Combat
Aire de Combat|N|Route 225
Aire de Combat|I|Parc des Combats
Aire de Combat|E|Chenal 230
Route 225|E|Aire de Survie
Aire de Survie|E|Chenal 226
Chenal 226|N|Route 227
Route 227|N|Mont Abrupt
Chenal 226|E|Route 228
Route 228|S|Route 229
Route 229|O|Chenal 230
Route 229|S|Aire de Détente
Vestigion|I|Grands Souterrains`.split("\n").map(l=>l.split("|"));

const CONSEILS = {
"Bonaugure":"Votre village de départ. Pas de Centre Pokémon : votre mère soigne votre équipe gratuitement. Surf donne accès à l'étang.",
"Route 201":"Une petite route sans Dresseur. La vendeuse de la Boutique Pokémon y offre 10 Potions : ne la ratez pas.",
"Rive du Lac Vérité":"Un court passage boisé entre la Route 201 et le lac.",
"Lac Vérité":"Vous y choisissez votre premier Pokémon, puis vous y revenez pendant l'affaire des trois lacs. Créfollet y attend après les Colonnes Lances.",
"Littorella":"Le laboratoire du Professeur Sorbier est ici. Revenez-y pour le Pokédex National et le Poké Radar.",
"Route 202":"Premiers Dresseurs et leçon de capture. Lixy, attrapable ici, reste solide toute l'aventure.",
"Féli-Cité":"La grande ville de l'ouest. Repassez-y après chaque badge : le président de Pokémontre S.A. ajoute des logiciels à votre Pokémontre.",
"Route 203":"René vous attend à l'entrée. Soignez-vous à Féli-Cité avant d'avancer.",
"Entrée de Charbourg":"Le Montagnard donne la CT98 Éclate-Roc. Le sous-sol demande Éclate-Roc, puis Surf et Force : revenez-y plus tard.",
"Charbourg":"Première Arène, type Roche. Pierrick se trouve d'abord dans la mine.",
"Mine de Charbourg":"Petite grotte sur deux niveaux. Pierrick y montre comment utiliser Éclate-Roc.",
"Musée Minier de Charbourg":"C'est ici que l'on ranime les fossiles trouvés dans les Grands Souterrains.",
"Route 207":"Le bas est accessible dès Charbourg. Il faut arriver de la Route 206 à Bicyclette pour atteindre l'est et le Mont Couronné.",
"Route 204":"Coupée en deux par le Chemin Rocheux. Le nord s'atteint avec Éclate-Roc, quelques recoins avec Coupe.",
"Chemin Rocheux (Sinnoh)":"Passage obligatoire entre Féli-Cité et Floraville. Surf ouvre une seconde partie.",
"Floraville":"Le village des fleurs. La fleuriste donne le Kwakarrosoir et une Baie par jour.",
"Pré de Floraville":"Le vieil homme vend du Miel à 100 ₽. Un arbre à Miel badigeonné attire un Pokémon après 6 heures.",
"Route 205":"Longue route coupée par la forêt. Le sud mène au Parc Éolien, le nord à Vestigion.",
"Parc Éolien":"Revenez un vendredi après avoir battu Mars : un Baudrive apparaît devant la centrale.",
"Forge Fuego":"Accessible en surfant depuis la Route 205. Bon endroit pour les types Feu et Acier.",
"Forêt de Vestigion":"Sara vous accompagne et vous soigne : profitez-en pour gagner des niveaux.",
"Vieux Château":"Un manoir hanté, accessible avec Coupe. Motisma s'y cache dans la télévision, la nuit et avec le Pokédex National.",
"Vestigion":"Deuxième Arène, type Plante. Ne partez pas sans l'Explorakit ni la Bicyclette.",
"Centre Galaxie de Vestigion":"Quatre étages de Sbires jusqu'à Jupiter. Il faut Coupe pour entrer.",
"Route 206":"La piste cyclable passe au-dessus d'une vallée. La vallée s'explore depuis la Route 207 avec Coupe.",
"Grotte des Égarés":"L'entrée cachée sous la piste cyclable abrite Griknot et la CT26 Séisme : l'une des meilleures étapes du début de partie.",
"Mont Couronné":"La montagne se traverse en plusieurs fois : au sud vers Unionpolis, au nord vers Frimapic et Célestia, puis jusqu'au sommet. Barpau se pêche dans le lac souterrain, sur quatre cases qui changent.",
"Route 208":"Le Maître des Baies offre une Baie par jour. Un Karatéka donne une Clé de Voûte, utile pour Spiritomb.",
"Unionpolis":"Le grand carrefour de Sinnoh. Les Super Shows Concours y ont lieu et l'Arène Spectre s'ouvre après le quatrième badge.",
"Square Paisible":"Certains Pokémon peuvent s'y promener avec vous. Ils ramassent des objets et vous suivent ensuite partout.",
"Route 209":"La tour brisée accueille la Clé de Voûte. Parlez ensuite à 32 personnages des Grands Souterrains pour faire apparaître Spiritomb.",
"Tour Perdue":"Montez jusqu'au sommet pour la CT96 Force. Le brouillard des derniers étages se lève avec Anti-Brume.",
"Bonville":"La Pension garde vos Pokémon et produit des Œufs. Les ruines à l'est abritent les Zarbi.",
"Ruines de Bonville":"Chaque salle cache des formes de Zarbi différentes. Montrez-les au garçon du village pour des Capsules Balls.",
"Route 210":"Le sud mène à la Route 215. Le nord, très brumeux, demande le Remède Secret puis Anti-Brume.",
"Route 215":"Route pluvieuse : les attaques Eau y sont plus fortes, les attaques Feu plus faibles.",
"Voilaroc":"Troisième Arène, type Combat. Revenez-y plus tard pour prendre d'assaut la base de la Team Galaxie.",
"Centre Commercial de Voilaroc":"Le plus grand magasin de Sinnoh : soins, objets de combat, vitamines et CT. Poképédia ne détaille pas encore son stock dans ces versions.",
"Centre Galaxie de Voilaroc":"Un labyrinthe de téléporteurs. Il faut la Clé Galaxie du Hangar.",
"Hangar Galaxie":"D'abord pour la CT94 Vol, puis pour la Clé Galaxie.",
"Route 214":"Route facile vers le sud. Un Ruinophile y creuse sa grotte.",
"Grotte du Ruinophile":"Elle s’agrandit à 10 puis 26 formes de Zarbi rencontrées.",
"Source des Adieux":"Accessible par le Chemin de la Source, au bord de la Route 214, après le Pokédex National.",
"Grotte du Retour":"Traversez les salles jusqu'à trouver trois piliers en moins de trente salles : Giratina vous attend après le troisième.",
"Rive du Lac Courage":"L'hôtel et le restaurant 7 Étoiles bordent la route. Les créateurs du jeu y remettent les Charmes après la Ligue.",
"Lac Courage":"Asséché par la Team Galaxie pendant l'histoire, il redevient normal après les Colonnes Lances. Créfadet s'y trouve alors.",
"Route 213":"Une longue plage. Surf et Escalade ouvrent beaucoup de recoins ; Morimoto se bat à l'hôtel après la Ligue.",
"Verchamps":"Quatrième Arène, type Eau. Le Grand Marais est juste au nord.",
"Grand Marais":"Parc Safari à 500 ₽ : 30 Safari Balls, sans combat. Les jumelles de l'étage montrent le Pokémon rare du jour.",
"Route 212":"Le nord est sec et passe devant le Manoir. Le sud est un marécage sous la pluie, où l'on s'enlise.",
"Manoir Pokémon (Sinnoh)":"Après le Pokédex National, parlez à M. Décorum : chaque jour, il annonce un Pokémon rare dans son Jardin Trophée.",
"Célestia":"Un village ancien autour de ses ruines. La grand-mère de Cynthia donne la CT95 Surf.",
"Route 211":"Coupée en deux par le Mont Couronné : l'ouest part de Vestigion, l'est mène à Célestia.",
"Colonnes Lances":"Le sommet du Mont Couronné. Venez soigné, avec des Balls : vous y affrontez Hélio, puis Dialga ou Palkia.",
"Salle Originelle":"Arceus. Il faut la version 1.3.0, une sauvegarde de Légendes Pokémon : Arceus dont toutes les missions principales sont finies, et avoir battu Cynthia.",
"Route 218":"Une bande d'eau à traverser avec Surf. L'assistant de Sorbier vous attend dans le bâtiment ouest.",
"Joliberges":"Sixième Arène, type Acier. Le port mène à l'Île de Fer.",
"Île de Fer":"Une ancienne mine pleine de Dresseurs. Avec Armand, votre équipe est soignée après chaque combat.",
"Île Pleine Lune":"Après la Ligue, un enfant de Joliberges est prisonnier d'un cauchemar : son père, le marin, vous conduit à Cresselia.",
"Île Nouvellune":"Darkrai. La Carte Membre a été distribuée au printemps 2022 seulement ; l'île n'est plus accessible sans elle.",
"Route 219":"Une petite plage au sud de Littorella. Surf ouvre le Chenal 220.",
"Chenal 220":"Chemin maritime vers la Route 221 et le Parc Rosa Rugosa.",
"Route 221":"Un homme y demande un Pokémon d'un niveau précis et offre une ceinture. Le Parc Rosa Rugosa est au bout.",
"Parc Rosa Rugosa":"Chaque tablette coûte 3 Éclats Étranges S ou 1 Éclat Étrange L. Les Tablettes Johto et Arc-en-ciel sont propres à Diamant, Kanto et Tempête à Perle.",
"Route 216":"La neige ralentit la marche. Une maison permet de se reposer.",
"Route 217":"Blizzard permanent. La CT100 Escalade se cache derrière la première maison en venant du sud.",
"Rive du Lac Savoir":"Un sentier enneigé entre la Route 217, le lac et Frimapic.",
"Lac Savoir":"Le lac le plus au nord. Créhelf s'y trouve après les Colonnes Lances.",
"Frimapic":"Septième Arène, type Glace. Le bateau du port mène à la Zone de Combat après la Ligue.",
"Temple de Frimapic":"Ouvert après le Pokédex National. Regigigas ne s'éveille qu'avec Regirock, Regice et Registeel dans votre équipe.",
"Route 222":"Fermée jusqu'à la fin de l'affaire des Colonnes Lances. Le Fan Club des Pikachu habite le long de la route.",
"Rivamar":"Huitième Arène, type Électrik. Le marché vend des Sceaux.",
"Chenal 223":"Longue traversée en Surf. Des îlots permettent de souffler.",
"Route Victoire (Sinnoh)":"Prévoyez des Repousses et des Rappels. Une partie arrière, ouverte après le Pokédex National, mène à la Route 224.",
"Ligue Pokémon (Sinnoh)":"Cascade permet d'atteindre l'entrée. Cinq combats d'affilée : le Conseil 4, puis Cynthia.",
"Route 224":"Accessible par la Route Victoire après le Pokédex National.",
"Paradis Fleuri":"Shaymin. La Lettre Chen a été distribuée en 2022 seulement ; le passage ne s'ouvre plus sans elle.",
"Aire de Combat":"Première étape de la Zone de Combat. René vous y défie le week-end.",
"Parc des Combats":"La Tour de Combat rapporte des PCo, à échanger ici contre des objets et des CT.",
"Route 225":"Relief accidenté vers l'Aire de Survie. Beaucoup de Dresseurs forts.",
"Aire de Survie":"Le dernier point de ravitaillement avant le Mont Abrupt.",
"Chenal 226":"Il faut Surf et Escalade pour tout voir.",
"Route 227":"Une route de cendres qui grimpe vers le volcan.",
"Mont Abrupt":"Un volcan sur deux ensembles de grottes. Terminez l'exploration avec Baraud, puis revenez capturer Heatran.",
"Route 228":"Tempête de sable permanente.",
"Route 229":"Beaucoup d'herbes hautes et de Pokémon Insecte.",
"Aire de Détente":"Une station balnéaire paisible. Le Club Ruban accueille les Pokémon qui ont au moins dix Rubans.",
"Chenal 230":"Un chenal calme entre la Route 229 et l'Aire de Combat.",
"Grands Souterrains":"Appuyez sur Y après avoir reçu l'Explorakit. Creusez les murs pour trouver Sphères, fossiles et statues, et visitez les cachettes : les Pokémon y sont visibles et souvent introuvables en surface. Leur niveau suit vos badges."
};
const CS = {"Éclate-Roc":"CT98","Coupe":"CT93","Vol":"CT94","Anti-Brume":"CT97","Surf":"CT95","Force":"CT96","Escalade":"CT100","Cascade":"CT99"};
