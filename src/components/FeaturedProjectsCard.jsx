import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import AntigravityCard from './AntigravityCard';
import ProjectWireframe from './ProjectWireframes';
import { PROJECTS } from '../data/portfolio';

export default function FeaturedProjectsCard({ onSelectProject }) {
  return (
    <AntigravityCard id="projects" floatClass="animate-float-a" enterDelay="90ms" maxTilt={3.2}>
      <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#2B2B2B]/10 pb-3.5">
        <h2 className="text-[1.45rem] font-bold tracking-[-0.02em] text-[#111111]">
          Featured Projects
        </h2>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#2B2B2B]/15 bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A3A3A]">
          Selected Work
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3.5">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            className="group/item flex flex-col gap-4 rounded-[14px] border border-[#2B2B2B]/15 bg-[#F9F6F0] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2B2B2B]/40 hover:shadow-[0_12px_24px_rgba(17,17,17,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] sm:flex-row sm:items-stretch"
          >
            {/* Architectural Wireframe Preview Header */}
            <div className="h-[108px] w-full shrink-0 overflow-hidden rounded-[10px] border border-[#2B2B2B]/20 bg-[#F9F6F0] transition-transform duration-300 group-hover/item:scale-[1.02] sm:h-auto sm:w-[152px]">
              <ProjectWireframe type={project.wireframeType} />
            </div>

            {/* Project Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[1.03rem] font-bold leading-snug tracking-[-0.015em] text-[#111111] transition-colors group-hover/item:text-[#D35433]">
                    {project.title}
                  </h3>
                  <span className="mt-0.5 shrink-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3A3A3A]/70">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[0.875rem] leading-[1.45] text-[#3A3A3A]">
                  {project.shortDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#2B2B2B]/15 bg-[#EDE8DF]/80 px-2 py-0.5 text-[11px] font-medium text-[#2B2B2B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.ctaType === 'github' && project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#D35433] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#B94325]"
                  >
                    {project.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#D35433] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#B94325]"
                  >
                    {project.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AntigravityCard>
  );
}
