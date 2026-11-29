import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Expertise from "@/components/Expertise";
import Relocation from "@/components/Relocation";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Metrics />
        <Experience />
        <Work />
        <Expertise />
        <Relocation />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
