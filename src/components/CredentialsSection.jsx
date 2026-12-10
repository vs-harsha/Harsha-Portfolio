import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, CheckCircle2, MapPin } from 'lucide-react';
import {
  INTERNSHIP_DETAILS,
  EDUCATION_LIST,
  CERTIFICATIONS,
} from '../data/portfolio';

function AcademicChip({ edu, isSelected, isPrimary, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(edu.id)}
      onMouseEnter={() => onSelect(edu.id)}
      className={`w-full rounded-[12px] border p-3 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] ${
        isSelected
          ? 'border-[#D35433] bg-[#F9F6F0] shadow-[0_8px_20px_rgba(211,84,51,0.12)]'
          : 'border-[#2B2B2B]/15 bg-[#F9F6F0]/90 hover:border-[#2B2B2B]/40'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.06em] text-[#D35433]">
          {edu.period}
        </span>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
            isSelected || isPrimary
              ? 'bg-[#D35433] text-white'
              : 'border border-[#2B2B2B]/15 bg-[#EDE8DF] text-[#111111]'
          }`}
        >
          {edu.grade}
        </span>
      </div>
      <p className="mt-1 text-xs font-bold leading-snug text-[#111111]">
        {edu.degree}
      </p>
      <p className="mt-0.5 text-[11px] leading-tight text-[#3A3A3A]">
        {edu.school}
      </p>
    </button>
  );
}

export default function CredentialsSection() {
  // Chronological order left-to-right: SSC (2017–2018) -> HSC (2018–2020) -> B.Tech (2020–2024)
  const chronologicalEdu = [...EDUCATION_LIST].reverse();
  const [selectedEduId, setSelectedEduId] = useState('btech');
  const activeEdu =
    chronologicalEdu.find((item) => item.id === selectedEduId) || chronologicalEdu[2];

  const ssc = chronologicalEdu[0];
  const hsc = chronologicalEdu[1];
  const btech = chronologicalEdu[2];

  return (
    <section
      aria-labelledby="credentials-heading"
      className="border-t border-[#E5DFD5] py-14 sm:py-16"
    >
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D35433]">
          04 · Background &amp; Credentials
        </span>
        <h2
          id="credentials-heading"
          className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111]"
        >
          Experience, Academics &amp; Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Detailed Internship Card */}
        <article className="flex flex-col rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-7 shadow-[4px_4px_0px_#2B2B2B]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2B2B2B]/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D35433] text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-[-0.015em] text-[#111111]">
                  {INTERNSHIP_DETAILS.role}
                </h3>
                <p className="text-sm font-semibold text-[#D35433]">
                  {INTERNSHIP_DETAILS.company}
                </p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#2B2B2B]/15 bg-[#F9F6F0] px-3 py-1 text-xs font-semibold text-[#3A3A3A]">
              {INTERNSHIP_DETAILS.duration}
            </span>
          </div>

          <ul className="mt-5 space-y-3">
            {INTERNSHIP_DETAILS.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#3A3A3A]">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#D35433]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Certifications Sub-panel */}
          <div className="mt-auto pt-6">
            <div className="border-t border-[#2B2B2B]/10 pt-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
                <Award className="h-4 w-4 text-[#D35433]" />
                Verified Certifications
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-[14px] border border-[#2B2B2B]/15 bg-[#F9F6F0] p-3.5"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#D35433]">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug text-[#111111]">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#3A3A3A]">{cert.tag}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Right: Interactive Horizontal Academic Timeline */}
        <article className="flex flex-col rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-7 shadow-[4px_4px_0px_#2B2B2B]">
          <div className="flex items-center justify-between gap-3 border-b border-[#2B2B2B]/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-[#F9F6F0]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-[-0.015em] text-[#111111]">
                  Academic Timeline
                </h3>
                <p className="text-sm text-[#3A3A3A]">
                  2017 – 2024 · All Education Milestones
                </p>
              </div>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-[#2B2B2B]/15 bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A3A3A]">
              3 Stages
            </span>
          </div>

          {/* Horizontal Timeline Axis with Upward & Downward Branches */}
          <div className="my-auto flex flex-col justify-center py-5">
            {/* Top Row: Upward Branches (SSC Left, B.Tech Right) */}
            <div className="grid grid-cols-2 gap-3">
              <AcademicChip
                edu={ssc}
                isSelected={activeEdu.id === ssc.id}
                isPrimary={false}
                onSelect={setSelectedEduId}
              />
              <AcademicChip
                edu={btech}
                isSelected={activeEdu.id === btech.id}
                isPrimary
                onSelect={setSelectedEduId}
              />
            </div>

            {/* Center Horizontal Axis + Stems + 3 Circular Nodes */}
            <div className="relative grid grid-cols-3 items-center py-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-8 right-8 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#2B2B2B]/75"
              />

              {chronologicalEdu.map((edu, idx) => {
                const isSelected = edu.id === activeEdu.id;
                const isUp = idx !== 1; // SSC (up), HSC (down), B.Tech (up)
                const isTerracotta = edu.id === 'btech' || isSelected;

                return (
                  <div key={edu.id} className="relative flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-1/2 w-[1.5px] -translate-x-1/2 transition-colors ${
                        isUp ? 'bottom-1/2 h-6' : 'top-1/2 h-6'
                      } ${isSelected ? 'bg-[#D35433]' : 'bg-[#2B2B2B]/45'}`}
                    />

                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="animate-retro-radar pointer-events-none absolute h-5 w-5 rounded-full bg-[#D35433]"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedEduId(edu.id)}
                      onMouseEnter={() => setSelectedEduId(edu.id)}
                      aria-label={`${edu.period} — ${edu.degree} at ${edu.school}`}
                      aria-pressed={isSelected}
                      className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#EDE8DF] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] ${
                        isTerracotta ? 'bg-[#D35433]' : 'bg-[#111111]'
                      } ${isSelected ? 'scale-125 ring-2 ring-[#111111]/30' : 'hover:scale-110'}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F9F6F0]" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bottom Row: Downward Branch (HSC Centered) */}
            <div className="flex justify-center">
              <div className="w-[68%] sm:w-[52%]">
                <AcademicChip
                  edu={hsc}
                  isSelected={activeEdu.id === hsc.id}
                  isPrimary={false}
                  onSelect={setSelectedEduId}
                />
              </div>
            </div>
          </div>

          {/* Selected Academic Milestone Detail Readout */}
          <div className="mt-auto pt-3">
            <div className="rounded-[14px] border border-[#2B2B2B]/15 bg-[#F9F6F0] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#D35433]">
                  {activeEdu.period} · {activeEdu.status} · {activeEdu.grade}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#3A3A3A]">
                  <MapPin className="h-3 w-3 text-[#D35433]" />
                  {activeEdu.location}
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                {activeEdu.degree} — {activeEdu.school}
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-[#3A3A3A]">
                {activeEdu.summary}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
