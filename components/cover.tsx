/**
 * Line-art covers drawn from a project's slug: the same slug always gives the
 * same drawing, so every project looks finished without any artwork.
 */

import { SharedClock } from "./shared-clock";

const WIDTH = 480;
const HEIGHT = 300;

function seeded(text: string) {
  let state = 2166136261;
  for (const char of text) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { seed: state >>> 0, between: (min: number, max: number) => min + next() * (max - min) };
}

type Random = ReturnType<typeof seeded>;

const n = (value: number) => Number(value.toFixed(1));

/** Ridge lines, like a survey or a signal stacked over time. */
function ridges(random: Random) {
  const peak = random.between(150, 330);
  const accent = Math.floor(random.between(4, 9));
  return Array.from({ length: 13 }, (_, row) => {
    const base = 62 + row * 16;
    const phase = random.between(0, 6.3);
    const points = Array.from({ length: 61 }, (_, i) => {
      const x = i * 8;
      const bell = Math.exp(-(((x - peak) / 78) ** 2));
      const y = base - bell * (26 + 22 * Math.sin(i * 0.55 + phase)) - Math.sin(i * 0.3 + phase) * 2.5;
      return `${x},${n(y)}`;
    });
    return (
      <polyline
        key={row}
        points={points.join(" ")}
        className={row === accent ? "stroke-accent" : "stroke-current"}
        strokeWidth={row === accent ? 1.75 : 1}
        opacity={row === accent ? 1 : 0.35}
      />
    );
  });
}

/** Orbits around an off-centre core. */
function orbits(random: Random) {
  const cx = random.between(190, 300);
  const cy = random.between(130, 170);
  const tilt = random.between(-28, 28);
  const accent = Math.floor(random.between(2, 5));
  return (
    <g transform={`rotate(${n(tilt)} ${n(cx)} ${n(cy)})`}>
      {Array.from({ length: 7 }, (_, ring) => {
        const rx = 34 + ring * 34;
        const ry = rx * 0.52;
        const angle = random.between(0, Math.PI * 2);
        return (
          <g key={ring}>
            <ellipse
              cx={n(cx)}
              cy={n(cy)}
              rx={n(rx)}
              ry={n(ry)}
              className={ring === accent ? "stroke-accent" : "stroke-current"}
              strokeDasharray={ring % 3 === 1 ? "2 6" : undefined}
              strokeWidth={ring === accent ? 1.5 : 1}
              opacity={ring === accent ? 0.95 : 0.34}
            />
            <circle
              cx={n(cx + rx * Math.cos(angle))}
              cy={n(cy + ry * Math.sin(angle))}
              r={ring === accent ? 5 : 2.5}
              className={ring === accent ? "fill-accent" : "fill-current"}
              opacity={ring === accent ? 1 : 0.55}
              stroke="none"
            />
          </g>
        );
      })}
      <circle cx={n(cx)} cy={n(cy)} r="9" className="stroke-current" opacity="0.6" />
    </g>
  );
}

/** A dot field with one routed path through it, like a trace on a board. */
function traces(random: Random) {
  const step = 30;
  let x = 2;
  let y = Math.round(random.between(3, 7));
  const path = [`M${x * step} ${y * step}`];
  const nodes: [number, number][] = [[x, y]];
  while (x < 14) {
    x = Math.min(14, x + Math.round(random.between(1, 3)));
    path.push(`H${x * step}`);
    const nextY = Math.round(random.between(2, 8));
    if (x < 14 && nextY !== y) {
      y = nextY;
      path.push(`V${y * step}`);
    }
    nodes.push([x, y]);
  }
  return (
    <g>
      {Array.from({ length: 11 * 17 }, (_, i) => (
        <circle
          key={i}
          cx={(i % 17) * step}
          cy={Math.floor(i / 17) * step}
          r="1.2"
          className="fill-current"
          stroke="none"
          opacity="0.3"
        />
      ))}
      <path d={path.join(" ")} className="stroke-accent" strokeWidth="1.75" strokeLinejoin="round" />
      {nodes.map(([nx, ny], i) => (
        <circle key={i} cx={nx * step} cy={ny * step} r="4.5" className="fill-surface stroke-accent" strokeWidth="1.5" />
      ))}
    </g>
  );
}

/** Isometric blocks of varying height, one of them lit. */
function blocks(random: Random) {
  const w = 34;
  const h = 19;
  const cells: { gx: number; gy: number }[] = [];
  for (let gx = 0; gx < 4; gx++) for (let gy = 0; gy < 4; gy++) cells.push({ gx, gy });
  const lit = Math.floor(random.between(4, 12));
  return cells
    .sort((a, b) => a.gx + a.gy - (b.gx + b.gy))
    .map(({ gx, gy }, i) => {
      const height = random.between(8, 40);
      const x = 240 + (gx - gy) * w;
      const y = 113 + (gx + gy) * h - height;
      const tone = i === lit ? "stroke-accent" : "stroke-current";
      return (
        <g key={i} className={tone} strokeOpacity={i === lit ? 1 : 0.42} strokeLinejoin="round">
          <path className="fill-surface" d={`M${x} ${n(y - h)}L${x + w} ${n(y)}L${x} ${n(y + h)}L${x - w} ${n(y)}Z`} />
          <path
            className="fill-surface"
            d={`M${x - w} ${n(y)}L${x} ${n(y + h)}L${x + w} ${n(y)}V${n(y + height)}L${x} ${n(y + h + height)}L${x - w} ${n(y + height)}Z`}
          />
          <path d={`M${x} ${n(y + h)}V${n(y + h + height)}`} />
        </g>
      );
    });
}

/**
 * A trade plan: price swinging out of an entry zone, with two red stops below and
 * three green targets above, each marked where price first reaches it. It plays
 * on a loop; with reduced motion the finished chart is shown still. Drawn by
 * hand for a trading project, so it is picked by name and left out of the random
 * pool.
 */
function tradePlan() {
  // Open of the first candle, then [close, wick above, wick below] for each.
  // These are SVG heights, so a smaller number is a higher price.
  const first = 170;
  const candles = [
    [184, 5, 4], [176, 4, 7], [197, 3, 6], [205, 5, 5], [186, 4, 4],
    [162, 6, 3], [149, 5, 5], [166, 4, 4], [178, 3, 8], [156, 5, 3],
    [131, 4, 4], [114, 7, 3], [101, 5, 4], [119, 6, 5], [138, 4, 6],
    [127, 7, 4], [148, 3, 7], [153, 4, 9], [132, 5, 3], [108, 4, 5],
    [117, 6, 4], [93, 4, 3], [77, 5, 4], [96, 3, 6], [105, 4, 5],
    [86, 5, 4], [69, 4, 3], [62, 7, 5], [78, 4, 4],
  ];
  const targets = [108, 84, 60];
  const stops = [214, 238];
  // The tall home card crops the sides, so the candles stay between x 77 and 403.
  const x = (index: number) => n(82 + index * 11.3);
  const openOf = (index: number) => (index === 0 ? first : candles[index - 1][0]);
  const highOf = (index: number) => Math.min(openOf(index), candles[index][0]) - candles[index][1];
  const hits = targets.map((y) => candles.findIndex((_, index) => highOf(index) <= y));

  // In seconds: candles form one after another, the chart holds, then fades.
  const cycle = 10;
  const start = 0.4;
  const step = 0.14;
  const fade = 9.2;
  const gone = 9.7;
  const at = (seconds: number) => `${n((seconds / cycle) * 100)}%`;
  const formed = (index: number) => start + (index + 1) * step;
  const play = (name: string) => `${name} ${cycle}s ease-out infinite`;

  const keyframes = [
    ...candles.map(
      (_, i) => `@keyframes trade-candle-${i} {
        0%, ${at(formed(i) - step)} { opacity: 0; transform: scaleY(0) }
        ${at(formed(i) - step / 2)} { opacity: 1 }
        ${at(formed(i))} { transform: scaleY(1) }
        ${at(fade)} { opacity: 1 }
        ${at(gone)}, 100% { opacity: 0; transform: scaleY(1) }
      }`,
    ),
    ...hits.map(
      (hit, i) => `@keyframes trade-line-${i} {
        0%, ${at(formed(hit))} { stroke-opacity: 0.3 }
        ${at(formed(hit) + 0.3)}, ${at(fade)} { stroke-opacity: 0.9 }
        ${at(gone)}, 100% { stroke-opacity: 0.3 }
      }
      @keyframes trade-dot-${i} {
        0%, ${at(formed(hit))} { opacity: 0; transform: scale(0) }
        ${at(formed(hit) + 0.2)} { opacity: 1; transform: scale(1.7) }
        ${at(formed(hit) + 0.45)} { transform: scale(1) }
        ${at(fade)} { opacity: 1 }
        ${at(gone)}, 100% { opacity: 0; transform: scale(1) }
      }`,
    ),
  ].join("\n");

  return (
    <SharedClock>
      <style>{keyframes}</style>
      <rect x="0" y="164" width={WIDTH} height="22" className="fill-accent" fillOpacity="0.13" />
      <path d={`M0 164H${WIDTH}M0 186H${WIDTH}`} className="stroke-accent" strokeOpacity="0.45" />
      {targets.map((y, i) => (
        <path
          key={y}
          d={`M0 ${y}H${WIDTH}`}
          className="stroke-up"
          strokeDasharray="7 6"
          strokeOpacity="0.9"
          style={{ animation: play(`trade-line-${i}`) }}
        />
      ))}
      {stops.map((y) => (
        <path key={y} d={`M0 ${y}H${WIDTH}`} className="stroke-down" strokeDasharray="4 5" strokeOpacity="0.8" />
      ))}
      {candles.map(([close, above, below], index) => {
        const open = openOf(index);
        const top = Math.min(open, close);
        const bottom = Math.max(open, close);
        const rising = close < open;
        return (
          // Each candle grows out of its open price, the way a live one does.
          <g
            key={index}
            className={rising ? "fill-up stroke-up" : "fill-down stroke-down"}
            style={{ transformOrigin: `0px ${open}px`, animation: play(`trade-candle-${index}`) }}
          >
            <path d={`M${x(index)} ${top - above}V${bottom + below}`} strokeWidth="1.2" />
            <rect x={n(x(index) - 3.75)} y={top} width="7.5" height={bottom - top} rx="0.8" stroke="none" />
          </g>
        );
      })}
      {targets.map((y, i) => (
        <circle
          key={y}
          cx={x(hits[i])}
          cy={y}
          r="4"
          className="fill-up stroke-surface"
          strokeWidth="1.5"
          style={{ transformOrigin: `${x(hits[i])}px ${y}px`, animation: play(`trade-dot-${i}`) }}
        />
      ))}
    </SharedClock>
  );
}

/**
 * Last year's form matched to this year's: the same questions in a new order,
 * one match picked out, and one question that is new. Drawn by hand for a
 * questionnaire project, so it is picked by name like the trade plan.
 */
function carriedForward() {
  const row = (index: number) => 85 + index * 26;
  // Answer bar lengths, then the row each of last year's questions moved to.
  const lastYear = [52, 34, 68, 44, 28];
  const movedTo = [0, 2, 3, 1, 4];
  const matched = 2;
  const thisYear = movedTo.reduce<number[]>((bars, to, from) => {
    bars[to] = lastYear[from];
    return bars;
  }, []);
  const added = lastYear.length;

  return (
    <g>
      <g opacity="0.5">
        <rect x="70" y="62" width="120" height="176" rx="6" className="fill-surface stroke-current" />
        {lastYear.map((length, index) => (
          <path key={index} d={`M86 ${row(index)}h${length}`} className="stroke-current" strokeWidth="5" />
        ))}
      </g>
      <rect x="290" y="62" width="120" height="176" rx="6" className="fill-surface stroke-current" />
      {thisYear.map((length, index) => (
        <path key={index} d={`M306 ${row(index)}h${length}`} className="stroke-current" strokeWidth="5" opacity="0.7" />
      ))}
      {/* The new question has nothing to carry over. */}
      <path d={`M306 ${row(added)}h56`} className="stroke-current" strokeWidth="5" strokeDasharray="6 5" opacity="0.7" />
      {movedTo.map((to, from) => {
        const lit = from === matched;
        return (
          <g key={from} className={lit ? "stroke-accent" : "stroke-current"}>
            <path
              d={`M190 ${row(from)}C240 ${row(from)} 240 ${row(to)} 290 ${row(to)}`}
              strokeWidth={lit ? 1.75 : 1}
              opacity={lit ? 1 : 0.4}
            />
            {lit && <path d={`M306 ${row(to)}h${thisYear[to]}`} strokeWidth="5" />}
            {lit && <circle cx="392" cy={row(to)} r="4.5" className="fill-accent" />}
          </g>
        );
      })}
    </g>
  );
}

/**
 * A participation certificate from the student branch: its name, the attendee's
 * line picked out, a seal and a QR code. Drawn by hand for the branch's website,
 * so it is picked by name like the trade plan.
 */
function certificate() {
  // It stays between y 52 and 248, which is all the wide cover on the project
  // page shows.
  const cell = 5;
  // Loose modules of the code, as [column, row], between its three corner squares.
  const modules = [
    [4, 0], [4, 2], [0, 4], [2, 4], [3, 4], [5, 4], [7, 4], [8, 4],
    [4, 5], [6, 5], [5, 6], [8, 6], [4, 7], [6, 7], [7, 8], [4, 8],
  ];
  const corners = [[0, 0], [6, 0], [0, 6]];

  return (
    <g>
      <rect x="96" y="56" width="288" height="188" rx="8" className="fill-surface stroke-current" />
      <rect x="105" y="65" width="270" height="170" rx="4" className="stroke-current" opacity="0.35" />
      <text
        x="240"
        y="100"
        textAnchor="middle"
        className="fill-ink font-mono"
        fontSize="22"
        fontWeight="600"
        stroke="none"
      >
        IEEE FBU
      </text>
      <path d="M212 114h56" className="stroke-current" opacity="0.6" />
      {/* The attendee's name. */}
      <path d="M180 143h120" className="stroke-accent" strokeWidth="7" />
      <path d="M150 156h180" className="stroke-current" opacity="0.4" />
      <path d="M170 170h140M196 181h88" className="stroke-current" strokeWidth="4" opacity="0.35" />

      {/* Seal, with its two ribbon tails. */}
      <g className="stroke-accent">
        <path d="M134 213l-6 17 8-4 5 7 4-17M150 213l6 17-8-4-5 7-4-17" strokeLinejoin="round" />
        <circle cx="142" cy="202" r="17" className="fill-surface" />
        <circle cx="142" cy="202" r="10" opacity="0.5" />
      </g>

      <g transform="translate(314 180)" className="fill-current" stroke="none" opacity="0.8">
        {corners.map(([column, row]) => (
          <g key={`${column}-${row}`} transform={`translate(${column * cell} ${row * cell})`}>
            <rect x="0.75" y="0.75" width="13.5" height="13.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <rect x={cell} y={cell} width={cell} height={cell} />
          </g>
        ))}
        {modules.map(([column, row]) => (
          <rect key={`${column}-${row}`} x={column * cell} y={row * cell} width={cell} height={cell} />
        ))}
      </g>
    </g>
  );
}

/**
 * The week's podium: four bars with a player above each, and a crown on the
 * leader. Drawn by hand for the friends' game, so it is picked by name like
 * the trade plan.
 */
function podium() {
  const heights = [112, 92, 72, 54];
  const width = 56;
  const gap = 18;
  const start = (480 - (4 * width + 3 * gap)) / 2;
  const base = 240;
  // Above the leader's player.
  const crown = base - heights[0] - 32;

  return (
    <g>
      {heights.map((height, index) => {
        const x = start + index * (width + gap);
        const top = base - height;
        const leader = index === 0;
        const middle = x + width / 2;
        return (
          <g key={index} className={leader ? "stroke-accent" : "stroke-current"} opacity={leader ? 1 : 0.55}>
            <rect x={x} y={top} width={width} height={height} rx="6" className="fill-surface" />
            <path d={`M${middle - 11} ${top + 20}h22`} strokeWidth="5" />
            <circle cx={middle} cy={top - 16} r="10" className="fill-surface" />
          </g>
        );
      })}
      {/* The crown sits on the leader. */}
      <path
        d={`M${start + 12} ${crown}L${start + 8} ${crown - 16}L${start + 20} ${crown - 8}L${start + 28} ${crown - 20}L${start + 36} ${crown - 8}L${start + 48} ${crown - 16}L${start + 44} ${crown}Z`}
        className="fill-surface stroke-accent"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A transit diagram of a city split by water: two land lines, a tunnel, a ferry and one planned route. */
function transit() {
  const step = 30;
  const stations: [number, number][] = [[90, 90], [110, 240], [190, 60], [190, 210], [330, 130], [360, 220], [420, 110], [430, 250]];
  return (
    <g>
      {Array.from({ length: 11 * 17 }, (_, i) => (
        <circle key={i} cx={(i % 17) * step} cy={Math.floor(i / 17) * step} r="1.2" className="fill-current" stroke="none" opacity="0.2" />
      ))}
      {/* The water: a band with two banks. */}
      <path
        d="M248 20 C262 80 228 120 244 160 C260 200 262 230 250 290 L300 290 C312 230 310 200 294 160 C278 120 312 80 298 20 Z"
        className="fill-current"
        stroke="none"
        opacity="0.07"
      />
      <g className="stroke-current" opacity="0.35" strokeWidth="1.25">
        <path d="M248 20 C262 80 228 120 244 160 S262 230 250 290" />
        <path d="M298 20 C312 80 278 120 294 160 S312 230 300 290" />
      </g>
      {/* Two land lines, and a third on the far shore. The first one goes under the water. */}
      <g className="stroke-current" opacity="0.55" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M40 90 H110 L150 130 H230" />
        <path d="M292 130 H360 H400 L440 90" />
        <path d="M230 130 H292" strokeDasharray="4 5" />
        <path d="M70 240 H120 L150 210 H190 V40" />
        <path d="M360 40 V220 L390 250 H440" />
      </g>
      {stations.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" className="fill-surface stroke-current" strokeWidth="1.25" opacity="0.7" />
      ))}
      {/* The ferry, with a boat halfway. */}
      <path d="M205 228 Q262 252 330 216" className="stroke-current" strokeWidth="1.25" strokeDasharray="2 5" strokeLinecap="round" opacity="0.6" />
      <g className="stroke-current" strokeWidth="1.25" strokeLinejoin="round" opacity="0.75">
        <path d="M257 231 h16 l-3 7 h-10 z" className="fill-surface" />
        <path d="M265 231 v-8 l7 6 h-7" />
      </g>
      {/* One planned route, from the start on the west shore to the far shore. */}
      <g className="stroke-accent" strokeLinejoin="round" strokeLinecap="round">
        <path d="M70 240 H120 L150 210 H190 V130 H230 M292 130 H360 V64" strokeWidth="2.25" />
        <path d="M230 130 H292" strokeWidth="2.25" strokeDasharray="4 5" />
        <circle cx="70" cy="240" r="5" className="fill-surface" strokeWidth="2" />
        <circle cx="190" cy="130" r="6" className="fill-surface" strokeWidth="1.75" />
        <circle cx="360" cy="130" r="6" className="fill-surface" strokeWidth="1.75" />
        <circle cx="360" cy="64" r="11" strokeWidth="1.25" opacity="0.4" />
        <circle cx="360" cy="64" r="5.5" className="fill-accent" stroke="none" />
      </g>
    </g>
  );
}

const motifs = [ridges, orbits, traces, blocks];
/** Drawings made for one project each. */
const named = { trade: tradePlan, carry: carriedForward, certificate, podium, transit };

export function Cover({
  slug,
  image,
  motif,
  className = "",
}: {
  slug: string;
  image?: string;
  /** Forces a drawing style; by default the slug picks one. */
  motif?: number | keyof typeof named;
  className?: string;
}) {
  const random = seeded(slug);
  const draw = typeof motif === "string" ? named[motif] : motifs[(motif ?? random.seed) % motifs.length];

  return (
    <div className={`relative overflow-hidden rounded-[10px] border border-line bg-surface text-muted ${className}`}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-0 size-full object-cover object-left-top" />
      ) : (
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 size-full transition-transform duration-700 ease-bench group-hover:scale-[1.035]"
        >
          {draw(random)}
        </svg>
      )}
    </div>
  );
}
