// Kurukshetra before the first arrow: two armies, and Arjuna's bow set down between them.
// Fixed along the bottom of the screen, in front of the page, which scrolls behind it.
// One army is drawn on the right and mirrored for the left. Ranks run back to front.
const RANKS = [
  { y: 212, scale: 0.8, step: 21, tone: 26 },
  { y: 236, scale: 1.05, step: 27, tone: 40 },
  { y: 266, scale: 1.4, step: 36, tone: 60 },
  { y: 306, scale: 1.85, step: 50, tone: 88 },
];
const GAP = 120;
const REACH = 1900;

// Seeded so every build draws the same field.
function random(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const rand = random(18);
const ranks = RANKS.map(({ y, scale, step, tone }, rank) => {
  const figures = [];
  for (let x = GAP + (3 - rank) * 16, i = 0; x < REACH; x += step * (0.88 + rand() * 0.24), i++) {
    const kind = i % 9 === 4 ? "flag" : i % 13 === 8 ? "parasol" : i % 4 === 2 ? "archer" : "spear";
    figures.push({ kind, x: Math.round(x), y: Math.round(y + rand() * 5) });
  }
  return { scale, tone, figures };
});

const body =
  "M-6 0L-4-18L-8-22L-7-40Q0-46 7-40L8-22L5-17L8 0H3L0-15L-1 0ZM-5-47Q-6-56 0-57Q6-56 5-47Q0-42-5-47ZM-6-52Q-5-60 0-68Q5-60 6-52Z";

export default function Battlefield() {
  return (
    <div className="front" aria-hidden="true">
      <svg className="field" viewBox="-1900 0 3800 330" fill="var(--bg)" stroke="currentColor">
        <defs>
          <g id="k-spear">
            <path d="M9 0L-9-92M-9-92L-12-97L-12-108L-6-98Z" />
            <path d={body} />
            <circle cx="-5" cy="-31" r="11" />
            <circle cx="-5" cy="-31" r="7.5" />
            <circle cx="-5" cy="-31" r="2" />
          </g>
          <g id="k-archer">
            <path d="M4-44L15-66M7-43L19-63M10-41L22-60" />
            <path d={body} />
            <path d="M-12-66Q-15-60-18-54Q-28-42-22-33Q-28-24-18-12Q-15-6-12 0Z" />
            <path d="M-5-38L-22-33L-4-32" />
          </g>
          <g id="k-flag">
            <path d="M6 0V-128M6-126Q22-134 34-124Q46-116 62-122L40-111L56-102Q40-98 30-105Q18-112 6-104Z" />
            <path d={body} />
          </g>
          <g id="k-parasol">
            <path d="M4 0V-104M-22-88Q-18-108 4-110Q26-108 30-88Q26-84 21-88Q17-84 13-88Q8-84 4-88Q0-84-5-88Q-9-84-13-88Q-18-84-22-88ZM4-110V-117M4-110Q-6-102-5-88M4-110Q14-102 13-88" />
            <path d={body} />
          </g>
          <g id="k-army">
            {ranks.map(({ scale, tone, figures }, i) => (
              <g key={i} stroke={`color-mix(in srgb, var(--art) ${tone}%, var(--bg))`}>
                {figures.map((f) => (
                  <use key={f.x} href={`#k-${f.kind}`} transform={`translate(${f.x} ${f.y})scale(${scale})`} />
                ))}
              </g>
            ))}
          </g>
        </defs>
        <use href="#k-army" />
        <use href="#k-army" transform="scale(-1 1)" />

        <g className="bow" transform="translate(0 312) rotate(9)">
          <path d="M0-250V-4" />
          <path d="M0-250Q-12-248-13-236Q-14-222-26-206Q-52-170-22-134L-22-120Q-52-84-26-48Q-14-32-13-18Q-12-6 0-4Q-6-10-7-20Q-8-36-19-52Q-42-86-14-118L-14-136Q-42-168-19-202Q-8-218-7-234Q-6-244 0-250Z" />
          <path d="M-23-133H-13M-23-129H-13M-23-125H-13M-23-121H-13M-29-200L-19-196M-31-196L-21-192M-29-54L-19-58M-31-58L-21-62" />
        </g>
        <g className="bow" transform="translate(-2 192) rotate(-34)">
          <path d="M0 0Q-6-40 0-84" />
          <path d="M0-84Q-24-92-20-118Q-14-142 2-150Q20-138 22-116Q22-92 0-84Z" />
          <path d="M0-90Q-13-98-11-114Q-8-128 2-132Q13-126 13-112Q12-98 0-90Z" />
          <path fill="currentColor" d="M0-96Q-7-102-5-111Q1-106 7-111Q8-101 0-96Z" />
          <path d="M-1-76L-17-84M0-70L16-80M-2-64L-18-72M-1-58L15-68M-3-52L-17-60M-2-46L13-56M-3-40L-15-48M-3-34L10-43" />
        </g>
        <g className="bow">
          <path d="M44 314L62 214M59 230L53 219L58 208L62 214L69 211L70 223ZM62 316L92 222M88 236L83 224L90 214L92 222L100 220L99 232Z" />
          <path d="M-1900 316H1900M-90 322H-20M-6 326H70M96 321H180M-240 325H-130" />
        </g>
      </svg>
    </div>
  );
}
