import React from 'react';

/**
 * Architectural Swiss wireframe/UI preview headers adapting seamlessly to light & dark themes.
 */
export default function ProjectWireframe({ type }) {
  if (type === 'yatrapool') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        {/* Route header bar: ONG -> HYD */}
        <rect x="12" y="10" width="156" height="24" rx="5" fill="var(--wf-panel)" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="26" cy="22" r="4" fill="var(--wf-ink)" />
        <line x1="33" y1="22" x2="72" y2="22" stroke="var(--wf-accent)" strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="79" cy="22" r="4" fill="var(--wf-accent)" />
        <rect x="124" y="17" width="34" height="10" rx="5" fill="var(--wf-accent)" />
        {/* Demand aggregation pool card */}
        <rect x="12" y="42" width="102" height="58" rx="5" fill="var(--wf-bg)" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="20" y="50" width="48" height="5" rx="2" fill="var(--wf-ink)" />
        {/* Seat progress bar */}
        <rect x="20" y="61" width="84" height="7" rx="3.5" fill="var(--wf-panel)" stroke="var(--wf-line)" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="20" y="61" width="58" height="7" rx="3.5" fill="var(--wf-accent)" />
        {/* Operator bid rows */}
        <rect x="20" y="75" width="84" height="8" rx="2.5" fill="var(--wf-panel)" />
        <rect x="20" y="86" width="84" height="8" rx="2.5" stroke="var(--wf-accent)" strokeWidth="1" />
        {/* Flutter mobile companion card */}
        <rect x="122" y="42" width="46" height="58" rx="6" fill="var(--wf-panel)" stroke="var(--wf-ink)" strokeWidth="1.2" />
        <line x1="138" y1="48" x2="152" y2="48" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="129" y="55" width="32" height="14" rx="3" fill="var(--wf-bg)" stroke="var(--wf-accent)" strokeWidth="1" />
        <rect x="129" y="75" width="32" height="15" rx="3" fill="var(--wf-ink)" />
      </svg>
    );
  }

  if (type === 'portal') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        <line x1="0" y1="20" x2="180" y2="20" stroke="var(--wf-line)" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="14" cy="10" r="2.5" fill="var(--wf-accent)" />
        <circle cx="24" cy="10" r="2.5" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="34" cy="10" r="2.5" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="116" y="7" width="52" height="6" rx="3" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="12" y="29" width="156" height="28" rx="4" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="20" y="37" width="66" height="5" rx="2" fill="var(--wf-ink)" />
        <rect x="20" y="46" width="44" height="3.5" rx="1.5" fill="var(--wf-accent)" />
        <path d="M138 49L146 37L154 49H138Z" stroke="var(--wf-line)" strokeOpacity="0.7" strokeWidth="1" />
        <rect x="12" y="65" width="48" height="36" rx="4" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="66" y="65" width="48" height="36" rx="4" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="120" y="65" width="48" height="36" rx="4" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <line x1="18" y1="88" x2="50" y2="88" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="72" y1="88" x2="104" y2="88" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="126" y1="88" x2="158" y2="88" stroke="var(--wf-accent)" strokeWidth="1.2" />
      </svg>
    );
  }

  if (type === 'velvettone') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        <rect x="12" y="10" width="156" height="68" rx="6" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" fill="var(--wf-panel)" fillOpacity="0.55" />
        <rect x="20" y="18" width="44" height="44" rx="5" fill="var(--wf-ink)" />
        <circle cx="42" cy="40" r="13" stroke="var(--wf-bg)" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="42" cy="40" r="4" fill="var(--wf-accent)" />
        <rect x="74" y="20" width="54" height="6" rx="2.5" fill="var(--wf-ink)" />
        <rect x="136" y="19" width="24" height="8" rx="4" fill="var(--wf-accent)" />
        <rect x="74" y="31" width="38" height="4" rx="2" fill="var(--wf-line)" fillOpacity="0.45" />
        <rect x="74" y="50" width="4" height="12" rx="1.5" fill="var(--wf-line)" fillOpacity="0.5" />
        <rect x="82" y="44" width="4" height="18" rx="1.5" fill="var(--wf-accent)" />
        <rect x="90" y="47" width="4" height="15" rx="1.5" fill="var(--wf-ink)" />
        <rect x="98" y="40" width="4" height="22" rx="1.5" fill="var(--wf-accent)" />
        <rect x="106" y="46" width="4" height="16" rx="1.5" fill="var(--wf-ink)" />
        <rect x="114" y="42" width="4" height="20" rx="1.5" fill="var(--wf-accent)" />
        <rect x="122" y="49" width="4" height="13" rx="1.5" fill="var(--wf-line)" fillOpacity="0.5" />
        <rect x="130" y="45" width="4" height="17" rx="1.5" fill="var(--wf-ink)" />
        <rect x="138" y="51" width="4" height="11" rx="1.5" fill="var(--wf-line)" fillOpacity="0.45" />
        <rect x="12" y="84" width="156" height="18" rx="5" fill="var(--wf-bg)" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
        <polygon points="24,89 24,97 31,93" fill="var(--wf-accent)" />
        <line x1="40" y1="93" x2="156" y2="93" stroke="var(--wf-line)" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        <line x1="40" y1="93" x2="104" y2="93" stroke="var(--wf-accent)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="104" cy="93" r="3.5" fill="var(--wf-ink)" />
      </svg>
    );
  }

  if (type === 'media') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        <line x1="46" y1="0" x2="46" y2="112" stroke="var(--wf-line)" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="10" y="14" width="26" height="6" rx="2" fill="var(--wf-ink)" />
        <rect x="10" y="28" width="26" height="5" rx="2" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="10" y="39" width="26" height="5" rx="2" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <rect x="10" y="50" width="26" height="5" rx="2" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="10" y="88" width="26" height="12" rx="3" fill="var(--wf-accent)" />
        <rect x="56" y="12" width="112" height="14" rx="7" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="66" cy="19" r="3" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <rect x="56" y="34" width="33" height="44" rx="4" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <rect x="95" y="34" width="33" height="44" rx="4" stroke="var(--wf-ink)" strokeWidth="1.2" fill="var(--wf-panel)" />
        <rect x="134" y="34" width="34" height="44" rx="4" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <polygon points="108,51 108,61 117,56" fill="var(--wf-accent)" />
        <rect x="56" y="86" width="112" height="14" rx="3" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 2" />
        <circle cx="68" cy="93" r="2.5" fill="var(--wf-ink)" />
        <line x1="74" y1="93" x2="112" y2="93" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="156" cy="93" r="2.5" fill="var(--wf-accent)" />
      </svg>
    );
  }

  if (type === 'audio') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        <rect x="10" y="10" width="160" height="92" rx="6" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1.1" fill="var(--wf-panel)" fillOpacity="0.55" />
        <line x1="10" y1="26" x2="170" y2="26" stroke="var(--wf-line)" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="20" cy="18" r="2.5" fill="var(--wf-accent)" />
        <rect x="29" y="15.5" width="46" height="5" rx="2" fill="var(--wf-ink)" />
        <rect x="134" y="14" width="28" height="8" rx="4" fill="var(--wf-accent)" />
        <rect x="18" y="34" width="144" height="12" rx="3" fill="var(--wf-bg)" stroke="var(--wf-line)" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="26" cy="40" r="2.5" fill="var(--wf-ink)" />
        <line x1="34" y1="40" x2="96" y2="40" stroke="var(--wf-line)" strokeOpacity="0.6" strokeWidth="1.2" />
        <rect x="132" y="37" width="22" height="6" rx="2" fill="var(--wf-panel)" />
        <rect x="18" y="51" width="144" height="12" rx="3" fill="var(--wf-bg)" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <circle cx="26" cy="57" r="2.5" fill="var(--wf-accent)" />
        <line x1="34" y1="57" x2="110" y2="57" stroke="var(--wf-ink)" strokeWidth="1.2" />
        <rect x="132" y="54" width="22" height="6" rx="2" fill="var(--wf-accent)" fillOpacity="0.2" />
        <rect x="18" y="68" width="144" height="12" rx="3" fill="var(--wf-bg)" stroke="var(--wf-line)" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="26" cy="74" r="2.5" fill="var(--wf-ink)" />
        <line x1="34" y1="74" x2="88" y2="74" stroke="var(--wf-line)" strokeOpacity="0.6" strokeWidth="1.2" />
        <rect x="18" y="86" width="66" height="10" rx="3" fill="var(--wf-ink)" />
        <rect x="90" y="86" width="72" height="10" rx="3" stroke="var(--wf-accent)" strokeWidth="1" fill="var(--wf-bg)" />
      </svg>
    );
  }

  if (type === 'extension') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        <rect x="12" y="14" width="96" height="84" rx="6" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" fill="var(--wf-panel)" fillOpacity="0.55" />
        <rect x="20" y="24" width="80" height="12" rx="3" fill="var(--wf-bg)" stroke="var(--wf-line)" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="26" y1="30" x2="64" y2="30" stroke="var(--wf-ink)" strokeWidth="1.2" />
        <rect x="20" y="42" width="80" height="12" rx="3" fill="var(--wf-bg)" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <line x1="26" y1="48" x2="72" y2="48" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <rect x="20" y="60" width="80" height="12" rx="3" fill="var(--wf-bg)" stroke="var(--wf-line)" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="20" y="78" width="44" height="11" rx="5.5" fill="var(--wf-ink)" />
        <rect x="94" y="20" width="74" height="72" rx="7" fill="var(--wf-bg)" stroke="var(--wf-ink)" strokeWidth="1.3" />
        <rect x="102" y="29" width="40" height="5" rx="2" fill="var(--wf-ink)" />
        <circle cx="157" cy="31.5" r="3" fill="var(--wf-accent)" />
        <rect x="102" y="42" width="58" height="10" rx="3" fill="var(--wf-panel)" stroke="var(--wf-line)" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="102" y="57" width="58" height="10" rx="3" fill="var(--wf-panel)" stroke="var(--wf-line)" strokeOpacity="0.3" strokeWidth="1" />
        <rect x="102" y="73" width="58" height="11" rx="5.5" fill="var(--wf-accent)" />
      </svg>
    );
  }

  if (type === 'cart') {
    return (
      <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="180" height="112" fill="var(--wf-bg)" />
        <line x1="0" y1="22" x2="180" y2="22" stroke="var(--wf-line)" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="14" y="8" width="42" height="6" rx="2" fill="var(--wf-ink)" />
        <rect x="136" y="7" width="30" height="9" rx="4.5" fill="var(--wf-accent)" />
        <rect x="14" y="32" width="46" height="66" rx="5" fill="var(--wf-panel)" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="37" cy="52" r="10" stroke="var(--wf-ink)" strokeWidth="1.2" fill="var(--wf-bg)" />
        <line x1="22" y1="71" x2="52" y2="71" stroke="var(--wf-ink)" strokeWidth="1.2" />
        <rect x="22" y="80" width="30" height="9" rx="4.5" fill="var(--wf-ink)" />
        <rect x="67" y="32" width="46" height="66" rx="5" fill="var(--wf-bg)" stroke="var(--wf-accent)" strokeWidth="1.2" />
        <rect x="78" y="42" width="24" height="18" rx="3" stroke="var(--wf-accent)" strokeWidth="1.2" fill="var(--wf-panel)" />
        <line x1="75" y1="71" x2="105" y2="71" stroke="var(--wf-ink)" strokeWidth="1.2" />
        <rect x="75" y="80" width="30" height="9" rx="4.5" fill="var(--wf-accent)" />
        <rect x="120" y="32" width="46" height="66" rx="5" fill="var(--wf-panel)" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="143" cy="52" r="10" stroke="var(--wf-line)" strokeOpacity="0.6" strokeWidth="1.2" fill="var(--wf-bg)" />
        <line x1="128" y1="71" x2="158" y2="71" stroke="var(--wf-line)" strokeOpacity="0.6" strokeWidth="1.2" />
        <rect x="128" y="80" width="30" height="9" rx="4.5" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" fill="var(--wf-bg)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 112" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="180" height="112" fill="var(--wf-bg)" />
      <rect x="16" y="12" width="44" height="88" rx="7" stroke="var(--wf-line)" strokeOpacity="0.6" strokeWidth="1.2" fill="var(--wf-panel)" />
      <line x1="31" y1="18" x2="45" y2="18" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="22" y="27" width="32" height="14" rx="3" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" fill="var(--wf-bg)" />
      <rect x="22" y="47" width="32" height="14" rx="3" fill="var(--wf-accent)" />
      <rect x="22" y="67" width="32" height="12" rx="3" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" fill="var(--wf-bg)" />
      <line x1="60" y1="56" x2="120" y2="56" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 2" />
      <rect x="75" y="42" width="30" height="28" rx="6" fill="var(--wf-ink)" />
      <rect x="84" y="53" width="12" height="10" rx="2" stroke="var(--wf-bg)" strokeWidth="1.2" />
      <path d="M87 53V50C87 48.3 88.3 47 90 47C91.7 47 93 48.3 93 50V53" stroke="var(--wf-accent)" strokeWidth="1.4" />
      <rect x="120" y="12" width="44" height="88" rx="7" stroke="var(--wf-line)" strokeOpacity="0.6" strokeWidth="1.2" fill="var(--wf-bg)" />
      <line x1="135" y1="18" x2="149" y2="18" stroke="var(--wf-line)" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="126" y="30" width="32" height="18" rx="3" stroke="var(--wf-accent)" strokeWidth="1.2" />
      <line x1="131" y1="37" x2="153" y2="37" stroke="var(--wf-line)" strokeOpacity="0.55" strokeWidth="1" />
      <line x1="131" y1="42" x2="146" y2="42" stroke="var(--wf-accent)" strokeWidth="1" />
      <rect x="126" y="56" width="32" height="24" rx="3" stroke="var(--wf-line)" strokeOpacity="0.5" strokeWidth="1" />
    </svg>
  );
}
