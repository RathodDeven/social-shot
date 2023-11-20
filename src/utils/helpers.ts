export const IMAGE_KIT_URL = "https://ik.imagekit.io/kopveel8c/";

export const imageKitUrl = (url?: string) => {
  if (!url) return null;
  return `${IMAGE_KIT_URL}${encodeUrl(url)}`;
};

function encodeUrl(url: string): string {
  return encodeURIComponent(url);
}

export const redditMediaUrl = (url?: string) => {
  if (!url) return null;
  // convert the url to a reddit media url by converting those // and question accordingly
  // convert the url to a reddit media url by converting those // and question accordingly
  // let encodedUrl = encodeUrl(url);
  const redditMediaUrl = `https://www.reddit.com/media?url=${encodeUrl(url)}`;
  return imageKitUrl(redditMediaUrl);
};
