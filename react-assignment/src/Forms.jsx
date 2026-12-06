// ===== SECTION 3: FORMS (Q11 - Q15) =====
import { useState } from "react";
import { isEmail } from "./validators";

// ---------- Q11: simple login form ----------
export function Q11() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Logging in as " + username);
  }

  return (
    <form className="stack narrow" onSubmit={handleSubmit}>
      <input
        placeholder="Username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button type="submit">Login</button>
      {message && <p className="success">{message}</p>}
    </form>
  );
}

// ---------- Q12: controlled single input, show the value below ----------
export function Q12() {
  const [value, setValue] = useState("");

  return (
    <div className="stack">
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Type something"
      />
      <p>You typed: <strong>{value}</strong></p>
    </div>
  );
}

// ---------- Q13: validation for email and password ----------
export function Q13() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    if (!isEmail(email)) {
      newErrors.email = "Enter a valid email";
    }
    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setMessage("Form is valid!");
    } else {
      setMessage("");
    }
  }

  return (
    <form className="stack narrow" onSubmit={handleSubmit}>
      <input placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
      {errors.email && <small className="error">{errors.email}</small>}

      <input
        type="password"
        placeholder="Password (6+ characters)"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {errors.password && <small className="error">{errors.password}</small>}

      <button type="submit">Submit</button>
      {message && <p className="success">{message}</p>}
    </form>
  );
}

// ---------- Q14: multi-step form ----------
export function Q14() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");
  const [finished, setFinished] = useState(false);

  function startAgain() {
    setStep(1);
    setName("");
    setAddress("");
    setCard("");
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="stack narrow">
        <p className="success">All done! Here is what you entered:</p>
        <p>Name: {name}</p>
        <p>Address: {address}</p>
        <p>Card number: {card}</p>
        <button className="secondary" onClick={startAgain}>Start again</button>
      </div>
    );
  }

  return (
    <div className="stack narrow">
      <h3>Step {step} of 3</h3>

      {step === 1 && <input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />}
      {step === 2 && <input placeholder="Address" value={address} onChange={(event) => setAddress(event.target.value)} />}
      {step === 3 && <input placeholder="Card number" value={card} onChange={(event) => setCard(event.target.value)} />}

      <div className="row">
        {step > 1 && <button className="secondary" onClick={() => setStep(step - 1)}>Back</button>}
        {step < 3 && <button onClick={() => setStep(step + 1)}>Next</button>}
        {step === 3 && <button onClick={() => setFinished(true)}>Submit</button>}
      </div>
    </div>
  );
}

// ---------- Q15: multiple checkboxes, show what is selected ----------
export function Q15() {
  const options = ["React", "Python", "C", "JavaScript"];
  const [selected, setSelected] = useState([]);

  function toggle(option) {
    if (selected.includes(option)) {
      setSelected(selected.filter((item) => item !== option));
    } else {
      setSelected([...selected, option]);
    }
  }

  return (
    <div className="stack">
      {options.map((option) => (
        <label key={option} className="check">
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => toggle(option)}
          />
          {option}
        </label>
      ))}
      <p>Selected: <strong>{selected.length > 0 ? selected.join(", ") : "none"}</strong></p>
    </div>
  );
}
