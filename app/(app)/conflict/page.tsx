const VALUES: [string, string][] = [
  ["Her feelings", "Being logically right"],
  ["Connection", "Solving"],
  ["Acknowledgment", "Questions"],
  ["Staying present", "Silent distance"],
  ["Slowness and softness", "Speed"],
  ["Repair", "Winning"],
  ["Both our needs", "One person's coping"],
  ["The long term", "This one argument"],
];

const TRADEOFFS: [string, string][] = [
  [
    "Trade questions for acknowledgment.",
    "Feelings first, logic later. \u201CThat sounds really frustrating\u201D comes before \u201Cwhy.\u201D",
  ],
  [
    "Trade silent space for a stated pause.",
    "Never just go quiet. Say: \u201CI\u2019m here. I need 20 minutes to settle. I\u2019ll come back at ___.\u201D",
  ],
  [
    "Trade fixing for soothing.",
    "Her upset isn\u2019t a problem to solve. It\u2019s a need to be met.",
  ],
  [
    "Trade speed for slowness.",
    "If it\u2019s fast and charged, slow my voice, my breathing and my replies. Slowing down protects me too.",
  ],
  [
    "Trade being right for being close.",
    "Reality can wait until we\u2019re both calm.",
  ],
  [
    "Trade self-erasure for sustainability.",
    "My limits count as much as hers. Neither of us gets consumed.",
  ],
];

const LOOP = ["Pause", "Acknowledge", "Soothe", "Understand", "Solve (later)", "Repair"];

export default function ConflictPage() {
  return (
    <>
      <h1>Conflict Constitution</h1>
      <p className="muted">
        For when things get tense. Read it before you need it. Open one section at a time.
      </p>

      <details className="card" open>
        <summary><h2>North star</h2></summary>
        <p>
          Build a relationship where both of us feel heard, safe and not drained, and where conflicts get
          repaired, not won.
        </p>
      </details>

      <details className="card" open>
        <summary><h2>The loop</h2></summary>
        <p><b>{LOOP.join(" → ")}</b></p>
        <p className="muted small">
          Solving comes late on purpose. Most of the work happens before it.
        </p>
      </details>

      <details className="card">
        <summary><h2>The override</h2></summary>
        <p><b>Her signal beats my default.</b></p>
        <p>
          My default is to give space. But if she says &ldquo;I&apos;m fine&rdquo; and goes quiet, I check in
          gently instead of leaving.
        </p>
        <div className="callout">
          &ldquo;I&apos;m not going anywhere. Want to talk, or just sit together?&rdquo;
        </div>
      </details>

      <details className="card">
        <summary><h2>The key tradeoffs</h2></summary>
        <ol style={{ paddingLeft: 20, margin: 0 }}>
          {TRADEOFFS.map(([a, b]) => (
            <li key={a} style={{ marginBottom: 8 }}>
              <b>{a}</b> <span className="muted">{b}</span>
            </li>
          ))}
        </ol>
      </details>

      <details className="card">
        <summary><h2>Value more / value less</h2></summary>
        <table className="values">
          <thead>
            <tr><th>Value more</th><th>Value less</th></tr>
          </thead>
          <tbody>
            {VALUES.map(([a, b]) => (
              <tr key={a}><td>{a}</td><td className="muted">{b}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
