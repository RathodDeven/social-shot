/* eslint-disable */

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
  if (message.type === "openPopup") {
    const selectedPost = message.data.selectedPost;
    const selectedComments = message.data.selectedComments;

    // create a new window for the popup
    chrome.windows.create(
      {
        url: "index.html",
        type: "popup",
        width: 400,
        height: 600,
      },
      function (window) {
        // send a message to the popup with the selected post and comments
        chrome.tabs.sendMessage(window.tabs[0].id, {
          type: "selection",
          data: {
            selectedPost: selectedPost,
            selectedComments: selectedComments,
          },
        });
      }
    );
  }
});
