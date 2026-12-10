import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, Layers, CheckCircle2, Mail, Download, Images } from 'lucide-react';
import ProjectWireframe from './ProjectWireframes';
import { PROFILE } from '../data/portfolio';

export default function ProjectModal({ project, onClose }) {
  const [activeSnapshotIdx, setActiveSnapshotIdx] = useState(0);

  useEffect(() => {
    setActiveSnapshotIdx(0);
  }, [project?.id]);
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#111111]/40 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-[#2B2B2B]/15 bg-[#F9F6F0] p-7 shadow-[0_24px_60px_rgba(17,17,17,0.22)] sm:p-9"
      >
        {/* Drawer Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5DFD5] pb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D35433]">
              {project.category} · {project.year}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-[#111111]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2B2B2B]/20 bg-[#EDE8DF] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F9F6F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Architectural Preview or Real App Snapshots */}
        {project.snapshots?.length ? (
          <div className="mt-6 shrink-0 overflow-hidden rounded-[16px] border border-[#2B2B2B]/15 bg-[#EDE8DF] p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#3A3A3A]">
                <Images className="h-3.5 w-3.5 text-[#D35433]" />
                App Snapshots
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.snapshots.map((snap, idx) => (
                  <button
                    key={snap.src}
                    type="button"
                    onClick={() => setActiveSnapshotIdx(idx)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      idx === activeSnapshotIdx
                        ? 'bg-[#D35433] text-white'
                        : 'border border-[#2B2B2B]/20 bg-[#F9F6F0] text-[#3A3A3A] hover:border-[#111111]'
                    }`}
                  >
                    {snap.label}
                  </button>
                ))}
              </div>
            </div>
            <a
              href={project.snapshots[activeSnapshotIdx]?.src}
              target="_blank"
              rel="noreferrer"
              title="Open full-size snapshot"
              className="block aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#2B2B2B]/15 bg-[#F9F6F0]"
            >
              <img
                src={project.snapshots[activeSnapshotIdx]?.src}
                alt={`${project.title} — ${project.snapshots[activeSnapshotIdx]?.label}`}
                className="h-full w-full object-cover object-top"
              />
            </a>
            {project.snapshots.length > 1 && (
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {project.snapshots.map((snap, idx) => (
                  <button
                    key={`thumb-${snap.src}`}
                    type="button"
                    onClick={() => setActiveSnapshotIdx(idx)}
                    className={`overflow-hidden rounded-[8px] border text-left transition-all ${
                      idx === activeSnapshotIdx
                        ? 'border-[#D35433] ring-2 ring-[#D35433]/30'
                        : 'border-[#2B2B2B]/15 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={snap.src}
                      alt={snap.label}
                      className="aspect-[16/9] w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
            {project.snapshots[activeSnapshotIdx]?.caption && (
              <p className="mt-2 text-xs leading-relaxed text-[#3A3A3A]">
                {project.snapshots[activeSnapshotIdx].caption}
              </p>
            )}
          </div>
        ) : (
          <div className="mt-6 shrink-0 overflow-hidden rounded-[16px] border border-[#2B2B2B]/15 bg-[#EDE8DF] p-3">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-[#2B2B2B]/15">
              <ProjectWireframe type={project.wireframeType} />
            </div>
          </div>
        )}

        {/* Overview */}
        <div className="mt-6 shrink-0">
          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#3A3A3A]/80">
            Overview
          </h4>
          <p className="mt-2 text-[0.95rem] leading-[1.6] text-[#3A3A3A]">
            {project.overview}
          </p>
        </div>

        {/* Architecture */}
        <div className="mt-5 shrink-0 rounded-[14px] border border-[#2B2B2B]/15 bg-[#EDE8DF] p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
            <Layers className="h-3.5 w-3.5 text-[#D35433]" />
            Architecture
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3A3A3A]">
            {project.architecture}
          </p>
        </div>

        {/* Key Highlights */}
        <div className="mt-6 shrink-0">
          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#3A3A3A]/80">
            Engineering Highlights
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3A3A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D35433]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Tags */}
        <div className="mt-6 shrink-0">
          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#3A3A3A]/80">
            Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#2B2B2B]/20 bg-[#EDE8DF] px-3 py-1 text-xs font-semibold text-[#111111]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto flex shrink-0 flex-wrap items-center gap-3 border-t border-[#E5DFD5] pt-6">
          {project.downloadUrl && (
            <a
              href={project.downloadUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D35433] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B94325]"
            >
              <Download className="h-4 w-4" />
              {project.downloadLabel || 'Download App'}
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D35433] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B94325]"
            >
              View Live
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                project.liveUrl || project.downloadUrl
                  ? 'border border-[#2B2B2B]/25 bg-[#EDE8DF] text-[#111111] hover:border-[#111111]'
                  : 'bg-[#D35433] text-white hover:bg-[#B94325]'
              }`}
            >
              View on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            !project.liveUrl && !project.downloadUrl && (
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Source Code Request: ${project.title}`)}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D35433] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B94325]"
              >
                <Mail className="h-4 w-4" />
                Request Source Walkthrough
              </a>
            )
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#2B2B2B]/25 px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#EDE8DF]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
