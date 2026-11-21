"use client";

import { BootIntro } from "@/components/portfolio/BootIntro";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-ink font-sans text-fog selection:bg-cryo selection:text-ink">
      <BootIntro />
      <CustomCursor />

      <a
        href="#main"
        className="sr-only z-[10001] bg-cryo px-4 py-2 font-mono text-xs font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        SKIP TO CONTENT
      </a>

      <Nav />

      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />

      {/* global film overlays */}
      <div aria-hidden className="fx-scanlines pointer-events-none fixed inset-0 z-[70]" />
      <div aria-hidden className="fx-vignette pointer-events-none fixed inset-0 z-[71]" />
    </div>
  );
}
