// ---------- Q1: welcome message + current date ----------
function Welcome() {
  return <h2>Welcome to my React app!</h2>;
}

function CurrentDate() {
  return <p>Today is {new Date().toLocaleDateString()}</p>;
}

export function Q1() {
  return (
    <div>
      <Welcome />
      <CurrentDate />
    </div>
  );
}

// ---------- Q2: parent has a hobbies list, child shows each hobby ----------
function Hobby({ name }) {
  return <li>{name}</li>;
}

export function Q2() {
  const hobbies = ["Coding", "Gaming", "Music"];

  return (
    <ul className="pill-list">
      {hobbies.map((hobby) => (
        <Hobby key={hobby} name={hobby} />
      ))}
    </ul>
  );
}

// ---------- Q3: reusable button with custom text and color ----------
function MyButton({ text, color }) {
  return <button style={{ backgroundColor: color }}>{text}</button>;
}

export function Q3() {
  return (
    <div className="row">
      <MyButton text="Save" color="#1f9d6b" />
      <MyButton text="Delete" color="#d6334a" />
      <MyButton text="Cancel" color="#6b7690" />
    </div>
  );
}

// ---------- Q4: profile card (name, age, email) ----------
function ProfileCard({ name, age, email }) {
  return (
    <div className="profile-card">
      <div className="avatar">{name[0]}</div>
      <div>
        <h3>{name}</h3>
        <p>Age: {age}</p>
        <p>Email: {email}</p>
      </div>
    </div>
  );
}

export function Q4() {
  return <ProfileCard name="Sabin" age={20} email="sabin@example.com" />;
}

// ---------- Q5: list of items using .map() ----------
export function Q5() {
  const items = ["Apple", "Banana", "Mango", "Orange"];

  return (
    <ul className="pill-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
