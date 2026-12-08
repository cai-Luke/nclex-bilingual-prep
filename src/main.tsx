import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ClankerApp from "./ClankerApp";
import "./styles.css";

const params = new URLSearchParams(location.search);
const clanker = params.getAll("dev").includes("1") && params.getAll("clanker").includes("1");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {clanker ? <ClankerApp /> : <App />}
  </StrictMode>,
);
