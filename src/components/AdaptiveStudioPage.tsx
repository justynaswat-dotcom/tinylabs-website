import { useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";
import { StudioBar } from "./StoolStudioPage";
import { ADAPTIVE_STUDIO_COPY } from "../lib/project-adaptive-studio";
import "./StoolStudioPage.css";
import "./AdaptiveStudioPage.css";

/* ADAPTIVE · fiche refaite le 20/12/2026 dans le système de la page du
   Tabouret vivant : barre au centre, titres en Garamond capitales, un seul fond.
   Textes : project-adaptive-studio.ts (ses mots + adaptiveher.com). */

const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1.4, ease: [0.4, 0, 0.2, 1] as const },
};

function Chapter({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <motion.div {...fade} className="ts-center ts-step">
      <p className="ts-kicker">{kicker}</p>
      <p className="ts-serif ts-line">{title}</p>
      {children}
    </motion.div>
  );
}

export function AdaptiveStudioPage() {
  const { language } = useLanguage();
  const c = ADAPTIVE_STUDIO_COPY[language] ?? ADAPTIVE_STUDIO_COPY.en;
  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.classList.add("ta-body");
    const prevTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? "";
    document.title = `ADAPTIVE · ${c.place.split("\n")[1]} · TINYLABS`;
    meta?.setAttribute("content", c.open.split(". ")[0] + ".");
    return () => {
      document.body.classList.remove("ta-body");
      document.title = prevTitle;
      meta?.setAttribute("content", prevDesc);
    };
  }, [c]);

  return (
    <article className="ts ts--adaptive" lang={c.lang}>
      <StudioBar />

      <header className="ta-open">
        <motion.div {...fade}>
          <h1 className="ts-serif ts-name">ADAPTIVE</h1>
          <p className="ts-place">{c.place}</p>
        </motion.div>
      </header>

      <section className="ta-hero-img">
        <motion.figure {...fade} className="ts-wide">
          <img className="ta-img" src="/images/adaptive/dashboard-2000.webp" srcSet="/images/adaptive/dashboard-1000.webp 1000w, /images/adaptive/dashboard-2000.webp 2000w" sizes="(max-width: 1500px) 92vw, 1408px" width={2000} height={1148} alt={c.dashboardAlt} loading="eager" {...{ fetchpriority: "high" }} decoding="async" />
          <figcaption className="ts-cap ts-center" style={{ marginTop: "1.25rem", textAlign: "center" }}>{c.dashboardCap}</figcaption>
        </motion.figure>
      </section>

      <section className="ts-section">
        <motion.div {...fade} className="ts-center">
          <p className="ts-serif ts-line">{c.openTitle}</p>
          <p className="ts-body-text">{c.open}</p>
        </motion.div>

        <Chapter kicker={c.painKicker} title={c.painTitle}>
          <p className="ts-body-text">{c.pain}</p>
        </Chapter>
        <motion.blockquote {...fade} className="ts-center ts-step-s">
          <p className="ta-quote">{c.quote}</p>
          <p className="ta-quote-by">{c.quoteBy}</p>
        </motion.blockquote>

        <Chapter kicker={c.journeyKicker} title={c.journeyTitle}>
          <p className="ts-body-text">{c.journey}</p>
        </Chapter>
        <motion.figure {...fade} className="ts-wide ts-step-s">
          <div className="ta-scroll"><img className="ta-img" src="/images/adaptive/screens-2400.webp" srcSet="/images/adaptive/screens-1200.webp 1200w, /images/adaptive/screens-2400.webp 2400w" sizes="(max-width: 640px) 900px, (max-width: 1500px) 92vw, 1408px" width={2400} height={768} alt={c.screensAlt} loading="lazy" decoding="async" /></div>
        </motion.figure>


        <Chapter kicker={c.siteKicker} title={c.siteTitle}>
          <p className="ts-body-text">{c.site}</p>
        </Chapter>
        <motion.figure {...fade} className="ts-mid ts-step-s">
          <a href="https://adaptiveher.com" target="_blank" rel="noreferrer noopener">
            <img className="ta-img" src="/images/adaptive/launch-site-1800.webp" srcSet="/images/adaptive/launch-site-900.webp 900w, /images/adaptive/launch-site-1800.webp 1800w" sizes="(max-width: 960px) 92vw, 896px" width={1800} height={1196} alt={c.siteAlt} loading="lazy" decoding="async" />
          </a>
        </motion.figure>
      </section>

      <section className="ts-section">
        <motion.div {...fade} className="ta-offer">
          <p className="ts-serif ts-line ts-center">{c.offer.title}</p>
          <ol>
            {c.offer.steps.map(([t, d], i) => (
              <li key={t}><span className="ta-n">{i + 1}</span><span className="ta-t">{t}</span><span className="ta-d">{d}</span></li>
            ))}
          </ol>
        </motion.div>
      </section>

      <section className="ts-section ts-center">
        <motion.div {...fade}>
          <p className="ts-body-text" style={{ marginTop: 0 }}>{c.contactLine}</p>
          <p style={{ marginTop: "2rem" }}>
            <a className="ts-link" href="mailto:hello@tinylabs.one">hello@tinylabs.one</a>
          </p>
        </motion.div>
      </section>

      <section className="ts-section">
        <motion.dl {...fade} className="ts-credits">
          <dt>{c.credits.client}</dt>
          <dd>{c.credits.clientV}</dd>
          <dt>{c.credits.advisors}</dt>
          <dd>{c.credits.advisorsV}</dd>
          <dt>{c.credits.design}</dt>
          <dd>{c.credits.designV}</dd>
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
