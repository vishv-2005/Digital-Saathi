import React from 'react';

const PALETTES = {
  smartphone: { bg: '#e0f2fe', accent: '#0284c7', soft: '#bae6fd' },
  internet: { bg: '#ccfbf1', accent: '#0f766e', soft: '#99f6e4' },
  communication: { bg: '#fef9c3', accent: '#ca8a04', soft: '#fde047' },
  safety: { bg: '#dcfce7', accent: '#15803d', soft: '#bbf7d0' },
  social: { bg: '#e0e7ff', accent: '#4338ca', soft: '#c7d2fe' },
  gaming: { bg: '#ffedd5', accent: '#ea580c', soft: '#fed7aa' },
  payments: { bg: '#f0fdf4', accent: '#0f766e', soft: '#bbf7d0' },
  ai: { bg: '#f3e8ff', accent: '#7e22ce', soft: '#e9d5ff' },
};

export default function TopicIllustration({
  variant = 'internet',
  caption = '',
  compact = false,
}) {
  const palette = PALETTES[variant] || PALETTES.internet;
  const height = compact ? 110 : 150;

  return (
    <figure
      style={{
        margin: 0,
        background: palette.bg,
        borderRadius: 16,
        padding: compact ? 10 : 16,
        border: `1.5px solid ${palette.soft}`,
        textAlign: 'center',
      }}
    >
      <svg
        viewBox="0 0 280 120"
        width="100%"
        height={height}
        role="img"
        aria-label={caption || `${variant} educational illustration`}
        style={{ maxWidth: 280, margin: '0 auto', display: 'block' }}
      >
        <rect x="8" y="8" width="264" height="104" rx="18" fill="#ffffff" stroke={palette.soft} strokeWidth="2" />

        {variant === 'smartphone' && (
          <>
            <rect x="112" y="18" width="56" height="84" rx="10" fill={palette.accent} />
            <rect x="118" y="26" width="44" height="64" rx="4" fill="#f8fafc" />
            <circle cx="140" cy="96" r="3" fill="#ffffff" />
            <rect x="124" y="34" width="14" height="14" rx="4" fill="#38bdf8" />
            <rect x="142" y="34" width="14" height="14" rx="4" fill="#10b981" />
            <rect x="124" y="54" width="32" height="8" rx="4" fill="#cbd5e1" />
            <rect x="124" y="68" width="24" height="8" rx="4" fill="#cbd5e1" />
            <circle cx="66" cy="60" r="18" fill={palette.soft} />
            <path d="M58 60 L64 66 L76 54" stroke={palette.accent} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="214" cy="60" r="18" fill="#fef3c7" />
            <rect x="206" y="54" width="16" height="12" rx="3" fill="#f59e0b" />
          </>
        )}

        {variant === 'internet' && (
          <>
            <circle cx="140" cy="60" r="34" fill={palette.bg} stroke={palette.accent} strokeWidth="3" />
            <ellipse cx="140" cy="60" rx="16" ry="34" fill="none" stroke={palette.accent} strokeWidth="2" />
            <line x1="106" y1="60" x2="174" y2="60" stroke={palette.accent} strokeWidth="2" />
            <circle cx="58" cy="40" r="12" fill={palette.soft} />
            <circle cx="222" cy="40" r="12" fill={palette.soft} />
            <circle cx="58" cy="84" r="12" fill="#fef9c3" />
            <circle cx="222" cy="84" r="12" fill="#fef9c3" />
            <line x1="70" y1="44" x2="108" y2="54" stroke={palette.accent} strokeWidth="2" strokeDasharray="4 3" />
            <line x1="210" y1="44" x2="172" y2="54" stroke={palette.accent} strokeWidth="2" strokeDasharray="4 3" />
            <line x1="70" y1="80" x2="108" y2="68" stroke="#eab308" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="210" y1="80" x2="172" y2="68" stroke="#eab308" strokeWidth="2" strokeDasharray="4 3" />
          </>
        )}

        {variant === 'communication' && (
          <>
            <rect x="64" y="30" width="96" height="60" rx="10" fill={palette.bg} stroke={palette.accent} strokeWidth="2.5" />
            <path d="M66 34 L112 64 L158 34" fill="none" stroke={palette.accent} strokeWidth="2.5" />
            <rect x="176" y="42" width="46" height="36" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="190" cy="60" r="3" fill="#0284c7" />
            <circle cx="199" cy="60" r="3" fill="#0284c7" />
            <circle cx="208" cy="60" r="3" fill="#0284c7" />
          </>
        )}

        {variant === 'safety' && (
          <>
            <path d="M140 20 L182 36 V62 C182 84 162 98 140 104 C118 98 98 84 98 62 V36 Z" fill={palette.bg} stroke={palette.accent} strokeWidth="3" />
            <rect x="128" y="54" width="24" height="20" rx="4" fill={palette.accent} />
            <path d="M133 54 V47 A7 7 0 0 1 147 47 V54" fill="none" stroke={palette.accent} strokeWidth="3" />
            <circle cx="140" cy="64" r="2.5" fill="#ffffff" />
          </>
        )}

        {variant === 'social' && (
          <>
            <circle cx="95" cy="54" r="20" fill={palette.soft} stroke={palette.accent} strokeWidth="2.5" />
            <circle cx="185" cy="54" r="20" fill={palette.soft} stroke={palette.accent} strokeWidth="2.5" />
            <circle cx="140" cy="76" r="18" fill="#fef9c3" stroke="#ca8a04" strokeWidth="2.5" />
            <line x1="115" y1="54" x2="165" y2="54" stroke={palette.accent} strokeWidth="2" />
            <line x1="108" y1="68" x2="126" y2="74" stroke={palette.accent} strokeWidth="2" />
            <line x1="172" y1="68" x2="154" y2="74" stroke={palette.accent} strokeWidth="2" />
          </>
        )}

        {variant === 'gaming' && (
          <>
            <rect x="84" y="38" width="112" height="48" rx="22" fill={palette.bg} stroke={palette.accent} strokeWidth="3" />
            <line x1="110" y1="54" x2="110" y2="70" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
            <line x1="102" y1="62" x2="118" y2="62" stroke={palette.accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="164" cy="56" r="4.5" fill="#0284c7" />
            <circle cx="176" cy="64" r="4.5" fill="#16a34a" />
            <circle cx="164" cy="70" r="4.5" fill="#eab308" />
          </>
        )}

        {variant === 'payments' && (
          <>
            <rect x="64" y="28" width="64" height="64" rx="8" fill="#ffffff" stroke={palette.accent} strokeWidth="2.5" />
            <rect x="74" y="38" width="18" height="18" fill={palette.accent} />
            <rect x="100" y="38" width="18" height="18" fill={palette.accent} />
            <rect x="74" y="64" width="18" height="18" fill={palette.accent} />
            <rect x="102" y="66" width="14" height="14" fill="#10b981" />
            <path d="M142 60 H188" stroke={palette.accent} strokeWidth="3" strokeDasharray="5 4" />
            <circle cx="206" cy="60" r="22" fill={palette.soft} stroke={palette.accent} strokeWidth="2.5" />
            <text x="206" y="66" textAnchor="middle" fontSize="20" fontWeight="800" fill={palette.accent}>₹</text>
          </>
        )}

        {variant === 'ai' && (
          <>
            <rect x="108" y="26" width="64" height="54" rx="14" fill={palette.bg} stroke={palette.accent} strokeWidth="3" />
            <circle cx="128" cy="48" r="5" fill={palette.accent} />
            <circle cx="152" cy="48" r="5" fill={palette.accent} />
            <path d="M126 64 Q140 72 154 64" fill="none" stroke={palette.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="140" y1="26" x2="140" y2="16" stroke={palette.accent} strokeWidth="3" />
            <circle cx="140" cy="14" r="4" fill="#facc15" />
            <rect x="116" y="84" width="48" height="16" rx="8" fill={palette.soft} />
          </>
        )}
      </svg>
      {caption && (
        <figcaption style={{ marginTop: 8, fontSize: '0.84rem', fontWeight: 700, color: '#334155' }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
