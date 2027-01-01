import ColdRead from "@/components/ColdRead";
import ConsoleSignature from "@/components/ConsoleSignature";
import Services from "@/components/Services";
import Navbar   from "@/components/Navbar";
import Hero     from "@/components/Hero";
import Projects from "@/components/Projects";
import About    from "@/components/About";
import Skills   from "@/components/Skills";
import Contact  from "@/components/Contact";

export default function Home() {
  return (
    <>
      <ConsoleSignature />
      <ColdRead />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-6 py-4 text-sm text-muted lg:px-8">
          <p>Hassan Samir Alloush</p>
          <a href="#hero" className="inline-flex min-h-11 items-center text-accent hover:underline">
            Back to top <span className="ml-1" aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
