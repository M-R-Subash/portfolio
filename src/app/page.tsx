import Navbar from "@/components/Navbar";
import Info from "@/components/Info";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import PageEffects from "@/components/PageEffects";

export default function Home() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-10 overflow-x-clip bg-[#f7f7f5] outline-none dark:bg-[#111215]">
        <Info />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Footer />
    </>
  );
}
