import Navbar from "@/components/Navbar";
import Info from "@/components/Info";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import PageEffects from "@/components/PageEffects";

export default function Home() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main>
        <Info />
        <Experience />
        <Education />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
