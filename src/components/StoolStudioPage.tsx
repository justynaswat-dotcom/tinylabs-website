import { useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";
import { Language } from "../lib/translations";
import "@fontsource-variable/eb-garamond";
import "./StoolStudioPage.css";
import { STUDIO_COPY } from "../lib/project-stool-studio";

/* ───────────────────────────────────────────────────────────────────────────
   TABOURET VIVANT · version « studio » — APERÇU, non lié depuis le site.

   Mise en scène à la Gentle Monster (film d'abord, un seul fond, le nom en
   capitales, l'objet seul avec un numéro et un lien), honnêteté à la
   Formafantasma (le procédé a le même poids que l'objet).

   Tous les textes viennent du récit de Justyna (mémoire
   project_tabouret_story). Rien n'est ajouté : ni essence de bois, ni
   dimensions, ni édition, ni origine du déchet textile.
   ─────────────────────────────────────────────────────────────────────────── */

const IMG = "/images/tabouret-studio";

const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1.4, ease: [0.4, 0, 0.2, 1] as const },
};

function Photo({ src, alt, cap, className }: { src: string; alt: string; cap?: string; className?: string }) {
  return (
    <motion.figure {...fade} className={className}>
      <img src={`${IMG}/${src}.jpg`} alt={alt} loading="lazy" decoding="async" />
      {cap && <figcaption className="ts-cap">{cap}</figcaption>}
    </motion.figure>
  );
}


/* Barre propre à cette page (essai façon Gentle Monster) : TINYLABS au centre,
   le menu coupé en deux, les langues à droite. Masque la barre du site sur
   ordinateur ; sur mobile la barre du site (menu burger) reste. */
export function StudioBar() {
  const { language, setLanguage, t } = useLanguage();
  const languages: Language[] = ["en", "fr", "pl"];
  return (
    <header className="ts-bar">
      <nav className="ts-bar-side ts-bar-left">
        <Link to="/#work">{t.header.nav.work}</Link>
        <Link to="/#about">{t.header.nav.about}</Link>
      </nav>
      <Link to="/" className="ts-bar-logo">TINYLABS</Link>
      <div className="ts-bar-side ts-bar-right">
        <Link to="/#contact">{t.header.nav.contact}</Link>
        <span className="ts-bar-langs">
          {languages.map((l) => (
            <button key={l} onClick={() => setLanguage(l)} className={language === l ? "is-on" : ""}>{l}</button>
          ))}
        </span>
      </div>
    </header>
  );
}

export function StoolStudioPage({ variant = "gm" }: { variant?: "gm" | "ff" }) {
  const ff = variant === "ff";
  const { language } = useLanguage();
  const c = STUDIO_COPY[language] ?? STUDIO_COPY.en;
  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.classList.add("ts-body");
    if (ff) document.body.classList.add("ts-ff-body");
    return () => document.body.classList.remove("ts-body", "ts-ff-body");
  }, [ff]);

  return (
    <article className={ff ? "ts ts--ff" : "ts"} lang={c.lang}>
      <StudioBar />
      {/* 1 · Ouverture : le film au centre, deux images fixes de part et d'autre */}
      <section className="ts-open">
        <div className="ts-strip">
          <img className="ts-strip-side" src={`${IMG}/montagne.jpg`} alt={c.altMountains} />
          <video
            src="/video/tabouret-vivant-studio.mp4"
            poster="/video/tabouret-vivant-studio-poster.jpg"
            autoPlay muted loop playsInline preload="auto"
            aria-label={c.altFilm}
          />
          <img className="ts-strip-side" src={`${IMG}/tabouret-pre.jpg`} alt={c.altStoolMeadow} />
        </div>
        <motion.header {...fade} className="ts-title">
          <h1 className="ts-serif ts-name">Tabouret vivant</h1>
          <p className="ts-place">{c.place}</p>
        </motion.header>
      </section>

      {/* 1b · Prologue : la vallée alpine, sa biorégion */}
      <section className="ts-section">
        <motion.div {...fade} className="ts-center">
          <p className="ts-serif ts-line">{c.valleyTitle}</p>
          <p className="ts-body-text">
{c.valley}
          </p>
        </motion.div>
        <Photo className="ts-wide ts-step-s" src="ferme-large" alt={c.farmAlt} cap={c.farmCap} />
      </section>

      {/* 2 · L'intention */}
      <section className="ts-section ts-center">
        <motion.div {...fade}>
          <p className="ts-serif ts-line">{c.intentTitle}</p>
          <p className="ts-body-text">
{c.intent}
          </p>
        </motion.div>
      </section>

      {/* 2b · Le projet (version Formafantasma) — texte du site actuel, substrat corrigé */}
      {ff && (
        <section className="ts-section">
          <motion.div {...fade} className="ts-essay">
            <p className="ts-label">The project</p>
            <div>
              <p className="ts-body-text">
                A residency at L'Atelier de l'Epinay, in the mountains, to explore mycelium
                composites. Mycelium, the underground body of a fungus, grows in moulds on a
                substrate and binds it into a firm, light material. The
                residency produced prototypes of conceptual furniture, among them this stool,
                standing on branches of cut birch.
              </p>
              <p className="ts-body-text">
                The object was born during a residency at L'Atelier de l'Epinay in August
                2026, with Adrien Rigobello. L'Atelier de l'Epinay is one of the testing grounds of the Relational
                Tectonics research project, which asks what building becomes when it works
                with the living rather than against it.
              </p>
              <p className="ts-body-text">
                This piece is a step. It prepares the research's final exhibition in
                Copenhagen in 2028, where it will be shown alongside the programme's other
                trials.
              </p>
            </div>
          </motion.div>
        </section>
      )}

      {/* 3 · I–III : copie « luxe » (agent rédacteur + ses mots), une idée par chapitre */}

      <section className="ts-section ts-section-follow">
        <Photo className="ts-mid" src="carnet" alt={c.alt.carnet} />
        <div className="ts-row ts-row-joints ts-wide ts-step-s">
          <Photo src="noeud-a" alt={c.alt.noeudA} />
          <Photo src="noeud-b" alt={c.alt.noeudB} />
          <Photo src="noeud-c" alt={c.alt.noeudC} />
        </div>
        <Photo className="ts-mid ts-step-s" src="grille-4" alt={c.alt.grille} />

        <motion.div {...fade} className="ts-center ts-step">
          <p className="ts-kicker">I</p>
          <p className="ts-serif ts-line">{c.furnitureTitle}</p>
          <p className="ts-body-text">
{c.furniture}
          </p>
        </motion.div>
        <Photo className="ts-mid ts-step-s" src="table-pre-2" alt={c.alt.table} />

        <motion.div {...fade} className="ts-center ts-step">
          <p className="ts-serif ts-line">{c.holdTitle}</p>
          <p className="ts-body-text">
{c.hold}
          </p>
        </motion.div>
        <div className="ts-row ts-pair-even ts-step-s">
          <Photo src="laine" alt={c.alt.laine} />
          <Photo src="substrat" alt={c.alt.substrat} />
        </div>
        <div className="ts-row ts-pair-even ts-step-s">
          <Photo src="moule-main" alt={c.alt.mouleMain} />
          <Photo src="moule-retourne" alt={c.alt.mouleRetourne} />
        </div>
        <motion.div {...fade} className="ts-center ts-step">
          <p className="ts-serif ts-line">{c.nextTitle}</p>
          <p className="ts-body-text">
{c.next}
          </p>
          <p className="ts-body-text">
{c.copenhagen}
          </p>
        </motion.div>
        <div className="ts-row ts-row-3 ts-wide ts-step-s">
          <Photo src="laine-face" alt={c.alt.laineFace} cap={c.capWool} />
          <Photo src="mycelium-meme" alt={c.alt.mycelium} cap={c.capMycelium} />
          <Photo src="croute-meme" alt={c.alt.croute} cap={c.capCrust} />
        </div>
      </section>

      {/* 7 · La suite */}
      <section className="ts-section ts-center">
        <motion.div {...fade}>
          <p className="ts-serif ts-line">
{c.closing}
          </p>
        </motion.div>
        <Photo className="ts-wide ts-step" src="montagnes-fin" alt={c.alt.montagnesFin} />
      </section>

      {/* 8 · Pour les maisons */}
      <section className="ts-section ts-center">
        <motion.div {...fade}>
          <p className="ts-body-text" style={{ marginTop: 0 }}>
{c.contactLine}
          </p>
          <p style={{ marginTop: "2rem" }}>
            <a className="ts-link" href="mailto:hello@tinylabs.one">hello@tinylabs.one</a>
          </p>
        </motion.div>
      </section>

      {/* 9 · Crédits — textes repris tels quels de la fiche actuelle */}
      <section className="ts-section">
        <motion.dl {...fade} className="ts-credits">
          <dt>{c.credits.residency}</dt>
          <dd>
            <a href="https://adrienrigobello.com/latelierdelepinay" target="_blank" rel="noreferrer noopener">
              Adrien Rigobello
            </a>, L’Atelier de l’Épinay, 2026
          </dd>
          <dt>{c.credits.design}</dt>
          <dd>{c.credits.team} Justyna&nbsp;Swat&nbsp;· Brieuc&nbsp;Tual</dd>
          <dt>{c.credits.research}</dt>
          <dd>
            <a href="https://adrienrigobello.com/relationaltectonics" target="_blank" rel="noreferrer noopener">
{c.credits.researchLink}
            </a>
          </dd>
          <dt>{c.credits.photo}</dt>
          <dd>Justyna&nbsp;Swat</dd>
          <dt>{c.credits.funding}</dt>
          <dd>
{c.credits.fundingText}
          </dd>
          <dt>{c.credits.contact}</dt>
          <dd><a href="mailto:hello@tinylabs.one">hello@tinylabs.one</a></dd>
        </motion.dl>
        <div className="ts-credits" style={{ display: "block" }}>
          <Link to="/#work" className="ts-back">{c.credits.back}</Link>
        </div>
      </section>
    </article>
  );
}
