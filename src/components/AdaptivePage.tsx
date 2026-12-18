import { useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";
import { projectAdaptive } from "../lib/project-adaptive";

/* ───────────────────────────────────────────────────────────────────────────
   FICHE PROJET · ADAPTIVE

   Transposition de la maquette Figma du site TINYLABS (cadre « Service
   Design · ADAPTIVE case study »). Même grammaire que les autres fiches —
   classes `pp-` — plus quelques classes `ad-` propres à celle-ci : la bande
   vert forêt de l'ouverture et du chapitre 02, et les chapitres en deux
   colonnes suivis d'une phrase-manifeste.

   Pas d'image d'ouverture (choix de Justyna, 18 décembre 2026) : la fiche
   commence par le titre, et la première image est le tableau de bord.

   Les visuels (écrans, tableau de bord, site de lancement) sont des exports
   2× des compositions Figma : ce sont des maquettes, pas des captures d'une
   application en ligne. À ré-exporter si les écrans ADAPTIVE changent.
   ─────────────────────────────────────────────────────────────────────────── */

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 1, ease: [0.4, 0, 0.2, 1] as const },
};

type Chapter = { label: string; title: string; body: string; statement?: string };

function ChapterHead({ c }: { c: Chapter }) {
  return (
    <motion.div {...reveal} className="pp-two-col">
      <div>
        <p className="label" style={{ marginBottom: "1.25rem" }}>{c.label}</p>
        <h2 className="ad-chapter-title">{c.title}</h2>
      </div>
      <p className="ad-chapter-body">{c.body}</p>
    </motion.div>
  );
}

export function AdaptivePage() {
  const { language } = useLanguage();
  const t = projectAdaptive[language] ?? projectAdaptive.en;
  const { gap, app, launch, pilot } = t.chapters;

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <article>
      {/* ── En-tête ───────────────────────────────────────────────────── */}
      <header className="pp pp-top ad-top">
        <div className="pp-inner">
          <motion.div {...reveal} className="pp-header">
            <p className="label">{t.kicker}</p>
            <h1 className="pp-title ad-title">{t.title}</h1>
          </motion.div>
        </div>
      </header>

      {/* ── Métadonnées ───────────────────────────────────────────────── */}
      <div className="pp">
        <div className="pp-inner">
          <motion.div {...reveal} className="pp-meta">
            {t.meta.map((m) => (
              <div key={m.k}>
                <p className="label">{m.k}</p>
                <p className="pp-meta-value">{m.v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Tableau de bord + point du matin ──────────────────────────── */}
      <section className="pp pp-section">
        <div className="pp-inner">
          <motion.figure {...reveal} className="ad-figure">
            <img loading="lazy" decoding="async"
                 src="/images/adaptive/dashboard.webp" alt={t.dashboard.alt} />
          </motion.figure>
          <p className="pp-caption">{t.dashboard.caption}</p>
        </div>
      </section>

      {/* ── Chapitre 01 · le manque ───────────────────────────────────── */}
      <section className="pp pp-section">
        <div className="pp-inner">
          <ChapterHead c={gap} />
          <motion.p {...reveal} className="ad-statement">{gap.statement}</motion.p>
        </div>
      </section>

      {/* ── Chapitre 02 · l'application, sur fond vert forêt ──────────── */}
      <section className="pp pp-section ad-dark">
        <div className="pp-inner">
          <ChapterHead c={app} />
          <motion.figure {...reveal} className="ad-figure" style={{ marginTop: "3rem" }}>
            <img loading="lazy" decoding="async"
                 src="/images/adaptive/screens.webp" alt={app.alt} />
          </motion.figure>
          <p className="pp-caption">{app.caption}</p>
        </div>
      </section>

      {/* ── Chapitre 03 · le site de lancement ────────────────────────── */}
      <section className="pp pp-section pp-section-alt">
        <div className="pp-inner">
          <ChapterHead c={launch} />
          <motion.figure {...reveal} className="ad-figure" style={{ marginTop: "3rem" }}>
            <img loading="lazy" decoding="async"
                 src="/images/adaptive/launch-site.webp" alt={launch.alt} />
          </motion.figure>
        </div>
      </section>

      {/* ── Chapitre 04 · le pilote ───────────────────────────────────── */}
      <section className="pp pp-section">
        <div className="pp-inner">
          <ChapterHead c={pilot} />
          <motion.p {...reveal} className="ad-statement">{pilot.statement}</motion.p>
        </div>
      </section>

      {/* ── Équipe et partenaires ─────────────────────────────────────── */}
      <section className="pp pp-section">
        <div className="pp-inner">
          <motion.div {...reveal}>
            <p className="label pp-section-head">{t.team.label}</p>
            <div className="pp-grid pp-grid-3">
              {t.team.groups.map((g) => (
                <div key={g.t} className="ad-team">
                  <h4>{g.t}</h4>
                  {g.lines.map((l) => <p key={l}>{l}</p>)}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Travailler avec nous ──────────────────────────────────────── */}
      <section className="pp pp-section pp-section-alt">
        <div className="pp-inner">
          <motion.div {...reveal} className="pp-two-col">
            <div>
              <p className="label pp-section-head">{t.contact.label}</p>
              <dl className="pp-credits">
                <dt className="label">{t.contact.serviceBy}</dt>
                <dd>TINYLABS</dd>
                <dt className="label">{t.contact.category}</dt>
                <dd>{t.contact.categoryValue}</dd>
                <dt className="label">{t.contact.contact}</dt>
                <dd><a href="mailto:hello@tinylabs.one">hello@tinylabs.one</a></dd>
              </dl>
            </div>
            <p className="pp-cta">
              {t.contact.cta}{" "}
              <a href="mailto:hello@tinylabs.one">hello@tinylabs.one</a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Pied de fiche ─────────────────────────────────────────────── */}
      <div className="pp" style={{ marginTop: "3.5rem" }}>
        <div className="pp-inner">
          <div className="pp-footer">
            <Link to="/#work" className="pp-back" style={{ padding: 0 }}>
              ← {t.allWork}
            </Link>
            <p className="pp-caption" style={{ margin: 0 }}>{t.footer}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
