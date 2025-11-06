import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
// Opcional: Solo para asegurar la inicialización al inicio
import "./firebase"; 

createRoot(document.getElementById("root")!).render(<App />);