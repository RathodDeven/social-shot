import React from "react";
import { ParsedPostType } from "../utils/htmlUtils";
import { size } from "../utils/size";
import { darkTheme } from "../utils/colors";

const Post = ({ parsedPost }: { parsedPost: ParsedPostType }) => {
  console.log("parsedPost", parsedPost);
  return (
    <div
      style={{
        textAlign: "left",
      }}
    >
      <div
        style={{
          paddingTop: "5px",
          paddingBottom:
            parsedPost?.posterValue || parsedPost?.imageUrl ? "5px" : "0px",
          paddingLeft: "10px",
          paddingRight: "10px",
        }}
      >
        {/* subriddet author and time */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "row",
            gap: "5px",
            fontSize: size.text3,
          }}
        >
          {parsedPost?.subreddit?.iconUrl && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
                gap: "5px",
              }}
            >
              <img
                src={parsedPost?.subreddit?.iconUrl}
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "100%",
                }}
              />
              <div
                style={{
                  fontWeight: "bold",
                }}
              >
                {parsedPost?.subreddit?.name}
              </div>
            </div>
          )}

          <div
            style={{
              color: darkTheme.secondaryText,
            }}
          >
            Posted by {parsedPost?.author} {parsedPost?.postedDateTime}
          </div>
        </div>

        <div
          style={{
            fontSize: size.text1,
            fontWeight: 700,
            lineHeight: "24px",
            marginTop: "10px",
            marginBottom: "5px",
            marginRight: "20px",
          }}
        >
          {parsedPost?.title}
        </div>
      </div>
      {parsedPost?.posterValue ? (
        <>
          <img src={parsedPost?.posterValue} alt="post" width="100%" />
        </>
      ) : (
        <>
          {parsedPost?.imageUrl && (
            <img src={parsedPost?.imageUrl} alt="post" width="100%" />
          )}
        </>
      )}
      <p
        style={{
          fontSize: size.text2,
          fontWeight: 600,
          paddingLeft: "10px",
          paddingRight: "10px",
          lineHeight: "21px",
        }}
        dangerouslySetInnerHTML={{ __html: String(parsedPost.content) }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          gap: "5px",
          fontSize: size.text3,
          paddingLeft: "10px",
          paddingRight: "10px",
          color: darkTheme.secondaryText,
        }}
      >
        <img src="/arrow.png" width={22} height={22} />
        <div
          style={{
            fontWeight: 0,
            color: darkTheme.secondaryText,
          }}
        >
          {parsedPost?.votes}
        </div>
        <img
          src="/arrow.png"
          width={22}
          height={22}
          style={{
            transform: "rotate(180deg)",
          }}
        />

        <img
          src="/comment.png"
          style={{
            marginLeft: "16px",
            marginRight: "3px",
          }}
          width={18}
          height={18}
        />
        <div
          style={{
            fontWeight: 700,
            color: darkTheme.secondaryText,
          }}
        >
          {parsedPost?.comments} comments
        </div>
      </div>
    </div>
  );
};

export default Post;
