import React from "react";
import { ParsedPostType } from "../utils/htmlUtils";
import { imageKitUrl } from "../utils/helpers";

const Post = ({ parsedPost }: { parsedPost: ParsedPostType }) => {
  return (
    <div>
      Post <br />
      <img
        src={imageKitUrl(parsedPost?.subreddit?.iconUrl)}
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          display: "inline-block",
          verticalAlign: "middle",
          marginRight: "0.5rem",
        }}
      />
      Subreddit : {parsedPost?.subreddit?.name} <br />
      Title : {parsedPost.title} <br />
      Author : {parsedPost.author} <br />
      Time : {parsedPost.postedDateTime} <br />
      Image : <br />
      {parsedPost?.posterValue ? (
        <>
          <img
            src={imageKitUrl(parsedPost?.posterValue)}
            alt="post"
            width="100%"
          />
        </>
      ) : (
        <>
          {parsedPost?.imageUrl && (
            <img
              src={imageKitUrl(parsedPost?.imageUrl)}
              alt="post"
              width="100%"
            />
          )}
        </>
      )}
      <br />
      Body : <br />
      <div dangerouslySetInnerHTML={{ __html: String(parsedPost.content) }} />
      <br />
      Votes : {parsedPost.votes} <br />
      Comments : {parsedPost.comments} <br />
    </div>
  );
};

export default Post;
