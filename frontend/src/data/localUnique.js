// Contenu propre à chaque commune : faits de terrain + phrases composées différemment selon la commune et le service.
// Objectif : qu'aucune page locale ne soit interchangeable avec une autre.

const C = (o) => o;
export const CITY = {
  lisieux: C({ tprob: "les grosses branches de pavillon qui touchent les toitures", hook: "vallée de la Touques", setting: "Lisieux s'étire dans la vallée de la Touques, entre coteaux boisés et plateau", housing: "maisons de ville anciennes, pavillons des années 1970 et jardins de coteau", weather: "des vents d'ouest qui s'engouffrent dans la vallée et un sol argileux lourd en hiver", soil: "sol argileux, frais et profond", trees: ["les tilleuls", "les marronniers", "les bouleaux"], hedges: ["thuyas", "lauriers", "charmilles"], plants: ["hortensias", "rosiers", "arbustes à fleurs"], problem: "les grosses branches de pavillon qui touchent les toitures", spot: ["le centre ancien", "les coteaux"], near: ["Saint-Désir", "Rocques"], season: "les feuilles de tilleuls et de marronniers qui bouchent les gouttières dès octobre" }),
  orbec: C({ tprob: "les fruitiers vieillissants qui perdent de grosses charpentières", hook: "vallée de l'Orbiquet", setting: "Orbec occupe la vallée de l'Orbiquet, au milieu d'herbages et de vergers", housing: "maisons à pans de bois du centre, longères et pavillons en lisière de bourg", weather: "une humidité marquée en fond de vallée et un vent plus vif sur les hauteurs", soil: "sol argileux de fond de vallée, humide au printemps", trees: ["les pommiers à cidre", "les chênes de talus", "les saules"], hedges: ["haies vives", "charmilles", "lauriers"], plants: ["pommiers à fleurs", "hortensias", "vivaces rustiques"], problem: "les fruitiers vieillissants qui perdent de grosses charpentières", spot: ["le centre-bourg", "les hauteurs autour d'Orbec"], near: ["Cernay", "Saint-Martin-de-Bienfaite"], season: "la chute des pommes et des feuilles qui encombre les pelouses en automne" }),
  vimoutiers: C({ tprob: "les frênes affaiblis qui laissent tomber du bois mort", hook: "vallée de la Vie", setting: "Vimoutiers longe la Vie, dans un paysage de bocage et de pommiers", housing: "maisons reconstruites après-guerre, pavillons et fermes à colombages aux alentours", weather: "des fonds de vallée humides et des plateaux ventés", soil: "sol limoneux-argileux, frais", trees: ["les pommiers de vergers", "les frênes", "les hêtres"], hedges: ["haies bocagères", "thuyas", "charmilles"], plants: ["pommiers d'ornement", "rosiers", "arbustes de bocage"], problem: "les frênes affaiblis qui laissent tomber du bois mort", spot: ["le centre", "la vallée de la Vie"], near: ["Les Champeaux-en-Auge", "Canapville"], season: "les herbes qui repartent vite après les pluies d'automne" }),
  falaise: C({ tprob: "les arbres isolés très exposés au vent de plaine", hook: "plaine de Falaise", setting: "Falaise domine la vallée de l'Ante, au bord d'une plaine céréalière ouverte", housing: "maisons de bourg en pierre, pavillons récents et grands terrains périphériques", weather: "des vents dégagés sur la plaine et un sol calcaire qui sèche plus vite qu'ailleurs en Pays d'Auge", soil: "sol calcaire, caillouteux et drainant", trees: ["les érables", "les tilleuls", "les noyers"], hedges: ["thuyas", "lauriers", "haies champêtres"], plants: ["lavandes", "graminées", "arbustes résistants à la sécheresse"], problem: "les arbres isolés très exposés au vent de plaine", spot: ["le bourg", "les pavillons de périphérie"], near: ["Pont-d'Ouilly", "Potigny"], season: "les étés secs qui brûlent les pelouses sur sol calcaire" }),
  "livarot-pays-d-auge": C({ tprob: "les vieux vergers qui se referment sous le gui et le bois mort", hook: "bocage livarotais", setting: "Livarot est au cœur du bocage, entre vallée de la Vie et collines herbagères", housing: "fermes augeronnes, maisons de bourg et propriétés avec verger", weather: "des pluies fréquentes, des talus gorgés d'eau et un vent qui souffle sur les crêtes", soil: "sol argileux, gras et humide", trees: ["les pommiers à cidre", "les chênes", "les poiriers"], hedges: ["haies vives", "charmilles", "noisetiers"], plants: ["vivaces de sous-bois", "rosiers anciens", "arbustes mellifères"], problem: "les vieux vergers qui se referment sous le gui et le bois mort", spot: ["le bourg", "les chemins creux"], near: ["Sainte-Marguerite-de-Viette", "Meulles"], season: "les ronces qui regagnent les talus dès le printemps" }),
  argences: C({ tprob: "les arbres de lotissement plantés trop près des clôtures", hook: "plaine de Caen", setting: "Argences s'ouvre sur la plaine de Caen, dans un paysage plat et cultivé", housing: "lotissements pavillonnaires, maisons de bourg et grands jardins en lisière", weather: "un vent régulier sans abri naturel et des étés secs", soil: "sol limoneux, profond mais qui se tasse", trees: ["les bouleaux", "les érables", "les cerisiers"], hedges: ["thuyas", "lauriers", "photinias"], plants: ["graminées", "vivaces de plein soleil", "arbustes rustiques"], problem: "des arbres de lotissement plantés trop près des clôtures", spot: ["les lotissements", "le centre-bourg"], near: ["Moult-Chicheboville", "Vimont"], season: "les haies de thuyas qui montent vite dans un sol profond" }),
  "saint-pierre-en-auge": C({ tprob: "les peupliers de bord de Dives qui s'élèvent très haut", hook: "vallée de la Dives", setting: "Saint-Pierre-en-Auge réunit un bourg ancien, ses halles et la plaine de la Dives", housing: "maisons de bourg en pierre, fermes et pavillons récents", weather: "des vents de plaine et des hivers humides près de la Dives", soil: "sol limoneux frais, argileux près de la rivière", trees: ["les tilleuls", "les peupliers", "les pommiers"], hedges: ["charmilles", "thuyas", "haies champêtres"], plants: ["rosiers", "vivaces", "arbustes à baies"], problem: "les peupliers de bord de Dives qui s'élèvent très haut", spot: ["le bourg et ses halles", "les abords de la Dives"], near: ["Boissey", "Vaudeloges"], season: "les crues d'hiver qui laissent les fonds de jardin détrempés" }),
  "mezidon-vallee-d-auge": C({ tprob: "les arbres de bord de rivière qui penchent après les tempêtes", hook: "vallée de la Dives", setting: "Mézidon Vallée d'Auge se déploie le long de la Dives, autour de son nœud ferroviaire", housing: "maisons de ville, pavillons et propriétés plus vastes aux abords", weather: "un air humide de vallée et un vent d'ouest régulier", soil: "sol alluvial, frais et profond", trees: ["les saules", "les peupliers", "les marronniers"], hedges: ["lauriers", "thuyas", "charmilles"], plants: ["hortensias", "rosiers", "plantes de sol frais"], problem: "les arbres de bord de rivière qui penchent après les tempêtes", spot: ["le centre", "les bords de la Dives"], near: ["Mézidon-Canon", "Saint-Julien-de-Mailloc"], season: "l'humidité d'hiver qui favorise mousses et gui" }),
  cambremer: C({ tprob: "les vergers haute tige à tailler avant que le gui ne s'installe", hook: "route du cidre", setting: "Cambremer domine des collines couvertes de vergers, sur la route du cidre", housing: "manoirs à colombages, fermes augeronnes et maisons de campagne", weather: "des crêtes ventées et des versants abrités très humides", soil: "sol argileux sur pentes, parfois lourd", trees: ["les pommiers à haute tige", "les poiriers à poiré", "les chênes de haies"], hedges: ["haies vives", "charmilles", "noisetiers"], plants: ["rosiers anciens", "hortensias", "fruitiers palissés"], problem: "les vergers haute tige à tailler avant que le gui ne s'installe", spot: ["les vergers", "les manoirs de la route du cidre"], near: ["Beuvron-en-Auge", "Rocques"], season: "la cueillette des pommes qui rythme tout l'automne" }),
  "pont-l-eveque": C({ tprob: "les saules de berge qui se fendent après les crues", hook: "vallée de la Touques", setting: "Pont-l'Évêque se tient au confluent de la Touques et de l'Yvie, au pied des coteaux", housing: "maisons de centre ancien, pavillons et propriétés de coteau", weather: "une humidité de rivière et des coteaux abrités", soil: "sol alluvial près de la Touques, argileux sur les coteaux", trees: ["les saules", "les peupliers", "les tilleuls"], hedges: ["charmilles", "thuyas", "lauriers"], plants: ["hortensias", "iris", "plantes de bord d'eau"], problem: "les saules de berge qui se fendent après les crues", spot: ["les bords de la Touques", "le centre ancien"], near: ["Coudray-Rabut", "Reux"], season: "les crues de la Touques qui détrempent les basses terres" }),
  "dives-sur-mer": C({ tprob: "les tamaris et pins couchés par le vent d'estuaire", hook: "estuaire de la Dives", setting: "Dives-sur-Mer s'étend à l'embouchure de la Dives, face à Cabourg", housing: "maisons de ville, petits pavillons et jardins urbains", weather: "des embruns, un vent d'estuaire et un air salé", soil: "sol sableux et limoneux, filtrant", trees: ["les tamaris", "les pins maritimes", "les saules"], hedges: ["lauriers", "escallonias", "tamaris"], plants: ["tamaris", "hortensias", "rosiers rugosa"], problem: "des haies brûlées par le sel et le vent", spot: ["le port Guillaume", "les quartiers proches de la Dives"], near: ["Cabourg", "Houlgate"], season: "l'air salé qui roussit les feuillages au printemps" }),
  cabourg: C({ tprob: "les arbres de résidences secondaires qui poussent sans surveillance toute la semaine", hook: "promenade Marcel-Proust", setting: "Cabourg aligne ses villas Belle Époque face à la mer, derrière la promenade Marcel-Proust", housing: "villas Belle Époque, résidences secondaires et pavillons du front de mer", weather: "des embruns, un vent marin constant et des étés doux", soil: "sol sableux, filtrant et pauvre", trees: ["les tamaris", "les pins", "les tilleuls"], hedges: ["lauriers", "escallonias", "cyprès"], plants: ["tamaris", "hortensias", "rosiers résistants au sel"], problem: "des résidences secondaires fermées toute la semaine où tout pousse sans surveillance", spot: ["le front de mer", "les rues derrière la promenade"], near: ["Dives-sur-Mer", "Varaville"], season: "la saison estivale qui exige un jardin impeccable pour l'arrivée des propriétaires" }),
  dozule: C({ tprob: "les arbres de talus qui surplombent les routes", hook: "porte du Pays d'Auge", setting: "Dozulé domine la vallée de la Dives, entre littoral et collines augeronnes", housing: "maisons de bourg, pavillons et fermes en périphérie", weather: "un vent venu de la mer qui arrive encore chargé d'humidité", soil: "sol argileux, assez lourd", trees: ["les chênes", "les pommiers", "les tilleuls"], hedges: ["charmilles", "thuyas", "haies champêtres"], plants: ["hortensias", "rosiers", "arbustes de bocage"], problem: "des arbres de talus qui surplombent les routes", spot: ["le bourg", "les hauteurs de Dozulé"], near: ["Putot-en-Auge", "Périers-en-Auge"], season: "les tempêtes d'automne qui fragilisent les chênes de talus" }),
  thiberville: C({ tprob: "les grands chênes et hêtres de ferme jamais élagués", hook: "bocage du Lieuvin", setting: "Thiberville se trouve dans le Lieuvin, sur un plateau bocager de l'Eure", housing: "maisons de bourg, fermes et pavillons dans un cadre agricole", weather: "des vents de plateau et un climat plus frais qu'en vallée", soil: "limon profond de plateau, bien drainé", trees: ["les chênes", "les hêtres", "les pommiers"], hedges: ["haies champêtres", "charmilles", "thuyas"], plants: ["rosiers", "graminées", "arbustes champêtres"], problem: "de grandes haies de ferme jamais retaillées", spot: ["le bourg", "les routes de campagne"], near: ["Fresne-Cauverville", "Saint-Aubin-de-Scellon"], season: "les hivers frais qui retardent la reprise de la pelouse" }),
  cormeilles: C({ tprob: "les vieux fruitiers où le gui s'accroche", hook: "vallée de la Calonne", setting: "Cormeilles s'allonge le long de la Calonne, en lisière de vergers", housing: "maisons de bourg, longères et pavillons récents", weather: "des fonds de vallée humides et des versants abrités", soil: "sol argileux de vallée, frais", trees: ["les pommiers", "les noyers", "les saules"], hedges: ["haies vives", "charmilles", "thuyas"], plants: ["pommiers à fleurs", "hortensias", "vivaces"], problem: "les vieux fruitiers où le gui s'accroche", spot: ["le centre", "les bords de la Calonne"], near: ["Fervaques", "Saint-Pierre-de-Cormeilles"], season: "le cidre et la récolte de pommes qui animent la fin d'été" }),
  moyaux: C({ tprob: "les grands arbres de prairies et de haras à surveiller", hook: "pays du cheval", setting: "Moyaux s'étend dans la vallée de la Calonne, en pays de haras", housing: "propriétés avec dépendances, longères et pavillons", weather: "un climat doux et humide, des prairies qui restent vertes", soil: "sol limoneux, frais", trees: ["les chênes", "les hêtres", "les frênes"], hedges: ["haies champêtres", "charmilles", "lauriers"], plants: ["rosiers", "arbustes de haras", "graminées"], problem: "de grandes clôtures végétales autour de prairies à entretenir", spot: ["les abords des haras", "le bourg"], near: ["Saint-Désir", "Cormeilles"], season: "la pousse forte au printemps dans des prairies grasses" }),
  beuzeville: C({ tprob: "les arbres isolés qui bordent routes et chemins", hook: "entre Seine et Risle", setting: "Beuzeville se situe entre l'estuaire de la Seine et la vallée de la Risle", housing: "maisons de bourg, pavillons et grandes parcelles en périphérie", weather: "un vent d'estuaire et des plateaux dégagés", soil: "limon de plateau, profond", trees: ["les pommiers à cidre", "les chênes de talus", "les bouleaux"], hedges: ["haies champêtres", "thuyas", "lauriers"], plants: ["rosiers", "hortensias", "arbustes champêtres"], problem: "des arbres isolés qui bordent routes et chemins", spot: ["le bourg", "les chemins ruraux"], near: ["Quetteville", "Manneville-la-Raoult"], season: "les tempêtes d'hiver qui testent les grands sujets" }),
  "villers-sur-mer": C({ tprob: "les pins et cyprès qui prennent le vent de face", hook: "Côte Fleurie", setting: "Villers-sur-Mer s'étire entre plage et collines, aux portes des falaises des Vaches Noires", housing: "villas balnéaires, résidences secondaires et pavillons", weather: "des embruns, un vent marin franc et des hivers doux", soil: "sol argileux de coteau et sable près du littoral", trees: ["les pins", "les tamaris", "les cyprès"], hedges: ["lauriers", "escallonias", "cyprès"], plants: ["tamaris", "hortensias", "agapanthes"], problem: "des cyprès et lauriers qui prennent le vent de face", spot: ["le front de mer", "les coteaux de Villers"], near: ["Houlgate", "Blonville-sur-Mer"], season: "l'arrivée des résidents secondaires au printemps" }),
  touques: C({ tprob: "les arbres de bord d'estuaire à surveiller après les grandes marées", hook: "estuaire de la Touques", setting: "Touques se tient à l'entrée de l'estuaire, face à Deauville et Trouville", housing: "maisons de bourg, propriétés de haras et résidences secondaires", weather: "un air iodé, un vent d'estuaire et des pelouses fraîches", soil: "sol alluvial limoneux, frais", trees: ["les saules", "les peupliers", "les chênes"], hedges: ["charmilles", "lauriers", "thuyas"], plants: ["hortensias", "rosiers", "plantes de sol frais"], problem: "des arbres de bord d'estuaire à surveiller après les grandes marées", spot: ["les abords de la Touques", "le bourg"], near: ["Deauville", "Trouville-sur-Mer"], season: "les grandes marées d'automne qui détrempent les bas de jardin" }),
  deauville: C({ tprob: "les grands cèdres et tilleuls de villas qui doivent rester sains", hook: "Côte Fleurie", setting: "Deauville aligne ses villas à colombages et ses pelouses soignées entre les Planches et les haras", housing: "villas normandes, résidences secondaires et propriétés de standing", weather: "un vent de mer constant et des étés doux", soil: "sol sableux et limoneux, filtrant", trees: ["les cèdres", "les tilleuls", "les pins parasols"], hedges: ["lauriers", "photinias", "buis"], plants: ["hortensias", "rosiers", "topiaires"], problem: "des pelouses et haies qui doivent rester irréprochables toute la saison", spot: ["les villas du centre", "les abords des haras"], near: ["Touques", "Trouville-sur-Mer"], season: "la saison des courses et de l'été où chaque jardin est regardé" }),
  "trouville-sur-mer": C({ tprob: "les pins de pente dont l'accès se fait à la main", hook: "pentes de Trouville", setting: "Trouville-sur-Mer grimpe en terrasses au-dessus du port de pêche et de la Touques", housing: "villas en pente, maisons de pêcheurs et résidences secondaires", weather: "un vent salé, des pentes exposées et des embruns", soil: "sol de pente, argileux et drainé", trees: ["les pins", "les tamaris", "les cyprès"], hedges: ["lauriers", "cyprès", "escallonias"], plants: ["tamaris", "hortensias", "plantes de talus"], problem: "des jardins en terrasse où la machine ne passe pas et où tout se fait à la main", spot: ["les rues en pente", "le front de mer"], near: ["Deauville", "Villerville"], season: "les pluies qui ravinent les talus des jardins en pente" }),
  houlgate: C({ tprob: "les grands arbres de villas qui dominent toitures et verrières", hook: "villas et falaises", setting: "Houlgate s'adosse à des collines boisées et s'ouvre sur les falaises des Vaches Noires", housing: "villas Belle Époque en pente, chalets et résidences secondaires", weather: "un vent marin, des embruns et des coteaux boisés", soil: "sol argileux de coteau, frais", trees: ["les hêtres", "les pins", "les chênes"], hedges: ["lauriers", "charmilles", "cyprès"], plants: ["hortensias", "rhododendrons", "fougères"], problem: "des grands arbres de villas qui dominent toitures et verrières", spot: ["les villas du coteau", "le centre balnéaire"], near: ["Villers-sur-Mer", "Dives-sur-Mer"], season: "les feuilles de hêtres qui s'accumulent sur toits et terrasses" }),
  bernay: C({ tprob: "les arbres de jardins de ville proches des habitations", hook: "vallée de la Charentonne", setting: "Bernay s'étend dans la vallée de la Charentonne, autour de son abbaye", housing: "maisons de ville, jardins de centre-bourg et pavillons", weather: "un climat plutôt abrité et un air frais en vallée", soil: "sol limoneux profond, frais", trees: ["les tilleuls", "les marronniers", "les érables"], hedges: ["charmilles", "lauriers", "thuyas"], plants: ["rosiers", "hortensias", "vivaces"], problem: "des arbres de jardins de ville proches des habitations", spot: ["le centre ancien", "les bords de la Charentonne"], near: ["Menneval", "Valailles"], season: "les marronniers dont les feuilles tombent tôt" }),
  honfleur: C({ tprob: "les arbres de résidences secondaires fermées plusieurs semaines", hook: "pays d'Honfleur", setting: "Honfleur domine l'estuaire de la Seine, entre vieux bassin et plateau", housing: "maisons à colombages, villas de plateau et résidences secondaires", weather: "un vent d'estuaire et un air iodé", soil: "sol limoneux de plateau, argileux près de l'estuaire", trees: ["les tilleuls", "les pommiers", "les chênes"], hedges: ["charmilles", "lauriers", "thuyas"], plants: ["hortensias", "rosiers", "lavandes"], problem: "des jardins de résidence secondaire fermés plusieurs semaines", spot: ["le centre ancien", "le plateau"], near: ["Équemauville", "Pennedepie"], season: "la haute saison touristique qui commence dès Pâques" }),
  "pont-audemer": C({ tprob: "les arbres de berge qui penchent sur l'eau", hook: "vallée de la Risle", setting: "Pont-Audemer est traversée par plusieurs bras de la Risle, avec ses maisons à pans de bois", housing: "maisons de ville à colombages, pavillons et jardins de bords d'eau", weather: "une humidité de rivière et un air frais", soil: "sol alluvial frais", trees: ["les saules", "les peupliers", "les tilleuls"], hedges: ["charmilles", "lauriers", "thuyas"], plants: ["hortensias", "iris", "plantes de sol frais"], problem: "des arbres de berge qui penchent sur l'eau", spot: ["les bords de la Risle", "le centre ancien"], near: ["Saint-Germain-Village", "Corneville-sur-Risle"], season: "l'humidité d'automne qui favorise mousses et champignons" }),
  brionne: C({ tprob: "les arbres de coteau qui surplombent les maisons", hook: "vallée de la Risle", setting: "Brionne occupe la vallée de la Risle, sous la butte de son château", housing: "maisons de bourg, pavillons et propriétés avec jardin en pente", weather: "un air frais de vallée et des coteaux ventés", soil: "sol limoneux-crayeux, sain", trees: ["les tilleuls", "les hêtres", "les frênes"], hedges: ["charmilles", "lauriers", "thuyas"], plants: ["rosiers", "vivaces", "arbustes de coteau"], problem: "des arbres de coteau qui surplombent les maisons", spot: ["le bourg", "les coteaux de la Risle"], near: ["Calleville", "Livet-sur-Authou"], season: "les vents de coteau qui secouent les grands sujets" }),
};

const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const pick = (arr, seed, k = 0) => arr[(hash(seed) + k) % arr.length];
const pickN = (arr, seed, n) => {
  const out = [];
  const start = hash(seed);
  for (let i = 0; out.length < n && i < arr.length * 3; i++) {
    const it = arr[(start + i * 7) % arr.length];
    if (!out.includes(it)) out.push(it);
  }
  return out;
};
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const T = (F, i) => F.trees[i % F.trees.length];

// ---------- ÉLAGAGE
const ELA_P1 = [
  (c, F) => `${F.setting}. Ici, ${F.weather}, et les ${F.housing.split(",")[0]} voisinent avec ${T(F, 0)} et ${T(F, 1)} qui ont pris de l'ampleur. Notre rôle à ${c} : voir ce qui menace vraiment et ne tailler que ce qui est utile.`,
  (c, F) => `Vers ${F.spot[0]}, à ${c}, nous croisons surtout ${T(F, 0)} et ${T(F, 2)} plantés il y a longtemps près de ${F.housing.split(",")[0]}. Leur taille se prépare : accès, ce qui se trouve dessous, état du bois. Le chantier suit le diagnostic, pas l'inverse.`,
  (c, F) => `Dans ${F.hook.startsWith("vallée") || F.hook.startsWith("estuaire") ? "la " + F.hook : "le secteur « " + F.hook + " »"}, ${F.weather} : ce sont ${T(F, 1)}, ${T(F, 0)} et autres grands sujets de ${c} qui trinquent les premiers. Nous les élaguons pour qu'ils tiennent le coup et restent beaux.`,
  (c, F) => `À ${c}, le problème le plus fréquent est simple : ${F.tprob}. Nous regardons l'arbre depuis le sol, puis dans la couronne, avant de proposer une taille adaptée à l'essence et à l'endroit.`,
];
const ELA_P2 = [
  (c, F) => `Autour de ${c}, nous passons aussi à ${F.near[0]} et ${F.near[1]} : les chantiers sont regroupés quand c'est possible. En automne, ${F.season} ; mieux vaut anticiper la taille avant la saison des tempêtes.`,
  (c, F) => `Un élagage à ${c} se fait avec les bons outils et le bon accès, que l'arbre soit vers ${F.spot[1]} ou en bord de parcelle. Les branches sont évacuées ou broyées selon le devis, et le jardin est laissé propre.`,
  (c, F) => `Le bon moment dépend de l'essence, mais ${F.season}. Dès que vous remarquez ${F.tprob}, appelez-nous : un passage sur place permet de juger si une taille douce suffit.`,
  (c, F) => `${cap(T(F, 2))} et ${T(F, 0)} ne se taillent pas de la même façon : nous adaptons la coupe à chaque essence, sans rabattage brutal. À ${c}, c'est la règle sur tous nos chantiers.`,
];
const ELA_CAS = [
  (c, F) => ({ t: `Arbre au bord d'une voie vers ${F.spot[0]}`, x: `Taille de sécurité côté route, avec balisage si besoin et évacuation immédiate des branches.` }),
  (c, F) => ({ t: `Sujet fragilisé par ${F.weather.split(" et ")[0]}`, x: `Allègement de la couronne pour réduire la prise au vent et soulager les charpentières.` }),
  (c, F) => ({ t: `${cap(T(F, 0))} qui touchent la toiture`, x: `Réduction ciblée des branches côté maison, vers ${F.spot[0]} comme ailleurs à ${c}, sans déséquilibrer l'arbre.` }),
  (c, F) => ({ t: "Bois mort après un coup de vent", x: `Retrait du bois mort et sécurisation : ${F.weather}, ce qui fragilise vite les branches de ${T(F, 1)}.` }),
  (c, F) => ({ t: `Un arbre trop proche d'une clôture`, x: `Taille de dégagement côté voisin, avec évacuation, pour les jardins de ${F.housing.split(",")[0]}.` }),
  (c, F) => ({ t: `Fruitiers à reprendre`, x: `Taille de formation ou de rajeunissement sur ${F.trees.find((t) => /pomm|poir|cerisi/.test(t)) || "les fruitiers"}, avec avis sur ce qu'il faut garder.` }),
  (c, F) => ({ t: "Gui ou lierre qui étouffent un arbre", x: `Retrait raisonné et taille d'allègement, fréquent quand ${F.season}.` }),
  (c, F) => ({ t: "Couronne trop dense", x: `Éclaircie pour laisser passer le vent et la lumière, utile près de ${F.near[0]} et de ${F.near[1]}.` }),
];
const ELA_PRESTA = (c, F) => [
  `Taille douce de ${T(F, 0)}`, `Élagage de ${T(F, 1)} en jardin`, "Ébranchage au-dessus des toitures", "Suppression du bois mort",
  `Sécurisation après coup de vent à ${c}`, "Éclaircie de couronnes denses", `Taille de fruitiers autour de ${F.near[0]}`, "Remontée de couronne le long des accès",
  "Démontage contrôlé d'arbres dangereux", "Évacuation ou broyage des branches", `Surveillance régulière des arbres de ${F.spot[0]}`, "Taille de formation de jeunes sujets",
];
const ELA_RDV = [
  (c, F) => `Dites si l'arbre se trouve vers ${F.spot[0]} ou ${F.spot[1]} : l'accès conditionne le matériel que nous apportons.`,
  (c, F) => `Précisez si ${T(F, 2)} sont en limite de propriété : la taille côté voisin ne se fait pas comme côté jardin.`,
  (c, F) => `Dites-nous quels arbres sont concernés (${T(F, 0)}, ${T(F, 1)}, fruitiers...) et leur hauteur approximative.`,
  (c, F) => `Précisez si l'arbre est près d'une toiture, d'une ligne ou d'une clôture vers ${F.spot[0]}.`,
  (c, F) => `Envoyez ou décrivez l'accès : portail, passage entre ${F.housing.split(",")[0]} et la rue.`,
  (c, F) => `Indiquez si vous souhaitez garder le bois ou faire tout évacuer.`,
  (c, F) => `Mentionnez les dégâts éventuels : ${F.tprob}.`,
];

// ---------- JARDINIER
const JAR_P1 = [
  (c, F) => `${F.setting}. Les jardins y sont variés : ${F.housing}. Un entretien à ${c} demande de composer avec ${F.weather}, donc avec une tonte et une taille calées sur la météo, pas sur le calendrier.`,
  (c, F) => `À ${c}, nous entretenons des jardins de ${F.housing.split(",")[0]} comme de plus grands terrains. Sur ${F.soil}, la pelouse et les massifs ne réagissent pas comme ailleurs : nous ajustons la hauteur de tonte et les arrosages conseillés.`,
  (c, F) => `Le rythme d'un jardin à ${c} se lit dans l'année : ${F.season}. Nous planifions les passages pour que le jardin soit toujours présentable sans que vous y pensiez.`,
  (c, F) => `Près de ${F.spot[0]}, un souci revient souvent : jardin trop vite envahi entre deux passages. Avec un entretien régulier, on évite les grosses remises en état.`,
];
const JAR_P2 = [
  (c, F) => `Nous entretenons haies (${F.hedges[0]}, ${F.hedges[1]}), massifs, pelouses et abords, puis nous évacuons les déchets verts. À ${F.near[0]} ou ${F.near[1]}, nous regroupons nos passages avec ceux de ${c}.`,
  (c, F) => `Tonte, taille, désherbage : le plus important reste la régularité. Pour un jardin de ${c}, nous proposons des passages à la quinzaine en pleine pousse, plus espacés en hiver.`,
  (c, F) => `Résidence principale, location ou maison secondaire : à ${c}, nous gérons le jardin selon l'usage. Nous prévenons avant chaque passage et laissons le terrain net.`,
  (c, F) => `Avant une vente ou un retour de vacances, une remise en état complète est possible : débroussaillage, taille, tonte, nettoyage des allées. Nous sommes régulièrement sur ${F.spot[1]}.`,
];
const JAR_CAS = [
  (c, F) => ({ t: `Terrain en lisière de ${F.near[0]}`, x: `Tonte des grandes surfaces et finition des abords, avec passage groupé avec nos autres chantiers du secteur.` }),
  (c, F) => ({ t: "Jardin qui sèche ou reste détrempé", x: `Adaptation de la hauteur de tonte et du paillage à ${F.soil}, pour garder une pelouse correcte.` }),
  (c, F) => ({ t: "Jardin laissé plusieurs mois", x: `Remise en état en plusieurs passages à ${c}, puis entretien suivi si vous le souhaitez.` }),
  (c, F) => ({ t: `Haies de ${F.hedges[0]} à reprendre`, x: `Taille de remise en forme et évacuation, avec un rythme annuel pour éviter qu'elles ne remontent trop.` }),
  (c, F) => ({ t: "Tonte et bordures", x: `Passages réguliers adaptés à ${F.soil}, avec bordures nettes et allées soufflées.` }),
  (c, F) => ({ t: "Ramassage de saison", x: `Feuilles, tailles et déchets verts évacués, notamment quand ${F.season}.` }),
  (c, F) => ({ t: "Maison secondaire ou locative", x: `Entretien à distance et passages programmés pour que le jardin soit prêt à chaque arrivée.` }),
  (c, F) => ({ t: "Massifs envahis", x: `Désherbage, paillage et taille des arbustes, avec conseils adaptés à ${F.soil}.` }),
];
const JAR_PRESTA = (c, F) => [
  `Tonte régulière des pelouses de ${c}`, `Taille des haies de ${F.hedges[0]} et de ${F.hedges[1]}`, "Désherbage des massifs et allées", "Taille d'arbustes et de rosiers",
  "Ramassage des feuilles", "Débroussaillage de terrains", "Évacuation des déchets verts", `Passages programmés pour les maisons de ${F.spot[0]}`,
  "Remise en état avant vente ou location", "Nettoyage de fin de saison", `Entretien suivi autour de ${F.near[0]}`, "Paillage et soin des massifs",
];
const JAR_RDV = [
  (c, F) => `Dites-nous si le jardin est plutôt vers ${F.spot[0]} ou ${F.spot[1]} : nous organisons nos tournées par secteur autour de ${c}.`,
  (c, F) => `Précisez la nature du sol ressentie (${F.soil}) et les zones qui restent humides ou sèches.`,
  (c, F) => `Indiquez la surface approximative du jardin et ce qu'il comporte (pelouse, haies de ${F.hedges[0]}, massifs).`,
  (c, F) => `Précisez la fréquence souhaitée : ponctuelle, mensuelle ou à la quinzaine.`,
  (c, F) => `Dites-nous si le jardin est occupé en permanence ou en maison secondaire à ${c}.`,
  (c, F) => `Mentionnez l'accès (portail, pente, matériel à passer) pour préparer le chantier.`,
  (c, F) => `Indiquez ce qui vous dérange le plus : hauteur, mauvaises herbes, haies ou pelouse.`,
];

// ---------- TAILLE DE HAIE
const HAI_P1 = [
  (c, F) => `${F.setting}. Les haies de ${F.hedges[0]}, de ${F.hedges[1]} et de ${F.hedges[2]} y bordent les ${F.housing.split(",")[0]} : elles font la clôture, filtrent ${F.weather.split(" et ")[0]} et créent l'intimité.`,
  (c, F) => `À ${c}, le premier réflexe est d'identifier l'essence : ${F.hedges[0]} ne se taille pas comme ${F.hedges[2]}. Une haie taillée au bon moment et à la bonne hauteur reste dense jusqu'en pied.`,
  (c, F) => `Vers ${F.spot[0]}, nous voyons beaucoup de haies de ${F.hedges[0]} jamais retaillées ou montées trop haut. Une reprise progressive vaut mieux qu'une coupe sévère qui laisse du bois nu.`,
  (c, F) => `${cap(F.season)} : ce sont aussi les haies qui poussent. À ${c}, nous taillons à la bonne période, en évitant la nidification, et nous laissons le chantier propre.`,
];
const HAI_P2 = [
  (c, F) => `Hauteur, longueur, accès : trois éléments qui font le prix d'une taille. Pour ${c}, nous passons sur place, mesurons la haie, puis remettons un devis ferme. Nous intervenons aussi à ${F.near[0]} et ${F.near[1]}.`,
  (c, F) => `Un résineux ne repart pas dans le vieux bois : sur ${F.hedges[0]}, nous restons dans le vert. Pour ${F.hedges[1]}, plus tolérants, une taille de rajeunissement est parfois possible.`,
  (c, F) => `Nous taillons avec le matériel adapté à la hauteur, y compris pour les haies qui dépassent les toitures, et nous évacuons ou broyons les déchets. Vers ${F.spot[1]}, l'accès est une donnée à regarder.`,
  (c, F) => `Une haie annuelle coûte moins cher qu'une reprise tous les cinq ans. Nous pouvons programmer un passage par an à ${c}, sur le calendrier qui convient à vos essences.`,
];
const HAI_CAS = [
  (c, F) => ({ t: `Haie de ${F.hedges[2]} côté ${F.near[0]}`, x: `Taille adaptée à l'essence, à la hauteur et à l'accès, avec devis ferme avant le chantier.` }),
  (c, F) => ({ t: `Haie qui subit ${F.weather.split(" et ")[0]}`, x: `Taille moins sévère et reprise progressive pour qu'elle garde sa densité face au vent et à l'humidité.` }),
  (c, F) => ({ t: `Une haie de ${F.hedges[0]} devenue trop haute`, x: `Réduction progressive en restant dans le vert, avec évacuation, comme sur beaucoup de jardins de ${c}.` }),
  (c, F) => ({ t: "Une haie en bord de route", x: `Taille de visibilité et de sécurité près de ${F.spot[0]}, avec protection de la voie.` }),
  (c, F) => ({ t: `Une haie de ${F.hedges[1]} qui se dégarnit`, x: `Taille de rajeunissement et conseils de période, adaptés à ${F.soil}.` }),
  (c, F) => ({ t: "Haie mitoyenne", x: `Taille côté voisin comme côté jardin, dans le respect des distances et de la hauteur utile.` }),
  (c, F) => ({ t: "Haie champêtre à entretenir", x: `Taille latérale et recépage ponctuel, en préservant l'abri pour les oiseaux autour de ${F.near[0]}.` }),
  (c, F) => ({ t: "Haie à supprimer", x: `Abattage de haie, broyage et dessouchage si besoin, avec remise en état du terrain.` }),
];
const HAI_PRESTA = (c, F) => [
  `Taille de haies de ${F.hedges[0]}`, `Taille de ${F.hedges[1]} et de ${F.hedges[2]}`, "Taille de haies champêtres", "Taille en hauteur avec matériel adapté",
  "Remise en forme d'une haie négligée", "Taille d'entretien annuelle", "Évacuation ou broyage des déchets", `Réduction en hauteur à ${c}`,
  "Taille au cordeau et finitions", `Haies de clôture vers ${F.spot[0]}`, `Haies brise-vent autour de ${F.near[0]}`, "Abattage de haie et broyage",
];
const HAI_RDV = [
  (c, F) => `Dites-nous si vos haies de ${F.hedges[0]} ou de ${F.hedges[2]} se trouvent vers ${F.spot[0]} : l'accès et la hauteur décident du matériel.`,
  (c, F) => `Précisez si la haie protège du vent (${F.weather.split(" et ")[0]}) ou ne sert que de clôture.`,
  (c, F) => `Précisez l'essence : ${F.hedges[0]}, ${F.hedges[1]}, charmille, mélange.`,
  (c, F) => `Donnez la longueur et la hauteur actuelles, et la hauteur souhaitée.`,
  (c, F) => `Dites-nous si la haie est mitoyenne ou en bord de voie à ${c}.`,
  (c, F) => `Indiquez l'accès et la zone où nous pouvons laisser les branches.`,
  (c, F) => `Mentionnez la dernière taille : plus elle est ancienne, plus la reprise est progressive.`,
];

// ---------- PAYSAGISTE
const PAY_P1 = [
  (c, F) => `${F.setting}. Un projet de jardin à ${c} part de ${F.soil}, de ${F.weather} et d'une orientation : on plante ce qui tient, pas ce qui plaît seulement en photo.`,
  (c, F) => `Pour les ${F.housing.split(",")[0]}, ${c} appelle des plantations sobres et structurées : ${F.plants[0]}, ${F.plants[1]}, ${F.plants[2]}, choisis pour leur tenue sur ${F.soil}.`,
  (c, F) => `Autour de ${c}, nous créons massifs, haies et engazonnements adaptés à ${F.weather}. Le jardin doit être beau l'été et correct en hiver, avec peu de travail.`,
  (c, F) => `Vers ${F.spot[0]}, nous voyons des jardins où rien n'a été pensé pour le vent ou l'eau. Nous commençons par là : exposition, drainage, brise-vent éventuel.`,
];
const PAY_P2 = [
  (c, F) => `Nous réalisons plantations, engazonnement, création de massifs et haies, puis nous pouvons assurer l'entretien. Nous intervenons aussi à ${F.near[0]} et ${F.near[1]}.`,
  (c, F) => `Les végétaux sont choisis pour ${c} : ${F.plants[0]} et ${F.plants[1]} résistent bien à ${F.weather.split(" et ")[0]}. Les haies de ${F.hedges[0]} ou de ${F.hedges[1]} complètent selon le besoin d'intimité.`,
  (c, F) => `Un aménagement se découpe en étapes : relevé, esquisse, plantation à la bonne saison. À ${c}, l'automne reste la meilleure période, quand ${F.season}.`,
  (c, F) => `Avant de planter, nous préparons le sol : ${F.soil}. Un bon sol vaut plus que de gros sujets achetés trop chers.`,
];
const PAY_CAS = [
  (c, F) => ({ t: `Jardin vers ${F.spot[1]}`, x: `Aménagement pensé pour ${F.weather.split(" et ")[0]}, avec plantations de ${F.plants[2]} et paillage généreux.` }),
  (c, F) => ({ t: "Créer un massif", x: `Massif de ${F.plants[0]} et de ${F.plants[1]} sur ${F.soil}, avec paillage pour limiter l'entretien.` }),
  (c, F) => ({ t: "Planter une haie", x: `Haie de ${F.hedges[0]} ou de ${F.hedges[2]}, choisie selon l'exposition et le besoin d'intimité.` }),
  (c, F) => ({ t: "Refaire une pelouse", x: `Engazonnement adapté à ${F.soil}, avec préparation du sol et semis à la bonne période.` }),
  (c, F) => ({ t: "Rénover un jardin existant", x: `Reprise des plantations, taille d'arbustes et nouveau tracé vers ${F.spot[0]}.` }),
  (c, F) => ({ t: "Protéger du vent ou des regards", x: `Brise-vent ou écran végétal adapté à ${F.weather.split(" et ")[0]}.` }),
];
const PAY_PRESTA = (c, F) => [
  `Création de massifs de ${F.plants[0]}`, `Plantation de haies de ${F.hedges[0]}`, "Engazonnement et semis", "Plantation d'arbres et d'arbustes",
  "Paillage et préparation du sol", "Brise-vent et écrans végétaux", `Rénovation de jardins à ${c}`, "Choix de végétaux adaptés au sol",
  "Entretien après création", `Plantations de ${F.plants[1]}`, "Terrasses et abords plantés", "Conseils de plantation à la bonne saison",
];
const PAY_RDV = [
  (c, F) => `Décrivez l'exposition et l'état du sol (${F.soil}), et ce qui fonctionne déjà dans le jardin vers ${F.spot[0]}.`,
  (c, F) => `Dites-nous si vous préférez ${F.plants[0]}, ${F.plants[1]} ou une autre ambiance : nous choisissons ensuite les végétaux.`,
  (c, F) => `Décrivez le terrain : surface, pente, exposition, état du sol (${F.soil}).`,
  (c, F) => `Dites-nous ce que vous aimez : plantes, couleurs, niveau d'entretien souhaité.`,
  (c, F) => `Précisez le budget envisagé pour calibrer le projet à ${c}.`,
  (c, F) => `Indiquez si vous souhaitez que nous assurions ensuite l'entretien.`,
];

const SPEC = {
  elagage: { P1: ELA_P1, P2: ELA_P2, CAS: ELA_CAS, PRESTA: ELA_PRESTA, RDV: ELA_RDV, h2: (c, F) => `Les arbres de ${c} : ${F.hook}` },
  jardinier: { P1: JAR_P1, P2: JAR_P2, CAS: JAR_CAS, PRESTA: JAR_PRESTA, RDV: JAR_RDV, h2: (c, F) => `Entretenir un jardin à ${c} : ce que le terrain impose` },
  "taille-de-haie": { P1: HAI_P1, P2: HAI_P2, CAS: HAI_CAS, PRESTA: HAI_PRESTA, RDV: HAI_RDV, h2: (c, F) => `Les haies de ${c} : essences, hauteur, période` },
  paysagiste: { P1: PAY_P1, P2: PAY_P2, CAS: PAY_CAS, PRESTA: PAY_PRESTA, RDV: PAY_RDV, h2: (c, F) => `Aménager un jardin à ${c} : le terrain d'abord` },
};

const FAQ_POOL = {
  elagage: [
    (c, F) => ({ q: `Quels arbres élaguez-vous le plus souvent à ${c} ?`, a: `Surtout ${F.trees.join(", ")} : ce sont les essences que nous voyons le plus vers ${F.spot[0]} et dans les environs. Chacune demande une taille propre, que nous précisons après la visite.` }),
    (c, F) => ({ q: `Que faire face à ${F.tprob} ?`, a: `Appelez-nous : nous passons évaluer l'arbre, sécuriser la zone si besoin et proposer une taille adaptée. À ${c} comme à ${F.near[0]} ou ${F.near[1]}, nous nous déplaçons rapidement.` }),
    (c, F) => ({ q: `Quand élaguer à ${c} ?`, a: `La bonne période dépend de l'essence. Mieux vaut éviter les périodes de forte pousse et anticiper ${F.season}. Un arbre dangereux se traite sans attendre.` }),
    (c, F) => ({ q: `Combien coûte un élagage à ${c} ?`, a: `Le prix varie avec la hauteur, l'accès et le volume à évacuer. Vers ${F.spot[1]}, l'accès peut changer le matériel nécessaire. La visite est gratuite et le devis qui suit est ferme.` }),
    (c, F) => ({ q: `Évacuez-vous les branches à ${c} ?`, a: `Oui : évacuation ou broyage selon le devis, et jardin ratissé. Nous ne partons que lorsque le chantier est propre.` }),
    (c, F) => ({ q: `Faut-il une autorisation pour élaguer à ${c} ?`, a: `Pour la plupart des arbres de jardin, non. Près d'un monument protégé ou en zone classée, une démarche peut être nécessaire : nous vous conseillons avant de commencer.` }),
    (c, F) => ({ q: `Taillez-vous les fruitiers autour de ${F.near[0]} ?`, a: `Oui, pommiers, poiriers et autres fruitiers, selon leur âge et l'objectif : fructification, forme ou sécurité.` }),
  ],
  jardinier: [
    (c, F) => ({ q: `À quelle fréquence passer pour un jardin à ${c} ?`, a: `En pleine pousse, une tonte tous les quinze jours suffit souvent sur ${F.soil}. En hiver, un passage par mois pour la taille et le ramassage. Nous ajustons selon la surface.` }),
    (c, F) => ({ q: `Intervenez-vous à ${F.near[0]} et à ${F.near[1]} ?`, a: `Oui, nous regroupons nos passages avec ceux de ${c} pour limiter les déplacements.` }),
    (c, F) => ({ q: `Que faites-vous quand ${F.season} ?`, a: `Nous adaptons le calendrier : ramassage, taille et tonte sont planifiés pour que le jardin reste net sans surcharge de travail.` }),
    (c, F) => ({ q: `Pouvez-vous reprendre un jardin à l'abandon à ${c} ?`, a: `Oui. Débroussaillage, taille, tonte et évacuation en plusieurs passages, puis entretien suivi si vous le souhaitez.` }),
    (c, F) => ({ q: `Quel budget prévoir pour l'entretien à ${c} ?`, a: `Cela dépend de la surface, des haies et de la fréquence. Après visite gratuite, nous remettons un devis clair, avec un forfait si vous voulez un entretien régulier.` }),
    (c, F) => ({ q: `Évacuez-vous les déchets verts ?`, a: `Oui, déchets verts évacués ou broyés selon le devis. Vous retrouvez un jardin propre après chaque passage.` }),
    (c, F) => ({ q: `Entretenez-vous aussi les maisons secondaires ?`, a: `Oui, avec des passages programmés avant vos arrivées. Nous vous prévenons après chaque intervention.` }),
  ],
  "taille-de-haie": [
    (c, F) => ({ q: `Quand tailler ses haies de ${F.hedges[0]} à ${c} ?`, a: `Évitez la nidification, d'avril à juillet environ. La fin d'été et le début d'automne conviennent bien pour ${F.hedges[0]} ; pour ${F.hedges[2]}, une taille d'hiver est possible.` }),
    (c, F) => ({ q: `Taillez-vous aussi les haies de ${F.near[0]} ?`, a: `Oui : nous nous déplaçons à ${F.near[0]}, à ${F.near[1]} et dans les environs de ${c}, avec devis gratuit après visite.` }),
    (c, F) => ({ q: `Peut-on réduire en hauteur une haie de ${F.hedges[0]} ?`, a: `Oui si l'on reste dans le vert : un résineux ne repart pas dans le vieux bois. Nous évaluons la haie avant de décider de la hauteur à obtenir.` }),
    (c, F) => ({ q: `Combien coûte la taille d'une haie à ${c} ?`, a: `Le prix dépend de la longueur, de la hauteur, de l'essence et de l'accès. Nous mesurons sur place, puis remettons un devis ferme, évacuation comprise.` }),
    (c, F) => ({ q: `Que faire d'une haie ${F.hedges[1].startsWith("a") || F.hedges[1].startsWith("e") ? "d'" : "de "}${F.hedges[1]} négligée ?`, a: `Une reprise en plusieurs étapes limite le risque de dégarnir la haie. Nous voyons sur place ce qui peut être rabattu et ce qu'il faut préserver.` }),
    (c, F) => ({ q: `Évacuez-vous les déchets de taille ?`, a: `Oui : évacuation ou broyage prévu au devis, et jardin laissé propre.` }),
    (c, F) => ({ q: `Les haies de ${c} souffrent-elles du vent ?`, a: `${cap(F.weather)} : une haie trop sévèrement taillée en pâtit. Nous adaptons la taille et la période.` }),
  ],
  paysagiste: [
    (c, F) => ({ q: `Quelles plantes conseillez-vous à ${c} ?`, a: `Sur ${F.soil}, nous conseillons ${F.plants.join(", ")}. Le choix se précise après visite, selon l'exposition et le niveau d'entretien souhaité.` }),
    (c, F) => ({ q: `Comment se passe la création d'un jardin à ${c} ?`, a: `Visite et relevé, proposition d'aménagement, devis, puis plantation à la bonne saison. Nous pouvons ensuite assurer l'entretien.` }),
    (c, F) => ({ q: `Quelle période pour planter à ${c} ?`, a: `L'automne reste la meilleure période : le sol est encore chaud et les pluies aident la reprise. Nous planifions ${F.season.startsWith("les ") ? "autour de " + F.season : "en tenant compte du calendrier local"}.` }),
    (c, F) => ({ q: `Pouvez-vous planter une haie de ${F.hedges[0]} ?`, a: `Oui, avec préparation du sol, paillage et choix de plants adaptés. Nous précisons l'espacement selon la hauteur visée.` }),
    (c, F) => ({ q: `Intervenez-vous à ${F.near[0]} et à ${F.near[1]} ?`, a: `Oui, nous nous déplaçons autour de ${c} pour les créations de jardin comme pour les rénovations.` }),
    (c, F) => ({ q: `Quel budget prévoir pour un aménagement à ${c} ?`, a: `Tout dépend de la surface, des végétaux et de la préparation du sol (${F.soil}). Après visite, un devis détaillé poste par poste vous permet d'étaler les travaux.` }),
    (c, F) => ({ q: `Quels végétaux éviter à ${c} ?`, a: `Ceux qui supportent mal ${F.weather.split(" et ")[0]} ou ${F.soil}. Nous écartons les plantes fragiles et privilégions ${F.plants[0]} et ${F.plants[1]}.` }),
    (c, F) => ({ q: `Pouvez-vous entretenir le jardin après la création ?`, a: `Oui : taille, tonte et suivi des plantations vers ${F.spot[0]} et alentours, avec un forfait adapté à la surface.` }),
    (c, F) => ({ q: `Comment limiter l'arrosage dans un jardin de ${c} ?`, a: `Paillage épais, plantes adaptées à ${F.soil} et regroupement par besoins en eau. Nous le prévoyons dès le plan de plantation.` }),
  ],
};

const fix = (t) => t
  .replace(/\bde les /g, "des ").replace(/\bde le /g, "du ").replace(/\bà le /g, "au ").replace(/\bà les /g, "aux ")
  .replace(/\bde ([aeiouéèêàâîôû])/g, "d'$1").replace(/\bque ([aeiouéèêàâîôû])/g, "qu'$1")
  .replace(/\bde (la |l')vers /g, "vers ").replace(/ {2,}/g, " ");
const fixAll = (o) => {
  if (typeof o === "string") return fix(o);
  if (Array.isArray(o)) return o.map(fixAll);
  if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fixAll(v)]));
  return o;
};
export function applyUnique(page) {
  const F = CITY[page.citySlug];
  const S = SPEC[page.serviceSlug];
  if (!F || !S) return page;
  const c = page.city;
  const seed = page.slug;
  const faq = pickN(FAQ_POOL[page.serviceSlug], seed + "f", 5).map((f) => f(c, F));
  return fixAll({
    ...page,
    besoins: { h2: S.h2(c, F), paras: [pick(S.P1, seed)(c, F), pick(S.P2, seed + "b")(c, F)] },
    cas: pickN(S.CAS, seed + "c", 3).map((f) => f(c, F)),
    conseilsRdv: pickN(S.RDV, seed + "r", 4).map((f) => f(c, F)),
    prestations: pickN(S.PRESTA(c, F), seed + "p", 6),
    faq,
  });
}
export { CITY as LOCAL_CITY_FACTS };
