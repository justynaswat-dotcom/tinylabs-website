/* ───────────────────────────────────────────────────────────────────────────
   ADAPTIVE — contenu de la fiche, par langue

   Même organisation que project-stool.ts : le texte vit ici, le composant ne
   porte que la structure. La source est la maquette Figma du site TINYLABS
   (cadre « Service Design · ADAPTIVE case study », décembre 2026), rédigée en
   anglais ; le français et le polonais en sont des traductions.

   ⚠️ Le polonais est une traduction que j'ai écrite, pas une relecture
   native, comme pour les autres fiches.
   ─────────────────────────────────────────────────────────────────────────── */

export type AdaptiveContent = typeof en;

const en = {
  allWork: "All work",
  kicker: "Service design · ADAPTIVE",
  title: "Daily adaptive coaching for female endurance athletes in hormonal transition.",

  meta: [
    { k: "Client", v: "ADAPTIVE, Amsterdam, NL" },
    { k: "Our role", v: "Design research, service design, product design, UX/UI" },
    { k: "Period", v: "2026" },
    {
      k: "Team",
      v: "Karianne Kraaijestein, Founder & CEO · Mark de Beijer, CTO · Justyna Swat, Head of Design",
    },
  ],

  dashboard: {
    alt: "The ADAPTIVE dashboard on a laptop, week by week, next to the morning check-in on a phone",
    caption: "Illustrative example from the ADAPTIVE dashboard.",
  },

  chapters: {
    gap: {
      label: "Chapter 01",
      title: "The gap",
      body:
        "Women endurance athletes in perimenopause already wear a watch and follow a plan. Neither adjusts to how their body responds today, and sports science barely studies them. We started from the founding team's brief on a shared Miro board, and benchmarked seven wearables across a whole day: four of them go silent in the evening, the very moment hormonal context can be explained.",
      statement: "The watch measures. The training app plans. Nobody acts.",
    },
    app: {
      label: "Chapter 02",
      title: "The app",
      body:
        "Every morning, ADAPTIVE reads the watch, the training plan and a thirty-second check-in, then makes one call: go as planned, dial it down, or take an easy day. In the evening it closes the day. Over the weeks, a progress graph and a breathing readiness ring show how the body is responding, so the call is never a black box.",
      alt: "Six key screens of the ADAPTIVE app",
      caption:
        "Key screens, dark: splash, morning calls, the evening close, progress week by week and the readiness ring.",
    },
    launch: {
      label: "Chapter 03",
      title: "The launch site",
      body:
        "The waitlist site carries the same promise to the first athletes: the watch measures, the training app plans, ADAPTIVE acts. One photograph, one sentence, one button, and a clear path from curiosity to the pilot.",
      alt: "The ADAPTIVE launch site: “Your training plan was probably tested on a man.”",
    },
    pilot: {
      label: "Chapter 04",
      title: "The pilot",
      body:
        "This winter, a first cohort of athletes, selected with the university partners, trains with ADAPTIVE through a full training block. Together we test whether the daily call is trusted, followed and useful, and we shape the next version of the service with the people it is built for.",
      statement: "Designed with athletes, not just for them.",
    },
  },

  team: {
    label: "Team and partners",
    groups: [
      {
        t: "ADAPTIVE",
        lines: [
          "Karianne Kraaijestein, Founder & CEO",
          "Mark de Beijer, CTO",
          "Justyna Swat, Head of Design",
        ],
      },
      {
        t: "Scientific advisors",
        lines: [
          "Prof. Dr. Florentina Hettinga, VU Amsterdam",
          "Dr. Emma O'Donnell, Loughborough University",
        ],
      },
      {
        t: "Design by TINYLABS",
        lines: ["Research, service design, product design, prototype and launch site"],
      },
    ],
  },

  contact: {
    label: "Work with us",
    serviceBy: "A service by",
    category: "Category",
    categoryValue: "Service design",
    contact: "Contact",
    cta: "To design a service ecosystem with us, from the first interview to the prototype, write to us at",
  },

  footer: "Service Design · ADAPTIVE ecosystem",
};

const fr: AdaptiveContent = {
  allWork: "Tous les travaux",
  kicker: "Design de service · ADAPTIVE",
  title:
    "Un coaching qui s'adapte chaque jour, pour les sportives d'endurance en transition hormonale.",

  meta: [
    { k: "Client", v: "ADAPTIVE, Amsterdam, Pays-Bas" },
    { k: "Notre rôle", v: "Recherche en design, design de service, design produit, UX/UI" },
    { k: "Période", v: "2026" },
    {
      k: "Équipe",
      v: "Karianne Kraaijestein, fondatrice et CEO · Mark de Beijer, CTO · Justyna Swat, responsable du design",
    },
  ],

  dashboard: {
    alt: "Le tableau de bord ADAPTIVE sur un ordinateur, semaine après semaine, à côté du point du matin sur un téléphone",
    caption: "Exemple illustratif du tableau de bord ADAPTIVE.",
  },

  chapters: {
    gap: {
      label: "Chapitre 01",
      title: "Le manque",
      body:
        "Les sportives d'endurance en périménopause portent déjà une montre et suivent déjà un plan. Ni l'une ni l'autre ne s'ajuste à la façon dont leur corps répond aujourd'hui, et la science du sport les étudie à peine. Nous sommes partis du brief de l'équipe fondatrice sur un tableau Miro partagé, puis nous avons comparé sept objets connectés sur une journée entière : quatre se taisent le soir, au moment précis où le contexte hormonal pourrait être expliqué.",
      statement: "La montre mesure. L'application d'entraînement planifie. Personne n'agit.",
    },
    app: {
      label: "Chapitre 02",
      title: "L'application",
      body:
        "Chaque matin, ADAPTIVE lit la montre, le plan d'entraînement et un point de trente secondes, puis prend une seule décision : faire la séance prévue, l'alléger ou prendre une journée facile. Le soir, elle clôt la journée. Au fil des semaines, une courbe de progression et un anneau de forme qui respire montrent comment le corps répond : la décision n'est jamais une boîte noire.",
      alt: "Six écrans clés de l'application ADAPTIVE",
      caption:
        "Écrans clés, en mode sombre : accueil, décisions du matin, clôture du soir, progression semaine après semaine et anneau de forme.",
    },
    launch: {
      label: "Chapitre 03",
      title: "Le site de lancement",
      body:
        "Le site de liste d'attente porte la même promesse auprès des premières sportives : la montre mesure, l'application planifie, ADAPTIVE agit. Une photographie, une phrase, un bouton, et un chemin clair de la curiosité jusqu'au pilote.",
      alt: "Le site de lancement d'ADAPTIVE : « Your training plan was probably tested on a man. »",
    },
    pilot: {
      label: "Chapitre 04",
      title: "Le pilote",
      body:
        "Cet hiver, une première cohorte de sportives, sélectionnées avec les partenaires universitaires, s'entraîne avec ADAPTIVE pendant un bloc d'entraînement complet. Ensemble, nous vérifions que la décision du jour inspire confiance, qu'elle est suivie et utile, et nous construisons la prochaine version du service avec les personnes à qui il est destiné.",
      statement: "Conçu avec les sportives, pas seulement pour elles.",
    },
  },

  team: {
    label: "Équipe et partenaires",
    groups: [
      {
        t: "ADAPTIVE",
        lines: [
          "Karianne Kraaijestein, fondatrice et CEO",
          "Mark de Beijer, CTO",
          "Justyna Swat, responsable du design",
        ],
      },
      {
        t: "Conseil scientifique",
        lines: [
          "Prof. Dr. Florentina Hettinga, VU Amsterdam",
          "Dr. Emma O'Donnell, Loughborough University",
        ],
      },
      {
        t: "Design : TINYLABS",
        lines: ["Recherche, design de service, design produit, prototype et site de lancement"],
      },
    ],
  },

  contact: {
    label: "Travailler avec nous",
    serviceBy: "Un service de",
    category: "Catégorie",
    categoryValue: "Design de service",
    contact: "Contact",
    cta: "Pour concevoir avec nous un écosystème de services, du premier entretien au prototype, écrivez-nous à",
  },

  footer: "Design de service · écosystème ADAPTIVE",
};

const pl: AdaptiveContent = {
  allWork: "Wszystkie projekty",
  kicker: "Projektowanie usług · ADAPTIVE",
  title:
    "Codzienny, dopasowany coaching dla zawodniczek wytrzymałościowych w okresie zmian hormonalnych.",

  meta: [
    { k: "Klient", v: "ADAPTIVE, Amsterdam, Holandia" },
    { k: "Nasza rola", v: "Badania projektowe, projektowanie usług, projektowanie produktu, UX/UI" },
    { k: "Okres", v: "2026" },
    {
      k: "Zespół",
      v: "Karianne Kraaijestein, założycielka i CEO · Mark de Beijer, CTO · Justyna Swat, Head of Design",
    },
  ],

  dashboard: {
    alt: "Panel ADAPTIVE na laptopie, tydzień po tygodniu, obok porannego check-inu na telefonie",
    caption: "Przykładowy widok panelu ADAPTIVE.",
  },

  chapters: {
    gap: {
      label: "Rozdział 01",
      title: "Luka",
      body:
        "Zawodniczki wytrzymałościowe w perimenopauzie noszą już zegarek i trenują według planu. Ani jedno, ani drugie nie dostosowuje się do tego, jak ich ciało reaguje dziś, a nauka o sporcie prawie ich nie bada. Zaczęliśmy od briefu zespołu założycielskiego na wspólnej tablicy Miro i porównaliśmy siedem urządzeń noszonych przez cały dzień: cztery z nich milkną wieczorem, dokładnie wtedy, gdy można by wyjaśnić kontekst hormonalny.",
      statement: "Zegarek mierzy. Aplikacja treningowa planuje. Nikt nie działa.",
    },
    app: {
      label: "Rozdział 02",
      title: "Aplikacja",
      body:
        "Każdego ranka ADAPTIVE odczytuje dane z zegarka, plan treningowy i trzydziestosekundowy check-in, a potem podejmuje jedną decyzję: trenuj zgodnie z planem, zmniejsz intensywność albo zrób lżejszy dzień. Wieczorem zamyka dzień. Z tygodnia na tydzień wykres postępów i „oddychający” pierścień gotowości pokazują, jak reaguje ciało, więc decyzja nigdy nie jest czarną skrzynką.",
      alt: "Sześć kluczowych ekranów aplikacji ADAPTIVE",
      caption:
        "Kluczowe ekrany w trybie ciemnym: ekran startowy, poranne decyzje, wieczorne podsumowanie, postępy tydzień po tygodniu i pierścień gotowości.",
    },
    launch: {
      label: "Rozdział 03",
      title: "Strona startowa",
      body:
        "Strona z listą oczekujących niesie tę samą obietnicę do pierwszych zawodniczek: zegarek mierzy, aplikacja planuje, ADAPTIVE działa. Jedno zdjęcie, jedno zdanie, jeden przycisk i jasna droga od ciekawości do pilotażu.",
      alt: "Strona startowa ADAPTIVE: „Your training plan was probably tested on a man.”",
    },
    pilot: {
      label: "Rozdział 04",
      title: "Pilotaż",
      body:
        "Tej zimy pierwsza grupa zawodniczek, wybranych razem z partnerami uniwersyteckimi, trenuje z ADAPTIVE przez cały blok treningowy. Razem sprawdzamy, czy codzienna decyzja budzi zaufanie, czy jest stosowana i przydatna, i kształtujemy kolejną wersję usługi z osobami, dla których powstaje.",
      statement: "Projektowane z zawodniczkami, nie tylko dla nich.",
    },
  },

  team: {
    label: "Zespół i partnerzy",
    groups: [
      {
        t: "ADAPTIVE",
        lines: [
          "Karianne Kraaijestein, założycielka i CEO",
          "Mark de Beijer, CTO",
          "Justyna Swat, Head of Design",
        ],
      },
      {
        t: "Doradcy naukowi",
        lines: [
          "Prof. Dr. Florentina Hettinga, VU Amsterdam",
          "Dr. Emma O'Donnell, Loughborough University",
        ],
      },
      {
        t: "Projekt: TINYLABS",
        lines: ["Badania, projektowanie usług, projektowanie produktu, prototyp i strona startowa"],
      },
    ],
  },

  contact: {
    label: "Współpraca",
    serviceBy: "Usługa",
    category: "Kategoria",
    categoryValue: "Projektowanie usług",
    contact: "Kontakt",
    cta: "Aby zaprojektować z nami ekosystem usług, od pierwszego wywiadu po prototyp, napisz do nas:",
  },

  footer: "Projektowanie usług · ekosystem ADAPTIVE",
};

export const projectAdaptive: Record<string, AdaptiveContent> = { en, fr, pl };
