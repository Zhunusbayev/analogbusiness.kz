import type { ReactNode } from "react";
import type { IllustrationId } from "../data/types";

type Props = {
  id: IllustrationId;
  label: string;
};

function Frame({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  const dot = `${id}-dots`;
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={label}>
      <defs>
        <pattern id={dot} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1.1" cy="1.1" r="0.85" fill="#1A1918" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="#F4EFE6" />
      {children}
      <rect x="16" y="16" width="608" height="368" fill="none" stroke="#1A1918" strokeWidth="1.4" />
      <rect x="22" y="22" width="596" height="356" fill="none" stroke="#1A1918" strokeWidth="0.45" />
      <defs>
        <pattern id={`${dot}-unused`} width="1" height="1" />
      </defs>
    </svg>
  );
}

function scenes(id: IllustrationId, dot: string): ReactNode {
  switch (id) {
    case "ledger":
      return (
        <>
          <path d="M118 78h150l18 244H100z" fill={`url(#${dot})`} opacity="0.28" />
          <path d="M150 70h250v268H150z" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.6" />
          <path d="M168 70v268" stroke="#8B1E24" strokeWidth="1.4" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => (
            <line key={row} x1="184" x2="378" y1={108 + row * 26} y2={108 + row * 26} stroke="#665F58" strokeWidth="0.7" />
          ))}
          <path d="M196 132h120M196 158h86M196 236h140" stroke="#1A1918" strokeWidth="1.3" />
          <text x="196" y="214" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="18">
            12 000 000
          </text>
          <path d="M430 96h92v150H430z" fill="none" stroke="#1A1918" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M448 128h58M448 148h40M448 168h52" stroke="#665F58" strokeWidth="1" />
          <circle cx="476" cy="214" r="16" fill="none" stroke="#8B1E24" strokeWidth="1.4" />
          <path d="M468 214h16M476 206v16" stroke="#8B1E24" strokeWidth="1.2" />
        </>
      );
    case "bus":
      return (
        <>
          <rect x="70" y="150" width="470" height="120" rx="18" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.8" />
          <path d="M118 150v-28h250v28" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.6" />
          <rect x="150" y="168" width="64" height="46" fill={`url(#${dot})`} opacity="0.45" stroke="#1A1918" />
          <rect x="230" y="168" width="64" height="46" fill="#FAF7F2" stroke="#1A1918" />
          <rect x="310" y="168" width="64" height="46" fill="#FAF7F2" stroke="#1A1918" />
          <rect x="430" y="168" width="78" height="58" fill="#FAF7F2" stroke="#1A1918" />
          <circle cx="168" cy="286" r="22" fill="#F4EFE6" stroke="#1A1918" strokeWidth="1.6" />
          <circle cx="470" cy="286" r="22" fill="#F4EFE6" stroke="#1A1918" strokeWidth="1.6" />
          <path d="M214 214h150" stroke="#8B1E24" strokeWidth="1.4" strokeDasharray="5 4" />
          <path d="M360 206l14 8-14 8" fill="none" stroke="#8B1E24" strokeWidth="1.4" />
          <rect x="248" y="196" width="36" height="22" fill="#FAF7F2" stroke="#8B1E24" />
          <text x="255" y="212" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="12">
            ₸
          </text>
          <text x="148" y="140" fill="#1A1918" fontFamily="IBM Plex Mono, monospace" fontSize="16">
            95
          </text>
        </>
      );
    case "stamp":
      return (
        <>
          <g transform="rotate(-14 320 200)">
            <circle cx="320" cy="190" r="112" fill="none" stroke="#8B1E24" strokeWidth="3" />
            <circle cx="320" cy="190" r="98" fill="none" stroke="#8B1E24" strokeWidth="1.2" />
            <circle cx="320" cy="190" r="78" fill={`url(#${dot})`} opacity="0.18" />
            <text x="320" y="186" textAnchor="middle" fill="#8B1E24" fontFamily="Playfair Display, Georgia, serif" fontSize="28">
              ВЕРНО
            </text>
            <text x="320" y="214" textAnchor="middle" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="13">
              МОКРАЯ ПЕЧАТЬ
            </text>
          </g>
          {[
            [180, 300],
            [210, 318],
            [430, 96],
            [452, 112],
            [470, 90],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" fill="#8B1E24" opacity="0.55" />
          ))}
        </>
      );
    case "container":
      return (
        <>
          <path d="M86 250h250l40-46H126z" fill={`url(#${dot})`} opacity="0.35" stroke="#1A1918" strokeWidth="1.5" />
          <path d="M126 96h250v108H126z" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.6" />
          <path d="M376 96l40 46v108l-40-46z" fill="#E7DFD2" stroke="#1A1918" strokeWidth="1.4" />
          <path d="M126 150h250M126 204" stroke="#665F58" strokeWidth="0.8" />
          <text x="168" y="186" fill="#1A1918" fontFamily="IBM Plex Mono, monospace" fontSize="22">
            №214
          </text>
          <path d="M430 250v-70h28v70zM478 250V150h28v100zM526 250V188h28v62z" fill="#FAF7F2" stroke="#1A1918" />
          <path d="M430 250h124" stroke="#1A1918" />
          <path d="M492 118l18-22 18 22" fill="none" stroke="#8B1E24" strokeWidth="1.6" />
          <path d="M510 98v46" stroke="#8B1E24" strokeWidth="1.4" />
          <text x="430" y="276" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="12">
            I
          </text>
          <text x="482" y="276" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="12">
            II
          </text>
          <text x="528" y="276" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="12">
            III
          </text>
        </>
      );
    case "tea":
      return (
        <>
          <path d="M90 286h460" stroke="#1A1918" strokeWidth="1.4" />
          <ellipse cx="230" cy="250" rx="62" ry="16" fill="none" stroke="#1A1918" strokeWidth="1.4" />
          <path d="M176 250c6 36 110 36 116 0" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.5" />
          <ellipse cx="400" cy="246" rx="54" ry="14" fill="none" stroke="#1A1918" strokeWidth="1.4" />
          <path d="M352 246c5 32 96 32 102 0" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.5" />
          <path d="M230 188c-8-28 8-46 0-70M248 196c-4-24 10-40 2-62" fill="none" stroke="#665F58" strokeWidth="1" />
          <rect x="456" y="150" width="78" height="100" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.4" />
          <path d="M456 174h78" stroke="#8B1E24" strokeWidth="1.3" />
          <path d="M474 198h44M474 216h32M474 234h40" stroke="#665F58" strokeWidth="0.9" />
        </>
      );
    case "fax":
      return (
        <>
          <rect x="150" y="168" width="280" height="120" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.7" />
          <rect x="172" y="188" width="150" height="28" fill={`url(#${dot})`} opacity="0.35" stroke="#1A1918" />
          <circle cx="368" cy="202" r="10" fill="none" stroke="#8B1E24" strokeWidth="1.4" />
          <rect x="210" y="92" width="160" height="78" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.3" />
          <path d="M228 118h124M228 136h90M228 154h110" stroke="#665F58" strokeWidth="0.9" />
          <text x="228" y="112" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="13">
            ВХ-1842
          </text>
          <path d="M430 210c40 10 70 48 60 90" fill="none" stroke="#1A1918" strokeWidth="1.3" />
          <rect x="476" y="286" width="70" height="28" rx="10" fill="#FAF7F2" stroke="#1A1918" />
          <text x="176" y="260" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="13">
            90 мин
          </text>
        </>
      );
    case "afternoon":
      return (
        <>
          <circle cx="250" cy="196" r="92" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.7" />
          <circle cx="250" cy="196" r="4" fill="#8B1E24" />
          <path d="M250 196V132" stroke="#1A1918" strokeWidth="1.5" />
          <path d="M250 196l46 28" stroke="#8B1E24" strokeWidth="1.6" />
          {[0, 30, 60, 90, 120, 150].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <line
                key={angle}
                x1={250 + Math.sin(rad) * 78}
                y1={196 - Math.cos(rad) * 78}
                x2={250 + Math.sin(rad) * 88}
                y2={196 - Math.cos(rad) * 88}
                stroke="#1A1918"
                strokeWidth="1.2"
              />
            );
          })}
          <path d="M400 250c20-50 78-58 108-20 18 22 10 58-16 74h-86c-22-14-24-36-6-54z" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.4" />
          <path d="M430 168c8 24-6 36-2 52" fill="none" stroke="#665F58" />
          <text x="392" y="132" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="14">
            после обеда
          </text>
        </>
      );
    case "printer":
      return (
        <>
          <path d="M390 70h36v230h-36z" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.3" />
          {Array.from({ length: 12 }).map((_, index) => (
            <circle key={index} cx="398" cy={88 + index * 16} r="2" fill="#1A1918" />
          ))}
          <rect x="150" y="168" width="230" height="96" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.7" />
          <rect x="170" y="186" width="120" height="22" fill={`url(#${dot})`} opacity="0.4" stroke="#1A1918" />
          <path d="M250 120h90v48h-90z" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.2" />
          <path d="M268 140h54M268 154h36" stroke="#665F58" strokeWidth="0.8" />
          <path d="M400 150c16-8 28-6 36 6M412 138c18-6 34 0 40 12M424 126c16-4 30 4 34 16" fill="none" stroke="#8B1E24" strokeWidth="1.2" />
          <text x="164" y="300" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="13">
            слышно
          </text>
        </>
      );
    case "queue":
      return (
        <>
          <rect x="96" y="78" width="110" height="168" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.6" />
          <text x="151" y="140" textAnchor="middle" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="28">
            А047
          </text>
          <text x="151" y="176" textAnchor="middle" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="14">
            47 мин
          </text>
          {[0, 1, 2, 3].map((index) => (
            <g key={index} transform={`translate(${250 + index * 78} 210)`}>
              <rect x="0" y="0" width="58" height="10" fill="#1A1918" />
              <rect x="8" y="10" width="42" height="46" fill="#FAF7F2" stroke="#1A1918" />
              <rect x="18" y="56" width="8" height="28" fill="#1A1918" />
              <rect x="34" y="56" width="8" height="28" fill="#1A1918" />
            </g>
          ))}
          <rect x="250" y="92" width="250" height="70" fill="none" stroke="#1A1918" strokeWidth="1.3" />
          <text x="276" y="134" fill="#1A1918" fontFamily="IBM Plex Mono, monospace" fontSize="18">
            ОКНО 3
          </text>
        </>
      );
    case "coffee":
      return (
        <>
          <path d="M168 250h150l-16 28H184z" fill="none" stroke="#1A1918" strokeWidth="1.4" />
          <path d="M184 160h120l14 90H170z" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.7" />
          <path d="M304 186c28 0 36 18 36 32s-10 32-36 32" fill="none" stroke="#1A1918" strokeWidth="1.5" />
          <path d="M210 140c6-22 2-34 8-48" fill="none" stroke="#665F58" />
          <rect x="400" y="150" width="150" height="110" fill="#FAF7F2" stroke="#1A1918" strokeWidth="1.3" />
          <path d="M418 230c20-8 28-36 48-40 22-4 30 20 52 6" fill="none" stroke="#665F58" strokeWidth="1.2" />
          <path d="M418 214h110" stroke="#8B1E24" strokeWidth="1.5" />
          <text x="418" y="188" fill="#8B1E24" fontFamily="IBM Plex Mono, monospace" fontSize="16">
            2 400 ₸
          </text>
          <text x="418" y="246" fill="#665F58" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            час консультанта
          </text>
        </>
      );
    default:
      return null;
  }
}

export function Illustration({ id, label }: Props) {
  return (
    <div className="illustration">
      <Frame id={id} label={label}>
        {scenes(id, `${id}-dots`)}
      </Frame>
    </div>
  );
}
