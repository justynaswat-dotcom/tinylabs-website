import { useEffect } from "react";
import { Hero } from "./Hero";
import { Work } from "./Work";
import { About } from "./About";
import { Footer } from "./Footer";
import { StudioBar } from "./StoolStudioPage";
import "./StoolStudioPage.css";
import "./HomePreview.css";

// Aperçu seulement : l'accueil avec la nouvelle allure. L'accueil réel (/) ne change pas.
export function HomePreview() {
  useEffect(() => {
    document.body.classList.add("hp-body");
    return () => document.body.classList.remove("hp-body");
  }, []);
  return (
    <main className="hp">
      <StudioBar />
      <Hero />
      <Work />
      <About />
      <Footer />
    </main>
  );
}
