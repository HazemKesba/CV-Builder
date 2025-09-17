import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App";
import "./index.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";
import ReactDOM from "react-dom";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
    faCaretDown,
    faEnvelope,
    faPhone,
    faLocationDot,
    faArrowUp,
    faArrowDown,
    faTrashCan,
    faPlus,
    faCheck,
    faPen,
} from "@fortawesome/free-solid-svg-icons";

library.add(
    faCaretDown,
    faEnvelope,
    faPhone,
    faLocationDot,
    faArrowUp,
    faArrowDown,
    faTrashCan,
    faPlus,
    faCheck,
    faPen
);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
