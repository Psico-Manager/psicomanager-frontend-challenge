import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  // Desabilita StrictMode para suprimir warnings de libs legadas no ambiente de dev
  <App />
);
