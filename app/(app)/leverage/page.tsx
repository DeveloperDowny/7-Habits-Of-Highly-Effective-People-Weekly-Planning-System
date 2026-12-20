import Checklist from "@/components/Checklist";

const FILTER_QUESTIONS = [
  "Does this solve a specific pain for a specific person?",
  "Do I know where it will be distributed?",
  "Can I reuse it in more than one format or place?",
  "Will it still be useful in six months?",
  "Does it point to something I own: a list, a product, an experiment?",
  "Will it give me a demand signal: a reply, signup, click or DM?",
  "What am I giving up by making this?",
];

const LADDER: [string, string][] = [
  ["One real insight", "From a customer conversation, an experiment result, or a mistake. Not from a brainstorm."],
  ["One long piece", "A post, thread or short video that says it properly, once."],
  ["Short cuts", "Pull three to five standalone points out of it for other places."],
  ["A reusable asset", "A template, checklist or tiny tool that people can use without you."],
  ["An owned destination", "Every piece links to your email list, a product page or an experiment."],
  ["A measured result", "Count the replies, signups and clicks. Repeat what worked, retire what didn't."],
];

const TRADEOFFS: [string, string][] = [
  ["Trade polish for publishing", "but never for being wrong."],
  ["Trade creation for distribution", "a piece nobody sees is not leverage."],
  ["Trade reach for relevance", "a hundred right readers beat ten thousand wrong ones."],
  ["Trade new content for repurposing", "one idea, many formats."],
  ["Trade trends for evergreen", "build assets that keep working while you sleep."],
  ["Trade rented audience for owned audience", "always give people a path to something you control."],
  ["Trade your taste for audience response", "let replies win arguments."],
  ["Trade vanity metrics for demand signals", "replies, signups and DMs beat likes."],
];

const VALUES: [string, string][] = [
  ["Publishing", "Polishing"],
  ["Consistency", "Going viral"],
  ["A specific audience", "A broad audience"],
  ["The reader's problem", "Your cleverness"],
  ["Repurposing", "Starting from scratch"],
  ["Evergreen", "Trending"],
  ["Owned audience", "Rented reach"],
  ["Replies and signups", "Impressions and likes"],
  ["Building in public", "Building in private"],
  ["Templates and systems", "Willpower"],
  ["Compounding assets", "One-off posts"],
  ["Learning from what lands", "Guessing what will"],
];

export default function LeveragePage() {
  return (
    <>
      <h1>Leverage</h1>
      <p className="muted">
        Content is leverage when it keeps working after you stop. This page is the constitution for it. Open one
        section at a time.
      </p>

      <details className="card" open>
        <summary><h2>The content loop</h2></summary>
        <p><b>Publish → Distribute → Capture demand → Learn → Repurpose or Retire.</b></p>
        <p className="muted">
          Content only counts as leverage when it is seen, when it points somewhere you own, and when you measure
          what came back. Publishing alone is just activity.
        </p>
      </details>

      <details className="card" open>
        <summary><h2>The content leverage filter</h2></summary>
        <Checklist
          id="leverage"
          intro="Before making anything that will take real time, ask:"
          questions={FILTER_QUESTIONS}
          warning="If you can't answer one of these convincingly, reconsider the piece."
          success="Every question has a convincing answer. Make it, then publish it."
        />
      </details>

      <details className="card">
        <summary><h2>Why content is leverage</h2></summary>
        <p>
          Code and content both cost nothing to copy. Content has one extra advantage: it brings demand to you.
          One good piece can answer the same question for a thousand people, and it keeps doing so for years.
        </p>
        <p>
          That fits the rest of this constitution: <b>distribution over building in private</b>, <b>evidence over
          opinions</b>, and <b>small scope</b>. Each piece is a small experiment, and the replies are your data.
        </p>
        <p className="muted small">
          The risk is the same as with projects. It is easy to mistake making content for making progress.
        </p>
      </details>

      <details className="card">
        <summary><h2>The repurposing ladder</h2></summary>
        <ol style={{ paddingLeft: 20, margin: 0 }}>
          {LADDER.map(([h, d]) => (
            <li key={h} style={{ marginBottom: 6 }}>
              <b>{h}.</b> <span className="muted">{d}</span>
            </li>
          ))}
        </ol>
      </details>

      <details className="card">
        <summary><h2>The most important tradeoffs</h2></summary>
        <ul className="list">
          {TRADEOFFS.map(([a, b]) => (
            <li key={a} style={{ display: "block" }}>
              <b>{a}</b> <span className="muted">· {b}</span>
            </li>
          ))}
        </ul>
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
