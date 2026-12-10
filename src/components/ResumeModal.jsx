import React, { useEffect } from 'react';
import { X, Mail, ArrowUpRight, FileText } from 'lucide-react';
import {
  PROFILE,
  INTERNSHIP_DETAILS,
  EDUCATION_LIST,
  CERTIFICATIONS,
  PROJECTS,
} from '../data/portfolio';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/50 p-3 backdrop-blur-[3px] sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="resume-print-sheet flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#F9F6F0] shadow-[6px_6px_0px_#111111,0_24px_60px_rgba(17,17,17,0.28)]"
      >
        {/* Top Action Bar (hidden on print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DFD5] bg-[#EDE8DF] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D35433] text-white">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h3 id="resume-modal-title" className="text-sm font-bold text-[#111111]">
                Resume Preview
              </h3>
              <p className="text-[11px] text-[#3A3A3A]">{PROFILE.fullName}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#D35433] px-4 py-1.5 text-xs font-semibold text-white shadow-[2px_2px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-[#B94325] hover:shadow-[1px_1px_0px_#111111]"
              >
                Open Resume PDF
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2B2B2B]/30 bg-[#F9F6F0] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F9F6F0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-9">
          {/* Header */}
          <div className="border-b-2 border-[#111111] pb-5">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-[#111111] sm:text-3xl">
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#D35433]">{PROFILE.role}</p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#3A3A3A]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 font-medium hover:text-[#D35433]"
              >
                <Mail className="h-3.5 w-3.5 text-[#D35433]" />
                {PROFILE.email}
              </a>
              <span>·</span>
              <span>{PROFILE.location}</span>
              <span>·</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#111111] hover:text-[#D35433]"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <span>·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#111111] hover:text-[#D35433]"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-5">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D35433]">
              Profile Summary
            </h4>
            <p className="mt-1.5 text-sm leading-[1.6] text-[#3A3A3A]">{PROFILE.summary}</p>
          </div>

          {/* Experience */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D35433]">
              Experience
            </h4>
            <div className="mt-2 rounded-[14px] border border-[#2B2B2B]/20 bg-[#EDE8DF]/70 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-[#111111]">
                  {INTERNSHIP_DETAILS.role} — {INTERNSHIP_DETAILS.company}
                </p>
                <span className="text-xs font-semibold text-[#3A3A3A]">
                  {INTERNSHIP_DETAILS.duration}
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#3A3A3A]">
                {INTERNSHIP_DETAILS.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D35433]">
              Technical Skills
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-2 text-xs text-[#3A3A3A] sm:grid-cols-2">
              <p>
                <strong className="text-[#111111]">Backend &amp; Languages:</strong> Java, Core Java,
                Spring Boot, Node.js, Python, SQL
              </p>
              <p>
                <strong className="text-[#111111]">Frontend:</strong> React, SvelteKit, JavaScript
                ES6+, HTML5, CSS3, Tailwind CSS
              </p>
              <p>
                <strong className="text-[#111111]">Database &amp; APIs:</strong> MySQL, JDBC, REST
                APIs, JSON Data Handling
              </p>
              <p>
                <strong className="text-[#111111]">Tools &amp; Platforms:</strong> Git, GitHub,
                Docker, Vite, Netlify, Android Studio
              </p>
            </div>
          </div>

          {/* Key Projects */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D35433]">
              Selected Projects
            </h4>
            <div className="mt-2 space-y-2.5">
              {PROJECTS.slice(0, 4).map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-[12px] border border-[#2B2B2B]/15 bg-[#EDE8DF]/50 p-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-bold text-[#111111]">
                      {proj.title}{' '}
                      <span className="font-medium text-[#3A3A3A]">· {proj.tags.join(', ')}</span>
                    </p>
                    <span className="text-[11px] font-semibold text-[#D35433]">{proj.year}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#3A3A3A]">{proj.shortDesc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D35433]">
                Education
              </h4>
              <div className="mt-2 space-y-2">
                {EDUCATION_LIST.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <p className="font-bold text-[#111111]">{edu.degree}</p>
                    <p className="text-[#3A3A3A]">
                      {edu.school} · {edu.period} · <strong>{edu.grade}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#D35433]">
                Certifications
              </h4>
              <div className="mt-2 space-y-2">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="text-xs">
                    <p className="font-bold text-[#111111]">{cert.title}</p>
                    <p className="text-[#3A3A3A]">
                      {cert.issuer} · {cert.tag}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
