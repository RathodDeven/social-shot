import React from "react";
import { parseRedditPost } from "../utils/htmlUtils";
import Post from "./Post";
import CommentChain from "./CommentChain";
import html2canvas from "html2canvas";

const CanvasEditorAndExporter = ({
  selectedPost,
  selectedComments,
}: {
  selectedPost?: any;
  selectedComments?: any;
}) => {
  console.log("selectedPost", selectedPost);
  console.log("selectedComments", selectedComments);

  const parsedPost = parseRedditPost(selectedPost);

  console.log("parsedPost", parsedPost);

  const generateImageAndDownload = () => {
    const div = document.getElementById("post-comment-chain-editor");

    if (!div) return;
    html2canvas(div, {
      useCORS: true,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = imgData;
      link.download = "image.png";
      link.click();
    });
  };

  const copyImageToClipboard = async () => {
    const div = document.getElementById("post-comment-chain-editor");

    if (!div) return;
    const canvas = await html2canvas(div, {
      useCORS: true,
    });
    const imgData = canvas.toDataURL("image/png");
    const img = await fetch(imgData);
    const blob = await img.blob();
    const data = [new ClipboardItem({ "image/png": blob })];

    navigator.clipboard.write(data).then(
      function () {
        console.log("Image copied to clipboard");
      },
      function (error) {
        console.error("Error: ", error);
      }
    );
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        justifyItems: "center",
        justifyContent: "center",
      }}
    >
      <div>
        <div
          style={{
            width: "500px",
            background: "#f5c7c4",
            borderRadius: "0.5rem",
            padding: "1rem",
          }}
          id="post-comment-chain-editor"
        >
          <Post parsedPost={parsedPost} />
          {selectedComments?.length > 0 && (
            <CommentChain comments={selectedComments} />
          )}
        </div>
        <div>Preview</div>

        <div>
          <button onClick={generateImageAndDownload}>Save</button>
          <button onClick={copyImageToClipboard}>Copy to clipboard</button>
        </div>
      </div>

      <div>Options here</div>
    </div>
  );
};

export default CanvasEditorAndExporter;
