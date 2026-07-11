import type { DrawingKind } from "@/data/types";

/*
  Blueprint-style line drawings for every glassware family.
  Stroke-only, currentColor, drawn in a 120×160 field.
  Elements with class="draw" get the draw-on-load stroke animation
  when a parent has .draw-on-load (pathLength normalised to 300).
*/

type P = { strokeWidth?: number };

const sw = (p: P) => p.strokeWidth ?? 1.4;

/* graduation ticks along a vertical edge */
function Ticks({
  x,
  y1,
  y2,
  n,
  len = 7,
  major = 5,
}: {
  x: number;
  y1: number;
  y2: number;
  n: number;
  len?: number;
  major?: number;
}) {
  const ticks = [];
  for (let i = 0; i <= n; i++) {
    const y = y1 + ((y2 - y1) * i) / n;
    const l = i % major === 0 ? len : len * 0.55;
    ticks.push(
      <line key={i} x1={x} y1={y} x2={x + l} y2={y} strokeWidth={0.8} />
    );
  }
  return <g opacity={0.85}>{ticks}</g>;
}

const DRAWINGS: Record<DrawingKind, (p: P) => React.ReactNode> = {
  "volumetric-flask": (p) => (
    <>
      {/* stopper */}
      <path className="draw" pathLength={300} d="M53 8 h14 l-2 12 h-10 z" strokeWidth={sw(p)} />
      {/* neck + pear body */}
      <path
        className="draw"
        pathLength={300}
        d="M55 20 v52 c0 8 -22 16 -22 46 c0 22 12 32 27 32 s27 -10 27 -32 c0 -30 -22 -38 -22 -46 v-52"
        strokeWidth={sw(p)}
      />
      {/* ring mark */}
      <line x1={51} y1={58} x2={69} y2={58} strokeWidth={1.6} />
      <Ticks x={70} y1={30} y2={54} n={4} major={2} />
    </>
  ),

  beaker: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M30 26 l-6 -8 M30 26 v104 a8 8 0 0 0 8 8 h44 a8 8 0 0 0 8 -8 v-104"
        strokeWidth={sw(p)}
      />
      <line x1={26} y1={26} x2={94} y2={26} strokeWidth={sw(p)} />
      <Ticks x={34} y1={54} y2={124} n={7} major={7} len={10} />
      <line x1={34} y1={124} x2={56} y2={124} strokeWidth={0.8} />
      <line x1={34} y1={89} x2={50} y2={89} strokeWidth={0.8} />
    </>
  ),

  erlenmeyer: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M50 14 h20 M52 18 v30 l26 78 a10 10 0 0 1 -9 14 h-58 a10 10 0 0 1 -9 -14 l26 -78 v-30"
        transform="translate(10 0)"
        strokeWidth={sw(p)}
      />
      <Ticks x={46} y1={92} y2={126} n={4} major={2} len={8} />
    </>
  ),

  rbf: (p) => (
    <>
      {/* joint */}
      <path className="draw" pathLength={300} d="M52 10 h16 l-2 20 h-12 z" strokeWidth={sw(p)} />
      <path
        className="draw"
        pathLength={300}
        d="M54 30 v18 M66 30 v18"
        strokeWidth={sw(p)}
      />
      <circle className="draw" pathLength={300} cx={60} cy={100} r={44} strokeWidth={sw(p)} />
      <path d="M38 116 a30 30 0 0 0 20 16" strokeWidth={0.8} opacity={0.6} />
    </>
  ),

  cylinder: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M46 18 l-7 -8 M46 18 v112 h28 v-112"
        strokeWidth={sw(p)}
      />
      <line x1={41} y1={18} x2={79} y2={18} strokeWidth={sw(p)} />
      {/* hex base */}
      <path className="draw" pathLength={300} d="M46 130 l-16 8 v6 h60 v-6 l-16 -8" strokeWidth={sw(p)} />
      <Ticks x={50} y1={30} y2={122} n={18} major={3} len={9} />
    </>
  ),

  burette: (p) => (
    <>
      <path className="draw" pathLength={300} d="M53 8 v108 M67 8 v108" strokeWidth={sw(p)} />
      <line x1={49} y1={8} x2={71} y2={8} strokeWidth={sw(p)} />
      {/* stopcock */}
      <path
        className="draw"
        pathLength={300}
        d="M53 116 l7 10 M67 116 l-7 10 M60 126 v14 l-3 8 h6 l-3 -8"
        strokeWidth={sw(p)}
      />
      <rect className="draw" pathLength={300} x={44} y={117} width={32} height={7} strokeWidth={1} />
      <Ticks x={55} y1={16} y2={110} n={24} major={4} len={7} />
    </>
  ),

  pipette: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M58 6 v44 c0 4 -7 8 -7 20 c0 16 4 22 9 22 s9 -6 9 -22 c0 -12 -7 -16 -7 -20 v-44 M60 92 v50 l-1 12 h2 l-1 -12"
        strokeWidth={sw(p)}
      />
      <line x1={54} y1={26} x2={66} y2={26} strokeWidth={1.6} />
      <line x1={55} y1={14} x2={65} y2={14} strokeWidth={0.9} />
    </>
  ),

  "test-tube": (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M46 12 v112 a14 14 0 0 0 28 0 v-112"
        strokeWidth={sw(p)}
      />
      <line x1={42} y1={12} x2={78} y2={12} strokeWidth={sw(p)} />
      <line x1={46} y1={20} x2={74} y2={20} strokeWidth={0.7} opacity={0.6} />
    </>
  ),

  "condenser-liebig": (p) => (
    <>
      {/* inner tube */}
      <path className="draw" pathLength={300} d="M57 6 v148 M63 6 v148" strokeWidth={sw(p)} />
      {/* jacket */}
      <path
        className="draw"
        pathLength={300}
        d="M46 34 v88 c0 4 4 6 11 6 M74 34 v88 c0 4 -4 6 -11 6 M46 34 c0 -4 4 -6 11 -6 M74 34 c0 -4 -4 -6 -11 -6"
        strokeWidth={sw(p)}
      />
      {/* hose barbs */}
      <path className="draw" pathLength={300} d="M46 110 h-14 M32 106 v8 M74 46 h14 M88 42 v8" strokeWidth={1.1} />
      {/* cone/socket marks */}
      <path d="M55 12 l10 0 M55 148 l10 0" strokeWidth={0.8} opacity={0.7} />
    </>
  ),

  "condenser-coil": (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M46 30 v100 M74 30 v100 M46 30 c0 -4 4 -6 14 -6 s14 2 14 6 M46 130 c0 4 4 6 14 6 s14 -2 14 -6"
        strokeWidth={sw(p)}
      />
      <path
        className="draw"
        pathLength={300}
        d="M60 12 v14 m0 0 c-10 4 -10 10 0 14 c10 4 10 10 0 14 c-10 4 -10 10 0 14 c10 4 10 10 0 14 c-10 4 -10 10 0 14 c10 4 10 10 0 14 m0 0 v14"
        strokeWidth={1.2}
      />
      <path className="draw" pathLength={300} d="M46 116 h-13 M74 44 h13" strokeWidth={1.1} />
    </>
  ),

  funnel: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M22 22 h76 l-32 44 v58 l-4 10 l-4 -10 v-58 z"
        strokeWidth={sw(p)}
      />
      <line x1={30} y1={32} x2={88} y2={32} strokeWidth={0.7} opacity={0.6} />
    </>
  ),

  "sep-funnel": (p) => (
    <>
      <path className="draw" pathLength={300} d="M54 8 h12 l-1.5 10 h-9 z" strokeWidth={sw(p)} />
      <path
        className="draw"
        pathLength={300}
        d="M56 18 v8 c-14 8 -22 22 -22 40 c0 26 12 40 26 40 s26 -14 26 -40 c0 -18 -8 -32 -22 -40 v-8"
        strokeWidth={sw(p)}
      />
      {/* stopcock + stem */}
      <path
        className="draw"
        pathLength={300}
        d="M60 106 v10 M60 130 v14 l-3 8 h6 l-3 -8"
        strokeWidth={sw(p)}
      />
      <rect className="draw" pathLength={300} x={46} y={116} width={28} height={8} strokeWidth={1} />
      <line x1={60} y1={116} x2={60} y2={124} strokeWidth={0.8} />
    </>
  ),

  buchner: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M34 18 v40 h52 v-40 M34 18 h52"
        strokeWidth={sw(p)}
      />
      {/* sinter plate */}
      <line x1={34} y1={50} x2={86} y2={50} strokeWidth={1} strokeDasharray="3 3" />
      <path
        className="draw"
        pathLength={300}
        d="M34 58 l18 22 v50 l-3 10 h-2 M86 58 l-18 22 v50 l3 10 h2"
        strokeWidth={sw(p)}
      />
    </>
  ),

  "bottle-reagent": (p) => (
    <>
      <path className="draw" pathLength={300} d="M50 8 h20 v10 h-20 z" strokeWidth={sw(p)} />
      <path
        className="draw"
        pathLength={300}
        d="M52 18 v14 c0 6 -20 10 -20 26 v72 a8 8 0 0 0 8 8 h40 a8 8 0 0 0 8 -8 v-72 c0 -16 -20 -20 -20 -26 v-14"
        strokeWidth={sw(p)}
      />
      <rect x={42} y={76} width={36} height={30} strokeWidth={0.8} opacity={0.7} />
    </>
  ),

  "bottle-media": (p) => (
    <>
      {/* cap with thread lines */}
      <path className="draw" pathLength={300} d="M44 10 h32 v16 h-32 z" strokeWidth={sw(p)} />
      <line x1={46} y1={15} x2={74} y2={15} strokeWidth={0.7} />
      <line x1={46} y1={20} x2={74} y2={20} strokeWidth={0.7} />
      <path
        className="draw"
        pathLength={300}
        d="M48 26 v6 c0 5 -14 8 -14 20 v80 a10 10 0 0 0 10 10 h32 a10 10 0 0 0 10 -10 v-80 c0 -12 -14 -15 -14 -20 v-6"
        strokeWidth={sw(p)}
      />
      <Ticks x={38} y1={70} y2={126} n={6} major={3} len={8} />
    </>
  ),

  desiccator: (p) => (
    <>
      {/* knob + stopcock */}
      <path className="draw" pathLength={300} d="M57 14 a3 6 0 0 1 6 0 v10 h-6 z" strokeWidth={1.1} />
      {/* domed lid */}
      <path
        className="draw"
        pathLength={300}
        d="M20 74 c0 -30 18 -46 40 -46 s40 16 40 46"
        strokeWidth={sw(p)}
      />
      <line x1={16} y1={74} x2={104} y2={74} strokeWidth={sw(p)} />
      <line x1={16} y1={80} x2={104} y2={80} strokeWidth={sw(p)} />
      {/* body */}
      <path
        className="draw"
        pathLength={300}
        d="M22 80 c0 34 14 52 38 52 s38 -18 38 -52"
        strokeWidth={sw(p)}
      />
      {/* plate */}
      <line x1={32} y1={104} x2={88} y2={104} strokeWidth={1} strokeDasharray="4 3" />
    </>
  ),

  crucible: (p) => (
    <>
      {/* lid */}
      <path className="draw" pathLength={300} d="M34 40 h52 M42 32 c8 -6 28 -6 36 0" strokeWidth={sw(p)} />
      <path
        className="draw"
        pathLength={300}
        d="M32 52 l10 74 a6 6 0 0 0 6 5 h24 a6 6 0 0 0 6 -5 l10 -74"
        strokeWidth={sw(p)}
      />
      <line x1={28} y1={52} x2={92} y2={52} strokeWidth={sw(p)} />
    </>
  ),

  dish: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M14 70 l-6 -6 M14 70 c4 30 22 44 46 44 s42 -14 46 -44"
        strokeWidth={sw(p)}
      />
      <line x1={10} y1={70} x2={110} y2={70} strokeWidth={sw(p)} />
      <path d="M28 84 c6 14 18 20 32 20" strokeWidth={0.8} opacity={0.6} />
    </>
  ),

  "watch-glass": (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M14 92 c10 -22 26 -32 46 -32 s36 10 46 32"
        strokeWidth={sw(p)}
      />
      <path
        className="draw"
        pathLength={300}
        d="M18 92 c9 -18 23 -26 42 -26 s33 8 42 26"
        strokeWidth={1}
        opacity={0.7}
      />
    </>
  ),

  kjeldahl: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M56 8 v62 c0 8 -20 14 -20 42 c0 22 10 34 24 34 s24 -12 24 -34 c0 -28 -20 -34 -20 -42 v-62"
        strokeWidth={sw(p)}
      />
      <line x1={52} y1={8} x2={68} y2={8} strokeWidth={sw(p)} />
    </>
  ),

  dropper: (p) => (
    <>
      {/* teat */}
      <path className="draw" pathLength={300} d="M54 10 a6 8 0 0 1 12 0 v8 h-12 z" strokeWidth={sw(p)} />
      <path className="draw" pathLength={300} d="M57 18 v30 l2 8 h2 l2 -8 v-30" strokeWidth={1.1} />
      <path
        className="draw"
        pathLength={300}
        d="M46 60 c-8 6 -14 14 -14 28 v40 a8 8 0 0 0 8 8 h40 a8 8 0 0 0 8 -8 v-40 c0 -14 -6 -22 -14 -28"
        strokeWidth={sw(p)}
      />
      <line x1={46} y1={60} x2={74} y2={60} strokeWidth={sw(p)} />
    </>
  ),

  hydrometer: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M56 6 h8 v74 c6 4 10 12 10 24 c0 14 -6 24 -6 32 c0 8 -4 12 -8 12 s-8 -4 -8 -12 c0 -8 -6 -18 -6 -32 c0 -12 4 -20 10 -24 z"
        strokeWidth={sw(p)}
      />
      <Ticks x={57} y1={14} y2={72} n={14} major={7} len={6} />
      {/* ballast */}
      <path d="M54 136 a6 5 0 0 0 12 0" strokeWidth={1} opacity={0.8} />
    </>
  ),

  thermometer: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M56 8 v118 a10 10 0 1 0 8 0 v-118 a4 4 0 0 0 -8 0"
        strokeWidth={sw(p)}
      />
      <line x1={60} y1={60} x2={60} y2={126} strokeWidth={2.2} opacity={0.9} />
      <circle cx={60} cy={136} r={5} strokeWidth={0} fill="currentColor" opacity={0.9} />
      <Ticks x={66} y1={20} y2={110} n={18} major={3} len={6} />
    </>
  ),

  hotplate: (p) => (
    <>
      <path
        className="draw"
        pathLength={300}
        d="M22 96 h76 a6 6 0 0 1 6 6 v28 a6 6 0 0 1 -6 6 h-76 a6 6 0 0 1 -6 -6 v-28 a6 6 0 0 1 6 -6"
        strokeWidth={sw(p)}
      />
      <ellipse className="draw" pathLength={300} cx={60} cy={96} rx={34} ry={7} strokeWidth={sw(p)} />
      <circle cx={36} cy={116} r={6} strokeWidth={1.1} />
      <circle cx={84} cy={116} r={6} strokeWidth={1.1} />
      <line x1={36} y1={112} x2={36} y2={116} strokeWidth={1} />
      <line x1={84} y1={112} x2={84} y2={116} strokeWidth={1} />
      {/* stir bar swirl */}
      <path d="M48 90 a14 4 0 0 1 24 0" strokeWidth={0.9} opacity={0.7} />
    </>
  ),

  still: (p) => (
    <>
      {/* boiling flask */}
      <circle className="draw" pathLength={300} cx={34} cy={112} r={24} strokeWidth={sw(p)} />
      <path className="draw" pathLength={300} d="M28 90 v-24 h12 v24" strokeWidth={sw(p)} />
      {/* head + arm */}
      <path className="draw" pathLength={300} d="M34 66 v-20 M34 52 l44 18" strokeWidth={sw(p)} />
      {/* condenser on arm */}
      <path
        className="draw"
        pathLength={300}
        d="M60 56 l32 13 M56 66 l32 13 M60 56 l-2 8 M92 69 l-2 8"
        strokeWidth={1.1}
      />
      {/* receiver */}
      <path className="draw" pathLength={300} d="M90 78 l8 12 v30 h-16 v-30 z" strokeWidth={sw(p)} />
    </>
  ),

  kit: (p) => (
    <>
      {/* flask */}
      <path
        className="draw"
        pathLength={300}
        d="M34 40 v16 l-16 48 a8 8 0 0 0 8 12 h30 a8 8 0 0 0 8 -12 l-16 -48 v-16"
        strokeWidth={sw(p)}
      />
      <line x1={30} y1={40} x2={52} y2={40} strokeWidth={sw(p)} />
      {/* test tube */}
      <path
        className="draw"
        pathLength={300}
        d="M78 28 v70 a9 9 0 0 0 18 0 v-70"
        strokeWidth={sw(p)}
      />
      <line x1={74} y1={28} x2={100} y2={28} strokeWidth={sw(p)} />
      {/* rod crossing */}
      <line className="draw" pathLength={300} x1={24} y1={140} x2={100} y2={124} strokeWidth={1.2} />
    </>
  ),

  "tube-glass": (p) => (
    <>
      <path className="draw" pathLength={300} d="M42 12 v136 M56 12 v136" strokeWidth={sw(p)} />
      <ellipse cx={49} cy={12} rx={7} ry={2.5} strokeWidth={1} />
      <ellipse cx={49} cy={148} rx={7} ry={2.5} strokeWidth={1} />
      <path className="draw" pathLength={300} d="M70 24 v112 M80 24 v112" strokeWidth={1.1} />
      <ellipse cx={75} cy={24} rx={5} ry={2} strokeWidth={0.9} />
      <ellipse cx={75} cy={136} rx={5} ry={2} strokeWidth={0.9} />
    </>
  ),

  stopcock: (p) => (
    <>
      {/* barrel */}
      <path
        className="draw"
        pathLength={300}
        d="M18 70 h30 M18 90 h30 M72 70 h30 M72 90 h30 M18 70 l-4 -3 v26 l4 -3 M102 70 l4 -3 v26 l4 -3"
        transform="translate(0 -6)"
        strokeWidth={sw(p)}
      />
      {/* key housing */}
      <circle className="draw" pathLength={300} cx={60} cy={74} r={16} strokeWidth={sw(p)} />
      <circle cx={60} cy={74} r={6} strokeWidth={1.1} />
      {/* key handle */}
      <path className="draw" pathLength={300} d="M60 90 v22 h-12 M60 112 h12" strokeWidth={1.2} />
    </>
  ),
};

export default function TechnicalDrawing({
  kind,
  className = "",
  animate = false,
  strokeWidth,
  title,
}: {
  kind: DrawingKind;
  className?: string;
  animate?: boolean;
  strokeWidth?: number;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 160"
      className={`${animate ? "draw-on-load " : ""}${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ ["--dash" as string]: 300 }}
      role="img"
      aria-label={title ?? kind}
    >
      {DRAWINGS[kind]({ strokeWidth })}
    </svg>
  );
}
