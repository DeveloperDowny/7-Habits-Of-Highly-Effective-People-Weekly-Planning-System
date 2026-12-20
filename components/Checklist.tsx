"use client";
import { useState } from "react";

/** A quick, unsaved "answer these before you start" filter. */
export default function Checklist({
  id,
  intro,
  questions,
  warning,
  success,
}: {
  id: string;
  intro: string;
  questions: string[];
  warning: string;
  success: string;
}) {
  const [checked, setChecked] = useState<boolean[]>(() => questions.map(() => false));
  const count = checked.filter(Boolean).length;
  const toggle = (i: number) => setChecked(checked.map((c, j) => (j === i ? !c : c)));

  return (
    <>
      <p className="muted">{intro}</p>
      <ul className="list">
        {questions.map((q, i) => (
          <li key={q} className={checked[i] ? "done" : ""}>
            <input id={`${id}-${i}`} type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
            <label
              htmlFor={`${id}-${i}`}
              className="text grow"
              style={{ margin: 0, color: "inherit", fontSize: "1rem" }}
            >
              {i + 1}. {q}
            </label>
          </li>
        ))}
      </ul>
      <div className="callout" aria-live="polite">
        {count === questions.length ? (
          <>{success}</>
        ) : (
          <>
            <b>{warning}</b>
            {count > 0 && <span className="muted small"> · {count} of {questions.length} answered</span>}
          </>
        )}
      </div>
      <p className="muted small">
        This is a quick check, not a saved record. Tick each one only when you can answer it in a sentence.
      </p>
    </>
  );
}
