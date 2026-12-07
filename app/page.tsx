import Nav from "@/components/Nav";
import TiltLayer from "@/components/TiltLayer";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Pipeline from "@/components/Pipeline";
import Expertise from "@/components/Expertise";
import Relocation from "@/components/Relocation";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TiltLayer />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Metrics />
        <Experience />
        <Work />
        <Pipeline />
        <Expertise />
        <Relocation />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
