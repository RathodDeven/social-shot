import { useState } from "react";
import "./App.css";
// import useChromeLocalVariables from "./hooks/useChromeLocalVariables";

declare var chrome: any;

function App() {
  const [selectedPost, setSelectedPost] = useState();
  const [selectedComments, setSelectedComments] = useState([]);

  function enableSelection() {
    console.log("enableSelection");
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: `enableSelection`,
      });
    });
  }

  chrome.runtime.onMessage.addListener(function (
    message,
    sender,
    sendResponse
  ) {
    if (message.type === "selection") {
      console.log("message", message);
      setSelectedPost(message.data.selectedPost);
      setSelectedComments(message.data.selectedComments);
    }
  });

  return (
    <div className="App">
      <div
        style={{
          width: "100%",
          padding: "0.1rem",
        }}
      >
        <h1>Social Shot</h1>
        <div>Options // todo </div>
        <button onClick={enableSelection}>Select Post and Comments</button>
      </div>
    </div>
  );
}

export default App;
