import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import ProjectWireframe from './ProjectWireframes';
import { PROJECTS } from '../data/portfolio';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web & Full-Stack' },
  { id: 'tools', label: 'Desktop & Extensions' },
  { id: 'mobile', label: 'Mobile' },
];

export default function ProjectShowcaseSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isInteracting, setIsInteracting] = useState(false);

  const trackRef = useRef(null);
  const scrollRafRef = useRef(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCount(3);
      else if (w >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };

    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, visibleProjects.length - visibleCount);

  const scrollToIndex = useCallback((index, behavior = 'smooth') => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children;
    const targetCard = cards[index];
    if (!targetCard) return;

    track.scrollTo({
      left: targetCard.offsetLeft,
      behavior,
    });
    setCurrentIndex(index);
  }, []);

  // Reset scroll cleanly when category filter changes
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setCurrentIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  // Sync active dot & counter when user swipes/scrolls horizontally on mobile or trackpad
  const handleTrackScroll = () => {
    if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    scrollRafRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track || track.children.length === 0) return;

      const scrollLeft = track.scrollLeft;
      let closestIdx = 0;
      let minDist = Infinity;

      for (let i = 0; i <= maxIndex; i += 1) {
        const card = track.children[i];
        if (!card) continue;
        const dist = Math.abs(card.offsetLeft - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      setCurrentIndex(closestIdx);
    });
  };

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  // Auto-advance timer (pauses on hover, touch, focus, or reduced motion)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || isInteracting || maxIndex === 0) return undefined;

    const timer = window.setInterval(() => {
      const nextIdx = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      scrollToIndex(nextIdx, 'smooth');
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isInteracting, maxIndex, currentIndex, scrollToIndex]);

  const handlePrev = () => {
    if (maxIndex === 0) return;
    const prevIdx = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    scrollToIndex(prevIdx, 'smooth');
  };

  const handleNext = () => {
    if (maxIndex === 0) return;
    const nextIdx = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    scrollToIndex(nextIdx, 'smooth');
  };

  const dotCount = maxIndex + 1;

  return (
    <section
      id="projects"
      aria-labelledby="case-studies-heading"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-14 sm:py-16"
    >
      <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D35433]">
            03 · Featured Projects
          </span>
          <h2
            id="case-studies-heading"
            className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111]"
          >
            Project Architecture &amp; Breakdown
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            const count =
              filter.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.filterGroup === filter.id).length;

            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(filter.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] ${
                  isSelected
                    ? 'bg-[#D35433] text-white shadow-[0_4px_12px_rgba(211,84,51,0.25)]'
                    : 'border border-[#2B2B2B]/20 bg-[#EDE8DF] text-[#3A3A3A] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-[#3A3A3A]">
          Showing{' '}
          <span className="font-bold text-[#111111]">
            {currentIndex + 1}–{Math.min(currentIndex + visibleCount, visibleProjects.length)}
          </span>{' '}
          of <span className="font-bold text-[#111111]">{visibleProjects.length}</span> projects
          <span className="sm:hidden"> · Swipe or use arrows</span>
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={maxIndex === 0}
            aria-label="Previous projects"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2B2B2B] bg-[#F9F6F0] text-[#111111] shadow-[2px_2px_0px_#2B2B2B] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:border-[#111111] hover:bg-[#D35433] hover:text-white hover:shadow-[1px_1px_0px_#111111] disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={maxIndex === 0}
            aria-label="Next projects"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2B2B2B] bg-[#F9F6F0] text-[#111111] shadow-[2px_2px_0px_#2B2B2B] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:border-[#111111] hover:bg-[#D35433] hover:text-white hover:shadow-[1px_1px_0px_#111111] disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Native Touch-Swipeable + Scroll-Snap Horizontal Carousel Track */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onTouchStart={() => setIsInteracting(true)}
        onTouchEnd={() => setIsInteracting(false)}
        onFocusCapture={() => setIsInteracting(true)}
        onBlurCapture={() => setIsInteracting(false)}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-2 sm:gap-6"
      >
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-6 shadow-[4px_4px_0px_#2B2B2B] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#111111] hover:shadow-[6px_6px_0px_#111111] sm:w-[76%] md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
          >
            <div className="relative mb-4 overflow-hidden rounded-[12px] border border-[#2B2B2B]/35 bg-[#F9F6F0] p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px]">
                <ProjectWireframe type={project.wireframeType} />
                <div
                  aria-hidden="true"
                  className="retro-scanlines pointer-events-none absolute inset-0"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#D35433]">
              <span>{project.category}</span>
              <span className="text-[#3A3A3A]/75">{project.year}</span>
            </div>

            <h3 className="mt-1.5 text-xl font-bold tracking-[-0.015em] text-[#111111]">
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-[1.6] text-[#3A3A3A]">
              {project.overview}
            </p>

            <ul className="mt-4 space-y-2 border-t border-[#2B2B2B]/10 pt-4">
              {project.highlights.slice(0, 2).map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-[#3A3A3A]">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D35433]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-5">
              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#2B2B2B]/15 bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-medium text-[#2B2B2B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-[#F9F6F0] transition-colors hover:bg-[#D35433]"
                  >
                    Inspect Specs
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#D35433] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B94325]"
                    >
                      View Live
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#D35433] hover:text-[#B94325]"
                  >
                    Repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination Dots */}
      {dotCount > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Carousel pagination">
          {Array.from({ length: dotCount }).map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx, 'smooth')}
                aria-label={`Show project slide ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] ${
                  isActive ? 'w-7 bg-[#D35433]' : 'w-2 bg-[#2B2B2B]/25 hover:bg-[#2B2B2B]/50'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
