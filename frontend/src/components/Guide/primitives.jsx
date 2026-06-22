// Shared content primitives for guide pages. Designed to match the GitHub-dark
// aesthetic the rest of the app uses (see Settings, TemplateSummary, CreateConfig).

import { imageUrl } from './images';

// ───────── headings ─────────

export function H1({ children, id }) {
  return (
    <h1 id={id} className="text-[28px] font-semibold text-[#e6edf3] tracking-tight leading-[1.2] mt-1 mb-4">
      {children}
    </h1>
  );
}

export function H2({ children, id }) {
  return (
    <h2 id={id} className="text-[19px] font-semibold text-[#e6edf3] tracking-tight leading-[1.3] mt-11 mb-3 scroll-mt-24">
      {children}
    </h2>
  );
}

export function H3({ children, id }) {
  return (
    <h3 id={id} className="text-[16px] font-semibold text-[#e6edf3] tracking-tight leading-[1.35] mt-7 mb-2 scroll-mt-24">
      {children}
    </h3>
  );
}

// ───────── text ─────────

export function Lead({ children }) {
  return (
    <p className="text-[16px] text-[#c9d1d9] leading-[1.65] mt-2 mb-6">
      {children}
    </p>
  );
}

export function P({ children }) {
  return (
    <p className="text-[15px] text-[#c9d1d9] leading-[1.7] my-3">
      {children}
    </p>
  );
}

export function UL({ children }) {
  return (
    <ul className="list-disc pl-5 my-3 space-y-1.5 text-[15px] text-[#c9d1d9] leading-[1.65] marker:text-[#6e7681]">
      {children}
    </ul>
  );
}

export function OL({ children }) {
  return (
    <ol className="list-decimal pl-5 my-3 space-y-1.5 text-[15px] text-[#c9d1d9] leading-[1.65] marker:text-[#8b949e]">
      {children}
    </ol>
  );
}

export function LI({ children }) {
  return <li className="pl-0.5">{children}</li>;
}

// Inline link.
export function A({ children, href, onClick }) {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="text-[#58a6ff] underline underline-offset-2 decoration-[#58a6ff]/60 hover:decoration-[#58a6ff] inline align-baseline"
      >
        {children}
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="text-[#58a6ff] underline underline-offset-2 decoration-[#58a6ff]/60 hover:decoration-[#58a6ff]">
      {children}
    </a>
  );
}

// Inline term — italic, inherits parent color. No quotes — add them at the
// text level when they help.
export function Code({ children }) {
  return <em>{children}</em>;
}

// ───────── callouts ─────────

const NOTE_VARIANTS = {
  default:  { bg: '#161b22',              border: '#30363d',              accent: '#8b949e' },
  info:     { bg: 'rgba(0,91,209,0.08)',  border: 'rgba(0,91,209,0.35)',  accent: '#58a6ff' },
  warning:  { bg: 'rgba(137,89,6,0.12)',  border: 'rgba(137,89,6,0.4)',   accent: '#d29922' },
  caution:  { bg: 'rgba(137,89,6,0.12)',  border: 'rgba(137,89,6,0.4)',   accent: '#d29922' },
  critical: { bg: 'rgba(195,19,40,0.08)', border: 'rgba(195,19,40,0.4)',  accent: '#f85149' },
  success:  { bg: 'rgba(47,111,55,0.12)', border: 'rgba(47,111,55,0.4)',  accent: '#3fb950' },
  upsell:   { bg: 'rgba(119,48,232,0.08)', border: 'rgba(119,48,232,0.4)', accent: '#bc8cff' },
};

const NOTE_ICONS = {
  info:     'M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z',
  warning:  'M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  caution:  'M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  critical: 'M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z',
  success:  'M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16Zm3.78-9.72-4.25 4.25a.75.75 0 0 1-1.06 0L4.22 8.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L7 8.94l3.72-3.72a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z',
  upsell:   'M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z',
};

export function Note({ children, title, tone = 'default' }) {
  const v = NOTE_VARIANTS[tone] || NOTE_VARIANTS.default;
  const iconPath = NOTE_ICONS[tone];
  return (
    <div
      className="my-4 rounded-[6px] border px-4 py-3 flex gap-3"
      style={{ backgroundColor: v.bg, borderColor: v.border }}
    >
      {iconPath && (
        <svg
          className="w-4 h-4 shrink-0 mt-[2px]"
          viewBox="0 0 16 16"
          fill="currentColor"
          style={{ color: v.accent }}
        >
          <path d={iconPath} />
        </svg>
      )}
      <div className="flex-1 min-w-0">
        {title && (
          <div className="text-[14.5px] font-semibold text-[#e6edf3] mb-0.5 leading-[1.5]">
            {title}
          </div>
        )}
        <div className="text-[14.5px] leading-[1.65] text-[#c9d1d9]">
          {children}
        </div>
      </div>
    </div>
  );
}

// ───────── Note v2 ─────────
// Deeper, more saturated palette. Single-colour text + icon (no separate title
// colour), matching the AgentScope-style banner the design lead requested.

const NOTE_V2_VARIANTS = {
  info:    { bg: '#101d3b', border: '#1f398a', accent: '#93c5fd' },
  success: { bg: '#0a2e1c', border: '#166534', accent: '#86efac' },
  warning: { bg: '#2b0a1f', border: '#9f1239', accent: '#fda4af' },
  error:   { bg: '#2b0a0a', border: '#991b1b', accent: '#fca5a5' },
};

const NOTE_V2_ICONS = {
  info: {
    viewBox: '0 0 14 14',
    mode: 'fill',
    d: 'M7 1.3C10.14 1.3 12.7 3.86 12.7 7C12.7 10.14 10.14 12.7 7 12.7C5.48908 12.6974 4.0408 12.096 2.97241 11.0276C1.90403 9.9592 1.30264 8.51092 1.3 7C1.3 3.86 3.86 1.3 7 1.3ZM7 0C3.14 0 0 3.14 0 7C0 10.86 3.14 14 7 14C10.86 14 14 10.86 14 7C14 3.14 10.86 0 7 0ZM8 3H6V8H8V3ZM8 9H6V11H8V9Z',
  },
  success: {
    viewBox: '0 0 14 14',
    mode: 'fill',
    d: 'M7 1.3C10.14 1.3 12.7 3.86 12.7 7C12.7 10.14 10.14 12.7 7 12.7C5.48908 12.6974 4.0408 12.096 2.97241 11.0276C1.90403 9.9592 1.30264 8.51092 1.3 7C1.3 3.86 3.86 1.3 7 1.3ZM7 0C3.14 0 0 3.14 0 7C0 10.86 3.14 14 7 14C10.86 14 14 10.86 14 7C14 3.14 10.86 0 7 0ZM6.2 10.05L3.2 7.05L4.1 6.15L6.2 8.25L9.9 4.55L10.8 5.45L6.2 10.05Z',
  },
  // Heroicons-style exclamation triangle (outline).
  warning: {
    viewBox: '0 0 24 24',
    mode: 'stroke',
    d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
  },
  error: {
    viewBox: '0 0 14 14',
    mode: 'fill',
    d: 'M7 1.3C10.14 1.3 12.7 3.86 12.7 7C12.7 10.14 10.14 12.7 7 12.7C5.48908 12.6974 4.0408 12.096 2.97241 11.0276C1.90403 9.9592 1.30264 8.51092 1.3 7C1.3 3.86 3.86 1.3 7 1.3ZM7 0C3.14 0 0 3.14 0 7C0 10.86 3.14 14 7 14C10.86 14 14 10.86 14 7C14 3.14 10.86 0 7 0ZM5.7 4.3L4.3 5.7L5.6 7L4.3 8.3L5.7 9.7L7 8.4L8.3 9.7L9.7 8.3L8.4 7L9.7 5.7L8.3 4.3L7 5.6L5.7 4.3Z',
  },
};

export function NoteV2({ children, title, tone = 'info' }) {
  const v = NOTE_V2_VARIANTS[tone] || NOTE_V2_VARIANTS.info;
  const icon = NOTE_V2_ICONS[tone];
  const stroked = icon?.mode === 'stroke';
  return (
    <div
      className="my-4 rounded-[8px] border px-4 py-3 flex gap-3"
      style={{ backgroundColor: v.bg, borderColor: v.border, color: v.accent }}
    >
      {icon && (
        <svg
          className="shrink-0 mt-[5px]"
          width={stroked ? 16 : 14}
          height={stroked ? 16 : 14}
          viewBox={icon.viewBox}
          fill={stroked ? 'none' : 'currentColor'}
          stroke={stroked ? 'currentColor' : undefined}
          strokeWidth={stroked ? 2 : undefined}
          strokeLinecap={stroked ? 'round' : undefined}
          strokeLinejoin={stroked ? 'round' : undefined}
          fillRule={stroked ? undefined : 'evenodd'}
          clipRule={stroked ? undefined : 'evenodd'}
          aria-label={tone}
        >
          <path d={icon.d} />
        </svg>
      )}
      <div className="flex-1 min-w-0 text-[14.5px] leading-[1.65]">
        {title && <div className="font-semibold mb-0.5 leading-[1.5]">{title}</div>}
        <div>{children}</div>
      </div>
    </div>
  );
}

// ───────── tables / lists ─────────

export function Steps({ children }) {
  return (
    <div className="my-5 rounded-[6px] border border-[#30363d] overflow-hidden bg-[#0d1117]">
      {children}
    </div>
  );
}
export function Step({ n, title, children }) {
  return (
    <div className="flex gap-3 px-4 py-3 border-b border-[#21262d] last:border-b-0">
      <div className="w-5 h-5 rounded-full bg-[#161b22] border border-[#30363d] text-[#8b949e] text-[12px] font-semibold flex items-center justify-center shrink-0 mt-[1px]">
        {n}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[15px] font-semibold text-[#e6edf3] mb-0.5">{title}</div>
        <div className="text-[14.5px] text-[#c9d1d9] leading-[1.65]">{children}</div>
      </div>
    </div>
  );
}

export function Scenarios({ children }) {
  return <div className="my-5 grid gap-2">{children}</div>;
}
export function Scenario({ when, then }) {
  return (
    <div className="rounded-[6px] border border-[#30363d] overflow-hidden bg-[#0d1117]">
      <div className="px-4 py-2 bg-[#161b22] border-b border-[#30363d] text-[12px] uppercase tracking-[0.08em] text-[#8b949e] font-semibold">
        When {when}
      </div>
      <div className="px-4 py-3 text-[14.5px] text-[#c9d1d9] leading-[1.65]">{then}</div>
    </div>
  );
}

const KV_COLORS = {
  rowBg:     '#0a0b0e',
  valueBg:   '#14161c',
  headerBg:  '#1d2027',
  border:    '#dbdce0',
  rowBorder: '#3a3f48',
  text:      '#e5e7eb',
  highlight: '#3192e9',
};

export function KVList({ children }) {
  return (
    <div
      className="my-4 overflow-hidden"
      style={{
        border: `1px solid ${KV_COLORS.border}`,
        borderRadius: 12,
        backgroundColor: KV_COLORS.rowBg,
      }}
    >
      <table
        className="w-full [&_tr:last-child_td]:border-b-0"
        style={{ borderCollapse: 'separate', borderSpacing: 0, tableLayout: 'fixed' }}
      >
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function KVHeader({ label, children }) {
  return (
    <tr>
      <td
        style={{
          padding: '14px 20px',
          width: '34%',
          verticalAlign: 'top',
          color: KV_COLORS.text,
          fontSize: '14.5px',
          fontWeight: 600,
          backgroundColor: KV_COLORS.headerBg,
          borderBottom: `1px solid ${KV_COLORS.rowBorder}`,
        }}
      >
        {label}
      </td>
      <td
        style={{
          padding: '14px 20px',
          verticalAlign: 'top',
          color: KV_COLORS.text,
          fontSize: '14.5px',
          fontWeight: 600,
          lineHeight: 1.65,
          backgroundColor: KV_COLORS.headerBg,
          borderBottom: `1px solid ${KV_COLORS.rowBorder}`,
        }}
      >
        {children}
      </td>
    </tr>
  );
}

export function KV({ label, children }) {
  return (
    <tr>
      <td
        style={{
          padding: '14px 20px',
          width: '34%',
          verticalAlign: 'top',
          color: KV_COLORS.text,
          fontSize: '14.5px',
          fontWeight: 500,
          backgroundColor: KV_COLORS.rowBg,
          borderBottom: `1px solid ${KV_COLORS.rowBorder}`,
        }}
      >
        {label}
      </td>
      <td
        style={{
          padding: '14px 20px',
          verticalAlign: 'top',
          color: KV_COLORS.text,
          fontSize: '14.5px',
          lineHeight: 1.65,
          backgroundColor: KV_COLORS.valueBg,
          borderBottom: `1px solid ${KV_COLORS.rowBorder}`,
        }}
      >
        {children}
      </td>
    </tr>
  );
}

export function Hi({ children }) {
  return <span style={{ color: KV_COLORS.highlight }}>{children}</span>;
}

// ───────── screenshot ─────────

export function Screenshot({ name, caption, aspect = '16/9' }) {
  const src = name ? imageUrl(name) : null;

  if (src) {
    return (
      <figure className="my-5">
        <img
          src={src}
          alt={caption || name || 'screenshot'}
          className="w-full rounded-[6px] border border-[#30363d] block"
        />
        {caption && (
          <figcaption className="text-[13px] text-[#8b949e] mt-2 text-center leading-snug">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="my-5">
      <div
        className="w-full rounded-[6px] border border-dashed border-[#30363d] bg-[#0d1117] flex flex-col items-center justify-center gap-1.5 px-6 py-8 text-center"
        style={{ aspectRatio: aspect }}
      >
        <div className="text-[11px] uppercase tracking-[0.1em] text-[#6e7681]">
          Screenshot placeholder
        </div>
        <div className="text-[13.5px] text-[#8b949e] max-w-[480px] leading-snug">
          {caption}
        </div>
        {name && (
          <div className="text-[11px] text-[#484f58] font-mono mt-0.5">
            {name}.png
          </div>
        )}
      </div>
    </figure>
  );
}
