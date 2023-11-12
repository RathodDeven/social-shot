export const IMAGE_KIT_URL = "https://ik.imagekit.io/kopveel8c/";

export const imageKitUrl = (url?: string) => {
  const urlWithoutParams = url?.split("?")[0];
  return `${IMAGE_KIT_URL}${urlWithoutParams}`;
};
