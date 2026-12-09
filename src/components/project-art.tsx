import type { CSSProperties } from "react";

const serif: CSSProperties = { fontFamily: "var(--font-serif)" };
const sans: CSSProperties = { fontFamily: "var(--font-sans)" };

/** 01 — AUREL · luxury skincare identity */
export function ArtAurel() {
  return (
    <svg viewBox="0 0 800 1000" className="h-full w-full" role="img" aria-label="AUREL skincare packaging concept">
      <defs>
        <linearGradient id="au-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F0E8" />
          <stop offset="1" stopColor="#E8B99B" />
        </linearGradient>
        <linearGradient id="au-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9a27c" />
          <stop offset="0.35" stopColor="#f3d9bd" />
          <stop offset="1" stopColor="#b98a63" />
        </linearGradient>
        <linearGradient id="au-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8c7350" />
          <stop offset="0.5" stopColor="#e6cfa3" />
          <stop offset="1" stopColor="#a98a5c" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#au-bg)" />
      <circle cx="560" cy="330" r="250" fill="#F4F0E8" opacity="0.55" />
      <circle cx="560" cy="330" r="170" fill="none" stroke="#C5A77B" strokeWidth="1.5" />
      {/* box */}
      <rect x="120" y="360" width="250" height="480" fill="#38251F" />
      <rect x="140" y="380" width="210" height="440" fill="none" stroke="url(#au-gold)" strokeWidth="1.5" />
      <text x="245" y="560" textAnchor="middle" fontSize="42" letterSpacing="9" fill="#E6CFA3" style={serif}>AUREL</text>
      <line x1="215" y1="590" x2="275" y2="590" stroke="#C5A77B" />
      <text x="245" y="630" textAnchor="middle" fontSize="13" letterSpacing="5" fill="#C5A77B" style={sans}>LUMINOUS SERUM</text>
      {/* dropper bottle */}
      <rect x="440" y="470" width="190" height="370" rx="26" fill="url(#au-glass)" />
      <rect x="455" y="560" width="160" height="210" rx="6" fill="#F4F0E8" opacity="0.9" />
      <text x="535" y="640" textAnchor="middle" fontSize="34" letterSpacing="9" fill="#38251F" style={serif}>AUREL</text>
      <text x="535" y="672" textAnchor="middle" fontSize="10" letterSpacing="4" fill="#99958D" style={sans}>30 ML · 1.0 FL OZ</text>
      <rect x="490" y="400" width="90" height="72" rx="8" fill="url(#au-gold)" />
      <rect x="520" y="290" width="30" height="112" rx="14" fill="#38251F" />
      <ellipse cx="535" cy="290" rx="34" ry="20" fill="#38251F" />
      <ellipse cx="535" cy="925" rx="190" ry="14" fill="#38251F" opacity="0.18" />
      <text x="60" y="110" fontSize="15" letterSpacing="6" fill="#38251F" style={sans}>SKIN · LIGHT · RITUAL</text>
    </svg>
  );
}

/** 02 — FORME · architecture & interior platform UI */
export function ArtForme() {
  return (
    <svg viewBox="0 0 800 1000" className="h-full w-full" role="img" aria-label="FORME architecture platform UI concept">
      <rect width="800" height="1000" fill="#1c1917" />
      <rect x="0" y="0" width="800" height="1000" fill="#99958D" opacity="0.08" />
      <g transform="translate(70 150)">
        <rect width="660" height="520" rx="14" fill="#111" stroke="#3a3531" />
        <rect width="660" height="40" rx="14" fill="#201c1a" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={24 + i * 20} cy="20" r="5" fill={["#E8B99B", "#C5A77B", "#99958D"][i]} />
        ))}
        <text x="40" y="92" fontSize="17" letterSpacing="7" fill="#F4F0E8" style={sans}>FORME</text>
        {["Spaces", "Studios", "Journal"].map((t, i) => (
          <text key={t} x={400 + i * 80} y="92" fontSize="11" letterSpacing="2" fill="#99958D" style={sans}>{t.toUpperCase()}</text>
        ))}
        <text x="40" y="190" fontSize="64" fill="#F4F0E8" style={serif}>Spaces,</text>
        <text x="40" y="252" fontSize="64" fontStyle="italic" fill="#C5A77B" style={serif}>composed.</text>
        <rect x="40" y="288" width="130" height="38" rx="19" fill="#C5A77B" />
        <text x="105" y="312" textAnchor="middle" fontSize="11" letterSpacing="2" fill="#080808" style={sans}>EXPLORE</text>
        {/* arch imagery */}
        <rect x="350" y="130" width="270" height="360" rx="4" fill="#38251F" />
        <path d="M400 490 V330 a60 60 0 0 1 120 0 V490Z" fill="#E8B99B" />
        <path d="M430 490 V340 a30 30 0 0 1 60 0 V490Z" fill="#1c1917" />
        <rect x="540" y="250" width="50" height="240" fill="#C5A77B" opacity="0.7" />
        <circle cx="570" cy="190" r="22" fill="#F4F0E8" opacity="0.85" />
        {/* cards */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${40 + i * 200} 380)`}>
            <rect width="180" height="110" rx="6" fill="#201c1a" stroke="#3a3531" />
            <rect x="12" y="12" width="156" height="56" rx="3" fill={["#38251F", "#99958D", "#E8B99B"][i]} opacity="0.85" />
            <rect x="12" y="80" width="80" height="6" fill="#F4F0E8" opacity="0.7" />
            <rect x="12" y="92" width="54" height="5" fill="#99958D" />
          </g>
        ))}
      </g>
      {/* phone */}
      <g transform="translate(520 560) rotate(6)">
        <rect width="190" height="380" rx="30" fill="#080808" stroke="#C5A77B" strokeWidth="1.5" />
        <rect x="14" y="14" width="162" height="352" rx="22" fill="#F4F0E8" />
        <rect x="26" y="40" width="138" height="150" rx="10" fill="#38251F" />
        <path d="M60 190 V120 a35 35 0 0 1 70 0 V190Z" fill="#E8B99B" />
        <rect x="26" y="206" width="90" height="8" fill="#080808" />
        <rect x="26" y="224" width="120" height="6" fill="#99958D" />
        <rect x="26" y="300" width="138" height="38" rx="19" fill="#080808" />
      </g>
      <text x="70" y="86" fontSize="14" letterSpacing="6" fill="#C5A77B" style={sans}>UI / UX · WEB + MOBILE</text>
    </svg>
  );
}

/** 03 — MONO · lifestyle campaign */
export function ArtMono() {
  return (
    <svg viewBox="0 0 800 1000" className="h-full w-full" role="img" aria-label="MONO lifestyle campaign concept">
      <rect width="800" height="1000" fill="#99958D" />
      <rect x="0" y="560" width="800" height="440" fill="#E4DED2" />
      <circle cx="400" cy="470" r="270" fill="#080808" />
      <circle cx="400" cy="470" r="270" fill="none" stroke="#F4F0E8" strokeWidth="1" transform="scale(1.0)" opacity="0.3" />
      <text x="400" y="525" textAnchor="middle" fontSize="230" fontWeight="500" fill="#F4F0E8" letterSpacing="-6" style={serif}>MONO</text>
      <text x="400" y="590" textAnchor="middle" fontSize="16" letterSpacing="14" fill="#C5A77B" style={sans}>LIVE · QUIETLY</text>
      {/* stacked posters */}
      <g transform="translate(70 640) rotate(-6)">
        <rect width="190" height="270" fill="#F4F0E8" />
        <circle cx="95" cy="100" r="52" fill="#080808" />
        <rect x="20" y="200" width="100" height="8" fill="#080808" />
        <rect x="20" y="218" width="70" height="6" fill="#99958D" />
      </g>
      <g transform="translate(560 650) rotate(5)">
        <rect width="190" height="270" fill="#E8B99B" />
        <rect x="30" y="40" width="130" height="130" fill="#38251F" />
        <circle cx="95" cy="105" r="36" fill="#E8B99B" />
        <rect x="30" y="200" width="100" height="8" fill="#38251F" />
      </g>
      <g transform="translate(300 690)">
        <rect width="200" height="230" fill="#080808" />
        <text x="100" y="125" textAnchor="middle" fontSize="60" fontStyle="italic" fill="#C5A77B" style={serif}>mono</text>
        <text x="100" y="160" textAnchor="middle" fontSize="9" letterSpacing="5" fill="#99958D" style={sans}>SS / 26</text>
      </g>
      <text x="56" y="92" fontSize="14" letterSpacing="6" fill="#080808" style={sans}>CAMPAIGN · 2026</text>
    </svg>
  );
}

/** 04 — NOIR · fragrance packaging */
export function ArtNoir() {
  return (
    <svg viewBox="0 0 800 1000" className="h-full w-full" role="img" aria-label="NOIR fragrance packaging concept">
      <defs>
        <radialGradient id="no-bg" cx="0.5" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#38251F" />
          <stop offset="1" stopColor="#080808" />
        </radialGradient>
        <linearGradient id="no-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8c7350" />
          <stop offset="0.5" stopColor="#f0dcb0" />
          <stop offset="1" stopColor="#a98a5c" />
        </linearGradient>
        <linearGradient id="no-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d0b0a" />
          <stop offset="0.3" stopColor="#3b2b24" />
          <stop offset="0.55" stopColor="#120e0c" />
          <stop offset="1" stopColor="#050403" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#no-bg)" />
      {/* box */}
      <g transform="translate(110 300)">
        <rect width="270" height="560" fill="#0b0908" stroke="url(#no-gold)" strokeWidth="2" />
        <rect x="16" y="16" width="238" height="528" fill="none" stroke="url(#no-gold)" strokeWidth="0.8" />
        <text x="135" y="270" textAnchor="middle" fontSize="84" letterSpacing="10" fill="url(#no-gold)" style={serif}>NOIR</text>
        <line x1="95" y1="300" x2="175" y2="300" stroke="#C5A77B" />
        <text x="135" y="338" textAnchor="middle" fontSize="12" letterSpacing="6" fill="#C5A77B" style={sans}>EAU DE PARFUM</text>
        <text x="135" y="510" textAnchor="middle" fontSize="10" letterSpacing="4" fill="#99958D" style={sans}>50 ML · 1.7 FL OZ</text>
      </g>
      {/* bottle */}
      <g transform="translate(470 250)">
        <rect x="60" y="0" width="90" height="120" rx="6" fill="url(#no-gold)" />
        <rect x="90" y="120" width="30" height="40" fill="#C5A77B" />
        <rect x="0" y="160" width="210" height="440" rx="20" fill="url(#no-glass)" stroke="#C5A77B" strokeWidth="1" />
        <rect x="30" y="300" width="150" height="150" fill="#0b0908" stroke="#C5A77B" strokeWidth="0.8" />
        <text x="105" y="385" textAnchor="middle" fontSize="40" letterSpacing="7" fill="url(#no-gold)" style={serif}>NOIR</text>
        <rect x="14" y="176" width="10" height="400" rx="5" fill="#F4F0E8" opacity="0.12" />
      </g>
      <ellipse cx="575" cy="870" rx="150" ry="14" fill="#000" opacity="0.5" />
      <text x="56" y="92" fontSize="14" letterSpacing="6" fill="#C5A77B" style={sans}>IDENTITY · PACKAGING</text>
    </svg>
  );
}
