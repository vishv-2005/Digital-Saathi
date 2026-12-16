import React from 'react';

export default function HomeHeroIllustration() {
  return (
    <svg
      viewBox="0 0 460 330"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of children, women, and elderly people safely using digital devices together under a cyber safety shield"
    >
      <rect width="460" height="330" rx="22" fill="#F0FDFA" />
      <circle cx="95" cy="70" r="46" fill="#CCFBF1" />
      <circle cx="370" cy="255" r="56" fill="#E0F2FE" />

      {/* Central Digital Shaathi Shield */}
      <path
        d="M230 28L178 50V106C178 148 200 182 230 194C260 182 282 148 282 106V50L230 28Z"
        fill="#0F766E"
      />
      <path
        d="M230 42L190 59V106C190 140 207 169 230 179C253 169 270 140 270 106V59L230 42Z"
        fill="#14B8A6"
      />
      <path
        d="M213 111L225 123L249 95"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left: Child with Tablet */}
      <rect x="26" y="150" width="124" height="145" rx="18" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
      <circle cx="88" cy="190" r="22" fill="#FDE047" />
      <circle cx="81" cy="187" r="3" fill="#0F172A" />
      <circle cx="95" cy="187" r="3" fill="#0F172A" />
      <path d="M82 197C85 201 91 201 94 197" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M60 245C60 225 72 217 88 217C104 217 116 225 116 245" fill="#0284C7" />
      <rect x="64" y="242" width="48" height="32" rx="6" fill="#0F172A" />
      <rect x="69" y="247" width="38" height="22" rx="3" fill="#38BDF8" />

      {/* Middle: Woman with Laptop */}
      <rect x="168" y="176" width="124" height="128" rx="18" fill="#FFFFFF" stroke="#FBCFE8" strokeWidth="3" />
      <circle cx="230" cy="212" r="21" fill="#FDBA74" />
      <path d="M210 207C212 190 248 190 250 207" fill="#334155" />
      <path d="M202 266C202 246 214 238 230 238C246 238 258 246 258 266" fill="#7E22CE" />
      <rect x="202" y="262" width="56" height="30" rx="5" fill="#1E293B" />
      <rect x="207" y="267" width="46" height="20" rx="2" fill="#F472B6" />

      {/* Right: Elderly Person with Smartphone */}
      <rect x="310" y="150" width="124" height="145" rx="18" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="3" />
      <circle cx="372" cy="190" r="22" fill="#E2E8F0" />
      <circle cx="372" cy="193" r="18" fill="#FED7AA" />
      <circle cx="364" cy="191" r="5.5" stroke="#0F172A" strokeWidth="2" fill="none" />
      <circle cx="380" cy="191" r="5.5" stroke="#0F172A" strokeWidth="2" fill="none" />
      <line x1="369.5" y1="191" x2="374.5" y2="191" stroke="#0F172A" strokeWidth="2" />
      <path d="M344 245C344 225 356 217 372 217C388 217 400 225 400 245" fill="#15803D" />
      <rect x="357" y="242" width="30" height="38" rx="6" fill="#0F172A" />
      <rect x="361" y="247" width="22" height="26" rx="3" fill="#5EEAD4" />
    </svg>
  );
}
