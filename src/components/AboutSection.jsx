import React from 'react';
import { PROFILE, ENGINEERING_PILLARS } from '../data/portfolio';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-14 sm:py-16"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1.9fr] lg:items-start">
        {/* Left Editorial Column */}
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D35433]">
            01 · About &amp; Approach
          </span>
          <h2
            id="about-heading"
            className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111]"
          >
            Engineering clean software from database to UI.
          </h2>
          <p className="mt-4 text-[0.98rem] leading-[1.68] text-[#3A3A3A]">
            {PROFILE.summary}
          </p>
        </div>

        {/* Right 3 Engineering Pillars */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {ENGINEERING_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col justify-between rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-6 shadow-[4px_4px_0px_#2B2B2B] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#111111] hover:shadow-[6px_6px_0px_#111111]"
            >
              <div>
                <span
                  style={{ fontFamily: '"Space Mono", monospace' }}
                  className="text-xs font-bold tracking-[0.1em] text-[#D35433]"
                >
                  {pillar.index}
                </span>
                <h3 className="mt-2.5 text-base font-bold tracking-[-0.015em] text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#3A3A3A]">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
