"use client";
import { useState } from "react";

const QUESTIONS = [
  "Will this help me ship?",
  "Will this help me get users?",
  "Will this give me information about demand?",
  "Will this increase the chance of revenue?",
  "Will this make future projects faster?",
  "Is this necessary right now?",
  "What am I giving up by doing this?",
];

export default function DriftFilter() {
  const [checked, setChecked] = useState<boolean[]>(() => QUESTIONS.map(() => false));
  const count = checked.filter(Boolean).length;
  const toggle = (i: number) => setChecked(checked.map((c, j) => (j === i ? !c : c)));

  return (
    <>
      <p className="muted">Before spending substantial time on anything, ask:</p>
      <ul className="list">
        {QUESTIONS.map((q, i) => (
          <li key={q} className={checked[i] ? "done" : ""}>
            <input
              id={`drift-${i}`}
              type="checkbox"
              checked={checked[i]}
              onChange={() => toggle(i)}
            />
            <label htmlFor={`drift-${i}`} className="text grow" style={{ margin: 0, color: "inherit", fontSize: "1rem" }}>
              {i + 1}. {q}
            </label>
          </li>
        ))}
      </ul>
      <div className="callout" aria-live="polite">
        {count === QUESTIONS.length ? (
          <>Every question has a convincing answer. Go ahead.</>
        ) : (
          <>
            <b>If you can&apos;t answer one of these convincingly, reconsider the work.</b>
            {count > 0 && <span className="muted small"> · {count} of {QUESTIONS.length} answered</span>}
          </>
        )}
      </div>
      <p className="muted small">
        This is a quick check, not a saved record. Tick each one only when you can answer it in a sentence.
      </p>
    </>
  );
}
