import React from "react";
import { parseRedditComment } from "../utils/htmlUtils";
import { imageKitUrl } from "../utils/helpers";
import { size } from "../utils/size";
import { darkTheme } from "../utils/colors";

const CommentChain = ({ comments }: { comments: any[] }) => {
  return (
    <div
      style={{
        paddingLeft: "5px",
        paddingRight: "10px",
      }}
    >
      {comments.map((comment) => {
        return <Comment comment={comment?.content} />;
      })}
    </div>
  );
};

export const Comment = ({ comment }: { comment: any }) => {
  const parsedComment = parseRedditComment(comment);
  const [contentHeight, setContentHeight] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (ref.current) {
      setContentHeight(ref.current.clientHeight);
    }
  }, [ref.current]);

  return (
    <div
      style={{
        marginTop: "10px",
        marginBottom: "10px",
      }}
    >
      {/* author row */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <img
          src={parsedComment?.authorImageUrl}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "100%",
          }}
        />
        <div
          style={{
            fontWeight: "bold",
            fontSize: size.text3,
          }}
        >
          {parsedComment.author}
        </div>
        {/* dot */}
        <div
          style={{
            width: "3px",
            height: "3px",
            borderRadius: "100%",
            backgroundColor: darkTheme.secondaryText,
          }}
        />

        <div
          style={{
            fontSize: size.text3,
            color: darkTheme.secondaryText,
          }}
        >
          {parsedComment?.postedDateTime}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "5px",
          fontSize: size.text2,
          fontWeight: 600,
          position: "relative",
          height: "auto",
          alignItems: "flex-start",
          fontFamily: "Noto Sans",
          color: darkTheme.primaryText,
        }}
      >
        {/* vertical line */}
        <div
          style={{
            width: "2px",
            height: contentHeight - 13 + "px" || "auto",
            backgroundColor: darkTheme.border,
            flexShrink: 0,
            marginLeft: "17px",
            marginRight: "17px",
          }}
        />

        <div
          ref={ref}
          style={{
            marginTop: "-13px",
          }}
        >
          <div
            dangerouslySetInnerHTML={{ __html: String(parsedComment.content) }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "5px",
              fontSize: size.text3,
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
              {parsedComment?.votes}
            </div>
            <img
              src="/arrow.png"
              width={22}
              height={22}
              style={{
                transform: "rotate(180deg)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentChain;
