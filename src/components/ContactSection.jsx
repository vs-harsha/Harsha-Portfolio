import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactSection({ onOpenModal }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-14 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-8 rounded-[24px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-8 shadow-[5px_5px_0px_#2B2B2B] sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D35433]">
            06 · Let&apos;s Connect
          </span>
          <h2
            id="contact-cta-heading"
            className="mt-2 text-[clamp(1.8rem,3.4vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#111111]"
          >
            Looking for a Full-Stack Developer ready to ship.
          </h2>
          <p className="mt-3 text-[0.98rem] leading-[1.6] text-[#3A3A3A]">
            Open to Java Full-Stack, Frontend React, and Software Engineering roles. Reach out directly by email or send a quick note.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#D35433] px-6 py-3 text-sm font-semibold text-white shadow-[3px_3px_0px_#111111] transition-all duration-150 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:bg-[#B94325] hover:shadow-[1.5px_1.5px_0px_#111111]"
          >
            <Mail className="h-4 w-4" />
            Send a Message
          </button>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2B2B] bg-[#F9F6F0] px-5 py-3 text-sm font-semibold text-[#111111] shadow-[2px_2px_0px_#2B2B2B] transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:border-[#111111] hover:shadow-[1px_1px_0px_#111111]"
          >
            LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
