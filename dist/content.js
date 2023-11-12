/* eslint-disable */

// change background of the post, if the hovered element has a Classname of "Post"
console.log("Chrome Extension ready to go!");

let selectedPost;
let selectedComments = [];

const selectedDivBorder = "4px solid green ";
const unselectedDivBorder = "4px solid orange";

const createAndAppendButton = () => {
  const button = document.createElement("button");
  button.innerText = "Done";
  button.style.position = "fixed";
  button.style.top = "0";
  button.style.left = "0";
  button.style.zIndex = "9999";
  button.style.backgroundColor = "green";
  button.style.color = "white";
  button.style.padding = "10px";
  button.style.fontSize = "16px";
  button.style.border = "none";
  button.style.borderRadius = "5px";
  button.style.cursor = "pointer";
  button.style.outline = "none";
  button.style.fontFamily = "sans-serif";
  button.style.fontWeight = "bold";
  button.style.textTransform = "uppercase";
  button.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";
  button.id = "selectionDoneButton";
  document.body.appendChild(button);

  return button;
};

const createAndAppendStatsDiv = () => {
  const div = document.createElement("div");
  div.style.position = "fixed";
  div.style.top = "100px";
  div.style.left = "10px";
  div.style.zIndex = "9999";
  div.style.backgroundColor = "green";
  div.style.color = "white";
  div.style.padding = "10px";
  div.style.fontSize = "16px";
  div.style.border = "none";
  div.style.borderRadius = "5px";
  div.style.cursor = "pointer";
  div.style.outline = "none";
  div.style.fontFamily = "sans-serif";
  div.style.fontWeight = "bold";
  div.style.textTransform = "uppercase";
  div.style.boxShadow = "0 0 10px rgba(0,0,0,0.5)";
  div.id = "selectionStatsDiv";
  document.body.appendChild(div);

  console.log("div", div);

  return div;
};

const updateStatsDiv = () => {
  // showing stats like number of posts and comments selected
  const div = document.getElementById("selectionStatsDiv");
  if (!div) {
    return;
  }

  div.innerHTML = `
    <div>Post: ${selectedPost ? "✅ Selected" : "❌ Selected"}</div>
    <div>Comments: ${selectedComments.length}</div>
  `;

  console.log("selectedComments", selectedComments);
};

const updates = () => {
  updateStatsDiv();
};

const postListener = (event) => {
  event.preventDefault();
  event.stopPropagation();

  const post = event.target.closest(".Post");
  const content = post.innerHTML;

  if (!post) {
    return;
  }

  if (selectedPost) {
    selectedPost = null;
    post.style.border = unselectedDivBorder;
  } else {
    selectedPost = content;
    post.style.border = selectedDivBorder;
  }

  updates();
};

const commentListener = (event) => {
  event.preventDefault();
  event.stopPropagation();

  const comment = event.target.closest(".Comment");
  const content = comment.innerHTML;

  const parent = comment.parentElement;
  const computedStyle = getComputedStyle(parent);
  const paddingLeft = computedStyle.getPropertyValue("padding-left");
  console.log(paddingLeft);
  const paddingInPx = parseInt(
    paddingLeft.substring(0, paddingLeft.length - 2)
  );

  const childrenNumber = (paddingInPx - 16) / 21;
  console.log(childrenNumber);

  const selectedComment = {
    content,
    childrenNumber,
  };

  if (!comment) {
    return;
  }

  // check if the post is already selected
  const index = selectedComments.indexOf(selectedComment);
  if (index === -1) {
    selectedComments.push(selectedComment);
    comment.style.border = selectedDivBorder;
  } else {
    selectedComments.splice(index, 1);
    comment.style.border = unselectedDivBorder;
  }

  updates();
};

const addEvenntListenersToPostsAndComments = () => {
  const posts = document.getElementsByClassName("Post");

  Array.from(posts).forEach((post) => {
    post.style.border = unselectedDivBorder;
    post.addEventListener("click", postListener);
  });

  const comments = document.getElementsByClassName("Comment");

  Array.from(comments).forEach((comment) => {
    comment.style.border = unselectedDivBorder;
    comment.addEventListener("click", commentListener);
  });
};

function sortSelectedComments(selectedComments) {
  // sort the selected comments based on what comment comes first inn the dom

  // get all the comments
  const comments = document.getElementsByClassName("Comment");

  // create a map of comment and its index
  const commentIndexMap = {};

  Array.from(comments).forEach((comment, index) => {
    commentIndexMap[comment.innerHTML] = index;
  });

  // sort the selected comments based on the index
  selectedComments.sort((a, b) => {
    return commentIndexMap[a.content] - commentIndexMap[b.content];
  });

  return selectedComments;
}

// eslint-disable-next-line no-undef
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === "enableSelection") {
    // add a button to the page on top left saying "Done"

    // check if button already exists
    const buttonExists = document.getElementById("selectionDoneButton");
    console.log("buttonExists", buttonExists);
    if (buttonExists) {
      return;
    }

    const button = createAndAppendButton();

    // add evennt listeners to post and comments
    addEvenntListenersToPostsAndComments();

    // create a div that shows number of post and comments selected
    createAndAppendStatsDiv();

    // upon clicking the button send a message to the app
    // upon clicking the button send a message to the app
    button.addEventListener("click", function () {
      // remove the button from the page
      const button = document.getElementById("selectionDoneButton");
      if (button) {
        button.remove();
      }

      // remove the stats div from the page
      const div = document.getElementById("selectionStatsDiv");
      if (div) {
        div.remove();
      }

      // remove the canvas from the page
      const canvas = document.getElementById("previewCanvas");
      if (canvas) {
        canvas.remove();
      }

      // remove the border from the posts and comments
      const posts = document.getElementsByClassName("Post");

      Array.from(posts).forEach((post) => {
        post.style.border = "none";
        post.removeEventListener("click", postListener);
      });

      const comments = document.getElementsByClassName("Comment");

      Array.from(comments).forEach((comment) => {
        comment.style.border = "none";
        comment.removeEventListener("click", commentListener);
      });

      const sortedSelectedComments = sortSelectedComments(selectedComments);

      // open the popup and send a message with the selected post and comments
      chrome.runtime.sendMessage({
        type: "openPopup",
        data: {
          selectedPost: selectedPost,
          selectedComments: sortedSelectedComments,
        },
      });

      selectedPost = null;
      selectedComments = [];
    });
  }
});
