import type { Language } from "./translations";

/* ADAPTIVE · fiche « studio » (même système que le Tabouret vivant).
   Source : réponses de Justyna (Bureau, « ADAPTIVE – ses mots.txt », 20/12/2026)
   et le site adaptiveher.com (faits, chiffres, citations publiques).
   FR et PL : traductions à relire par elle. */

export type AdaptiveStudioCopy = {
  lang: string;
  place: string;
  openTitle: string;
  open: string;
  painKicker: string;
  painTitle: string;
  pain: string;
  quote: string;
  quoteBy: string;
  journeyKicker: string;
  journeyTitle: string;
  journey: string;
  screensAlt: string;
  uxKicker: string;
  uxTitle: string;
  dashboardAlt: string;
  dashboardCap: string;
  siteKicker: string;
  siteTitle: string;
  site: string;
  siteAlt: string;
  credits: {
    client: string; clientV: string;
    advisors: string; advisorsV: string;
    design: string; designV: string;
    contact: string; back: string;
  };
  contactLine: string;
  offer: { title: string; steps: [string, string][] };
};

const en: AdaptiveStudioCopy = {
  lang: "en",
  place: "Client: ADAPTIVE, Amsterdam\nService design, 2026",
  openTitle: "For those who are often forgotten.",
  open:
    "ADAPTIVE is daily coaching for female endurance athletes in hormonal transition. These women are often forgotten, or treated like smaller versions of men. Only 6% of sports research looks at women alone. Karianne Kraaijestein founded ADAPTIVE after living it herself. With her and the science team, we turned the science into a service designed for what users need. It also grows what we know about the female body.",
  painKicker: "I · Pain points",
  painTitle: "Listening to the body, not to male metric standards.",
  pain:
    "We mapped the pain points with athletes. Two kept coming back: the evening ritual, and training by male metric standards.",
  quote: "“My male physio doesn’t get me and has no idea about perimenopause.”",
  quoteBy: "Petra, age-group athlete, 43",
  journeyKicker: "II · User journey and UX/UI",
  journeyTitle: "From the morning check-in to the evening close.",
  journey:
    "Each morning starts with a short check-in on how the body feels, before any data. The session is adapted to the body that day, with the reason why. In the evening, the day closes with a plain-language read on how it went.",
  screensAlt: "Six screens of the ADAPTIVE app, from the splash screen to the readiness ring",
  uxKicker: "III · UX/UI",
  uxTitle: "Eight weeks in one picture.",
  dashboardAlt: "The ADAPTIVE dashboard on a laptop, week by week, next to the morning check-in on a phone",
  dashboardCap: "Illustrative example from the ADAPTIVE dashboard.",
  siteKicker: "III · The website and the pilot",
  siteTitle: "Your training plan was probably tested on a man.",
  site:
    "adaptiveher.com carries the service to the first athletes. A first group tests ADAPTIVE in their own training this winter, 2026/27, with Garmin, Suunto and Coros watches. Launch: June 2027. We will follow the pilot and accompany it with the service.",
  siteAlt: "The ADAPTIVE launch site: “Your training plan was probably tested on a man.”",
  credits: {
    client: "ADAPTIVE",
    clientV: "Karianne Kraaijestein, founder · Mark de Beijer, CTO",
    advisors: "Scientific advisors",
    advisorsV: "Prof. Dr. Florentina Hettinga, VU Amsterdam · Dr. Emma O’Donnell, Loughborough University",
    design: "Design by TINYLABS",
    designV: "The service, from pain points and user journey to UX/UI and the website. We will follow the pilot and accompany it with the service.",
    contact: "Contact",
    back: "← All work",
  },
  contactLine: "Contact for commissions and collaborations",
  offer: {
    title: "Designing a service for the people others forget",
    steps: [
      ["User needs", "We talk with the people concerned and test what they already use."],
      ["User journey", "We map their day and where the service steps in."],
      ["UX/UI", "We design the screens and a clickable prototype."],
      ["Website", "We design the launch site and the waitlist."],
      ["Pilot", "We follow the pilot and accompany it with the service."],
    ],
  },
};

const fr: AdaptiveStudioCopy = {
  lang: "fr",
  place: "Client : ADAPTIVE, Amsterdam\nDesign de service, 2026",
  openTitle: "Pour celles qu’on oublie souvent.",
  open:
    "ADAPTIVE est un coaching quotidien pour les sportives d’endurance en transition hormonale. On les oublie souvent, ou on les traite comme des versions réduites des hommes. Seulement 6 % de la recherche en sport porte sur les femmes seules. Karianne Kraaijestein a fondé ADAPTIVE après l’avoir vécu. Avec elle et l’équipe scientifique, nous avons traduit la science en un service conçu pour les besoins des utilisatrices. Il fait aussi grandir ce que l’on sait du corps féminin.",
  painKicker: "I · Points de friction",
  painTitle: "Écouter le corps, pas les standards masculins.",
  pain:
    "Nous avons relevé les points de friction avec des sportives. Deux revenaient sans cesse : le rituel du soir, et l’entraînement calé sur des mesures pensées pour les hommes.",
  quote: "« Mon kiné, un homme, ne me comprend pas et n’a aucune idée de ce qu’est la périménopause. »",
  quoteBy: "Petra, athlète amateure, 43 ans",
  journeyKicker: "II · Parcours et UX/UI",
  journeyTitle: "Du check-in du matin au bilan du soir.",
  journey:
    "Chaque matin commence par un court check-in sur l’état du corps, avant toute donnée. La séance s’adapte au corps du jour, avec la raison. Le soir, la journée se clôt sur un bilan en mots simples.",
  screensAlt: "Six écrans de l’application ADAPTIVE, de l’écran d’accueil à l’anneau de forme",
  uxKicker: "III · UX/UI",
  uxTitle: "Huit semaines en une image.",
  dashboardAlt: "Le tableau de bord ADAPTIVE sur un ordinateur, semaine par semaine, à côté du check-in du matin sur un téléphone",
  dashboardCap: "Exemple illustratif du tableau de bord ADAPTIVE.",
  siteKicker: "III · Le site et le pilote",
  siteTitle: "Votre plan d’entraînement a sans doute été testé sur un homme.",
  site:
    "adaptiveher.com porte le service auprès des premières sportives. Un premier groupe teste ADAPTIVE dans son propre entraînement cet hiver 2026/27, avec des montres Garmin, Suunto et Coros. Lancement : juin 2027. Nous suivrons le pilote et l’accompagnerons avec le service.",
  siteAlt: "Le site de lancement ADAPTIVE : « Your training plan was probably tested on a man. »",
  credits: {
    client: "ADAPTIVE",
    clientV: "Karianne Kraaijestein, fondatrice · Mark de Beijer, CTO",
    advisors: "Conseil scientifique",
    advisorsV: "Prof. Dr. Florentina Hettinga, VU Amsterdam · Dr. Emma O’Donnell, Loughborough University",
    design: "Design par TINYLABS",
    designV: "Le service, des points de friction et du parcours à l’UX/UI et au site. Nous suivrons le pilote et l’accompagnerons avec le service.",
    contact: "Contact",
    back: "← Tous les projets",
  },
  contactLine: "Pour les commandes et les collaborations",
  offer: {
    title: "Concevoir un service pour celles et ceux qu’on oublie",
    steps: [
      ["Besoins", "Nous parlons avec les personnes concernées et testons ce qu’elles utilisent déjà."],
      ["Parcours", "Nous cartographions leur journée et l’endroit où le service intervient."],
      ["UX/UI", "Nous concevons les écrans et un prototype cliquable."],
      ["Site", "Nous concevons le site de lancement et la liste d’attente."],
      ["Pilote", "Nous suivons le pilote et l’accompagnons avec le service."],
    ],
  },
};

const pl: AdaptiveStudioCopy = {
  lang: "pl",
  place: "Klient: ADAPTIVE, Amsterdam\nProjektowanie usług, 2026",
  openTitle: "Dla tych, o których często się zapomina.",
  open:
    "ADAPTIVE to codzienny coaching dla zawodniczek wytrzymałościowych w okresie przemian hormonalnych. Często się o nich zapomina albo traktuje je jak mniejsze wersje mężczyzn. Tylko 6% badań sportowych dotyczy wyłącznie kobiet. Karianne Kraaijestein założyła ADAPTIVE, bo sama to przeżyła. Razem z nią i zespołem naukowym przełożyliśmy naukę na usługę zaprojektowaną dla potrzeb użytkowniczek. Usługa poszerza też naszą wiedzę o kobiecym ciele.",
  painKicker: "I · Problemy",
  painTitle: "Słuchać ciała, a nie męskich norm pomiarowych.",
  pain:
    "Razem z zawodniczkami spisaliśmy ich problemy. Dwa wracały ciągle: wieczorny rytuał i trening według norm ustalonych dla mężczyzn.",
  quote: "„Mój fizjoterapeuta, mężczyzna, nie rozumie mnie i nie ma pojęcia o perimenopauzie.”",
  quoteBy: "Petra, zawodniczka amatorka, 43 lata",
  journeyKicker: "II · Ścieżka użytkowniczki i UX/UI",
  journeyTitle: "Od porannego check-inu do wieczornego podsumowania.",
  journey:
    "Każdy poranek zaczyna się od krótkiego check-inu o samopoczuciu, zanim pojawią się dane. Trening dopasowuje się do ciała tego dnia, z wyjaśnieniem dlaczego. Wieczorem dzień zamyka się prostym podsumowaniem.",
  screensAlt: "Sześć ekranów aplikacji ADAPTIVE, od ekranu startowego po pierścień gotowości",
  uxKicker: "III · UX/UI",
  uxTitle: "Osiem tygodni na jednym obrazie.",
  dashboardAlt: "Panel ADAPTIVE na laptopie, tydzień po tygodniu, obok porannego check-inu na telefonie",
  dashboardCap: "Przykład poglądowy z panelu ADAPTIVE.",
  siteKicker: "III · Strona i pilotaż",
  siteTitle: "Twój plan treningowy był pewnie testowany na mężczyźnie.",
  site:
    "adaptiveher.com przybliża usługę pierwszym zawodniczkom. Tej zimy, 2026/27, pierwsza grupa testuje ADAPTIVE we własnym treningu, z zegarkami Garmin, Suunto i Coros. Premiera: czerwiec 2027. Będziemy śledzić pilotaż i wspierać go usługą.",
  siteAlt: "Strona ADAPTIVE: „Your training plan was probably tested on a man.”",
  credits: {
    client: "ADAPTIVE",
    clientV: "Karianne Kraaijestein, założycielka · Mark de Beijer, CTO",
    advisors: "Doradczynie naukowe",
    advisorsV: "Prof. Dr. Florentina Hettinga, VU Amsterdam · Dr. Emma O’Donnell, Loughborough University",
    design: "Projekt TINYLABS",
    designV: "Usługa: od problemów i ścieżki użytkowniczki po UX/UI i stronę. Będziemy śledzić pilotaż i wspierać go usługą.",
    contact: "Kontakt",
    back: "← Wszystkie projekty",
  },
  contactLine: "Kontakt w sprawie zamówień i współpracy",
  offer: {
    title: "Projektujemy usługi dla tych, o których się zapomina",
    steps: [
      ["Potrzeby", "Rozmawiamy z osobami, których to dotyczy, i testujemy to, czego już używają."],
      ["Ścieżka użytkownika", "Mapujemy ich dzień i miejsce, w którym wkracza usługa."],
      ["UX/UI", "Projektujemy ekrany i klikalny prototyp."],
      ["Strona", "Projektujemy stronę startową i listę oczekujących."],
      ["Pilotaż", "Śledzimy pilotaż i wspieramy go usługą."],
    ],
  },
};

export const ADAPTIVE_STUDIO_COPY: Record<Language, AdaptiveStudioCopy> = { en, fr, pl };
