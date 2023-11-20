// export parsedPostType

import { imageKitUrl, redditMediaUrl } from "./helpers";

export interface ParsedPostType {
  title?: string;
  content?: string;
  votes?: number;
  comments?: number;
  postedDateTime?: string;
  author?: string;
  imageUrl?: string;
  posterValue?: string;
  subreddit?: {
    iconUrl?: string;
    name?: string;
  };
}

export interface ParsedCommentType {
  author?: string;
  authorImageUrl?: string;
  postedDateTime?: string;
  content?: string;
  votes?: number;
}

export const parseRedditPost = (html: string): ParsedPostType => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const subredditIconElement = doc.querySelector(
    "a[data-click-id='subreddit'] img"
  );
  const subredditElements = Array.from(
    doc.querySelectorAll("a[data-click-id='subreddit']")
  );
  const subredditNameElement = subredditElements.find(
    (element) => element.querySelector("img") === null
  );

  const subredditIconUrl = subredditIconElement
    ? subredditIconElement.getAttribute("src")
    : null;
  const subredditName = subredditNameElement
    ? subredditNameElement?.textContent?.trim()
    : null;

  const titleElement = doc.querySelector("h1");
  const contentElement = doc.querySelector("._292iotee39Lmt0MkQZ2hPV");
  const timestampElement = doc.querySelector("[data-click-id='timestamp']");
  const voteElement = doc.querySelector("._1rZYMD_4xY3gRcSS3p8ODO");
  const commentsElement = doc.querySelector(
    "._1UoeAeSRhOKSNdY_h3iS1O ._3DVrpDrMM9NLT6TlsTUMxC + span"
  ); // Selecting the span adjacent to the comment icon
  const authorElement = doc.querySelector("a._2tbHP6ZydRpjI44J3syuqC");

  // Check if there is an image
  const imageElement = doc.querySelector("div._1NSbknF8ucHV2abfCZw2Z1 img");
  const imageUrl = imageElement ? imageElement.getAttribute("src") : null;

  const shredditPlayerElement = doc.querySelector("shreddit-player");
  const posterValue = shredditPlayerElement
    ? shredditPlayerElement.getAttribute("poster")
    : null;

  const title = titleElement?.textContent;
  const content = contentElement?.innerHTML;
  const postedDateTime = timestampElement?.textContent;
  const votes =
    voteElement?.textContent !== "Vote"
      ? parseInt(String(voteElement?.textContent))
      : 0;
  const comments = commentsElement
    ? parseInt(String(commentsElement?.textContent))
    : 0;
  const author = authorElement ? authorElement.textContent : "";

  return {
    // @ts-ignore
    title,
    content,
    votes,
    comments,
    // @ts-ignore
    postedDateTime,
    // @ts-ignore
    author,
    // @ts-ignore
    imageUrl: redditMediaUrl(imageUrl),
    // @ts-ignore
    posterValue: redditMediaUrl(posterValue),
    subreddit: {
      // @ts-ignore
      iconUrl: imageKitUrl(subredditIconUrl),
      // @ts-ignore
      name: subredditName,
    },
  };
};

export const parseRedditComment = (html: string): ParsedCommentType => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const authorElement = doc.querySelector(
    "a[data-testid='comment_author_link']"
  );
  const authorImageElement = doc.querySelector(
    "a[data-testid='comment_author_icon'] img"
  );
  const timestampElement = doc.querySelector(
    "a[data-testid='comment_timestamp']"
  );
  const contentElement = doc.querySelector("div[data-testid='comment']");
  const voteElement = doc.querySelector(
    "._1E9mcoVn4MYnuBQSVDt1gC._2oM1YqCxIwkvwyeZamWwhW._1ewTEGuogtFmDvDII2T2Yy"
  );

  const author = authorElement ? authorElement?.textContent?.trim() : "";
  const authorImageUrl = authorImageElement
    ? authorImageElement.getAttribute("src")
    : null;
  const postedDateTime = timestampElement
    ? timestampElement?.textContent?.trim()
    : "";
  const content = contentElement?.innerHTML;
  const votes =
    voteElement?.textContent !== "Vote"
      ? parseInt(String(voteElement?.textContent))
      : 0;

  return {
    author,
    // @ts-ignore
    authorImageUrl: imageKitUrl(authorImageUrl),
    postedDateTime,
    content,
    votes,
  };
};
