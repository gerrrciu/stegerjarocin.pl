import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import Instrukcje from "./Instrukcje";
import "./styles/index.css";

const isInstructionsPage = window.location.pathname.replace(/\/+$/, "") === "/instrukcje";
createRoot(document.getElementById("root")!).render(isInstructionsPage ? <Instrukcje /> : <App />);
