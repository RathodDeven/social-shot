/* eslint-disable */
console.log("Starting background.js");

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
  if (message.type === "openPopup") {
    const selectedPost = message.data.selectedPost;
    const selectedComments = message.data.selectedComments;

    console.log("listining in background js", message);

    // Create a new tab for the popup
    chrome.tabs.create(
      {
        url: "/js/index.html",
      },
      function (tab) {
        // Send a message to the newly created tab with the selected post and comments
        setTimeout(() => {
          chrome.tabs.sendMessage(tab.id, {
            type: "selection",
            data: {
              selectedPost: selectedPost,
              selectedComments: selectedComments,
            },
          });
        }, 2000);
        // Focus on the newly created tab
        chrome.tabs.update(tab.id, { active: true });
      }
    );
  }
});

console.log("Finished background.js");
