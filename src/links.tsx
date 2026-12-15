import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LinksPage } from "./components/links/LinksPage";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LinksPage />
  </StrictMode>,
);
