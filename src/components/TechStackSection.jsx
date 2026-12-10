import React, { useState } from 'react';
import AntigravityCard from './AntigravityCard';
import { TECH_STACK } from '../data/portfolio';

function TechGlyph({ id, strokeColor }) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 14h10v4a5 5 0 0 1-10 0v-4Z" />
          <path d="M18 15h2.5a2 2 0 0 1 0 4H18" />
          <path d="M10.5 9.5c0-1.5 1.5-2 1.5-3.5M14.5 9.5c0-1.5 1.5-2 1.5-3.5" />
        </svg>
      );
    case 'spring':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 7c-7 0-13 5-13 12 0 1.2.4 2.2 1 3 7 0 12-5 12-15Z" />
          <path d="M9 21c3-4 6-7 11-9" />
        </svg>
      );
    case 'jdbc':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="14" cy="8.5" rx="7" ry="2.8" />
          <path d="M7 8.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11" />
          <path d="M7 14c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5.5" y="5.5" width="17" height="17" rx="3" />
          <path d="M11.5 11v6.5a1.8 1.8 0 0 1-3 1.3" />
          <path d="M18.5 12.2c-.4-.8-1.2-1.2-2.2-1.2-1.2 0-2 .7-2 1.6 0 2.2 4.4 1.3 4.4 3.7 0 1.1-.9 1.9-2.3 1.9-1.1 0-2-.5-2.5-1.3" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.5">
          <circle cx="14" cy="14" r="2" fill={strokeColor} />
          <ellipse cx="14" cy="14" rx="9.5" ry="3.8" />
          <ellipse cx="14" cy="14" rx="9.5" ry="3.8" transform="rotate(60 14 14)" />
          <ellipse cx="14" cy="14" rx="9.5" ry="3.8" transform="rotate(120 14 14)" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 6h14l-1.3 13.5L14 22l-5.7-2.5L7 6Z" />
          <path d="M17.5 10.5h-7l.4 3.5h6.2l-.5 4-2.6.9-2.6-.9-.2-1.7" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.5 8 6.5 14l4 6M17.5 8l4 6-4 6M15.2 7.5l-2.4 13" />
        </svg>
      );
    case 'rest':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="14" r="2.5" />
          <circle cx="20" cy="8.5" r="2.5" />
          <circle cx="20" cy="19.5" r="2.5" />
          <path d="M10.3 12.9 17.7 9.6M10.3 15.1l7.4 3.3" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9.5" cy="8.5" r="2" />
          <circle cx="9.5" cy="19.5" r="2" />
          <circle cx="18.5" cy="11.5" r="2" />
          <path d="M9.5 10.5v7M11.5 8.8c3.5.3 5 1 6 1.7" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="7" y="11" width="3.5" height="3" />
          <rect x="11.5" y="11" width="3.5" height="3" />
          <rect x="16" y="11" width="3.5" height="3" />
          <rect x="11.5" y="7.5" width="3.5" height="3" />
          <path d="M5.5 15.5h15c1.5 0 2.5-.8 3-2-.7 4.2-3.7 7-9 7-5.5 0-8.5-2.6-9-5Z" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6.5" y="7" width="15" height="14" rx="2.5" />
          <path d="M6.5 12h15M11.5 12v9M16.5 12v9" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 13c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 5.8 2.9 1.2.3 2.2-.1 3.2-1.4-1 3-3 4.5-5.5 4.5-3.5 0-4-2.5-5.8-2.9-1.2-.3-2.2.1-3.2 1.4Z" />
          <path d="M6.5 19c1-3 3-4.5 5.5-4.5 3.5 0 4 2.5 5.8 2.9 1.2.3 2.2-.1 3.2-1.4-1 3-3 4.5-5.5 4.5-3.5 0-4-2.5-5.8-2.9-1.2-.3-2.2.1-3.2 1.4Z" />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 5.5 21.5 9.8v8.4L14 22.5l-7.5-4.3V9.8L14 5.5Z" />
          <path d="M11.5 16.5v-5l5 5v-5" />
        </svg>
      );
    case 'android':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8.5 13a5.5 5.5 0 0 1 11 0v6.5a1.5 1.5 0 0 1-1.5 1.5h-8a1.5 1.5 0 0 1-1.5-1.5V13Z" />
          <path d="M8.5 14h11M10.5 7l1.3 2M17.5 7l-1.3 2" />
          <circle cx="11.8" cy="11.2" r="0.7" fill={strokeColor} />
          <circle cx="16.2" cy="11.2" r="0.7" fill={strokeColor} />
        </svg>
      );
    case 'maven':
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 19.5V8.5l7.5 6 7.5-6v11" />
          <path d="M10.5 19.5V15M17.5 19.5V15" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="m7 8 7 13 7-13-7 3.2L7 8Z" />
        </svg>
      );
  }
}

const VARIANT_STYLES = {
  cream: {
    bg: 'bg-[#F9F6F0] text-[#111111] hover:bg-[#FFFFFF] dark:bg-[#141418] dark:text-[#F5F2EB] dark:hover:bg-[#1F1F26]',
  },
  charcoal: {
    bg: 'bg-[#111111] text-[#F9F6F0] hover:bg-[#232323] dark:bg-[#F5F2EB] dark:text-[#111111] dark:hover:bg-[#FFFFFF]',
  },
  terracotta: {
    bg: 'bg-[#D35433] text-white hover:bg-[#B94325]',
  },
};

const STACK_GROUPS = [
  {
    id: 'backend',
    label: 'Backend & Systems',
    summary: 'Core object-oriented architecture, enterprise REST endpoints, and build pipelines.',
    items: ['Java', 'Spring Boot', 'Node.js', 'Maven'],
  },
  {
    id: 'frontend',
    label: 'Frontend & UI',
    summary: 'Component-driven, responsive web interfaces with accessible interactive controls.',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'data',
    label: 'Databases & APIs',
    summary: 'Relational schema design, SQL queries, and dynamic JSON API integration.',
    items: ['JDBC / SQL', 'MySQL', 'REST APIs'],
  },
  {
    id: 'tooling',
    label: 'Containers, Mobile & Git',
    summary: 'Version control workflows, Dockerized environments, and native Android apps.',
    items: ['Git', 'Docker', 'Android'],
  },
];

export default function TechStackSection() {
  const [activeTile, setActiveTile] = useState(TECH_STACK[0]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-14 sm:py-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D35433]">
            02 · Tech Stack
          </span>
          <h2
            id="skills-heading"
            className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111]"
          >
            Core Technologies &amp; Tooling
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#3A3A3A]">
          Interactive 4×4 matrix of backend, frontend, database, and DevOps tools used across production and academic builds.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1.95fr] lg:items-stretch">
        {/* Left: Interactive 4x4 Tile Card with Antigravity 3D Tilt */}
        <AntigravityCard floatClass="animate-float-b" enterDelay="90ms" maxTilt={3.8}>
          <div className="mb-5 flex items-center justify-between gap-2 border-b border-[#2B2B2B]/10 pb-3.5">
            <h3 className="text-[1.25rem] font-bold tracking-[-0.02em] text-[#111111]">
              Interactive Matrix
            </h3>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#2B2B2B]/15 bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A3A3A]">
              4×4 Grid
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {TECH_STACK.map((item) => {
              const style = VARIANT_STYLES[item.variant];
              const isActive = activeTile?.id === item.id;

              return (
                <div key={item.id} className="group/tile relative">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveTile(item)}
                    onFocus={() => setActiveTile(item)}
                    onClick={() => setActiveTile(item)}
                    aria-label={`${item.name} — ${item.role}`}
                    className={`flex aspect-square w-full flex-col items-center justify-center rounded-[12px] border border-[#2B2B2B] shadow-[2px_2px_0px_#2B2B2B] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] focus-visible:ring-offset-1 ${style.bg} ${
                      isActive ? 'ring-2 ring-[#D35433]/50' : ''
                    }`}
                  >
                    <TechGlyph id={item.id} strokeColor="currentColor" />
                    <span
                      style={{ fontFamily: '"Space Mono", monospace' }}
                      className="mt-1 text-[9.5px] font-bold tracking-[0.04em] opacity-90"
                    >
                      {item.code}
                    </span>
                  </button>

                  <div
                    role="tooltip"
                    className="pointer-events-none absolute -top-10 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#111111] px-2.5 py-1 text-[11px] font-semibold text-[#F9F6F0] opacity-0 shadow-md transition-all duration-150 group-hover/tile:-top-11 group-hover/tile:opacity-100 group-focus-within/tile:-top-11 group-focus-within/tile:opacity-100"
                  >
                    {item.name}
                    <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#111111]" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-auto space-y-3 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2B2B2B]/15 pt-3 text-[10.5px] font-semibold text-[#3A3A3A]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] border border-[#2B2B2B] bg-[#111111]" />
                Systems
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] border border-[#2B2B2B] bg-[#D35433]" />
                Primary
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] border border-[#2B2B2B] bg-[#F9F6F0]" />
                Web &amp; Tools
              </span>
            </div>

            <div className="flex items-center justify-between rounded-[12px] border border-[#2B2B2B]/15 bg-[#F9F6F0] px-3.5 py-2.5">
              <div>
                <p className="text-xs font-bold text-[#111111]">{activeTile.name}</p>
                <p className="text-[11px] text-[#3A3A3A]">{activeTile.role}</p>
              </div>
              <span className="rounded-full border border-[#2B2B2B]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#D35433]">
                {activeTile.code}
              </span>
            </div>
          </div>
        </AntigravityCard>

        {/* Right: 2x2 Structured Domain Breakdown */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {STACK_GROUPS.map((group) => (
            <article
              key={group.id}
              className="flex flex-col justify-between rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-6 shadow-[4px_4px_0px_#2B2B2B] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#111111] hover:shadow-[6px_6px_0px_#111111]"
            >
              <div>
                <h3 className="text-base font-bold tracking-[-0.015em] text-[#111111]">
                  {group.label}
                </h3>
                <p className="mt-1.5 text-sm leading-[1.55] text-[#3A3A3A]">
                  {group.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((techName) => {
                  const isHighlighted = activeTile?.name === techName;
                  return (
                    <button
                      key={techName}
                      type="button"
                      onClick={() => {
                        const found = TECH_STACK.find((t) => t.name === techName);
                        if (found) setActiveTile(found);
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                        isHighlighted
                          ? 'border-[#D35433] bg-[#D35433] text-white'
                          : 'border-[#2B2B2B]/20 bg-[#F9F6F0] text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {techName}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
