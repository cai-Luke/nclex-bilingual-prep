import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ClankerApp from "./ClankerApp";
import "./styles.css";

const clanker = document.documentElement.dataset.clanker === "1";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {clanker ? <ClankerApp /> : <App />}
  </StrictMode>,
);
