import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText, Mail, Moon, Sun } from 'lucide-react';
import AboutSection from './components/AboutSection';
import TechStackSection from './components/TechStackSection';
import ProjectShowcaseSection from './components/ProjectShowcaseSection';
import CredentialsSection from './components/CredentialsSection';
import InterestsSection from './components/InterestsSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import ResumeModal from './components/ResumeModal';
import { HERO_METRICS, PROFILE } from './data/portfolio';

function RetroStarburst() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="animate-retro-spin h-6 w-6 shrink-0 text-[#D35433]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18 0L20.8 11.4L30.7 5.3L24.6 15.2L36 18L24.6 20.8L30.7 30.7L20.8 24.6L18 36L15.2 24.6L5.3 30.7L11.4 20.8L0 18L11.4 15.2L5.3 5.3L15.2 11.4L18 0Z" />
    </svg>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio-theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#111114' : '#F9F6F0');
    }
  }, [isDark]);

  return (
    <div className="paper-grain flex min-h-screen flex-col bg-[#F9F6F0] text-[#111111]">
      {/* Subtle 1px Top Divider & Minimal Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-t border-[#E5DFD5] bg-[#F9F6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4 sm:px-10">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-sm font-bold tracking-[-0.01em] text-[#111111] transition-colors hover:text-[#D35433]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#D35433]" />
            <span>Harsha Reddy</span>
          </a>

          <div className="flex items-center gap-3 sm:gap-6">
            <nav aria-label="Primary Navigation" className="flex items-center gap-3.5 sm:gap-7">
              <a
                href="#about"
                className="text-xs font-semibold text-[#3A3A3A] transition-colors hover:text-[#D35433] sm:text-sm"
              >
                About
              </a>
              <a
                href="#skills"
                className="text-xs font-semibold text-[#3A3A3A] transition-colors hover:text-[#D35433] sm:text-sm"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="text-xs font-semibold text-[#3A3A3A] transition-colors hover:text-[#D35433] sm:text-sm"
              >
                Projects
              </a>
              <a
                href="#interests"
                className="hidden text-sm font-semibold text-[#3A3A3A] transition-colors hover:text-[#D35433] md:inline"
              >
                Interests
              </a>
              <a
                href="#contact"
                className="text-xs font-semibold text-[#3A3A3A] transition-colors hover:text-[#D35433] sm:text-sm"
              >
                Contact
              </a>
            </nav>

            {/* Light / Dark Mode Toggle Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={() => setIsDark((prev) => !prev)}
              className="relative flex h-7 w-[52px] shrink-0 items-center justify-between rounded-full border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] px-1.5 shadow-[2px_2px_0px_#2B2B2B] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433]"
            >
              <Sun className="h-3.5 w-3.5 text-[#3A3A3A]/70" aria-hidden="true" />
              <Moon className="h-3.5 w-3.5 text-[#3A3A3A]/70" aria-hidden="true" />
              <span
                aria-hidden="true"
                className={`absolute left-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#D35433] text-white shadow-sm transition-transform duration-200 ${
                  isDark ? 'translate-x-[24px]' : 'translate-x-0'
                }`}
              >
                {isDark ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-[1320px] flex-1 px-6 pt-12 sm:px-10 sm:pt-16">
        {/* Hero Section */}
        <section aria-label="Introduction" className="animate-editorial-enter pb-12 sm:pb-14">
          <div
            style={{ fontFamily: '"Space Mono", monospace' }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2B2B2B]/35 bg-[#EDE8DF] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.03em] text-[#2B2B2B] shadow-[2px_2px_0px_rgba(43,43,43,0.22)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D35433] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D35433]" />
            </span>
            <span>Open to Full-Stack Software Engineering Roles</span>
            <span aria-hidden="true" className="animate-retro-blink text-[#D35433]">
              ▋
            </span>
          </div>

          <h1 className="text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#111111]">
            {PROFILE.name}
          </h1>

          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <div className="inline-flex items-center gap-2.5">
                <RetroStarburst />
                <p className="text-lg font-medium tracking-[-0.01em] text-[#3A3A3A] sm:text-[1.35rem]">
                  {PROFILE.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#D35433] px-5 py-2.5 text-sm font-semibold text-white shadow-[3px_3px_0px_#111111] transition-all duration-150 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:bg-[#B94325] hover:shadow-[1.5px_1.5px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F6F0]"
              >
                Get in Touch
              </button>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2B2B] bg-[#F9F6F0] px-4 py-2.5 text-sm font-semibold text-[#111111] shadow-[2px_2px_0px_#2B2B2B] transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:border-[#111111] hover:bg-[#EDE8DF] hover:shadow-[1px_1px_0px_#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433]"
              >
                <FileText className="h-3.5 w-3.5 text-[#D35433]" />
                See Resume
              </button>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2B2B]/40 bg-[#EDE8DF]/90 px-4 py-2.5 text-sm font-semibold text-[#111111] shadow-[2px_2px_0px_rgba(43,43,43,0.25)] transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:border-[#111111] hover:bg-[#EDE8DF] hover:shadow-[1px_1px_0px_#111111]"
              >
                Explore Profile
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Clean Editorial Key Metrics Strip */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#E5DFD5] pt-4 sm:gap-7 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#3A3A3A]/75">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold tracking-[-0.02em] text-[#111111] sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="text-[11px] text-[#3A3A3A]">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 01: About & Engineering Pillars */}
        <AboutSection />

        {/* Band 02: Dedicated Tech Stack (4x4 Matrix + Domain Breakdown) */}
        <TechStackSection />

        {/* Band 03: Detailed Project Architecture Showcase */}
        <ProjectShowcaseSection onSelectProject={setSelectedProject} />

        {/* Band 04: Experience, Certifications & Horizontal Academic Timeline */}
        <CredentialsSection />

        {/* Band 05: Interests & Engineering Curiosity */}
        <InterestsSection />

        {/* Band 06: Direct Contact CTA Card */}
        <ContactSection onOpenModal={() => setContactOpen(true)} />
      </main>

      {/* Minimal Cream Paper Footer */}
      <footer className="border-t border-[#E5DFD5] bg-[#F9F6F0]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-6 py-6 text-sm text-[#3A3A3A] sm:flex-row sm:items-center sm:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-[#111111]">{PROFILE.fullName}</span>
            <span className="hidden text-[#CFC6B8] sm:inline">·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#3A3A3A] transition-colors hover:text-[#D35433]"
            >
              <Mail className="h-3.5 w-3.5 text-[#D35433]" />
              {PROFILE.email}
            </a>
          </div>

          <div className="flex items-center gap-6 font-semibold">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#111111] transition-colors hover:text-[#D35433]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#111111] transition-colors hover:text-[#D35433]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Drawer, Contact Modal & Resume Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
