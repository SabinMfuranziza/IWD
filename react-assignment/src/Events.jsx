import { useState } from "react";

// ---------- Q6: ON / OFF toggle ----------
export function Q6() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button className={isOn ? "toggle on" : "toggle"} onClick={() => setIsOn(!isOn)}>
      {isOn ? "ON" : "OFF"}
    </button>
  );
}

// ---------- Q7: counter ----------
export function Q7() {
  const [count, setCount] = useState(0);

  return (
    <div className="stack">
      <h2 className="big-number">Count: {count}</h2>
      <div className="row">
        <button className="secondary" onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}

// ---------- Q8: background changes on hover ----------
export function Q8() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={hovered ? "hover-box is-hovered" : "hover-box"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      Hover over me
    </div>
  );
}

// ---------- Q9: form logs input to console on submit ----------
export function Q9() {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log("User typed:", text);
  }

  return (
    <form className="stack" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type here"
      />
      <button type="submit">Submit</button>
      <p className="hint">Submit, then open the browser console (press F12) to see the message.</p>
    </form>
  );
}

// ---------- Q10: dropdown that shows / hides options ----------
export function Q10() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Choose a fruit");
  const options = ["Apple", "Banana", "Mango"];

  function choose(option) {
    setSelected(option);
    setOpen(false);
  }

  return (
    <div className="dropdown">
      <button className="secondary dropdown-trigger" onClick={() => setOpen(!open)}>
        {selected} ▾
      </button>

      {open && (
        <ul className="dropdown-menu">
          {options.map((option) => (
            <li key={option} onClick={() => choose(option)}>
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
