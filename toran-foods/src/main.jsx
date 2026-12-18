import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import VersionSwitch, { pickVersion } from "./VersionSwitch.jsx";

/* Two designs live side by side for client review:
     v1 → src/v1/   (first build)
     v2 → src/      (current design)
   Only the chosen one is loaded, CSS included, so they never clash. */
const version = pickVersion();
const design =
  version === "1"
    ? Promise.all([import("./v1/App.jsx"), import("./v1/styles/global.css")])
    : Promise.all([import("./App.jsx"), import("./styles/global.css")]);

design.then(([{ default: App }]) => {
  document.documentElement.dataset.design = "v" + version;
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      <VersionSwitch current={version} />
    </StrictMode>
  );
});
