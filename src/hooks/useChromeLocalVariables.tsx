import React, { useEffect } from "react";

declare var chrome: any;

const useChromeLocalVariables = (
  variableName: string
): {
  variable: any;
  setVariable: (value: any) => void;
} => {
  // json object to store all variables

  const [variable, setVariable] = React.useState(null);

  const fetchAndSetVariableFromChromeStorage = () => {
    console.log("fetching variable from chrome storage");
    // get from chrome storage
    chrome.storage.local.get([variableName], (result: any) => {
      console.log("Value currently is " + result[variableName]);
      setVariable(result[variableName]);
    });
  };

  useEffect(() => {
    fetchAndSetVariableFromChromeStorage();

    chrome.runtime.onMessage.addListener((request) => {
      if (request.action === `update${variableName}`) {
        fetchAndSetVariableFromChromeStorage();
      }
    });
  }, []);

  const setChromeLocalVariable = (value: any): void => {
    setVariable(value);
    chrome.storage.local.set({ [variableName]: value }, () => {
      console.log(`${variableName} is set to ${value}`);
    });
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: `update${variableName}`,
        value: value,
      });
    });
  };

  return {
    variable,
    setVariable: setChromeLocalVariable,
  };
};

export default useChromeLocalVariables;
