import { useEffect, useMemo, useState } from "react";

const ink = "#3a2a2a";
const solid = {
  stroke: ink,
  strokeWidth: 3,
  strokeLinejoin: "round",
  strokeLinecap: "round",
};
const line = { ...solid, fill: "none" };
const mouth = { ...line, strokeWidth: 2.5 };

const blush = (c, op = 0.55, rx = 8) => (
  <>
    <ellipse cx="-36" cy="11" rx={rx} ry="5" fill={c} opacity={op} />
    <ellipse cx="36" cy="11" rx={rx} ry="5" fill={c} opacity={op} />
  </>
);

function Cat({ spec, className, style }) {
  const {
    fur,
    inner,
    earL = fur,
    earR = fur,
    outline = ink,
    whisker = "#7a6a6a",
    under,
    face,
  } = spec;
  const edge = { ...solid, stroke: outline };
  return (
    <svg viewBox="-68 -60 136 110" className={className} style={style} aria-hidden>
      <clipPath id="cat-head">
        <ellipse rx="56" ry="46" />
      </clipPath>
      <path {...edge} fill={earL} d="M-50,-14 L-46,-58 L-14,-38 Z" />
      <path {...edge} fill={earR} d="M50,-14 L46,-58 L14,-38 Z" />
      <path fill={inner} d="M-42,-24 L-40,-46 L-24,-36 Z M42,-24 L40,-46 L24,-36 Z" />
      <ellipse {...edge} rx="56" ry="46" fill={fur} />
      {under}
      <ellipse {...edge} rx="56" ry="46" fill="none" />
      {face}
      <path {...edge} strokeWidth={2} fill="#f08a9b" d="M-5,7 L5,7 L0,13 Z" />
      <path
        d="M-40,8 L-64,3 M-40,15 L-64,17 M40,8 L64,3 M40,15 L64,17"
        fill="none"
        stroke={whisker}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

const stripes = "M-10,-42 L-8,-30 M0,-44 L0,-29 M10,-42 L8,-30";
const wMouth = "M0,13 L0,18 M-10,18 Q-5,24 0,18 Q5,24 10,18";

const cats = [
  {
    // tabby ceria
    fur: "#f4a259",
    inner: "#f9c6c0",
    under: <path {...line} stroke="#c8702a" d={stripes} />,
    face: (
      <>
        <path {...line} d="M-28,-2 Q-20,-14 -12,-2 M12,-2 Q20,-14 28,-2" />
        {blush("#f27a7a")}
        <path {...solid} strokeWidth={2} fill="#c94f5b" d="M-9,16 Q0,34 9,16 Z" />
      </>
    ),
  },
  {
    // abu mata besar
    fur: "#b8bec9",
    inner: "#f3c4cf",
    under: (
      <>
        <path {...line} stroke="#8d94a3" d="M-8,-42 L-6,-32 M8,-42 L6,-32" />
        <ellipse cy="15" rx="20" ry="13" fill="#e8ebf0" />
      </>
    ),
    face: (
      <>
        <ellipse cx="-21" cy="-4" rx="11" ry="13" fill="#2b2b3a" />
        <ellipse cx="21" cy="-4" rx="11" ry="13" fill="#2b2b3a" />
        <circle cx="-24" cy="-9" r="4" fill="#fff" />
        <circle cx="-17" cy="0" r="2" fill="#fff" />
        <circle cx="18" cy="-9" r="4" fill="#fff" />
        <circle cx="25" cy="0" r="2" fill="#fff" />
        {blush("#f08a9b", 0.6, 7)}
        <path {...mouth} d={wMouth} />
      </>
    ),
  },
  {
    // hitam mata kuning
    fur: "#3a3a48",
    inner: "#8a5a7a",
    outline: "#1a1a22",
    whisker: "#d8d0d0",
    face: (
      <>
        <ellipse cx="-21" cy="-4" rx="11" ry="12" fill="#ffd43b" />
        <ellipse cx="21" cy="-4" rx="11" ry="12" fill="#ffd43b" />
        <ellipse cx="-21" cy="-4" rx="3.5" ry="9" fill="#15151c" />
        <ellipse cx="21" cy="-4" rx="3.5" ry="9" fill="#15151c" />
        <circle cx="-25" cy="-9" r="2.6" fill="#fff" />
        <circle cx="17" cy="-9" r="2.6" fill="#fff" />
        {blush("#c86a8a", 0.45, 7)}
        <path {...mouth} stroke="#e8dede" d={wMouth} />
      </>
    ),
  },
  {
    // putih melet
    fur: "#fdf8f4",
    inner: "#f8c8d0",
    face: (
      <>
        <path {...line} d="M-30,-10 L-14,-3 L-30,4 M30,-10 L14,-3 L30,4" />
        {blush("#f59db0", 0.7, 10)}
        <ellipse {...solid} strokeWidth={2} cy="26" rx="5.5" ry="6.5" fill="#f58ca0" />
        <path {...mouth} d="M-10,17 Q-5,23 0,18 Q5,23 10,17" />
      </>
    ),
  },
  {
    // calico kedip
    fur: "#fffaf3",
    inner: "#f9c6c0",
    earL: "#f2a65a",
    earR: "#3a3a42",
    under: (
      <g clipPath="url(#cat-head)">
        <ellipse cx="-32" cy="-26" rx="28" ry="24" fill="#f2a65a" />
        <ellipse cx="36" cy="-24" rx="24" ry="22" fill="#3a3a42" />
      </g>
    ),
    face: (
      <>
        <ellipse cx="-19" cy="-3" rx="6.5" ry="8.5" fill="#2b2b3a" />
        <circle cx="-21" cy="-6" r="2.2" fill="#fff" />
        <path {...line} d="M12,0 Q19,-10 26,0" />
        {blush("#f59db0", 0.6)}
        <path {...mouth} d={wMouth} />
      </>
    ),
  },
  {
    // siam mata biru
    fur: "#f6e7cf",
    inner: "#d9a5a0",
    earL: "#7a5a48",
    earR: "#7a5a48",
    under: (
      <g clipPath="url(#cat-head)">
        <ellipse cy="18" rx="28" ry="27" fill="#b08968" />
      </g>
    ),
    face: (
      <>
        <ellipse {...solid} strokeWidth={2} cx="-21" cy="-6" rx="10" ry="11" fill="#7fd1ff" />
        <ellipse {...solid} strokeWidth={2} cx="21" cy="-6" rx="10" ry="11" fill="#7fd1ff" />
        <circle cx="-21" cy="-5" r="5.5" fill="#1c2430" />
        <circle cx="21" cy="-5" r="5.5" fill="#1c2430" />
        <circle cx="-23" cy="-8" r="2.2" fill="#fff" />
        <circle cx="19" cy="-8" r="2.2" fill="#fff" />
        <path {...mouth} d="M0,13 L0,19 M-9,19 Q-4,25 0,19 Q4,25 9,19" />
      </>
    ),
  },
  {
    // ngantuk ingusan
    fur: "#e8c9a0",
    inner: "#f3c4b8",
    under: <path {...line} stroke="#c9a070" d={stripes} />,
    face: (
      <>
        <path {...line} d="M-28,-4 Q-20,4 -12,-4 M12,-4 Q20,4 28,-4" />
        {blush("#f08a9b", 0.45)}
        <path {...mouth} d="M-9,19 Q-4,22 0,18" />
        <circle
          cx="11"
          cy="15"
          r="9"
          fill="#bfe6ff"
          opacity=".8"
          stroke="#7ab8e0"
          strokeWidth="2"
        />
        <circle cx="8" cy="12" r="2.2" fill="#fff" />
      </>
    ),
  },
  {
    // kucing swag
    fur: "#b98a5e",
    inner: "#f3c4b8",
    under: (
      <>
        <path {...line} stroke="#8a5f3a" d={stripes} />
        <ellipse cy="17" rx="19" ry="12" fill="#e0b88a" />
      </>
    ),
    face: (
      <>
        <rect {...solid} x="-37" y="-14" width="31" height="21" rx="8" fill="#2b2b35" />
        <rect {...solid} x="6" y="-14" width="31" height="21" rx="8" fill="#2b2b35" />
        <path {...line} d="M-6,-6 L6,-6 M-37,-6 L-52,-10 M37,-6 L52,-10" />
        <path
          {...line}
          stroke="#fff"
          strokeWidth={2}
          opacity={0.75}
          d="M-31,-8 L-26,-11 M12,-8 L17,-11"
        />
        <path {...mouth} d="M0,13 L0,17 M-10,20 Q2,27 12,17" />
      </>
    ),
  },
];

// ukuran kucing (px) per breakpoint: HP / tablet / desktop
const sizeFor = (w) => (w < 640 ? 48 : w < 1024 ? 80 : 96);
// jarak antar kucing = ukuran * SPACING. Makin kecil makin rame
const SPACING = 1.25;

function useViewport() {
  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return vp;
}

function buildSlots(w, h) {
  const step = sizeFor(w) * SPACING;
  const across = Math.max(2, Math.floor(w / step));
  const down = Math.max(2, Math.floor(h / step));
  const counts = { top: across, bottom: across, left: down, right: down };

  return Object.entries(counts).flatMap(([side, n]) =>
    Array.from({ length: n }, (_, i) => ({ side, at: ((i + 0.5) / n) * 100 })),
  );
}

// rotasi dibuat supaya "atas" lokal selalu mengarah ke tengah layar
const place = {
  top: (p) => ({ left: `${p}%`, top: 0, rotate: "180deg" }),
  right: (p) => ({ left: "100%", top: `${p}%`, rotate: "-90deg" }),
  bottom: (p) => ({ left: `${p}%`, top: "100%", rotate: "0deg" }),
  left: (p) => ({ left: 0, top: `${p}%`, rotate: "90deg" }),
};

export default function CatFrame() {
  const { w, h } = useViewport();
  const slots = useMemo(() => buildSlots(w, h), [w, h]);
  const size = sizeFor(w);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
      {slots.map(({ side, at }, i) => (
        <div key={`${side}-${at}`} className="absolute size-0" style={place[side](at)}>
          <Cat
            spec={cats[i % cats.length]}
            style={{ width: size }}
            className="pointer-events-auto absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 transition-transform duration-300 ease-out hover:translate-y-[10%]"
          />
        </div>
      ))}
    </div>
  );
}
