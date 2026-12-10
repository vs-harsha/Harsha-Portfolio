import React, { useEffect, useState } from 'react';
import {
  X,
  Copy,
  Check,
  Mail,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [errorText, setErrorText] = useState('');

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored; user can still click mailto
    }
  };

  const buildMailtoHref = () => {
    const subject = senderName
      ? `Portfolio Inquiry from ${senderName}`
      : 'Portfolio Inquiry — Harsha Reddy';
    const body = `${message || 'Hi Harsha, I would love to connect regarding a software development role.'}${
      senderEmail ? `\n\nReply to: ${senderEmail}` : ''
    }`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Please fill in your name, email, and message.');
      return;
    }

    setStatus('sending');
    setErrorText('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${senderName.trim()}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false') {
        throw new Error(data.message || 'Unable to send right now.');
      }

      setStatus('sent');
      setSenderName('');
      setSenderEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorText('Direct delivery could not complete. You can use "Open in Mail App" below.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/45 p-4 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[490px] rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#F9F6F0] p-7 shadow-[6px_6px_0px_#111111,0_24px_60px_rgba(17,17,17,0.22)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD5] pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D35433]">
              Direct Contact
            </span>
            <h3
              id="contact-modal-title"
              className="mt-1 text-2xl font-bold tracking-[-0.02em] text-[#111111]"
            >
              Let&apos;s work together
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2B2B2B]/25 bg-[#EDE8DF] text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#F9F6F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Direct Email Copy Box */}
        <div className="mt-5 flex items-center justify-between gap-2 rounded-[14px] border border-[#2B2B2B]/20 bg-[#EDE8DF] px-4 py-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3A3A3A]/75">
              Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="block truncate text-sm font-bold text-[#111111] hover:text-[#D35433]"
            >
              {PROFILE.email}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#2B2B2B]/25 bg-[#F9F6F0] px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111]"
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

        {/* Status Banner */}
        {status === 'sent' && (
          <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-emerald-600/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-900 dark:text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              Message sent! Harsha will get back to you soon.
            </span>
          </div>
        )}

        {status === 'error' && (
          <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[#D35433]/40 bg-[#D35433]/10 p-3 text-xs font-medium text-[#111111]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D35433]" />
            <span>{errorText}</span>
          </div>
        )}

        {/* Interactive Contact Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="sender-name" className="block text-xs font-semibold text-[#3A3A3A]">
                Your Name
              </label>
              <input
                id="sender-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1 w-full rounded-[12px] border border-[#2B2B2B]/25 bg-[#F9F6F0] px-3.5 py-2 text-sm text-[#111111] placeholder:text-[#3A3A3A]/45 focus:border-[#D35433] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sender-email" className="block text-xs font-semibold text-[#3A3A3A]">
                Your Email
              </label>
              <input
                id="sender-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="alex@company.com"
                className="mt-1 w-full rounded-[12px] border border-[#2B2B2B]/25 bg-[#F9F6F0] px-3.5 py-2 text-sm text-[#111111] placeholder:text-[#3A3A3A]/45 focus:border-[#D35433] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sender-message" className="block text-xs font-semibold text-[#3A3A3A]">
              Message
            </label>
            <textarea
              id="sender-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your team, role, or project..."
              className="mt-1 w-full resize-none rounded-[12px] border border-[#2B2B2B]/25 bg-[#F9F6F0] px-3.5 py-2 text-sm text-[#111111] placeholder:text-[#3A3A3A]/45 focus:border-[#D35433] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#D35433] px-5 py-2.5 text-sm font-semibold text-white shadow-[2px_2px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-[#B94325] hover:shadow-[1px_1px_0px_#111111] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </>
                )}
              </button>

              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-1 rounded-full border border-[#2B2B2B]/25 bg-[#EDE8DF] px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111]"
              >
                Mail App
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-[#3A3A3A]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 hover:text-[#D35433]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 hover:text-[#D35433]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </form>

        <div className="mt-5 flex items-center justify-between border-t border-[#E5DFD5] pt-3.5 text-xs text-[#3A3A3A]">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-[#D35433]" />
            {PROFILE.location}
          </span>
          <a
            href="#contact"
            onClick={onClose}
            className="font-semibold text-[#111111] underline decoration-[#D35433] underline-offset-4 hover:text-[#D35433]"
          >
            Jump to footer
          </a>
        </div>
      </div>
    </div>
  );
}
