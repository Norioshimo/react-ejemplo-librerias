import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; 
import { ReactEjemploLibrerias } from "./ReactEjemploLibrerias";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReactEjemploLibrerias />
  </StrictMode>,
);
