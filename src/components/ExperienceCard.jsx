import React, { useState } from 'react';
import AntigravityCard from './AntigravityCard';
import { EXPERIENCE_TIMELINE } from '../data/portfolio';

function MilestoneChip({ item, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      onMouseEnter={() => onSelect(item.id)}
      className={`w-full rounded-[12px] border px-3 py-2.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] ${
        isSelected
          ? 'border-[#D35433] bg-[#F9F6F0] shadow-[0_8px_20px_rgba(211,84,51,0.12)]'
          : 'border-[#2B2B2B]/15 bg-[#F9F6F0]/85 hover:border-[#2B2B2B]/40'
      }`}
    >
      <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.06em] text-[#D35433]">
        {item.period}
      </p>
      <p className="mt-0.5 text-[12px] font-bold leading-snug text-[#111111]">
        {item.title}
      </p>
      <p className="mt-0.5 text-[10.5px] leading-tight text-[#3A3A3A]">{item.org}</p>
    </button>
  );
}

export default function ExperienceCard() {
  const [selectedId, setSelectedId] = useState('intern');
  const activeItem =
    EXPERIENCE_TIMELINE.find((item) => item.id === selectedId) || EXPERIENCE_TIMELINE[2];

  const upwardItems = EXPERIENCE_TIMELINE.filter((item) => item.branch === 'up');
  const downwardItems = EXPERIENCE_TIMELINE.filter((item) => item.branch === 'down');

  return (
    <AntigravityCard id="experience" floatClass="animate-float-c" enterDelay="250ms" maxTilt={4.5}>
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#2B2B2B]/10 pb-3.5">
        <h2 className="text-[1.45rem] font-bold tracking-[-0.02em] text-[#111111]">
          Experience
        </h2>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#2B2B2B]/15 bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#3A3A3A]">
          Timeline
        </span>
      </div>

      {/* Interactive Horizontal Timeline Axis with 2x2 Staggered Branches */}
      <div className="my-auto flex flex-col justify-center py-2">
        <div className="grid grid-cols-2 gap-2.5">
          {upwardItems.map((item) => (
            <MilestoneChip
              key={item.id}
              item={item}
              isSelected={item.id === activeItem.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>

        <div className="relative grid grid-cols-4 items-center py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 right-5 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#2B2B2B]/75"
          />

          {EXPERIENCE_TIMELINE.map((item) => {
            const isSelected = item.id === activeItem.id;
            const isUp = item.branch === 'up';
            const isTerracotta = item.tone === 'terracotta' || isSelected;

            return (
              <div key={item.id} className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-1/2 w-[1.5px] -translate-x-1/2 transition-colors ${
                    isUp ? 'bottom-1/2 h-6' : 'top-1/2 h-6'
                  } ${isSelected ? 'bg-[#D35433]' : 'bg-[#2B2B2B]/45'}`}
                />

                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  aria-label={`${item.period} — ${item.title} at ${item.org}`}
                  aria-pressed={isSelected}
                  className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-[#EDE8DF] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433] ${
                    isTerracotta ? 'bg-[#D35433]' : 'bg-[#111111]'
                  } ${isSelected ? 'scale-125 ring-4 ring-[#D35433]/25' : 'hover:scale-110'}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F9F6F0]" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {downwardItems.map((item) => (
            <MilestoneChip
              key={item.id}
              item={item}
              isSelected={item.id === activeItem.id}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </div>

      {/* Selected Milestone Detail Readout */}
      <div className="mt-auto pt-4">
        <div className="rounded-[12px] border border-[#2B2B2B]/15 bg-[#F9F6F0] p-3.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#D35433]">
            {activeItem.period} · {activeItem.meta}
          </p>
          <p className="mt-1 text-xs font-bold text-[#111111]">
            {activeItem.title} — {activeItem.org}
          </p>
          <p className="mt-1 text-[11.5px] leading-[1.5] text-[#3A3A3A]">
            {activeItem.summary}
          </p>
        </div>
      </div>
    </AntigravityCard>
  );
}
