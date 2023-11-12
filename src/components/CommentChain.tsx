import React from "react";
import { parseRedditComment } from "../utils/htmlUtils";
import { imageKitUrl } from "../utils/helpers";

const CommentChain = ({ comments }: { comments: any[] }) => {
  return (
    <div>
      {comments.map((comment) => {
        return <Comment comment={comment?.content} />;
      })}
    </div>
  );
};

export const Comment = ({ comment }: { comment: any }) => {
  const parsedComment = parseRedditComment(comment);

  console.log("parsedComment", parsedComment);

  return (
    <div>
      Comment <br />
      <img
        src={imageKitUrl(parsedComment?.authorImageUrl)}
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          display: "inline-block",
          verticalAlign: "middle",
          marginRight: "0.5rem",
        }}
      />
      Author : {parsedComment.author} <br />
      Time : {parsedComment.postedDateTime} <br />
      Body : <br />
      <div
        dangerouslySetInnerHTML={{ __html: String(parsedComment.content) }}
      />
      <br />
      Votes : {parsedComment.votes} <br />
    </div>
  );
};

export default CommentChain;
