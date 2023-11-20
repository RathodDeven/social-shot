import React from "react";
import { parseRedditPost } from "../utils/htmlUtils";
import Post from "./Post";
import CommentChain from "./CommentChain";
import html2canvas from "html2canvas";
import { darkTheme } from "../utils/colors";
import { size } from "../utils/size";

const CanvasEditorAndExporter = ({
  selectedPost,
  selectedComments,
}: {
  selectedPost?: any;
  selectedComments?: any;
}) => {
  const parsedPost = parseRedditPost(selectedPost);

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
      <div
        style={{
          padding: "15px",
          borderRadius: "10px",
          backgroundColor: "#3f3f40",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            gap: "20px",
            width: "100%",
            marginBottom: "10px",
          }}
        >
          <button
            style={{
              width: "100%",
              padding: "10px",
              fontSize: size.text2,
              fontWeight: "bolder",
              borderRadius: "10px",
              cursor: "pointer",
            }}
            onClick={generateImageAndDownload}
          >
            Download
          </button>
          <button
            style={{
              width: "100%",
              fontSize: size.text2,
              fontWeight: "bolder",
              borderRadius: "10px",
              cursor: "pointer",
            }}
            onClick={copyImageToClipboard}
          >
            Copy to clipboard
          </button>
        </div>
        <div style={{ marginBottom: "10px", fontWeight: "bold" }}>Preview</div>
        <div
          style={{
            width: "700px",
            background: darkTheme.background,
            color: darkTheme.primaryText,
            padding: "10px",
          }}
          id="post-comment-chain-editor"
        >
          <Post parsedPost={parsedPost} />
          {selectedComments?.length > 0 && (
            <>
              {/* horizontal line */}
              <div
                style={{
                  padding: "0px 10px",
                  marginTop: "10px",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "0.5px",
                    backgroundColor: darkTheme.border,
                  }}
                />
              </div>
              <CommentChain comments={selectedComments} />
            </>
          )}
        </div>
      </div>

      {/* <div>
        <div>
          <button onClick={generateImageAndDownload}>Save</button>
          <button onClick={copyImageToClipboard}>Copy to clipboard</button>
        </div>
      </div> */}
    </div>
  );
};

export default CanvasEditorAndExporter;
