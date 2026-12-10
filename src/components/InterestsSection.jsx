import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Film,
  Headphones,
  LayoutGrid,
  Send,
  Wrench,
  X,
} from 'lucide-react';
import { INTERESTS_LIST } from '../data/portfolio';

const ICON_MAP = {
  Film,
  Headphones,
  Wrench,
  LayoutGrid,
};

function ChannelModal({ channel, onClose }) {
  const [copied, setCopied] = useState(false);
  const ModalIcon = channel ? ICON_MAP[channel.icon] || Headphones : Headphones;

  useEffect(() => {
    if (!channel) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [channel, onClose]);

  if (!channel) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(channel.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-channel-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/45 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[490px] rounded-[20px] border border-[#2B2B2B]/20 bg-[#F9F6F0] p-7 shadow-[0_24px_60px_rgba(17,17,17,0.22)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD5] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D35433] text-white">
              <ModalIcon className="h-5 w-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D35433]">
                {channel.eyebrow || `Audio Tech · ${channel.platform}`}
              </span>
              <h3
                id="audio-channel-title"
                className="mt-0.5 text-2xl font-bold tracking-[-0.02em] text-[#111111]"
              >
                {channel.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close channel details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2B2B2B]/20 bg-[#EDE8DF] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F9F6F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-[0.95rem] leading-[1.6] text-[#3A3A3A]">
          {channel.summary}
        </p>

        <div className="mt-5 rounded-[14px] border border-[#2B2B2B]/15 bg-[#EDE8DF] p-4">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
            Sources &amp; Highlights
          </p>
          <ul className="space-y-2">
            {channel.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-[#3A3A3A]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D35433]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 rounded-[14px] border border-[#2B2B2B]/15 bg-[#EDE8DF]/70 px-4 py-3">
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#3A3A3A]/75">
              {channel.linkLabel || 'Telegram Invite'}
            </p>
            <p className="truncate text-xs font-bold text-[#111111]">{channel.url}</p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#2B2B2B]/20 bg-[#F9F6F0] px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#D35433]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5DFD5] pt-5">
          <a
            href={channel.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#D35433] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B94325]"
          >
            <Send className="h-3.5 w-3.5" />
            {channel.ctaLabel || `Join ${channel.name}`}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {channel.githubUrl && (
            <a
              href={channel.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2B2B]/25 bg-[#EDE8DF] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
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

export default function InterestsSection() {
  const [activeChannel, setActiveChannel] = useState(null);

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-14 sm:py-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D35433]">
            05 · Interests
          </span>
          <h2
            id="interests-heading"
            className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111]"
          >
            Interests &amp; Engineering Curiosity
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#3A3A3A]">
          Topics and hands-on domains that motivate the side projects, tools, and systems I build outside work.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {INTERESTS_LIST.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Headphones;
          const hasChannel = Boolean(item.channel);

          return (
            <article
              key={item.id}
              onClick={hasChannel ? () => setActiveChannel(item.channel) : undefined}
              role={hasChannel ? 'button' : undefined}
              tabIndex={hasChannel ? 0 : undefined}
              onKeyDown={
                hasChannel
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveChannel(item.channel);
                      }
                    }
                  : undefined
              }
              className={`group flex flex-col justify-between rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-6 shadow-[4px_4px_0px_#2B2B2B] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#111111] hover:shadow-[6px_6px_0px_#111111] ${
                hasChannel ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35433]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2B2B2B] bg-[#F9F6F0] text-[#111111] shadow-[2px_2px_0px_#2B2B2B] transition-colors group-hover:border-[#111111] group-hover:bg-[#D35433] group-hover:text-white">
                    <IconComponent className="h-5 w-5" />
                  </span>
                  <span
                    style={{ fontFamily: '"Space Mono", monospace' }}
                    className="text-xs font-bold tracking-[0.1em] text-[#D35433]"
                  >
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold tracking-[-0.015em] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.58] text-[#3A3A3A]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#2B2B2B]/10 pt-3">
                {hasChannel ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveChannel(item.channel);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#D35433] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#B94325]"
                  >
                    {item.tag}
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                ) : (
                  <span className="inline-block rounded-full border border-[#2B2B2B]/15 bg-[#F9F6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#2B2B2B]">
                    {item.tag}
                  </span>
                )}
                {hasChannel && (
                  <span className="text-[11px] font-semibold text-[#D35433]">
                    {item.channel.name}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <ChannelModal
        channel={activeChannel}
        onClose={() => setActiveChannel(null)}
      />
    </section>
  );
}
