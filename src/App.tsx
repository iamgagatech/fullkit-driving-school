import { Header, StickyBar } from "./components/Chrome";
import { Hero } from "./sections/Hero";
import { TrustBar } from "./sections/TrustBar";
import { Programmes, Learning } from "./sections/Programmes";
import { WhyFullkit } from "./sections/WhyFullkit";
import { Reviews, Process } from "./sections/Proof";
import { FAQ } from "./sections/FAQ";
import { Enroll } from "./sections/Enroll";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="pb-24 md:pb-0">
        {/* Section order = dossier architecture, sell order */}
        <Hero />
        <TrustBar />
        <Programmes />
        <Learning />
        <WhyFullkit />
        <Reviews />
        <Process />
        <FAQ />
        <Enroll />
      </main>
      <StickyBar />
    </>
  );
}
