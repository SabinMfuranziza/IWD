import { useState } from "react";
import { SECTIONS, QUESTIONS } from "./questions";

function TextWithCode({ text }) {
  const pieces = text.split("`");
  return (
    <>
      {pieces.map((piece, i) => (i % 2 === 1 ? <code key={i}>{piece}</code> : piece))}
    </>
  );
}

export default function App() {
  // The only state of the whole app: which question number is open.
  const [current, setCurrent] = useState(1);

  const question = QUESTIONS.find((q) => q.number === current);
  const sectionQuestions = QUESTIONS.filter((q) => q.section === question.section);

  function openSection(sectionName) {
    const first = QUESTIONS.find((q) => q.section === sectionName);
    setCurrent(first.number);
  }

  const Demo = question.component;

  return (
    <div className="page">
      <header className="top">
        <h1>React Assignment</h1>
        <p>30 small examples. Pick a section, then a question.</p>
      </header>

      <nav className="tabs" aria-label="Sections">
        {SECTIONS.map((name) => (
          <button
            key={name}
            className={name === question.section ? "tab active" : "tab"}
            onClick={() => openSection(name)}
          >
            {name}
          </button>
        ))}
      </nav>

      <nav className="chips" aria-label="Questions">
        {sectionQuestions.map((q) => (
          <button
            key={q.number}
            className={q.number === current ? "chip active" : "chip"}
            onClick={() => setCurrent(q.number)}
          >
            <span className="chip-number">Q{q.number}</span> {q.title}
          </button>
        ))}
      </nav>

      <main className="question">
        <h2>Q{question.number}. {question.title}</h2>

        <div className="layout">
          <section className="stage">
            {/* key={current} gives every question a fresh start when you switch */}
            <Demo key={current} />
          </section>

          <aside className="notes">
            <h3>What it shows</h3>
            <p><TextWithCode text={question.idea} /></p>
          </aside>
        </div>
      </main>

      <footer className="pager">
        <button className="pager-btn" disabled={current === 1} onClick={() => setCurrent(current - 1)}>
          Previous
        </button>
        <span>{current} of {QUESTIONS.length}</span>
        <button
          className="pager-btn"
          disabled={current === QUESTIONS.length}
          onClick={() => setCurrent(current + 1)}
        >
          Next
        </button>
      </footer>
    </div>
  );
}
