import type { Language } from "./translations";

/* Textes de la page « Tabouret vivant · studio » en trois langues.
   EN = texte de Justyna (20/12/2026). FR et PL = traductions à relire par elle. */

export type StudioCopy = {
  lang: string;
  place: string;
  altMountains: string;
  altFilm: string;
  altStoolMeadow: string;
  valleyTitle: string;
  valley: string;
  farmAlt: string;
  farmCap: string;
  intentTitle: string;
  intent: string;
  alt: Record<
    | "carnet" | "noeudA" | "noeudB" | "noeudC" | "grille" | "table"
    | "laine" | "substrat" | "mouleMain" | "mouleRetourne"
    | "laineFace" | "mycelium" | "croute" | "montagnesFin",
    string
  >;
  furnitureTitle: string;
  furniture: string;
  holdTitle: string;
  hold: string;
  nextTitle: string;
  next: string;
  copenhagen: string;
  capWool: string;
  capMycelium: string;
  capCrust: string;
  closing: string;
  contactLine: string;
  credits: {
    residency: string;
    design: string;
    team: string;
    research: string;
    researchLink: string;
    photo: string;
    funding: string;
    fundingText: string;
    contact: string;
    back: string;
  };
};

const en: StudioCopy = {
  lang: "en",
  place: "L’Atelier de l’Épinay, 2026",
  altMountains: "The mountains above the valley",
  altFilm: "Film: Tabouret vivant, from the valley to the stool",
  altStoolMeadow: "The stool in the meadow, the mountain behind",
  valleyTitle: "From an alpine valley",
  valley:
    "The Épinay valley, August 2026. Away from the city heat, we spent a residency at L’Atelier de l’Épinay with Adrien Rigobello, exploring how to build with living materials as part of the Relational Tectonics research project. Wood, weathered by time. Stone, carefully chiselled and stacked. Pines tracing the curves of the mountains, fading into the blue-grey summer sky. For Justyna, founder of TINYLABS, the exploration began much earlier. She spent autumns in the Polish forests from childhood, learning about mushrooms and foraging. Her curiosity about mycelium grew there.",
  farmAlt: "The old farm of stone and wood at the foot of the forest, people gathered at its door",
  farmCap: "The farm at L’Épinay.",
  intentTitle: "A playful exploration of what a piece of furniture could be.",
  intent:
    "A curious form emerged from the meadow. Its body grew from mycelium and raw wool in a mould in the ground. Its legs came from branches of a felled birch, gathered on site. The birch’s natural curves shaped the design. We worked each joint by hand, weaving the branches together and drawing on traditional craft knowledge.",
  alt: {
    carnet: "The sketchbook open on two drawings of the stool",
    noeudA: "A woven joint on two crossed branches",
    noeudB: "A small model of the piece",
    noeudC: "A joint study, a woven knot and a spiral on a branch",
    grille: "Four branches lashed together with four woven joints",
    table: "The work table in the meadow, the substrate on it, the wool-covered frame standing beside it",
    laine: "Raw wool tied around a branch leg",
    substrat: "Gloved hands working the substrate",
    mouleMain: "A hand tying a woven joint at the bottom of the dug hole",
    mouleRetourne: "The piece upside down in the ground, the substrate packed around its legs on a plastic sheet",
    laineFace: "The frame wrapped in farm wool, in the meadow, the forest behind",
    mycelium: "The stool in the meadow, the seat covered in mycelium",
    croute: "The finished seat, white and bumpy",
    montagnesFin: "Blue mountains above the Épinay valley in the late summer light",
  },
  furnitureTitle: "Furniture, almost.",
  furniture:
    "The piece borrows a little from imagination and a little from the landscape. It doesn’t follow the usual language of furniture. We worked with what was around us.",
  holdTitle: "Something to hold on to.",
  hold:
    "We decided to mould the piece directly in the ground. The wool gives the mycelium fibres to grip, helping the body hold together. Working the material into the earth mould was deeply satisfying, though it meant giving up some control over the final form.",
  nextTitle: "To be continued.",
  next:
    "We’ll continue exploring the relationship between mycelium and textiles, and how they might grow and work together.",
  copenhagen: "Copenhagen, 2028, alongside the other Relational Tectonics prototypes.",
  capWool: "Wrapped in wool.",
  capMycelium: "The mycelium takes hold.",
  capCrust: "The crust.",
  closing: "A story and an exploration we’ll build on.",
  contactLine: "Contact for commissions and collaborations",
  credits: {
    residency: "Residency and teaching",
    design: "Design and making",
    team: "TINYLABS team:",
    research: "Research",
    researchLink: "The Relational Tectonics project",
    photo: "Photography and film",
    funding: "Funding",
    fundingText:
      "Supported by the Carlsberg Foundation under the Internationalisation Fellowship programme (CF25-0205). The 2026 edition of L’Atelier de l’Épinay was co-funded by the Designae COST Action Network (CA24126).",
    contact: "Contact",
    back: "← All work",
  },
};

const fr: StudioCopy = {
  lang: "fr",
  place: "L’Atelier de l’Épinay, 2026",
  altMountains: "Les montagnes au-dessus de la vallée",
  altFilm: "Film : Tabouret vivant, de la vallée au tabouret",
  altStoolMeadow: "Le tabouret dans le pré, la montagne derrière",
  valleyTitle: "Depuis une vallée alpine",
  valley:
    "La vallée de l’Épinay, août 2026. Loin de la chaleur des villes, nous étions en résidence à L’Atelier de l’Épinay avec Adrien Rigobello, pour chercher comment construire avec des matériaux vivants, dans le cadre du projet de recherche Relational Tectonics. Du bois patiné par le temps. De la pierre soigneusement taillée et empilée. Des pins qui suivent les courbes des montagnes et s’effacent dans le ciel d’été gris-bleu. Pour Justyna, fondatrice de TINYLABS, l’exploration a commencé bien plus tôt. Enfant, elle passait ses automnes dans les forêts polonaises, à apprendre à reconnaître et à cueillir les champignons. C’est là qu’est née sa curiosité pour le mycélium.",
  farmAlt: "La vieille ferme de pierre et de bois au pied de la forêt, des personnes réunies devant sa porte",
  farmCap: "La ferme de L’Épinay.",
  intentTitle: "Une exploration ludique de ce que pourrait être un meuble.",
  intent:
    "Une forme curieuse est sortie du pré. Son corps a poussé, mycélium et laine brute mêlés, dans un moule creusé dans le sol. Ses pieds viennent des branches d’un bouleau abattu, ramassées sur place. Les courbes naturelles du bouleau ont dessiné la pièce. Nous avons fait chaque assemblage à la main, en tressant les branches entre elles, en puisant dans les savoir-faire traditionnels.",
  alt: {
    carnet: "Le carnet ouvert sur deux dessins du tabouret",
    noeudA: "Un nœud tressé sur deux branches croisées",
    noeudB: "Une petite maquette de la pièce",
    noeudC: "Une étude d’assemblage, un nœud tressé et une spirale sur une branche",
    grille: "Quatre branches liées par quatre nœuds tressés",
    table: "La table de travail dans le pré, le substrat posé dessus, la structure couverte de laine à côté",
    laine: "De la laine brute nouée autour d’un pied en branche",
    substrat: "Des mains gantées qui travaillent le substrat",
    mouleMain: "Une main qui noue un assemblage tressé au fond du trou creusé",
    mouleRetourne: "La pièce à l’envers dans le sol, le substrat tassé autour des pieds sur une bâche",
    laineFace: "La structure enveloppée de laine de la ferme, dans le pré, la forêt derrière",
    mycelium: "Le tabouret dans le pré, l’assise couverte de mycélium",
    croute: "L’assise terminée, blanche et bosselée",
    montagnesFin: "Les montagnes bleues au-dessus de la vallée de l’Épinay, dans la lumière de fin d’été",
  },
  furnitureTitle: "Presque un meuble.",
  furniture:
    "La pièce emprunte un peu à l’imaginaire, un peu au paysage. Elle ne suit pas le langage habituel du mobilier. Nous avons travaillé avec ce qui nous entourait.",
  holdTitle: "De quoi s’accrocher.",
  hold:
    "Nous avons choisi de mouler la pièce directement dans le sol. La laine offre au mycélium des fibres où s’agripper et aide le corps à tenir. Presser la matière dans ce moule de terre a été un vrai plaisir, même s’il fallait renoncer à une part de contrôle sur la forme finale.",
  nextTitle: "À suivre.",
  next:
    "Nous allons continuer à explorer le lien entre mycélium et textile, et la façon dont ils pourraient pousser et travailler ensemble.",
  copenhagen: "Copenhague, 2028, aux côtés des autres prototypes de Relational Tectonics.",
  capWool: "Enveloppé de laine.",
  capMycelium: "Le mycélium prend.",
  capCrust: "La croûte.",
  closing: "Une histoire et une exploration sur lesquelles nous allons bâtir.",
  contactLine: "Pour les commandes et les collaborations",
  credits: {
    residency: "Résidence et transmission",
    design: "Conception et fabrication",
    team: "Équipe TINYLABS :",
    research: "Recherche",
    researchLink: "Le projet Relational Tectonics",
    photo: "Photographie et film",
    funding: "Financement",
    fundingText:
      "Avec le soutien de la Fondation Carlsberg, dans le cadre du programme Internationalisation Fellowship (CF25-0205). L’édition 2026 de L’Atelier de l’Épinay a été cofinancée par le réseau Designae COST Action (CA24126).",
    contact: "Contact",
    back: "← Tous les projets",
  },
};

const pl: StudioCopy = {
  lang: "pl",
  place: "L’Atelier de l’Épinay, 2026",
  altMountains: "Góry nad doliną",
  altFilm: "Film: Tabouret vivant, od doliny do taboretu",
  altStoolMeadow: "Taboret na łące, w tle góra",
  valleyTitle: "Z alpejskiej doliny",
  valley:
    "Dolina Épinay, sierpień 2026. Z dala od miejskiego upału spędziliśmy rezydencję w L’Atelier de l’Épinay z Adrienem Rigobello, szukając sposobów budowania z żywych materiałów w ramach projektu badawczego Relational Tectonics. Drewno naznaczone czasem. Kamień starannie ciosany i układany. Sosny wzdłuż linii gór, rozpływające się w szaroniebieskim letnim niebie. Dla Justyny, założycielki TINYLABS, te poszukiwania zaczęły się dużo wcześniej. Od dzieciństwa spędzała jesienie w polskich lasach, ucząc się rozpoznawać i zbierać grzyby. To tam narodziła się jej ciekawość grzybni.",
  farmAlt: "Stare gospodarstwo z kamienia i drewna u stóp lasu, przed drzwiami grupa ludzi",
  farmCap: "Gospodarstwo w L’Épinay.",
  intentTitle: "Swobodne poszukiwanie tego, czym mógłby być mebel.",
  intent:
    "Na łące pojawiła się osobliwa forma. Jej ciało wyrosło z grzybni i surowej wełny w formie wykopanej w ziemi. Nogi to gałęzie ściętej brzozy, zebrane na miejscu. Naturalne krzywizny brzozy wyznaczyły kształt. Każde połączenie wykonaliśmy ręcznie, przeplatając gałęzie i sięgając do tradycyjnej wiedzy rzemieślniczej.",
  alt: {
    carnet: "Szkicownik otwarty na dwóch rysunkach taboretu",
    noeudA: "Plecione połączenie na dwóch skrzyżowanych gałęziach",
    noeudB: "Mały model obiektu",
    noeudC: "Studium połączenia, pleciony węzeł i spirala na gałęzi",
    grille: "Cztery gałęzie związane czterema plecionymi węzłami",
    table: "Stół roboczy na łące, na nim podłoże, obok konstrukcja owinięta wełną",
    laine: "Surowa wełna przywiązana do nogi z gałęzi",
    substrat: "Dłonie w rękawiczkach formujące podłoże",
    mouleMain: "Dłoń wiążąca plecione połączenie na dnie wykopanego dołu",
    mouleRetourne: "Obiekt do góry nogami w ziemi, podłoże ubite wokół nóg na folii",
    laineFace: "Konstrukcja owinięta wełną z gospodarstwa, na łące, w tle las",
    mycelium: "Taboret na łące, siedzisko pokryte grzybnią",
    croute: "Gotowe siedzisko, białe i chropowate",
    montagnesFin: "Niebieskie góry nad doliną Épinay w świetle późnego lata",
  },
  furnitureTitle: "Prawie mebel.",
  furniture:
    "Ten obiekt czerpie trochę z wyobraźni, a trochę z krajobrazu. Nie trzyma się zwykłego języka mebli. Pracowaliśmy z tym, co było wokół nas.",
  holdTitle: "Coś, czego można się uchwycić.",
  hold:
    "Postanowiliśmy uformować obiekt bezpośrednio w ziemi. Wełna daje grzybni włókna, których może się uchwycić, i pomaga całości trzymać się razem. Wciskanie materiału w ziemną formę dawało ogromną satysfakcję, choć oznaczało oddanie części kontroli nad ostatecznym kształtem.",
  nextTitle: "Ciąg dalszy nastąpi.",
  next:
    "Będziemy dalej badać relację między grzybnią a tekstyliami i to, jak mogą razem rosnąć i współpracować.",
  copenhagen: "Kopenhaga, 2028, obok innych prototypów Relational Tectonics.",
  capWool: "Owinięty wełną.",
  capMycelium: "Grzybnia się przyjmuje.",
  capCrust: "Skorupa.",
  closing: "Historia i poszukiwania, które będziemy rozwijać.",
  contactLine: "Kontakt w sprawie zamówień i współpracy",
  credits: {
    residency: "Rezydencja i prowadzenie",
    design: "Projekt i wykonanie",
    team: "Zespół TINYLABS:",
    research: "Badania",
    researchLink: "Projekt Relational Tectonics",
    photo: "Zdjęcia i film",
    funding: "Finansowanie",
    fundingText:
      "Projekt wspiera Fundacja Carlsberga w ramach programu Internationalisation Fellowship (CF25-0205). Edycja 2026 L’Atelier de l’Épinay była współfinansowana przez sieć Designae COST Action (CA24126).",
    contact: "Kontakt",
    back: "← Wszystkie projekty",
  },
};

export const STUDIO_COPY: Record<Language, StudioCopy> = { en, fr, pl };
