// ===== SECTION 5: React.memo (Q21 - Q25) =====
// HOW TO SEE IT WORKING: open the browser console (press F12).
// Every child below prints a message each time it is drawn.
import { useState, useEffect, memo, useCallback } from "react";

// ---------- Q21: parent passes a prop to a memoized child ----------
const Child21 = memo(function Child21({ name }) {
  console.log("Q21 Child rendered");
  return <p>Hello, {name}</p>;
});

export function Q21() {
  const [count, setCount] = useState(0);

  return (
    <div className="stack">
      <button onClick={() => setCount(count + 1)}>Parent clicks: {count}</button>
      <Child21 name="Sabin" />
      <p className="hint">The child logs only once, not on every click.</p>
    </div>
  );
}

// ---------- Q22: counter + memoized list of unrelated items ----------
const ItemList = memo(function ItemList({ items }) {
  console.log("Q22 ItemList rendered");
  return (
    <ul className="pill-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
});

// Defined OUTSIDE the component so it is the very same list every time.
// (A list created inside would be a "new" list on each redraw and memo would not help.)
const staticItems = ["Pen", "Book", "Bag"];

export function Q22() {
  const [count, setCount] = useState(0);

  return (
    <div className="stack">
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <ItemList items={staticItems} />
    </div>
  );
}

// ---------- Q23: heavy calculation component with memo ----------
const HeavyCalc = memo(function HeavyCalc({ number }) {
  console.log("Q23 HeavyCalc rendered (slow!)");

  let result = 0;
  for (let i = 0; i < 300_000_000; i++) {
    result += 1;
  }

  return <p>Heavy result for {number}: {result}</p>;
});

export function Q23() {
  const [count, setCount] = useState(0);

  return (
    <div className="stack">
      <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>
      <HeavyCalc number={5} />
      <p className="hint">The slow loop runs once. Clicking stays instant.</p>
    </div>
  );
}

// ---------- Q24: todo list; the list is memoized so typing does not redraw it ----------
const TodoList = memo(function TodoList({ todos, onDelete }) {
  console.log("Q24 TodoList rendered");
  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <li key={index}>
          {todo}
          <button className="secondary tiny" onClick={() => onDelete(index)}>x</button>
        </li>
      ))}
    </ul>
  );
});

export function Q24() {
  const [todos, setTodos] = useState(["Learn React", "Do assignment"]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (input.trim() === "") return;
    setTodos([...todos, input]);
    setInput("");
  }

  // useCallback keeps the SAME function between redraws.
  // Without it, memo would see a "new" onDelete prop every time and redraw anyway.
  const deleteTodo = useCallback((index) => {
    setTodos((oldTodos) => oldTodos.filter((todo, i) => i !== index));
  }, []);

  return (
    <div className="stack">
      <div className="row">
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="New todo" />
        <button onClick={addTodo}>Add</button>
      </div>
      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}

// ---------- Q25: live clock; the static header does not redraw ----------
const StaticHeader = memo(function StaticHeader() {
  console.log("Q25 StaticHeader rendered");
  return <h3>Live Clock (this header never re-renders)</h3>;
});

export function Q25() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="stack">
      <StaticHeader />
      <p className="clock">{time.toLocaleTimeString()}</p>
    </div>
  );
}
