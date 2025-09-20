import "modern-normalize";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ModalFormPage from "./ModalFormPage";
import ModalProvider from "./providers/ModalProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ModalFormPage />
    <ModalProvider />
  </StrictMode>
);
