const free = [
  ["cs","🇨🇿","Čeština"],["de","🇩🇪","Deutsch"],["en","🇬🇧","English"],["es","🇪🇸","Español"],
  ["fr","🇫🇷","Français"],["hr","🇭🇷","Hrvatski"],["it","🇮🇹","Italiano"],["lt","🇱🇹","Lietuvių"],
  ["pl","🇵🇱","Polski"],["pt","🇵🇹","Português"],["sk","🇸🇰","Slovensky"],["el","🇬🇷","ελληνικά"]
];
const premium = [
  ["bs","🇧🇦","Bosanski"],["et","🇪🇪","Eesti"],["lv","🇱🇻","Latviešu"],["nl","🇳🇱","Nederlands"],
  ["sq","🇦🇱","Shqip"],["sl","🇸🇮","Slovenski"],["tr","🇹🇷","Türkçe"],["ru","🇷🇺","русский"],
  ["sr","🇷🇸","српски"],["hi","🇮🇳","हिंदी"],["zh","🇨🇳","中文"],["ja","🇯🇵","日本語"]
];
const translations = {
pl:{subtitle:"Książka do pieczenia",flow:"Witaj w BakingBook • Odkrywaj sprawdzone przepisy i piecz z radością • Smacznego!",zoom:"Zoom",zoomNote:"Zmienia wielkość tekstu przesuwającego się u góry.",eyebrow:"DOMOWE WYPIEKI • RODZINNE TRADYCJE",welcome:"Otwórz księgę smaków",intro:"Wybierz rozdział i znajdź inspirację na każdą porę roku.",bookTitle:"BakingBook — moja księga przepisów",allYear:"Recepty całoroczne",allYearDesc:"Na każdy dzień i każdą okazję",easter:"Recepty świąteczne na Wielkanoc",easterDesc:"Mazurki, baby i świąteczne słodkości",christmas:"Recepty świąteczne na Wigilię",christmasDesc:"Makowce, pierniki i zimowe aromaty",favorites:"Recepty ulubione",favoritesDesc:"Twoje ulubione wypieki",selectedChapter:"WYBRANY ROZDZIAŁ",languageTitle:"Wybierz język",languageHint:"Język zmienia tekst interfejsu.",free:"FREE-TRIAL",premiumNote:"Języki Premium są zablokowane w wersji próbnej.",newRecipeName:"Nazwa receptury",newRecipeDescription:"Opis receptury",saveNewRecipe:"Zapisz recepturę",cancel:"Anuluj",add:"＋ DODAJ",delete:"− USUŃ",save:"♡ Zapisz",recipe1:"Maślane rogaliki",recipe1desc:"Delikatne, puszyste i idealne na śniadanie.",recipe2:"Ciasto waniliowe",recipe2desc:"Proste ciasto z waniliową nutą.",recipe3:"Tarta owocowa",recipe3desc:"Kruchy spód i sezonowe owoce.",cloth:"Obrus zmienia się wraz z porą roku"},
en:{subtitle:"The Baking Book",flow:"Welcome to BakingBook • Discover trusted recipes and bake with joy • Enjoy!",zoom:"Zoom",zoomNote:"Changes the scrolling text size at the top.",eyebrow:"HOME BAKING • FAMILY TRADITIONS",welcome:"Open the book of flavours",intro:"Choose a chapter and find inspiration for every season.",bookTitle:"BakingBook — my recipe book",allYear:"Everyday recipes",allYearDesc:"For every day and every occasion",easter:"Easter recipes",easterDesc:"Easter cakes and festive treats",christmas:"Christmas Eve recipes",christmasDesc:"Poppy seed cakes, gingerbread and winter flavours",favorites:"Favourite recipes",favoritesDesc:"Your favourite bakes",selectedChapter:"SELECTED CHAPTER",languageTitle:"Choose a language",languageHint:"Your selection translates the interface.",free:"FREE-TRIAL",premiumNote:"Premium languages are locked in the trial version.",newRecipeName:"Recipe name",newRecipeDescription:"Recipe description",saveNewRecipe:"Save recipe",cancel:"Cancel",add:"＋ ADD",delete:"− DELETE",save:"♡ Save",recipe1:"Buttery croissants",recipe1desc:"Tender, fluffy and perfect for breakfast.",recipe2:"Vanilla cake",recipe2desc:"A simple cake with a hint of vanilla.",recipe3:"Fruit tart",recipe3desc:"A crisp pastry base and seasonal fruit.",cloth:"The tablecloth changes with the seasons"},
de:{subtitle:"Das Backbuch",flow:"Willkommen bei BakingBook • Entdecke bewährte Rezepte und backe mit Freude • Guten Appetit!",zoom:"Zoom",zoomNote:"Ändert die Größe des Lauftexts oben.",eyebrow:"HAUSGEBÄCK • FAMILIENTRADITIONEN",welcome:"Öffne das Buch der Genüsse",intro:"Wähle ein Kapitel und finde Inspiration für jede Jahreszeit.",bookTitle:"BakingBook — mein Rezeptbuch",allYear:"Ganzjährige Rezepte",allYearDesc:"Für jeden Tag und jeden Anlass",easter:"Osterrezepte",easterDesc:"Osterkuchen und festliche Köstlichkeiten",christmas:"Weihnachtsabend",christmasDesc:"Mohnkuchen, Lebkuchen und Winteraromen",favorites:"Lieblingsrezepte",favoritesDesc:"Deine Lieblingsgebäcke",selectedChapter:"AUSGEWÄHLTES KAPITEL",languageTitle:"Sprache wählen",languageHint:"Die Auswahl übersetzt die Oberfläche.",free:"KOSTENLOSE TESTVERSION",premiumNote:"Premium-Sprachen sind in der Testversion gesperrt.",newRecipeName:"Rezeptname",newRecipeDescription:"Rezeptbeschreibung",saveNewRecipe:"Rezept speichern",cancel:"Abbrechen",add:"＋ HINZUFÜGEN",delete:"− LÖSCHEN",save:"♡ Speichern",recipe1:"Butterhörnchen",recipe1desc:"Zart, fluffig und perfekt zum Frühstück.",recipe2:"Vanillekuchen",recipe2desc:"Ein einfacher Kuchen mit Vanillenote.",recipe3:"Obsttarte",recipe3desc:"Knuspriger Boden mit Früchten der Saison.",cloth:"Die Tischdecke wechselt mit den Jahreszeiten"},
cs:{subtitle:"Kniha pečení",flow:"Vítejte v BakingBook • Objevujte osvědčené recepty a pečte s radostí • Dobrou chuť!",zoom:"Zoom",zoomNote:"Mění velikost posuvného textu nahoře.",eyebrow:"DOMÁCÍ PEČENÍ • RODINNÉ TRADICE",welcome:"Otevřete knihu chutí",intro:"Vyberte kapitolu a najděte inspiraci pro každé roční období.",bookTitle:"BakingBook — moje kniha receptů",allYear:"Celoroční recepty",allYearDesc:"Pro každý den a každou příležitost",easter:"Velikonoční recepty",easterDesc:"Velikonoční beránci, mazance a sváteční dobroty",christmas:"Štědrovečerní recepty",christmasDesc:"Makové záviny, perníčky a zimní vůně",favorites:"Oblíbené recepty",favoritesDesc:"Vaše oblíbené pečení",selectedChapter:"VYBRANÁ KAPITOLA",languageTitle:"Vyberte jazyk",languageHint:"Výběr přeloží rozhraní aplikace.",free:"ZKUŠEBNÍ VERZE",premiumNote:"Jazyky Premium jsou ve zkušební verzi uzamčeny.",newRecipeName:"Název receptu",newRecipeDescription:"Popis receptu",saveNewRecipe:"Uložit recept",cancel:"Zrušit",save:"♡ Uložit",add:"＋ PŘIDAT",delete:"− SMAZAT",namePlaceholder:"Např. babiččin cheesecake",descriptionPlaceholder:"Krátký popis nebo poznámka",recipe1:"Máslové croissanty",recipe1desc:"Jemné, nadýchané a ideální ke snídani.",recipe2:"Vanilkový koláč",recipe2desc:"Jednoduchý koláč s vůní vanilky.",recipe3:"Ovocný koláč",recipe3desc:"Křehký korpus a sezónní ovoce.",cloth:"Ubrus se mění podle ročního období"},
es:{subtitle:"Libro de repostería",flow:"Bienvenido a BakingBook • Descubre recetas probadas y hornea con alegría • ¡Buen provecho!",zoom:"Zoom",zoomNote:"Cambia el tamaño del texto desplazable de la parte superior.",eyebrow:"REPOSTERÍA CASERA • TRADICIONES FAMILIARES",welcome:"Abre el libro de sabores",intro:"Elige un capítulo y encuentra inspiración para cada estación.",bookTitle:"BakingBook — mi libro de recetas",allYear:"Recetas para todo el año",allYearDesc:"Para cada día y ocasión",easter:"Recetas de Pascua",easterDesc:"Dulces y pasteles tradicionales de Pascua",christmas:"Recetas de Nochebuena",christmasDesc:"Pasteles de semillas de amapola, galletas y aromas de invierno",favorites:"Recetas favoritas",favoritesDesc:"Tus dulces favoritos",selectedChapter:"CAPÍTULO SELECCIONADO",languageTitle:"Elegir idioma",languageHint:"La selección traduce la interfaz.",free:"PRUEBA GRATUITA",premiumNote:"Los idiomas Premium están bloqueados en la versión de prueba.",newRecipeName:"Nombre de la receta",newRecipeDescription:"Descripción de la receta",saveNewRecipe:"Guardar receta",cancel:"Cancelar",save:"♡ Guardar",add:"＋ AÑADIR",delete:"− ELIMINAR",namePlaceholder:"P. ej., tarta de la abuela",descriptionPlaceholder:"Descripción breve o nota",recipe1:"Cruasanes de mantequilla",recipe1desc:"Tiernos, esponjosos e ideales para el desayuno.",recipe2:"Bizcocho de vainilla",recipe2desc:"Un bizcocho sencillo con un toque de vainilla.",recipe3:"Tarta de frutas",recipe3desc:"Base crujiente y fruta de temporada.",cloth:"El mantel cambia con las estaciones"},
fr:{subtitle:"Livre de pâtisserie",flow:"Bienvenue dans BakingBook • Découvrez des recettes éprouvées et pâtissez avec plaisir • Bon appétit !",zoom:"Zoom",zoomNote:"Modifie la taille du texte défilant en haut.",eyebrow:"PÂTISSERIE MAISON • TRADITIONS FAMILIALES",welcome:"Ouvrez le livre des saveurs",intro:"Choisissez un chapitre et trouvez de l’inspiration en toute saison.",bookTitle:"BakingBook — mon livre de recettes",allYear:"Recettes toute l’année",allYearDesc:"Pour chaque jour et chaque occasion",easter:"Recettes de Pâques",easterDesc:"Gâteaux et douceurs de fête",christmas:"Recettes du réveillon",christmasDesc:"Gâteaux au pavot, pain d’épices et parfums d’hiver",favorites:"Recettes préférées",favoritesDesc:"Vos pâtisseries favorites",selectedChapter:"CHAPITRE SÉLECTIONNÉ",languageTitle:"Choisir la langue",languageHint:"Votre choix traduit l’interface.",free:"ESSAI GRATUIT",premiumNote:"Les langues Premium sont verrouillées dans la version d’essai.",newRecipeName:"Nom de la recette",newRecipeDescription:"Description de la recette",saveNewRecipe:"Enregistrer la recette",cancel:"Annuler",save:"♡ Enregistrer",add:"＋ AJOUTER",delete:"− SUPPRIMER",namePlaceholder:"Ex. gâteau de mamie",descriptionPlaceholder:"Brève description ou note",recipe1:"Croissants au beurre",recipe1desc:"Tendres, moelleux et parfaits au petit-déjeuner.",recipe2:"Gâteau à la vanille",recipe2desc:"Un gâteau simple avec une touche de vanille.",recipe3:"Tarte aux fruits",recipe3desc:"Une pâte croustillante et des fruits de saison.",cloth:"La nappe change au fil des saisons"},
hr:{subtitle:"Knjiga recepata za pečenje",flow:"Dobro došli u BakingBook • Otkrijte provjerene recepte i pecite s radošću • Dobar tek!",zoom:"Zumiranje",zoomNote:"Mijenja veličinu pomičnog teksta na vrhu.",eyebrow:"DOMAĆE PEČENJE • OBITELJSKE TRADICIJE",welcome:"Otvorite knjigu okusa",intro:"Odaberite poglavlje i pronađite inspiraciju za svako godišnje doba.",bookTitle:"BakingBook — moja knjiga recepata",allYear:"Cjelogodišnji recepti",allYearDesc:"Za svaki dan i svaku prigodu",easter:"Uskrsni recepti",easterDesc:"Uskrsni kolači i blagdanske slastice",christmas:"Badnji recepti",christmasDesc:"Makovnjače, medenjaci i zimski mirisi",favorites:"Omiljeni recepti",favoritesDesc:"Vaša omiljena peciva",selectedChapter:"ODABRANO POGLAVLJE",languageTitle:"Odaberite jezik",languageHint:"Odabir prevodi sučelje.",free:"BESPLATNA PROBA",premiumNote:"Premium jezici zaključani su u probnoj verziji.",newRecipeName:"Naziv recepta",newRecipeDescription:"Opis recepta",saveNewRecipe:"Spremi recept",cancel:"Odustani",save:"♡ Spremi",add:"＋ DODAJ",delete:"− IZBRIŠI",namePlaceholder:"Npr. bakin kolač od sira",descriptionPlaceholder:"Kratak opis ili bilješka",recipe1:"Kroasani s maslacem",recipe1desc:"Nježni, mekani i savršeni za doručak.",recipe2:"Kolač od vanilije",recipe2desc:"Jednostavan kolač s notom vanilije.",recipe3:"Voćni tart",recipe3desc:"Prhko tijesto i sezonsko voće.",cloth:"Stolnjak se mijenja s godišnjim dobima"},
it:{subtitle:"Libro di pasticceria",flow:"Benvenuto in BakingBook • Scopri ricette collaudate e prepara dolci con gioia • Buon appetito!",zoom:"Zoom",zoomNote:"Modifica la dimensione del testo scorrevole in alto.",eyebrow:"DOLCI FATTI IN CASA • TRADIZIONI DI FAMIGLIA",welcome:"Apri il libro dei sapori",intro:"Scegli un capitolo e trova ispirazione per ogni stagione.",bookTitle:"BakingBook — il mio ricettario",allYear:"Ricette per tutto l’anno",allYearDesc:"Per ogni giorno e ogni occasione",easter:"Ricette di Pasqua",easterDesc:"Dolci pasquali e specialità festive",christmas:"Ricette della Vigilia",christmasDesc:"Dolci al papavero, biscotti speziati e profumi invernali",favorites:"Ricette preferite",favoritesDesc:"I tuoi dolci preferiti",selectedChapter:"CAPITOLO SELEZIONATO",languageTitle:"Scegli la lingua",languageHint:"La scelta traduce l’interfaccia.",free:"PROVA GRATUITA",premiumNote:"Le lingue Premium sono bloccate nella versione di prova.",newRecipeName:"Nome della ricetta",newRecipeDescription:"Descrizione della ricetta",saveNewRecipe:"Salva ricetta",cancel:"Annulla",save:"♡ Salva",add:"＋ AGGIUNGI",delete:"− ELIMINA",namePlaceholder:"Es. torta della nonna",descriptionPlaceholder:"Breve descrizione o nota",recipe1:"Cornetti al burro",recipe1desc:"Morbidi, soffici e perfetti a colazione.",recipe2:"Torta alla vaniglia",recipe2desc:"Una torta semplice con un tocco di vaniglia.",recipe3:"Crostata alla frutta",recipe3desc:"Base friabile e frutta di stagione.",cloth:"La tovaglia cambia con le stagioni"},
lt:{subtitle:"Kepinių knyga",flow:"Sveiki atvykę į BakingBook • Atraskite patikrintus receptus ir kepkite su džiaugsmu • Skanaus!",zoom:"Mastelis",zoomNote:"Keičia viršuje slenkančio teksto dydį.",eyebrow:"NAMINIAI KEPINIAI • ŠEIMOS TRADICIJOS",welcome:"Atverkite skonių knygą",intro:"Pasirinkite skyrių ir raskite įkvėpimo kiekvienam metų laikui.",bookTitle:"BakingBook — mano receptų knyga",allYear:"Visų metų receptai",allYearDesc:"Kiekvienai dienai ir progai",easter:"Velykų receptai",easterDesc:"Velykiniai pyragai ir šventiniai skanėstai",christmas:"Kūčių receptai",christmasDesc:"Aguonų pyragai, meduoliai ir žiemos aromatai",favorites:"Mėgstami receptai",favoritesDesc:"Jūsų mėgstami kepiniai",selectedChapter:"PASIRINKTAS SKYRIUS",languageTitle:"Pasirinkite kalbą",languageHint:"Pasirinkta kalba išvers sąsają.",free:"NEMOKAMAS BANDYMAS",premiumNote:"„Premium“ kalbos bandomojoje versijoje užrakintos.",newRecipeName:"Recepto pavadinimas",newRecipeDescription:"Recepto aprašymas",saveNewRecipe:"Išsaugoti receptą",cancel:"Atšaukti",save:"♡ Išsaugoti",add:"＋ PRIDĖTI",delete:"− IŠTRINTI",namePlaceholder:"Pvz., močiutės sūrio pyragas",descriptionPlaceholder:"Trumpas aprašymas arba pastaba",recipe1:"Sviestiniai kruasanai",recipe1desc:"Švelnūs, purūs ir puikiai tinka pusryčiams.",recipe2:"Vanilinis pyragas",recipe2desc:"Paprastas pyragas su vanilės aromatu.",recipe3:"Vaisių tartas",recipe3desc:"Traškus pagrindas ir sezoniniai vaisiai.",cloth:"Staltiesė keičiasi pagal metų laikus"},
pt:{subtitle:"Livro de receitas de forno",flow:"Bem-vindo ao BakingBook • Descubra receitas testadas e cozinhe com alegria • Bom apetite!",zoom:"Zoom",zoomNote:"Altera o tamanho do texto em movimento no topo.",eyebrow:"DOCES CASEIROS • TRADIÇÕES DE FAMÍLIA",welcome:"Abra o livro dos sabores",intro:"Escolha um capítulo e encontre inspiração para cada estação.",bookTitle:"BakingBook — o meu livro de receitas",allYear:"Receitas para todo o ano",allYearDesc:"Para todos os dias e ocasiões",easter:"Receitas da Páscoa",easterDesc:"Bolos e doces tradicionais da Páscoa",christmas:"Receitas da Consoada",christmasDesc:"Bolos de sementes de papoila, biscoitos e aromas de inverno",favorites:"Receitas favoritas",favoritesDesc:"Os seus doces favoritos",selectedChapter:"CAPÍTULO SELECIONADO",languageTitle:"Escolher idioma",languageHint:"A escolha traduz a interface.",free:"TESTE GRATUITO",premiumNote:"Os idiomas Premium estão bloqueados na versão de teste.",newRecipeName:"Nome da receita",newRecipeDescription:"Descrição da receita",saveNewRecipe:"Guardar receita",cancel:"Cancelar",save:"♡ Guardar",add:"＋ ADICIONAR",delete:"− ELIMINAR",namePlaceholder:"Ex.: bolo de queijo da avó",descriptionPlaceholder:"Breve descrição ou nota",recipe1:"Croissants de manteiga",recipe1desc:"Tenros, fofos e perfeitos para o pequeno-almoço.",recipe2:"Bolo de baunilha",recipe2desc:"Um bolo simples com um toque de baunilha.",recipe3:"Tarte de fruta",recipe3desc:"Base crocante e fruta da época.",cloth:"A toalha muda com as estações"},
sk:{subtitle:"Kniha pečenia",flow:"Vitajte v BakingBook • Objavujte overené recepty a pečte s radosťou • Dobrú chuť!",zoom:"Priblíženie",zoomNote:"Mení veľkosť posúvajúceho sa textu hore.",eyebrow:"DOMÁCE PEČENIE • RODINNÉ TRADÍCIE",welcome:"Otvorte knihu chutí",intro:"Vyberte kapitolu a nájdite inšpiráciu na každé ročné obdobie.",bookTitle:"BakingBook — moja kniha receptov",allYear:"Celoročné recepty",allYearDesc:"Na každý deň a každú príležitosť",easter:"Veľkonočné recepty",easterDesc:"Veľkonočné koláče a sviatočné dobroty",christmas:"Štedrovečerné recepty",christmasDesc:"Makové záviny, medovníky a zimné vône",favorites:"Obľúbené recepty",favoritesDesc:"Vaše obľúbené pečivo",selectedChapter:"VYBRANÁ KAPITOLA",languageTitle:"Vyberte jazyk",languageHint:"Výber preloží rozhranie aplikácie.",free:"BEZPLATNÁ SKÚŠOBNÁ VERZIA",premiumNote:"Jazyky Premium sú v skúšobnej verzii uzamknuté.",newRecipeName:"Názov receptu",newRecipeDescription:"Popis receptu",saveNewRecipe:"Uložiť recept",cancel:"Zrušiť",save:"♡ Uložiť",add:"＋ PRIDAŤ",delete:"− ODSTRÁNIŤ",namePlaceholder:"Napr. babkin cheesecake",descriptionPlaceholder:"Krátky opis alebo poznámka",recipe1:"Maslové croissanty",recipe1desc:"Jemné, nadýchané a ideálne na raňajky.",recipe2:"Vanilkový koláč",recipe2desc:"Jednoduchý koláč s vanilkovou vôňou.",recipe3:"Ovocná torta",recipe3desc:"Krehký základ a sezónne ovocie.",cloth:"Obrus sa mení podľa ročných období"},
el:{subtitle:"Βιβλίο ζαχαροπλαστικής",flow:"Καλώς ήρθατε στο BakingBook • Ανακαλύψτε δοκιμασμένες συνταγές και ψήστε με χαρά • Καλή όρεξη!",zoom:"Ζουμ",zoomNote:"Αλλάζει το μέγεθος του κινούμενου κειμένου στην κορυφή.",eyebrow:"ΣΠΙΤΙΚΑ ΓΛΥΚΑ • ΟΙΚΟΓΕΝΕΙΑΚΕΣ ΠΑΡΑΔΟΣΕΙΣ",welcome:"Ανοίξτε το βιβλίο των γεύσεων",intro:"Επιλέξτε ενότητα και βρείτε έμπνευση για κάθε εποχή.",bookTitle:"BakingBook — το βιβλίο συνταγών μου",allYear:"Συνταγές όλου του χρόνου",allYearDesc:"Για κάθε μέρα και κάθε περίσταση",easter:"Πασχαλινές συνταγές",easterDesc:"Πασχαλινά γλυκά και εορταστικές λιχουδιές",christmas:"Συνταγές παραμονής Χριστουγέννων",christmasDesc:"Γλυκά με παπαρουνόσπορο, μελομακάρονα και χειμωνιάτικα αρώματα",favorites:"Αγαπημένες συνταγές",favoritesDesc:"Τα αγαπημένα σας γλυκά",selectedChapter:"ΕΠΙΛΕΓΜΕΝΗ ΕΝΟΤΗΤΑ",languageTitle:"Επιλογή γλώσσας",languageHint:"Η επιλογή μεταφράζει το περιβάλλον της εφαρμογής.",free:"ΔΩΡΕΑΝ ΔΟΚΙΜΗ",premiumNote:"Οι γλώσσες Premium είναι κλειδωμένες στη δοκιμαστική έκδοση.",newRecipeName:"Όνομα συνταγής",newRecipeDescription:"Περιγραφή συνταγής",saveNewRecipe:"Αποθήκευση συνταγής",cancel:"Ακύρωση",save:"♡ Αποθήκευση",add:"＋ ΠΡΟΣΘΗΚΗ",delete:"− ΔΙΑΓΡΑΦΗ",namePlaceholder:"Π.χ. cheesecake της γιαγιάς",descriptionPlaceholder:"Σύντομη περιγραφή ή σημείωση",recipe1:"Βουτυρένια κρουασάν",recipe1desc:"Απαλά, αφράτα και ιδανικά για πρωινό.",recipe2:"Κέικ βανίλιας",recipe2desc:"Ένα απλό κέικ με άρωμα βανίλιας.",recipe3:"Τάρτα φρούτων",recipe3desc:"Τραγανή βάση και φρούτα εποχής.",cloth:"Το τραπεζομάντιλο αλλάζει με τις εποχές"},
};
const defaults = translations.en;

Object.assign(translations.cs,{easterRecipe1:"Citronový beránek",easterRecipe1desc:"Nadýchaný velikonoční beránek s citronovou polevou.",easterRecipe2:"Karamelový mazurek",easterRecipe2desc:"Křehký korpus s karamelovým krémem.",easterRecipe3:"Linecké sušenky",easterRecipe3desc:"Drobné sušenky na velikonoční stůl.",christmasRecipe1:"Makový závin",christmasRecipe1desc:"Tradiční závin s makovou náplní.",christmasRecipe2:"Kořeněné perníčky",christmasRecipe2desc:"Voňavé sušenky s kořením.",christmasRecipe3:"Máslové hvězdičky",christmasRecipe3desc:"Křehké sušenky ke svátečnímu čaji.",favoriteRecipe1:"Rodinný cheesecake",favoriteRecipe1desc:"Krémový cheesecake podle oblíbeného receptu.",favoriteRecipe2:"Brownies",favoriteRecipe2desc:"Výrazně čokoládové a vláčné.",favoriteRecipe3:"Malinový koláč",favoriteRecipe3desc:"Letní koláč s malinami."});
Object.assign(translations.es,{easterRecipe1:"Bizcocho de limón",easterRecipe1desc:"Bizcocho esponjoso con glaseado de limón.",easterRecipe2:"Mazurek de caramelo",easterRecipe2desc:"Base crujiente con crema de caramelo.",easterRecipe3:"Galletas de Pascua",easterRecipe3desc:"Pequeñas galletas para la mesa de Pascua.",christmasRecipe1:"Rollo de amapola",christmasRecipe1desc:"Rollo tradicional relleno de semillas de amapola.",christmasRecipe2:"Galletas de jengibre",christmasRecipe2desc:"Galletas aromáticas con especias.",christmasRecipe3:"Estrellas de mantequilla",christmasRecipe3desc:"Galletas para acompañar el té navideño.",favoriteRecipe1:"Tarta de queso familiar",favoriteRecipe1desc:"Tarta cremosa de una receta favorita.",favoriteRecipe2:"Brownie",favoriteRecipe2desc:"Intenso sabor a chocolate y textura jugosa.",favoriteRecipe3:"Tarta de frambuesas",favoriteRecipe3desc:"Tarta veraniega con frambuesas."});
Object.assign(translations.fr,{easterRecipe1:"Brioche au citron",easterRecipe1desc:"Brioche moelleuse avec glaçage au citron.",easterRecipe2:"Mazurek au caramel",easterRecipe2desc:"Pâte sablée garnie de crème au caramel.",easterRecipe3:"Biscuits de Pâques",easterRecipe3desc:"Petits biscuits pour la table de Pâques.",christmasRecipe1:"Roulé au pavot",christmasRecipe1desc:"Roulé traditionnel garni de graines de pavot.",christmasRecipe2:"Biscuits au pain d’épices",christmasRecipe2desc:"Biscuits parfumés aux épices.",christmasRecipe3:"Étoiles sablées",christmasRecipe3desc:"Biscuits au beurre pour le thé de fête.",favoriteRecipe1:"Cheesecake familial",favoriteRecipe1desc:"Cheesecake crémeux selon une recette favorite.",favoriteRecipe2:"Brownie",favoriteRecipe2desc:"Intense en chocolat et fondant.",favoriteRecipe3:"Tarte aux framboises",favoriteRecipe3desc:"Tarte estivale aux framboises."});

const seasonalRecipeText={
hr:["Limunova kuglof-kolač","Mazurek s karamelom","Prhki uskrsni keksi","Makova štrudla","Začinjeni medenjaci","Masleni keksići u obliku zvijezda","Obiteljski cheesecake","Brownie","Tart s malinama"],
it:["Ciambella al limone","Mazurek al caramello","Biscotti pasquali","Rotolo ai semi di papavero","Biscotti allo zenzero","Biscotti al burro a forma di stella","Cheesecake di famiglia","Brownie","Crostata ai lamponi"],
lt:["Citrininis pyragas","Karamelinis mazurkas","Velykiniai sausainiai","Aguonų vyniotinis","Imbieriniai sausainiai","Sviestiniai žvaigždučių sausainiai","Šeimos sūrio pyragas","Šokoladainis","Aviečių pyragas"],
pt:["Bolo de limão","Mazurek de caramelo","Bolachas da Páscoa","Torta enrolada de papoila","Bolachas de gengibre","Estrelas de manteiga","Cheesecake da família","Brownie","Tarte de framboesa"],
sk:["Citrónový baránok","Karamelový mazurek","Veľkonočné sušienky","Maková štrúdľa","Korenisté medovníčky","Maslové hviezdičky","Rodinný cheesecake","Brownies","Malinový koláč"],
el:["Κέικ λεμονιού","Μαζούρεκ καραμέλας","Πασχαλινά μπισκότα","Ρολό με παπαρουνόσπορο","Μπισκότα με τζίντζερ","Βουτυρένια αστεράκια","Οικογενειακό cheesecake","Μπράουνι","Τάρτα με σμέουρα"]
};
for(const [code,names] of Object.entries(seasonalRecipeText)){
  const descs=code==="it"?["Ciambella soffice con glassa al limone.","Base friabile con crema al caramello.","Piccoli biscotti per la tavola pasquale.","Rotolo tradizionale con ripieno di papavero.","Biscotti profumati alle spezie.","Biscotti al burro per il tè delle feste.","Cheesecake cremoso secondo una ricetta amata.","Intenso, fondente e ricco di cioccolato.","Crostata estiva ai lamponi."]:
  code==="pt"?["Bolo fofo com cobertura de limão.","Base crocante com creme de caramelo.","Pequenas bolachas para a mesa da Páscoa.","Torta tradicional recheada com papoila.","Bolachas aromáticas com especiarias.","Bolachas de manteiga para o chá festivo.","Cheesecake cremoso de uma receita favorita.","Muito achocolatado e húmido.","Tarte de verão com framboesas."]:
  ["Skanus šventinis kepinys.","Trapus pagrindas su karamelės kremu.","Maži sausainiai šventiniam stalui.","Tradicinis aguonų įdaras.","Kvapnūs prieskoniniai sausainiai.","Sviestiniai sausainiai šventinei arbatai.","Kreminis pyragas pagal mėgstamą receptą.","Sodrus šokoladinis kepinys.","Vasariškas pyragas su avietėmis."];
  const keys=["easterRecipe1","easterRecipe2","easterRecipe3","christmasRecipe1","christmasRecipe2","christmasRecipe3","favoriteRecipe1","favoriteRecipe2","favoriteRecipe3"];
  keys.forEach((k,i)=>translations[code][k]=names[i]);
  keys.forEach((k,i)=>translations[code][k+"desc"]=descs[i]);
}

const languageNames = [...free,...premium];
function t(key){const lang=translations[currentLang]||defaults;return lang[key]||defaults[key]||translations.pl[key]||key;}
let currentLang = localStorage.getItem("bakingbook-language") || "pl";
function renderLanguages(){
  const current = languageNames.find(x=>x[0]===currentLang) || free.find(x=>x[0]==="pl");
  document.querySelector("#currentLanguageFlag").textContent=current[1];
  document.querySelector("#currentLanguageName").textContent=current[2];
  const make=(item,locked)=>{
    const [code,flag,name]=item;
    const b=document.createElement("button");
    b.className="language-option"+(locked?" locked":"")+(code===currentLang?" selected":"");
    b.type="button";
    b.innerHTML=`<span class="flag">${flag}</span><span class="lang-name">${name}</span>${locked?'<span class="lock">🔒</span>':''}`;
    b.title=locked?`${name} — Premium`:`${name}`;
    if(locked){b.disabled=true;}else{b.addEventListener("click",()=>setLanguage(code));}
    return b;
  };
  document.querySelector("#freeLanguages").replaceChildren(...free.map(x=>make(x,false)));
  document.querySelector("#premiumLanguages").replaceChildren(...premium.map(x=>make(x,true)));
}
function setLanguage(code){
  currentLang=code;
  localStorage.setItem("bakingbook-language",code);
  document.documentElement.lang=code;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.textContent=t(key);});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder);});
  renderLanguages();
  document.querySelector("#addRecipeButton").textContent=t("add");document.querySelector("#deleteRecipeButton").textContent=t("delete");
  if(typeof activeChapterKey!=="undefined" && recipeGrid) {
    renderRecipeCards(activeChapterKey);
    if(recipeTitle) recipeTitle.textContent=t(activeChapterKey);
  }
  const panel=document.querySelector("#languagePanel"), choices=document.querySelector("#languageChoices"), toggle=document.querySelector("#currentLanguage");
  panel.classList.remove("open");choices.hidden=true;toggle.setAttribute("aria-expanded","false");
  document.querySelector("#languageArrow").textContent="▼";
  document.querySelector("#languageStatus").textContent=code==="pl"?"Wybrano język: Polski":`Language selected: ${languageNames.find(x=>x[0]===code)?.[2]||code}`;
}
const languageToggle=document.querySelector("#currentLanguage");
languageToggle.addEventListener("click",()=>{
  const choices=document.querySelector("#languageChoices"),panel=document.querySelector("#languagePanel");
  const opening=choices.hidden;
  choices.hidden=!opening;panel.classList.toggle("open",opening);
  languageToggle.setAttribute("aria-expanded",String(opening));
  document.querySelector("#languageArrow").textContent=opening?"▲":"▼";
});
const zoom=document.querySelector("#zoom"), zoomValue=document.querySelector("#zoomValue");
function flowFont(v){const points=[[1,8],[25,13.3],[50,18.89],[100,30]];for(let i=1;i<points.length;i++){if(v<=points[i][0]){const [x0,y0]=points[i-1],[x1,y1]=points[i];return y0+(v-x0)*(y1-y0)/(x1-x0);}}return 30;}
zoom.addEventListener("input",()=>{
  const v=Number(zoom.value);
  const flowSize=flowFont(v);
  const defaultFlowSize=flowFont(60);
  zoomValue.textContent=v+"%";
  document.documentElement.style.setProperty("--flow-size",flowSize.toFixed(2)+"px");
  document.documentElement.style.setProperty("--text-scale",(flowSize/defaultFlowSize).toFixed(4));
});

const resolutionSelect=document.querySelector("#resolutionSelect");
const resolutionStatus=document.querySelector("#resolutionStatus");
const resolutionStorageKey="bakingbook-resolution";
const resolutionLabels={ "720p":"720p (HD)", "2k":"2K / QHD", "4k":"4K / UHD", "8k":"8K / UHD-2" };
function detectRecommendedResolution(){
  const dpr=window.devicePixelRatio||1;
  const sw=Math.max(window.screen?.width||0,window.innerWidth||0);
  const sh=Math.max(window.screen?.height||0,window.innerHeight||0);
  const physicalLong=Math.max(sw,sh)*dpr;
  const physicalShort=Math.min(sw,sh)*dpr;
  if(physicalLong>=7680 && physicalShort>=4320)return "8k";
  if(physicalLong>=3840 && physicalShort>=2160)return "4k";
  if(physicalLong>=2560 && physicalShort>=1440)return "2k";
  return "720p";
}
function applyResolutionPreference(value){
  const active=value==="auto"?detectRecommendedResolution():value;
  document.documentElement.dataset.resolution=active;
  const autoOption=resolutionSelect.querySelector('option[value="auto"]');
  autoOption.textContent="Auto (recommended: "+resolutionLabels[detectRecommendedResolution()]+")";
  resolutionStatus.textContent=value==="auto"
    ?"Automatic profile for this device: "+resolutionLabels[active]
    :"Saved preference: "+resolutionLabels[active];
}
const savedResolution=localStorage.getItem(resolutionStorageKey);
const validResolution=["auto","720p","2k","4k","8k"];
resolutionSelect.value=validResolution.includes(savedResolution)?savedResolution:"auto";
applyResolutionPreference(resolutionSelect.value);
resolutionSelect.addEventListener("change",()=>{
  localStorage.setItem(resolutionStorageKey,resolutionSelect.value);
  applyResolutionPreference(resolutionSelect.value);
});
window.addEventListener("resize",()=>{
  if(resolutionSelect.value==="auto")applyResolutionPreference("auto");
});

// Optional desktop-PC layout on mobile devices; the preference is remembered.
const desktopViewToggle=document.querySelector("#desktopViewToggle");
const desktopViewStorageKey="bakingbook-desktop-view";
function applyDesktopView(enabled){
  document.documentElement.classList.toggle("desktop-view",enabled);
  desktopViewToggle.setAttribute("aria-pressed",String(enabled));
  desktopViewToggle.textContent=enabled?"📱 Mobile":"🖥 Desktop";
  desktopViewToggle.title=enabled
    ?"Przełącz na widok mobilny"
    :"Przełącz na widok Desktop PC";
  localStorage.setItem(desktopViewStorageKey,enabled?"on":"off");
}
applyDesktopView(localStorage.getItem(desktopViewStorageKey)==="on");
desktopViewToggle.addEventListener("click",()=>{
  applyDesktopView(!document.documentElement.classList.contains("desktop-view"));
});

const recipeTitle=document.querySelector("#recipeTitle"), seasonTag=document.querySelector("#seasonTag"), recipeGrid=document.querySelector("#recipeGrid");
const recipeSets={
 allYear:[["🥐","Maślane rogaliki","Delikatne, puszyste i idealne na śniadanie."],["🍰","Ciasto waniliowe","Proste ciasto z waniliową nutą."],["🥧","Tarta owocowa","Kruchy spód i sezonowe owoce."]],
 easter:[["🐣","Babka cytrynowa","Puszysta babka z cytrynowym lukrem."],["🌼","Mazurek kajmakowy","Kruchy spód z kremem kajmakowym."],["🥚","Kruche ciasteczka","Małe ciasteczka na wielkanocny stół."]],
 christmas:[["🎄","Makowiec zawijany","Tradycyjny makowiec z bakaliami."],["⭐","Pierniczki korzenne","Aromatyczne ciasteczka z przyprawami."],["🍪","Kruche gwiazdki","Maślane ciasteczka do świątecznej herbaty."]],
 favorites:[["❤️","Sernik rodzinny","Kremowy sernik z ulubionego przepisu."],["🍫","Brownie","Mocno czekoladowe i wilgotne."],["🍓","Tarta z malinami","Letnia tarta zapisana na Twojej kartce."]]
};
const chapterLabels={allYear:"Przepisy całoroczne",easter:"Wielkanoc",christmas:"Wigilia",favorites:"Ulubione przepisy"};
let activeChapterKey="allYear";
const userRecipesKey="bakingbook-user-recipes-v1";
function getUserRecipes(){try{return JSON.parse(localStorage.getItem(userRecipesKey)||"{}");}catch{return {};}}
function setUserRecipes(data){localStorage.setItem(userRecipesKey,JSON.stringify(data));}
function renderRecipeCards(key){
 const custom=getUserRecipes()[key]||[];
 const localizedBase=recipeSets[key].map((r,i)=>[r[0],t("recipe"+(i+1)),t("recipe"+(i+1)+"desc")]);
 const all=[...localizedBase,...custom];
 const photos={allYear:"everyday-bakes.jpg",easter:"easter-bakes.jpg",christmas:"christmas-bakes.jpg",favorites:"favorite-bakes.jpg"};
 const photo=photos[key]||photos.allYear;
 recipeGrid.innerHTML=all.map((r,i)=>`<article class="recipe-card"><img class="recipe-photo" src="${photo}" alt="${escapeText(r[1])}"><div class="recipe-card-copy"><h3>${escapeText(r[1])}</h3><p>${escapeText(r[2])}</p><button class="save-recipe" type="button">${t("save")}</button></div></article>`).join("");
}
function escapeText(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function updateAddLimit(){const added=getUserRecipes()[activeChapterKey]||[];const add=document.querySelector("#addRecipeButton");const del=document.querySelector("#deleteRecipeButton");add.disabled=false;add.classList.toggle("limit-reached",added.length>=1);del.disabled=added.length===0;del.title=added.length?"Usuń własną recepturę z tego rozdziału":"Brak własnej receptury do usunięcia";}
const bookPages=[
 {key:"allYear",season:"summer",tag:"☀️ LATO"},
 {key:"easter",season:"spring",tag:"🌷 WIOSNA"},
 {key:"christmas",season:"winter",tag:"❄️ ZIMA"},
 {key:"favorites",season:"autumn",tag:"🍂 JESIEŃ"}
];
let currentPageIndex=0;
function showBookPage(index,direction=1){
 currentPageIndex=(index+bookPages.length)%bookPages.length;
 const page=bookPages[currentPageIndex];activeChapterKey=page.key;
 const panel=document.querySelector(".book-panel");
 panel.classList.remove("turn-forward","turn-back");void panel.offsetWidth;
 panel.classList.add(direction>0?"turn-forward":"turn-back");
 panel.dataset.season=page.season;
 recipeTitle.textContent=t(page.key);seasonTag.textContent=page.tag;
 document.querySelector("#bookPageIndicator").innerHTML=`<span>${currentPageIndex+1} / 4</span>`;
 document.querySelector("#addRecipeForm").hidden=true;
 document.querySelector("#trialLockMessage").hidden=true;
 renderRecipeCards(page.key);updateAddLimit();
 document.querySelector("#pagePrev").disabled=false;
 document.querySelector("#pageNext").disabled=false;
}
document.querySelector("#pagePrev").addEventListener("click",()=>showBookPage(currentPageIndex-1,-1));
document.querySelector("#pageNext").addEventListener("click",()=>showBookPage(currentPageIndex+1,1));
let touchStartX=0;
document.querySelector(".book-panel").addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].clientX;},{passive:true});
document.querySelector(".book-panel").addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-touchStartX;if(Math.abs(dx)>65)showBookPage(currentPageIndex+(dx<0?1:-1),dx<0?1:-1);},{passive:true});
const addRecipeButton=document.querySelector("#addRecipeButton"), addRecipeForm=document.querySelector("#addRecipeForm"), lockMessage=document.querySelector("#trialLockMessage");
addRecipeButton.addEventListener("click",()=>{const existing=getUserRecipes()[activeChapterKey]||[];if(existing.length>=1){lockMessage.hidden=false;return;}lockMessage.hidden=true;addRecipeForm.hidden=false;document.querySelector("#newRecipeName").focus();});
document.querySelector("#cancelAddRecipe").addEventListener("click",()=>{addRecipeForm.hidden=true;});
document.querySelector("#deleteRecipeButton").addEventListener("click",()=>{
  const data=getUserRecipes();
  const added=data[activeChapterKey]||[];
  if(!added.length)return;
  const recipeName=added[0][1]||"";
  const message=currentLang==="en"
    ? `Delete your added recipe "${recipeName}"? Ready-made templates will not be deleted.`
    : `Czy usunąć Twoją recepturę „${recipeName}”? Gotowe wzory pozostaną bez zmian.`;
  if(!window.confirm(message))return;
  data[activeChapterKey]=[];
  setUserRecipes(data);
  renderRecipeCards(activeChapterKey);
  updateAddLimit();
  lockMessage.hidden=true;
  addRecipeForm.hidden=true;
});
addRecipeForm.addEventListener("submit",e=>{e.preventDefault();const name=document.querySelector("#newRecipeName").value.trim();const description=document.querySelector("#newRecipeDescription").value.trim();if(!name)return;const data=getUserRecipes();const existing=data[activeChapterKey]||[];if(existing.length>=1){addRecipeForm.hidden=true;lockMessage.hidden=false;return;}data[activeChapterKey]=[["🧁",name,description||"—"]];setUserRecipes(data);addRecipeForm.reset();addRecipeForm.hidden=true;lockMessage.hidden=true;renderRecipeCards(activeChapterKey);updateAddLimit();});
document.addEventListener("click",e=>{if(e.target.matches(".save-recipe")){e.target.classList.toggle("saved");e.target.textContent=e.target.classList.contains("saved")?"♥ Zapisano":"♡ "+(currentLang==="en"?"Save":"Zapisz");}});

const clothImages={summer:"tablecloth-summer-scene.jpg",spring:"tablecloth-spring-scene.jpg",winter:"tablecloth-winter-scene.jpg",autumn:"tablecloth-autumn-scene.jpg"};
function selectCloth(season){
 const valid=clothImages[season]?season:"summer";
 const hero=document.querySelector(".hero");
 hero.style.setProperty("--selected-tablecloth-scene",`url("${clothImages[valid]}")`);
 hero.style.backgroundImage=`url("${clothImages[valid]}")`;
 document.querySelectorAll(".cloth-option").forEach(button=>{
   const selected=button.dataset.cloth===valid;
   button.classList.toggle("selected",selected);
   button.setAttribute("aria-pressed",String(selected));
 });
 localStorage.setItem("bakingbook-tablecloth",valid);
}
const clothToggle=document.querySelector("#clothToggle");
const clothOptions=document.querySelector("#clothOptions");
clothToggle.addEventListener("click",()=>{
 const opening=clothOptions.hidden;
 clothOptions.hidden=!opening;
 clothToggle.setAttribute("aria-expanded",String(opening));
 document.querySelector("#clothToggleArrow").textContent=opening?"▲":"▼";
});
document.querySelectorAll(".cloth-option").forEach(button=>button.addEventListener("click",()=>{
 selectCloth(button.dataset.cloth);
 clothOptions.hidden=true;
 clothToggle.setAttribute("aria-expanded","false");
 document.querySelector("#clothToggleArrow").textContent="▼";
}));
selectCloth(localStorage.getItem("bakingbook-tablecloth")||"summer");

document.querySelector("#topButton").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
renderLanguages();setLanguage(currentLang);showBookPage(0,1);zoom.dispatchEvent(new Event("input"));
