import React from 'react';

/**
 * Seamless Subtle Batik Kawung Background Watermark Overlay (for Dark & Light Sections)
 */
export function BatikPatternBackdrop({ light = false, className = '' }) {
  const stroke = light ? '#f0dcc0' : '#7b5b47';
  const id = light ? 'batik-kawung-light' : 'batik-kawung-dark';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        light ? 'opacity-[0.11]' : 'opacity-[0.09]'
      } ${className}`}
    >
      <svg className="h-full w-full">
        <defs>
          <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
            <g transform="translate(36 36)" fill="none" stroke={stroke} strokeWidth="0.9">
              {[45, 135, 225, 315].map((a) => (
                <ellipse key={a} cx="0" cy="-16" rx="9" ry="15" transform={`rotate(${a})`} />
              ))}
              <circle cx="0" cy="0" r="3.5" fill={stroke} fillOpacity="0.45" />
              <circle cx="36" cy="0" r="2.2" fill={stroke} fillOpacity="0.35" />
              <circle cx="-36" cy="0" r="2.2" fill={stroke} fillOpacity="0.35" />
              <circle cx="0" cy="36" r="2.2" fill={stroke} fillOpacity="0.35" />
              <circle cx="0" cy="-36" r="2.2" fill={stroke} fillOpacity="0.35" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/**
 * Ornate Javanese Gold Ukir / Filigree Corner Frame (4 corners of cards & sections)
 */
export function JavaneseCornerOrnament({
  position = 'top-left',
  light = true,
  className = '',
}) {
  const stroke = light ? '#e5c89b' : '#8d6b52';
  const accent = light ? '#f7e6c9' : '#6c4d3a';
  const flip = {
    'top-left': 'top-2.5 left-2.5',
    'top-right': 'top-2.5 right-2.5 scale-x-[-1]',
    'bottom-left': 'bottom-2.5 left-2.5 scale-y-[-1]',
    'bottom-right': 'bottom-2.5 right-2.5 scale-[-1]',
  }[position];

  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      className={`pointer-events-none absolute h-16 w-16 sm:h-20 sm:w-20 opacity-85 ${flip} ${className}`}
    >
      {/* Double corner border lines */}
      <path d="M6 88 V14 Q6 6 14 6 H88" fill="none" stroke={stroke} strokeWidth="1.3" />
      <path d="M13 76 V18 Q13 13 18 13 H76" fill="none" stroke={stroke} strokeWidth="0.7" opacity="0.7" />
      {/* Javanese Ukir / Lung-lungan Leaf Scroll */}
      <path
        d="M14 14 C28 14, 34 26, 22 32 C16 35, 16 24, 24 22 C36 18, 48 12, 62 12"
        fill="none"
        stroke={accent}
        strokeWidth="1.2"
      />
      <path
        d="M14 14 C14 28, 26 34, 32 22 C35 16, 24 16, 22 24 C18 36, 12 48, 12 62"
        fill="none"
        stroke={accent}
        strokeWidth="1.2"
      />
      {/* Corner Diamond & Floral Petal */}
      <path
        d="M14 14 L26 19 L21 21 L19 26 Z"
        fill={stroke}
        fillOpacity="0.65"
      />
      <circle cx="34" cy="14" r="2" fill={stroke} />
      <circle cx="14" cy="34" r="2" fill={stroke} />
      <circle cx="46" cy="12" r="1.4" fill={stroke} opacity="0.8" />
      <circle cx="12" cy="46" r="1.4" fill={stroke} opacity="0.8" />
    </svg>
  );
}

/**
 * 4-Corner Javanese Frame Helper
 */
export function SectionCornerFrames({ light = true, className = '' }) {
  return (
    <>
      <JavaneseCornerOrnament position="top-left" light={light} className={className} />
      <JavaneseCornerOrnament position="top-right" light={light} className={className} />
      <JavaneseCornerOrnament position="bottom-left" light={light} className={className} />
      <JavaneseCornerOrnament position="bottom-right" light={light} className={className} />
    </>
  );
}

/**
 * Vertical Batik Leaf Trim for Section Sides
 */
export function BatikSideBorder({ side = 'left', light = false, className = '' }) {
  const stroke = light ? '#e5c89b' : '#5e4335';
  const fill = light ? '#cfae80' : '#856756';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 bottom-0 w-4 sm:w-5 overflow-hidden opacity-45 ${
        side === 'left' ? 'left-0' : 'right-0 scale-x-[-1]'
      } ${className}`}
    >
      <svg viewBox="0 0 24 800" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <pattern id={`side-batik-${side}-${light ? 'l' : 'd'}`} width="24" height="56" patternUnits="userSpaceOnUse">
            <path d="M5 0 C12 14, 12 42, 5 56" fill="none" stroke={stroke} strokeWidth="1" />
            <ellipse cx="13" cy="14" rx="5.5" ry="2.8" transform="rotate(-28 13 14)" fill={fill} fillOpacity="0.65" stroke={stroke} strokeWidth="0.7" />
            <ellipse cx="13" cy="42" rx="5.5" ry="2.8" transform="rotate(28 13 42)" fill={fill} fillOpacity="0.65" stroke={stroke} strokeWidth="0.7" />
            <circle cx="7" cy="28" r="1.5" fill={stroke} />
          </pattern>
        </defs>
        <rect width="24" height="800" fill={`url(#side-batik-${side}-${light ? 'l' : 'd'})`} />
      </svg>
    </div>
  );
}

/**
 * Delicate Royal Gunungan Crest Crown (crowns section headings!)
 */
export function GununganCrest({ light = true, className = '' }) {
  const stroke = light ? '#e8cda2' : '#735340';
  const fill = light ? '#d8b683' : '#9c7860';
  return (
    <div aria-hidden="true" className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 140 68" className="h-12 w-28 sm:h-14 sm:w-32">
        {/* Horizontal filigree wings */}
        <path d="M8 52 Q36 52 52 44 M132 52 Q104 52 88 44" fill="none" stroke={stroke} strokeWidth="1" opacity="0.8" />
        <path d="M24 58 Q46 58 56 50 M116 58 Q94 58 84 50" fill="none" stroke={stroke} strokeWidth="0.8" opacity="0.6" />
        {/* Gunungan Silhouette */}
        <path
          d="M70 6 C78 19, 89 32, 91 46 C92 54, 84 58, 70 58 C56 58, 48 54, 49 46 C51 32, 62 19, 70 6 Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="1.2"
        />
        {/* Inner Tree of Life Filigree */}
        <path d="M70 15 V52" stroke={stroke} strokeWidth="1" />
        <path d="M70 26 C63 29, 60 35, 65 39 M70 26 C77 29, 80 35, 75 39" fill="none" stroke={stroke} strokeWidth="0.9" />
        <path d="M70 36 C60 40, 56 46, 62 50 M70 36 C80 40, 84 46, 78 50" fill="none" stroke={stroke} strokeWidth="0.9" />
        <circle cx="70" cy="12" r="2.2" fill={stroke} />
        <circle cx="42" cy="52" r="1.8" fill={stroke} />
        <circle cx="98" cy="52" r="1.8" fill={stroke} />
      </svg>
    </div>
  );
}

/**
 * Glowing White Geometric Batik Kawung Motif (frames 00:02 - 00:15)
 */
export function KawungMotif({ className = 'w-10 h-10', variant = 'glow', style }) {
  const isGlow = variant === 'glow';
  const fill = isGlow ? '#fffdf9' : '#c6a278';
  const stroke = isGlow ? '#f5eadb' : '#6b4738';

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className} style={style}>
      <g transform="translate(32 32)">
        {[0, 90, 180, 270].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 -5 C7 -10, 11 -20, 0 -28 C-11 -20, -7 -10, 0 -5 Z"
              fill={fill}
              fillOpacity={isGlow ? 0.78 : 0.45}
              stroke={stroke}
              strokeWidth="1"
            />
            <circle cx="0" cy="-18" r="2.2" fill={isGlow ? '#a7bcc0' : '#4a2f29'} fillOpacity="0.6" />
          </g>
        ))}
        {[45, 135, 225, 315].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <ellipse
              cx="0"
              cy="-14"
              rx="4.2"
              ry="8.5"
              fill={fill}
              fillOpacity={isGlow ? 0.55 : 0.32}
              stroke={stroke}
              strokeWidth="0.9"
            />
          </g>
        ))}
        <circle cx="0" cy="0" r="4" fill={fill} stroke={stroke} strokeWidth="1.1" />
      </g>
    </svg>
  );
}

/**
 * Delicate Vintage Filigree Divider
 */
export function FiligreeDivider({ light = true, className = '' }) {
  const stroke = light ? '#ead4b0' : '#7a5846';
  return (
    <div aria-hidden="true" className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 320 44" className="w-60 sm:w-72 h-9">
        <line x1="8" y1="22" x2="110" y2="22" stroke={stroke} strokeWidth="0.9" opacity="0.7" />
        <line x1="210" y1="22" x2="312" y2="22" stroke={stroke} strokeWidth="0.9" opacity="0.7" />
        <path d="M110 22 C124 10, 142 10, 152 22 C142 34, 124 34, 110 22 Z" fill="none" stroke={stroke} strokeWidth="1.1" />
        <path d="M210 22 C196 10, 178 10, 168 22 C178 34, 196 34, 210 22 Z" fill="none" stroke={stroke} strokeWidth="1.1" />
        <path d="M160 6 C167 14, 167 30, 160 38 C153 30, 153 14, 160 6 Z" fill={stroke} fillOpacity="0.28" stroke={stroke} strokeWidth="1.1" />
        <path d="M128 13 C138 4, 152 6, 160 14 C168 6, 182 4, 192 13" fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.8" />
        <path d="M128 31 C138 40, 152 38, 160 30 C168 38, 182 40, 192 31" fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.8" />
        <circle cx="160" cy="22" r="2.8" fill={stroke} />
        <circle cx="102" cy="22" r="1.8" fill={stroke} opacity="0.75" />
        <circle cx="218" cy="22" r="1.8" fill={stroke} opacity="0.75" />
      </svg>
    </div>
  );
}

/**
 * Dense Painterly Sepia Tree Cluster SVG helper (for parting forest curtains)
 */
function TreeCanopyCluster({ cx, cy, r, tone = 'mid' }) {
  const tones = {
    dark: ['#62473b', '#7b5d4e', '#997b6a'],
    mid: ['#7c5f50', '#9a7c6b', '#bca18f'],
    light: ['#947766', '#b59987', '#d8c3b3'],
  };
  const [c1, c2, c3] = tones[tone] || tones.mid;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={c1} />
      <circle cx={cx - r * 0.45} cy={cy + r * 0.12} r={r * 0.72} fill={c2} />
      <circle cx={cx + r * 0.48} cy={cy + r * 0.08} r={r * 0.68} fill={c2} />
      <circle cx={cx - r * 0.16} cy={cy - r * 0.36} r={r * 0.62} fill={c3} opacity="0.92" />
      <circle cx={cx + r * 0.24} cy={cy - r * 0.25} r={r * 0.46} fill={c3} opacity="0.78" />
    </g>
  );
}

/**
 * Multi-Layer Parting Sepia Forest Canopy Curtain (Frames 00:00 -> 00:02)
 */
export function ForestCanopyCurtains({ mode = 'cover' }) {
  const isParting = mode === 'parting';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-40">
      <div
        className={`absolute inset-y-[-6%] left-[-8%] w-[72%] ${
          isParting ? 'animate-tree-part-left' : 'animate-canopy-breath'
        }`}
      >
        <svg viewBox="0 0 340 820" preserveAspectRatio="xMinYMid slice" className="h-full w-full drop-shadow-[8px_0_24px_rgba(38,24,18,0.45)]">
          <path d="M-10 820 Q50 560 110 380 Q150 250 220 140" fill="none" stroke="#53392d" strokeWidth="18" strokeLinecap="round" />
          <path d="M60 520 Q135 450 205 430" fill="none" stroke="#5d4134" strokeWidth="10" strokeLinecap="round" />
          <path d="M90 360 Q170 290 250 280" fill="none" stroke="#624639" strokeWidth="9" strokeLinecap="round" />
          <TreeCanopyCluster cx={60} cy={120} r={96} tone="dark" />
          <TreeCanopyCluster cx={175} cy={145} r={84} tone="mid" />
          <TreeCanopyCluster cx={115} cy={260} r={92} tone="light" />
          <TreeCanopyCluster cx={225} cy={290} r={76} tone="mid" />
          <TreeCanopyCluster cx={65} cy={410} r={104} tone="dark" />
          <TreeCanopyCluster cx={180} cy={455} r={86} tone="light" />
          <TreeCanopyCluster cx={85} cy={600} r={112} tone="mid" />
          <TreeCanopyCluster cx={195} cy={655} r={90} tone="dark" />
          <TreeCanopyCluster cx={70} cy={760} r={110} tone="light" />
        </svg>
      </div>

      <div
        className={`absolute inset-y-[-6%] right-[-8%] w-[72%] ${
          isParting ? 'animate-tree-part-right' : 'animate-canopy-breath'
        }`}
        style={!isParting ? { animationDelay: '1.2s' } : undefined}
      >
        <svg viewBox="0 0 340 820" preserveAspectRatio="xMaxYMid slice" className="h-full w-full scale-x-[-1] drop-shadow-[-8px_0_24px_rgba(38,24,18,0.45)]">
          <path d="M-10 820 Q55 570 118 390 Q158 245 230 135" fill="none" stroke="#53392d" strokeWidth="18" strokeLinecap="round" />
          <path d="M62 505 Q138 438 212 420" fill="none" stroke="#5d4134" strokeWidth="10" strokeLinecap="round" />
          <path d="M92 345 Q176 276 254 265" fill="none" stroke="#624639" strokeWidth="9" strokeLinecap="round" />
          <TreeCanopyCluster cx={68} cy={110} r={100} tone="mid" />
          <TreeCanopyCluster cx={185} cy={155} r={86} tone="light" />
          <TreeCanopyCluster cx={112} cy={275} r={96} tone="dark" />
          <TreeCanopyCluster cx={220} cy={315} r={74} tone="light" />
          <TreeCanopyCluster cx={72} cy={435} r={106} tone="mid" />
          <TreeCanopyCluster cx={188} cy={475} r={84} tone="dark" />
          <TreeCanopyCluster cx={82} cy={615} r={114} tone="light" />
          <TreeCanopyCluster cx={196} cy={670} r={88} tone="mid" />
          <TreeCanopyCluster cx={75} cy={765} r={108} tone="dark" />
        </svg>
      </div>

      {isParting && (
        <div className="animate-tree-part-bottom absolute inset-x-[-10%] bottom-[-8%] h-[42%]">
          <svg viewBox="0 0 460 320" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
            <TreeCanopyCluster cx={85} cy={220} r={98} tone="dark" />
            <TreeCanopyCluster cx={225} cy={235} r={110} tone="mid" />
            <TreeCanopyCluster cx={375} cy={220} r={98} tone="dark" />
            <TreeCanopyCluster cx={155} cy={275} r={92} tone="light" />
            <TreeCanopyCluster cx={310} cy={275} r={92} tone="light" />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * Royal Javanese Tiered Ceremonial Umbrellas (Payung Agung / Tedung)
 */
function PayungAgung({ side = 'left' }) {
  const isRight = side === 'right';
  return (
    <svg
      viewBox="0 0 130 260"
      aria-hidden="true"
      className={`h-full w-full drop-shadow-[0_8px_14px_rgba(45,28,20,0.28)] ${
        isRight ? 'scale-x-[-1]' : ''
      }`}
    >
      <line x1="48" y1="36" x2="48" y2="260" stroke="#7d5e43" strokeWidth="3.2" />
      <line x1="78" y1="108" x2="78" y2="260" stroke="#8e6d50" strokeWidth="2.8" />
      <g>
        <path d="M48 18 L51 34 L45 34 Z" fill="#c99d4e" />
        <circle cx="48" cy="34" r="3" fill="#e6c47f" />
        <path d="M6 70 Q48 26 90 70 Z" fill="#f4ead6" stroke="#9e7f59" strokeWidth="1.2" />
        <path d="M48 34 L22 70 M48 34 L36 70 M48 34 L60 70 M48 34 L74 70" stroke="#cbb592" strokeWidth="0.9" />
        <path d="M6 70 Q16 77 26 70 Q37 77 48 70 Q59 77 70 70 Q80 77 90 70 L90 78 Q48 84 6 78 Z" fill="#d9b46e" stroke="#9c783f" strokeWidth="0.9" />
        {[10, 26, 48, 70, 86].map((tx) => (
          <g key={tx}>
            <line x1={tx} y1="78" x2={tx} y2="90" stroke="#c89e52" strokeWidth="1.1" />
            <circle cx={tx} cy="91" r="1.8" fill="#dfb96e" />
          </g>
        ))}
      </g>
      <g transform="translate(18 68)">
        <path d="M60 22 L63 36 L57 36 Z" fill="#c99d4e" />
        <path d="M16 74 Q60 32 104 74 Z" fill="#f8f0df" stroke="#9e7f59" strokeWidth="1.2" />
        <path d="M60 38 L34 74 M60 38 L48 74 M60 38 L72 74 M60 38 L86 74" stroke="#cbb592" strokeWidth="0.9" />
        <path d="M16 74 Q27 81 38 74 Q49 81 60 74 Q71 81 82 74 Q93 81 104 74 L104 82 Q60 88 16 82 Z" fill="#d7b068" stroke="#9c783f" strokeWidth="0.9" />
        {[20, 38, 60, 82, 100].map((tx) => (
          <g key={tx}>
            <line x1={tx} y1="82" x2={tx} y2="93" stroke="#c89e52" strokeWidth="1.1" />
            <circle cx={tx} cy="94" r="1.8" fill="#dfb96e" />
          </g>
        ))}
      </g>
      <g transform="translate(-8 134)">
        <path d="M12 62 Q52 24 92 62 Z" fill="#f2e6cf" stroke="#9e7f59" strokeWidth="1.1" />
        <path d="M12 62 Q32 70 52 62 Q72 70 92 62 L92 69 Q52 75 12 69 Z" fill="#cfa65c" />
      </g>
    </svg>
  );
}

export function PayungAgungPair({ animate = true }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-14 z-25 flex justify-between overflow-hidden">
      <div className={`${animate ? 'animate-payung-left' : ''} -ml-3 w-28 sm:w-32 h-56 sm:h-64`}>
        <div className="animate-payung-sway h-full w-full">
          <PayungAgung side="left" />
        </div>
      </div>
      <div className={`${animate ? 'animate-payung-right' : ''} -mr-3 w-28 sm:w-32 h-56 sm:h-64`}>
        <div className="animate-payung-sway h-full w-full" style={{ animationDelay: '0.8s' }}>
          <PayungAgung side="right" />
        </div>
      </div>
    </div>
  );
}

/**
 * Fine-Art Botanical Anggrek Bulan (Moon Orchid) with Engraved Veins & Soft Shading
 */
function FineOrchid({ x, y, scale = 1, rotate = 0, tone = 'ivory' }) {
  const tones = {
    ivory: { wing: '#fffaf0', back: '#efe2cd', lip: '#d6993d', vein: '#bfa382', stroke: '#6c523c' },
    blush: { wing: '#ffe8ef', back: '#f0bfd0', lip: '#b9486d', vein: '#c47b93', stroke: '#6e3448' },
    lilac: { wing: '#f1e7ff', back: '#cfb6f0', lip: '#6c42a3', vein: '#8e6bbd', stroke: '#4a2b73' },
    gold: { wing: '#fff1cc', back: '#ebd08e', lip: '#9e631c', vein: '#b58435', stroke: '#664316' },
  };
  const t = tones[tone] || tones.ivory;

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Delicate back sepals */}
      <path d="M0 -2 C-9 -12, -8 -28, 0 -36 C8 -28, 9 -12, 0 -2 Z" fill={t.back} stroke={t.stroke} strokeWidth="0.9" />
      <path d="M-2 2 C-16 6, -28 18, -26 28 C-16 26, -6 16, -2 2 Z" fill={t.back} stroke={t.stroke} strokeWidth="0.9" />
      <path d="M2 2 C16 6, 28 18, 26 28 C16 26, 6 16, 2 2 Z" fill={t.back} stroke={t.stroke} strokeWidth="0.9" />
      {/* Sculpted orchid wing petals */}
      <path
        d="M-3 -2 C-18 -20, -40 -12, -33 6 C-28 19, -11 13, -3 3 Z"
        fill={t.wing}
        stroke={t.stroke}
        strokeWidth="1"
      />
      <path
        d="M3 -2 C18 -20, 40 -12, 33 6 C28 19, 11 13, 3 3 Z"
        fill={t.wing}
        stroke={t.stroke}
        strokeWidth="1"
      />
      {/* Fine engraved petal veins */}
      <path d="M-6 0 Q-18 -6 -28 -1 M-6 2 Q-18 4 -26 9" stroke={t.vein} strokeWidth="0.65" fill="none" opacity="0.75" />
      <path d="M6 0 Q18 -6 28 -1 M6 2 Q18 4 26 9" stroke={t.vein} strokeWidth="0.65" fill="none" opacity="0.75" />
      <path d="M0 -6 L0 -30 M-3 -9 L-5 -24 M3 -9 L5 -24" stroke={t.vein} strokeWidth="0.6" fill="none" opacity="0.65" />
      {/* Orchid Labellum (lip) */}
      <path
        d="M0 -4 C7 -4, 10 4, 4 13 C2 16, -2 16, -4 13 C-10 4, -7 -4, 0 -4 Z"
        fill={t.lip}
        stroke={t.stroke}
        strokeWidth="0.85"
      />
      <circle cx="0" cy="2" r="2.4" fill="#fffaf0" />
    </g>
  );
}

/**
 * Slender Botanical Foliage Sprig (Fine-art tapered eucalyptus & fern fronds)
 */
function FineBotanicalSprig({ x, y, rotate = 0, scale = 1, fill = '#8eb39a' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 Q-5 -42 2 -86" fill="none" stroke="#4f6d58" strokeWidth="1.2" />
      {[
        [-14, -18, -32],
        [14, -22, 32],
        [-12, -36, -28],
        [12, -40, 28],
        [-10, -54, -24],
        [10, -58, 24],
        [-7, -70, -20],
        [7, -74, 20],
      ].map(([lx, ly, rot], i) => (
        <path
          key={i}
          d={`M0 ${ly + 5} Q${lx * 0.7} ${ly - 4} ${lx * 1.4} ${ly - 2} Q${lx * 0.6} ${ly + 7} 0 ${ly + 5} Z`}
          fill={fill}
          fillOpacity="0.9"
          stroke="#46614e"
          strokeWidth="0.55"
          transform={`rotate(${rot * 0.15} 0 ${ly})`}
        />
      ))}
    </g>
  );
}

/**
 * Fine-Art Botanical Orchid & Jasmine Garland (Refined, High-Contrast, Non-Cartoony)
 */
export function PastelFloralGarden({ className = '', animateRise = false, flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${
        animateRise ? 'animate-garden-rise' : ''
      } ${flip ? 'scale-y-[-1]' : ''} ${className}`}
    >
      <div className="animate-floral-sway w-full drop-shadow-[0_-5px_12px_rgba(24,14,10,0.34)]">
        <svg viewBox="0 0 460 155" preserveAspectRatio="xMidYMax slice" className="block w-full h-auto">
          {/* Graceful Tapered Botanical Foliage Sprigs */}
          <FineBotanicalSprig x={28} y={158} rotate={-34} scale={1.25} fill="#88b094" />
          <FineBotanicalSprig x={84} y={158} rotate={-16} scale={1.1} fill="#a8cbb0" />
          <FineBotanicalSprig x={158} y={158} rotate={-12} scale={1.0} fill="#95ba9f" />
          <FineBotanicalSprig x={230} y={158} rotate={0} scale={0.95} fill="#a5c7ad" />
          <FineBotanicalSprig x={302} y={158} rotate={12} scale={1.0} fill="#95ba9f" />
          <FineBotanicalSprig x={376} y={158} rotate={16} scale={1.1} fill="#a8cbb0" />
          <FineBotanicalSprig x={432} y={158} rotate={34} scale={1.25} fill="#88b094" />

          {/* Golden-Bronze Fine Accents */}
          <FineBotanicalSprig x={122} y={158} rotate={-24} scale={0.92} fill="#dfc18d" />
          <FineBotanicalSprig x={338} y={158} rotate={24} scale={0.92} fill="#dfc18d" />

          {/* Sculpted Fine-Art Anggrek Bulan (Moon Orchids) */}
          <FineOrchid x={34} y={114} scale={0.92} rotate={-20} tone="ivory" />
          <FineOrchid x={426} y={114} scale={0.92} rotate={20} tone="ivory" />
          <FineOrchid x={96} y={120} scale={0.85} rotate={-10} tone="blush" />
          <FineOrchid x={364} y={120} scale={0.85} rotate={10} tone="blush" />
          <FineOrchid x={162} y={126} scale={0.82} rotate={8} tone="lilac" />
          <FineOrchid x={298} y={126} scale={0.82} rotate={-8} tone="lilac" />
          <FineOrchid x={230} y={116} scale={1.08} rotate={0} tone="ivory" />

          {/* Lower Foreground Orchids */}
          <FineOrchid x={64} y={144} scale={0.72} rotate={-14} tone="gold" />
          <FineOrchid x={132} y={146} scale={0.68} rotate={12} tone="ivory" />
          <FineOrchid x={196} y={145} scale={0.72} rotate={-10} tone="blush" />
          <FineOrchid x={264} y={145} scale={0.72} rotate={10} tone="blush" />
          <FineOrchid x={328} y={146} scale={0.68} rotate={-12} tone="ivory" />
          <FineOrchid x={396} y={144} scale={0.72} rotate={14} tone="gold" />

          {/* Delicate Jasmine Star Blossoms */}
          {[
            [56, 84],
            [126, 94],
            [188, 96],
            [272, 96],
            [334, 94],
            [404, 84],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx} ${cy})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx="0" cy="-4.2" rx="2.1" ry="4.4" transform={`rotate(${a})`} fill="#fffdf8" stroke="#998268" strokeWidth="0.45" />
              ))}
              <circle cx="0" cy="0" r="1.7" fill="#e6b049" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Warm Amber & Monarch Butterflies
 */
export function AmberButterflies({ className = '' }) {
  const butterflies = [
    { left: '20%', top: '76%', bx1: '44px', by1: '-72px', bx2: '18px', by2: '-155px', dur: '8.2s', delay: '1.2s', size: 28 },
    { left: '70%', top: '78%', bx1: '-42px', by1: '-68px', bx2: '-16px', by2: '-148px', dur: '8.8s', delay: '2.1s', size: 26 },
    { left: '48%', top: '72%', bx1: '36px', by1: '-84px', bx2: '-24px', by2: '-165px', dur: '9.4s', delay: '0.6s', size: 30 },
    { left: '34%', top: '48%', bx1: '28px', by1: '-54px', bx2: '52px', by2: '-110px', dur: '7.6s', delay: '3.0s', size: 22 },
    { left: '64%', top: '44%', bx1: '-30px', by1: '-52px', bx2: '-48px', by2: '-105px', dur: '8.5s', delay: '3.6s', size: 24 },
  ];

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden z-30 ${className}`}>
      {butterflies.map((b, idx) => (
        <div
          key={idx}
          className="animate-butterfly-flight absolute"
          style={{
            left: b.left,
            top: b.top,
            '--bx1': b.bx1,
            '--by1': b.by1,
            '--bx2': b.bx2,
            '--by2': b.by2,
            '--dur': b.dur,
            '--delay': b.delay,
          }}
        >
          <svg viewBox="0 0 48 40" style={{ width: `${b.size}px` }} className="animate-wing drop-shadow">
            <path d="M23 20 C15 5, 2 4, 4 16 C4 22, 13 24, 21 22 C13 24, 9 32, 16 35 C21 37, 23 29, 23 22 Z" fill="#cf823b" stroke="#5c2f15" strokeWidth="1" />
            <circle cx="12" cy="14" r="3" fill="#f7dca3" opacity="0.85" />
            <path d="M25 20 C33 5, 46 4, 44 16 C44 22, 35 24, 27 22 C35 24, 39 32, 32 35 C27 37, 25 29, 25 22 Z" fill="#df974c" stroke="#5c2f15" strokeWidth="1" />
            <circle cx="36" cy="14" r="3" fill="#f7dca3" opacity="0.85" />
            <ellipse cx="24" cy="22" rx="1.6" ry="8" fill="#3a1f10" />
          </svg>
        </div>
      ))}
    </div>
  );
}

/**
 * Enchanted Javanese Waterfall & Rumah Joglo Backdrop
 */
export function WaterfallJogloScene({ imageSrc = '', className = '' }) {
  const [imgOk, setImgOk] = React.useState(Boolean(imageSrc));

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#cfd9d8] ${className}`}>
      {imgOk && imageSrc ? (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          onError={() => setImgOk(false)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-b from-[#8bb2b7] via-[#e5d9c6] to-[#cfa972]" />
      )}

      {/* Living Animated Waterfall Shimmer Streaks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[14%] top-[46%] h-[16%] overflow-hidden opacity-70 mix-blend-screen"
      >
        {[
          { left: '8%', w: '16%', dur: '2.1s', delay: '0s' },
          { left: '38%', w: '20%', dur: '1.85s', delay: '0.35s' },
          { left: '72%', w: '18%', dur: '2.3s', delay: '0.75s' },
          { left: '44%', w: '10%', dur: '1.6s', delay: '1.1s' },
        ].map((stream, i) => (
          <div
            key={i}
            className="animate-waterfall absolute top-0 bottom-0 rounded-full bg-gradient-to-b from-transparent via-white/80 to-transparent blur-[2px]"
            style={{
              left: stream.left,
              width: stream.w,
              '--dur': stream.dur,
              '--delay': stream.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Royal Javanese Portrait Frame (Shows real photo if provided, or an elegant Golden Monogram Crest over Carved Gebyok!)
 */
export function PortraitWithFallback({
  src,
  alt,
  variant = 'couple',
  gebyokBackdrop = '/images/gebyok-arch.jpg',
  monogram,
  className = '',
  imgClassName = '',
}) {
  const [failed, setFailed] = React.useState(!src);

  if (!failed && src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName} ${className}`}
      />
    );
  }

  const label =
    monogram || (variant === 'couple' ? 'V & V' : variant === 'bride' ? 'V' : 'V');
  const subtitle =
    variant === 'couple'
      ? 'Viona & Vicky'
      : variant === 'bride'
      ? 'Viona Mayanda'
      : 'Vicky Reyvalino';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#2f1e18] ${className}`}
    >
      {/* Real Carved Teak Gebyok Wood Background */}
      {gebyokBackdrop && (
        <img
          src={gebyokBackdrop}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-top opacity-90"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#2b1a14]/35 via-[#2b1a14]/45 to-[#241510]/80"
      />

      {/* Ornate Golden Javanese Wreath & Monogram Crest */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
          <svg viewBox="0 0 160 160" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <circle cx="80" cy="80" r="70" fill="#2c1b15" fillOpacity="0.65" stroke="#e3c38f" strokeWidth="1.2" />
            <circle cx="80" cy="80" r="62" fill="none" stroke="#e3c38f" strokeWidth="0.7" strokeDasharray="4 4" opacity="0.8" />
            {/* Top Gunungan Crown */}
            <path d="M80 4 L88 18 L80 24 L72 18 Z" fill="#e6c690" />
            {/* Bottom Kawung Accent */}
            <circle cx="80" cy="148" r="3.2" fill="#e6c690" />
            <circle cx="68" cy="146" r="1.8" fill="#e6c690" opacity="0.75" />
            <circle cx="92" cy="146" r="1.8" fill="#e6c690" opacity="0.75" />
          </svg>
          <span
            className="relative text-4xl sm:text-5xl text-[#fbf0dc] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {label}
          </span>
        </div>

        <p className="mt-3 font-serif text-xs sm:text-sm tracking-[0.22em] uppercase text-[#efd9b8]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
