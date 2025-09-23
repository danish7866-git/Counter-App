import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CountContext from "./Context/CountContext";

createRoot(document.getElementById("root")).render(
  <CountContext>
    <App />
  </CountContext>
);
