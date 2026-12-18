/**
 * Line drawings for Partner with us (review meeting, 2026-12-18, Prasad M: "too texty … show something with construction
 * animation … blueprint"). One scene per partnership model, drawn in ink lines that trace themselves when they come into
 * view (PartnerVisuals). Colourless: the style options only change the ground and the line colour (globals.css
 * .partner-art). Every path uses pathLength 1, so one dash rule animates them all. Decorative: hidden from screen readers.
 */
export type ArtKind = "management" | "sales" | "opening" | "projects";

/** The scene for a panel, by its title, so it follows the CMS's wording; undefined when none fits. */
export function artFor(title: string): ArtKind | undefined {
  const t = title.toLowerCase();
  if (/project|renovat|build/.test(t)) return "projects";
  if (/open/.test(t)) return "opening";
  if (/sales|marketing/.test(t)) return "sales";
  if (/manag/.test(t)) return "management";
}

const P = ({ d, i = 0, className }: { d: string; i?: number; className?: string }) => <path d={d} pathLength={1} className={className} style={{ "--i": i } as React.CSSProperties} />;

function Management() {
  const windows = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => ({ x: 104 + c * 32, y: 54 + r * 26, k: r * 4 + c })));
  return (
    <>
      <P d="M10 160 H310" />
      <P d="M90 160 V40 H230 V160" i={1} />
      <P d="M84 40 H236" i={2} />
      <P d="M130 32 H190" i={3} />
      {windows.map((w) => (
        <rect key={w.k} className="art-win" x={w.x} y={w.y} width={18} height={14} rx={1} style={{ "--i": w.k } as React.CSSProperties} />
      ))}
      <P d="M146 160 V138 H174 V160" i={4} />
      <P d="M136 138 H184" i={5} />
      <P d="M60 160 Q57 132 64 106" i={3} />
      <P d="M64 106 Q50 97 38 103 M64 106 Q76 93 90 97 M64 106 Q60 90 49 86 M64 106 Q74 101 81 112" i={4} />
      <P d="M262 160 Q259 138 266 118 M266 118 Q254 110 246 116 M266 118 Q277 108 288 112" i={5} />
    </>
  );
}

function Sales() {
  const bars = [30, 46, 62, 82, 104];
  return (
    <>
      <P d="M40 26 V150 H292" />
      <P d="M40 120 H292 M40 90 H292 M40 60 H292" i={1} className="art-faint" />
      {bars.map((h, k) => (
        <P key={k} d={`M${64 + k * 42} 150 V${150 - h} H${80 + k * 42} V150`} i={2 + k} />
      ))}
      <P d="M72 112 L114 96 L156 80 L198 60 L240 38 L272 26" i={7} />
      <P d="M272 26 L261 27 M272 26 L268 36" i={8} />
    </>
  );
}

function Opening() {
  return (
    <>
      <P d="M16 160 H304" />
      <P d="M100 160 H220 M106 168 H214" i={1} />
      <P d="M118 160 V64 Q160 34 202 64 V160" i={2} />
      <P d="M118 160 V70 L141 77 V160 M202 160 V70 L179 77 V160" i={3} />
      <P d="M134 118 V124 M186 118 V124" i={4} />
      <P d="M70 112 Q160 128 250 112" i={5} />
      <P d="M160 120 Q146 108 142 122 Q148 130 160 120 Q174 108 178 122 Q172 130 160 120 M160 120 L152 140 M160 120 L168 140" i={6} />
      <P d="M62 60 V72 M56 66 H68 M256 48 V60 M250 54 H262 M236 88 V96 M232 92 H240" i={7} className="art-faint" />
    </>
  );
}

function Projects() {
  return (
    <>
      <P d="M10 160 H310" />
      <P d="M120 160 V70 M160 160 V70 M200 160 V100" i={1} />
      <P d="M120 130 H200 M120 100 H200 M120 70 H160" i={2} />
      <P d="M120 130 L160 100 M160 130 L200 100 M120 100 L160 70" i={3} className="art-faint" />
      <P d="M250 160 V30" i={2} />
      <P d="M244 160 L256 144 L244 128 L256 112 L244 96 L256 80 L244 64 L256 48 L244 32" i={3} className="art-faint" />
      <P d="M250 30 H140 M250 30 H288 M250 30 L250 18 L140 30 M250 18 L288 30" i={4} />
      <P d="M280 30 V44 H292 V30" i={5} />
      <g className="art-hook">
        <P d="M176 30 V60" i={5} />
        <P d="M170 60 H182 M176 60 V66 Q176 72 170 71" i={6} />
        <P d="M162 72 H190 V84 H162 Z" i={7} />
      </g>
      <P d="M120 172 H200 M120 168 V176 M200 168 V176" i={8} className="art-faint" />
      <P d="M40 70 L52 46 L64 70 M52 46 V78" i={8} className="art-faint" />
    </>
  );
}

const scenes = { management: Management, sales: Sales, opening: Opening, projects: Projects } satisfies Record<ArtKind, () => React.ReactNode>;

export function PartnerArt({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  const Scene = scenes[kind];
  return (
    <svg className={`partner-art draw-art ${className}`} viewBox="0 0 320 190" aria-hidden="true" focusable="false">
      <Scene />
    </svg>
  );
}
