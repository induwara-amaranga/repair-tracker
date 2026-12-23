// Landing page illustrations, one per marketing angle (docs/Repair-Tracker-ICP-and-Marketing-Angles.pdf).
import type { ReactNode } from "react";

export type HeroArtName = "save" | "part" | "maintenance" | "costs" | "everything" | "diagnose";

const c = {
  ink: "#0f172a", line: "#94a3b8", soft: "#e2e8f0", pale: "#f1f5f9",
  b50: "#f0fdfa", b100: "#ccfbf1", b200: "#99f6e4", b500: "#14b8a6", b600: "#0d9488", b700: "#0f766e", b800: "#115e59",
  amber: "#fbbf24", amberDark: "#d97706", red: "#f87171",
};

function Washer({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="14" y="198" width="22" height="12" rx="3" fill={c.line} />
      <rect x="134" y="198" width="22" height="12" rx="3" fill={c.line} />
      <rect width="170" height="202" rx="14" fill="#fff" stroke={c.line} strokeWidth="3" />
      <path d="M1.5 46h167" stroke={c.soft} strokeWidth="3" />
      <rect x="14" y="14" width="52" height="19" rx="5" fill={c.b100} />
      <circle cx="118" cy="24" r="9" fill={c.b600} />
      <path d="M118 24v-6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="145" cy="24" r="6" fill={c.amber} />
      <circle cx="85" cy="122" r="58" fill={c.soft} />
      <circle cx="85" cy="122" r="46" fill={c.b800} />
      <path d="M40 126c15-13 30-13 45 0s30 13 45 0a46 46 0 0 1-90 0Z" fill={c.b500} />
      <path d="M58 100a34 34 0 0 1 20-13" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" fill="none" />
    </g>
  );
}

function Tick({ x, y, r = 18 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 18})`}>
      <circle r="18" fill={c.b600} stroke="#fff" strokeWidth="4" />
      <path d="m-7 0 5 5 9-10" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

function Wrench({ x, y, s = 1, rotate = 0 }: { x: number; y: number; s?: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M-9 -22v88a9 9 0 0 0 18 0v-88a27 27 0 0 0 9 -46v24l-18 10-18-10v-24a27 27 0 0 0 9 46Z"
        fill={c.b600} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <circle cy="64" r="3.5" fill="#fff" />
    </g>
  );
}

function Capacitor({ x, y, body, band }: { x: number; y: number; body: string; band: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M22 4v-24M52 4v-24" stroke={c.line} strokeWidth="7" strokeLinecap="round" />
      <rect width="74" height="118" rx="12" fill={body} />
      <ellipse cx="37" cy="9" rx="37" ry="10" fill={band} />
      <rect y="46" width="74" height="40" fill="#fff" opacity=".92" />
      <path d="M12 59h50M12 72h32" stroke={body} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

const Panel = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect y="5" width={w} height={h} rx="14" fill={c.b800} opacity=".1" />
    <rect width={w} height={h} rx="14" fill="#fff" stroke={c.soft} strokeWidth="2" />
    {children}
  </g>
);

const art: Record<HeroArtName, { label: string; draw: ReactNode }> = {
  save: {
    label: "A washing machine with a wrench and a stack of saved coins",
    draw: (
      <>
        <Washer x={92} y={106} />
        <Wrench x={296} y={150} s={1.2} rotate={24} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(345 ${300 - i * 19})`}>
            <path d="M-38 0v12c0 7 17 13 38 13s38-6 38-13V0Z" fill={c.amberDark} />
            <ellipse rx="38" ry="13" fill={c.amber} />
          </g>
        ))}
        <ellipse cx="345" cy="243" rx="25" ry="8" fill="none" stroke={c.amberDark} strokeWidth="2.5" />
        <Tick x={262} y={112} r={22} />
      </>
    ),
  },
  part: {
    label: "An old part matched with a compatible replacement at a nearby shop",
    draw: (
      <>
        <Panel x={62} y={92} w={150} h={196} />
        <Capacitor x={100} y={136} body="#64748b" band="#94a3b8" />
        <Panel x={268} y={92} w={150} h={196} />
        <Capacitor x={306} y={136} body={c.b600} band={c.b500} />
        <path d="M218 190h42" stroke={c.b600} strokeWidth="5" strokeDasharray="1 11" strokeLinecap="round" />
        <Tick x={240} y={190} r={24} />
        <g transform="translate(400 88)">
          <path d="M0 34s-26-23-26-43a26 26 0 0 1 52 0c0 20-26 43-26 43Z" fill={c.amber} stroke="#fff" strokeWidth="4" />
          <circle cy="-9" r="9" fill="#fff" />
        </g>
      </>
    ),
  },
  maintenance: {
    label: "An air conditioner above a maintenance calendar with a reminder bell",
    draw: (
      <>
        <rect x="104" y="58" width="272" height="78" rx="14" fill="#fff" stroke={c.line} strokeWidth="3" />
        <path d="M122 112h236" stroke={c.soft} strokeWidth="9" strokeLinecap="round" />
        <circle cx="350" cy="80" r="5" fill={c.b500} />
        <path d="M164 150c-9 9 9 13 0 23M240 150c-9 9 9 13 0 23M316 150c-9 9 9 13 0 23" stroke={c.b500} strokeWidth="4" strokeLinecap="round" fill="none" />
        <Panel x={138} y={188} w={204} h={150}>
          <path d="M0 38V14A14 14 0 0 1 14 0h176a14 14 0 0 1 14 14v24Z" fill={c.b600} />
          <path d="M48-9v20M156-9v20" stroke={c.b800} strokeWidth="7" strokeLinecap="round" />
          {[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((k) => (
            <rect key={`${r}${k}`} x={20 + k * 34} y={52 + r * 31} width="26" height="22" rx="5"
              fill={r * 5 + k < 6 ? c.b200 : r === 1 && k === 3 ? c.amber : c.pale} />
          )))}
        </Panel>
        <g transform="translate(350 204)">
          <circle r="31" fill={c.amber} stroke="#fff" strokeWidth="5" />
          <path d="M-13 8c4-4 3-9 3-13a10 10 0 0 1 20 0c0 4-1 9 3 13ZM-4 13a4 4 0 0 0 8 0" fill="#fff" />
        </g>
      </>
    ),
  },
  costs: {
    label: "A repair receipt next to a chart of spending on an appliance",
    draw: (
      <>
        <Washer x={66} y={128} s={0.92} />
        <Panel x={236} y={68} w={186} h={150}>
          <path d="M22 122h142" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
          {[34, 52, 28, 82].map((h, i) => (
            <rect key={i} x={30 + i * 34} y={120 - h} width="22" height={h} rx="4" fill={i === 3 ? c.amber : c.b500} />
          ))}
        </Panel>
        <g transform="translate(276 196) rotate(5)">
          <path d="M0 0h112v142l-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10Z" fill="#fff" stroke={c.line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18 26h48M18 49h34M18 72h42" stroke={c.soft} strokeWidth="7" strokeLinecap="round" />
          <path d="M82 26h13M82 49h13M82 72h13M18 100h77" stroke={c.b600} strokeWidth="7" strokeLinecap="round" />
        </g>
      </>
    ),
  },
  everything: {
    label: "A house surrounded by repair, calendar, parts and spending symbols",
    draw: (
      <>
        <circle cx="240" cy="200" r="138" fill="none" stroke={c.b500} strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
        <path d="M168 186h144v92a10 10 0 0 1-10 10H178a10 10 0 0 1-10-10Z" fill="#fff" stroke={c.line} strokeWidth="3" />
        <path d="m148 194 92-78 92 78" fill="none" stroke={c.b700} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="220" y="230" width="40" height="57" rx="5" fill={c.b600} />
        <circle cx="251" cy="260" r="3" fill="#fff" />
        <rect x="183" y="206" width="26" height="26" rx="4" fill={c.amber} />
        <rect x="271" y="206" width="26" height="26" rx="4" fill={c.amber} />
        {([[118, 104], [362, 104], [118, 296], [362, 296]] as const).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="37" fill="#fff" stroke={c.b200} strokeWidth="4" />
            {i === 0 && <Wrench x={0} y={2} s={0.36} rotate={35} />}
            {i === 1 && <><rect x="-16" y="-14" width="32" height="30" rx="5" fill={c.b100} /><path d="M-16-3v-6a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v6Z" fill={c.b600} /></>}
            {i === 2 && <><circle cx="-3" cy="-3" r="12" fill={c.b50} stroke={c.b600} strokeWidth="5" /><path d="m7 7 10 10" stroke={c.b600} strokeWidth="6" strokeLinecap="round" /></>}
            {i === 3 && <><rect x="-17" y="2" width="9" height="13" rx="2" fill={c.b500} /><rect x="-4" y="-6" width="9" height="21" rx="2" fill={c.b500} /><rect x="9" y="-16" width="9" height="31" rx="2" fill={c.amber} /></>}
          </g>
        ))}
      </>
    ),
  },
  diagnose: {
    label: "A magnifying glass over a washing machine beside a checklist of possible causes",
    draw: (
      <>
        <Washer x={72} y={106} />
        <g>
          <path d="m226 262 40 44" stroke={c.ink} strokeWidth="15" strokeLinecap="round" />
          <circle cx="194" cy="226" r="47" fill="#fff" stroke={c.ink} strokeWidth="9" />
          <path d="m198 196-20 34h16l-5 27 21-35h-16Z" fill={c.amber} stroke={c.amberDark} strokeWidth="2" strokeLinejoin="round" />
        </g>
        <Panel x={276} y={76} w={146} h={164}>
          {[34, 82, 130].map((y, i) => (
            <g key={y}>
              {i < 2 ? <Tick x={28} y={y} r={13} /> : (
                <g transform={`translate(28 ${y})`}><circle r="12" fill={c.red} /><path d="M0-6V1M0 6v.2" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /></g>
              )}
              <path d={`M54 ${y - 5}h${i === 1 ? 54 : 70}M54 ${y + 9}h40`} stroke={c.soft} strokeWidth="7" strokeLinecap="round" />
            </g>
          ))}
        </Panel>
      </>
    ),
  },
};

export function HeroArt({ name, className }: { name: HeroArtName; className?: string }) {
  const { label, draw } = art[name];
  return (
    <svg viewBox="0 0 480 380" role="img" aria-label={label} className={className}>
      <rect x="20" y="20" width="440" height="340" rx="36" fill={c.b100} />
      <circle cx="370" cy="110" r="80" fill={c.b200} opacity=".45" />
      <path d="M20 316h440v8a36 36 0 0 1-36 36H56a36 36 0 0 1-36-36Z" fill={c.b200} />
      {draw}
    </svg>
  );
}
