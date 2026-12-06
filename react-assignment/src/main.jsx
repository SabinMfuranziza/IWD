import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Note: we do NOT use <StrictMode> here on purpose. In development it runs every
// component twice, which would make the console.log demos in Memo.jsx print twice
// and confuse the "it only renders once" explanation.
createRoot(document.getElementById("root")).render(<App />);
