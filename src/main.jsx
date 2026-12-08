import { createRoot } from "react-dom/client";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import App from "./App.jsx";
import "./index.css";

// StrictMode is left off so the opening sequence plays once in development.
// React's development remount would otherwise fade the wordmark in twice.
createRoot(document.getElementById("root")).render(<App />);
