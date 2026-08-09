import React from "react";
import { createRoot } from "react-dom/client";
import { App3 } from "./App3.jsx";
// import App from "./App.jsx";
// import MessageUpdate from "./components/MessageUpdate.jsx";

const root = createRoot(document.getElementById("root"));
root.render(
    <>
        {/* <MessageUpdate /> */}
        <App3 />
    </>
);
