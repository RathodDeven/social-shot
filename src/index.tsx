import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

declare var chrome: any;

const root = document.createElement("div");
root.style.background = "white";

// check if the current view is a popup
// const views = chrome.extension.getViews({ type: "popup" });
// if (views.length > 0) {
//   // set the width and height of the root element for the popup view
//   root.style.width = "300px";
//   root.style.height = "400px";
// } else {
// set the width and height of the root element for the full view
root.style.width = "100%";
root.style.height = "100%";
// }

document.body.appendChild(root);
const rootDiv = ReactDOM.createRoot(root);
rootDiv.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
