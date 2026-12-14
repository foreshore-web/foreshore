/*
 * The lighthouse from the hero photo, going up one step at a time:
 * plot staked out, drawn, marked up, under construction, lit.
 * Every stage shares the same 200 x 220 drawing, with the ground at y=210.
 */
const TOWER = "M64 210 L78 98 H122 L136 210 Z";
const ROOF = "M76 62 L100 40 L124 62 Z";
const PORCH = "M85 176 L100 164 L115 176 Z";

/* The finished shape as lines only, used for the plan and the marked-up plan. */
const Plan = () => (
  <>
    <path d={TOWER} />
    <path d={ROOF} />
    <path d={PORCH} />
    <path d="M100 40 V30 M84 62 V92 M116 62 V92 M66 92 H134 V98 H66 Z M68 92 V80 H132 V92" />
    <path d="M91 210 V176 H109 V210 M94 122 H106 V140 H94 Z" />
  </>
);

/* Lower walls up to y=150, with the clapboard lines. */
const Boards = ({ from }: { from: number }) => (
  <g className="lh-board">
    {Array.from({ length: Math.floor((208 - from) / 8) }, (_, i) => {
      const y = from + 8 + i * 8;
      const inset = (210 - y) / 8;
      return <path key={y} d={`M${64 + inset} ${y} H${136 - inset}`} />;
    })}
  </g>
);

const Door = () => (
  <>
    <path className="lh-wall lh-trim" d="M91 210 V176 H109 V210" />
    <path className="lh-green" d={PORCH} />
  </>
);

const STAGES = [
  /* Plot staked out with string */
  <g key="plot">
    <path className="lh-string" d="M44 180 Q100 192 156 180" />
    <path className="lh-timber" d="M44 170 V210 M156 170 V210" />
    <path className="lh-timber" d="M100 210 V82" />
    <path className="lh-green" d="M101 82 L156 101 L101 120 Z" />
  </g>,

  /* Drawn */
  <g key="plan" className="lh-plan">
    <Plan />
  </g>,

  /* Marked up in green pencil: a ring round the lamp, a window moved down */
  <g key="marks">
    <g className="lh-plan lh-plan-firm">
      <Plan />
    </g>
    <g className="lh-mark">
      <ellipse cx="100" cy="68" rx="46" ry="38" />
      <path d="M116 131 C136 133 136 152 117 153 M123 147 L116 153 L124 158" />
      <path d="M94 146 H106 V160 H94 Z" />
    </g>
  </g>,

  /* Half built, with the frame showing and scaffolding up both sides */
  <g key="build">
    <path className="lh-timber" d="M71.5 150 L78 98 H122 L128.5 150 M100 98 V150 M75 122 H125 M78 98 L100 122 L122 98" />
    <path className="lh-wall" d="M64 210 L71.5 150 H128.5 L136 210 Z" />
    <Boards from={150} />
    <path className="lh-trim" d="M64 210 L71.5 150 M136 210 L128.5 150" />
    <Door />
    <path className="lh-scaffold" d="M40 210 V88 M56 210 V88 M144 210 V88 M160 210 V88 M34 172 H62 M34 134 H66 M34 100 H72 M138 172 H166 M134 134 H166 M128 100 H166 M40 172 L56 134 M160 172 L144 134" />
  </g>,

  /* Finished, lamp lit */
  <g key="live">
    <path className="lh-beam" d="M84 76 L0 52 V100 Z M116 76 L200 52 V100 Z" />
    <path className="lh-wall" d={TOWER} />
    <Boards from={98} />
    <path className="lh-trim" d="M64 210 L78 98 M136 210 L122 98" />
    <path className="lh-green" d="M84 62 H116 V92 H84 Z" />
    <path className="lh-lamp" d="M89 68 H111 V84 H89 Z" />
    <path className="lh-roof" d={ROOF} />
    <path className="lh-trim" d="M100 40 V30 M68 92 V80 H132 V92 M84 80 V92 M116 80 V92" />
    <path className="lh-wall" d="M66 92 H134 V98 H66 Z" />
    <path className="lh-wall lh-trim" d="M94 146 H106 V160 H94 Z" />
    <Door />
  </g>,
];

/* Steps beyond the fifth repeat the finished lighthouse. */
export default function LighthouseStage({ step }: { step: number }) {
  return (
    <svg className="stage" viewBox="0 0 200 212" aria-hidden="true">
      {STAGES[Math.min(step, STAGES.length - 1)]}
    </svg>
  );
}
