import { api } from "./api";
import { fileTypes } from "./product-query";

/** Express has the same limits. */
const MAX_IMAGE_BYTES = 4_000_000;
const MAX_FILE_BYTES = 50_000_000;

export const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";
export const FILE_ACCEPT = fileTypes.map((type) => `.${type}`).join(",");

/** Returns the image's public address. Errors have messages to show. */
export async function uploadImage(file: File) {
  if (!IMAGE_ACCEPT.split(",").includes(file.type)) {
    throw new Error("Use a JPG, PNG or WebP image.");
  }
  if (file.size > MAX_IMAGE_BYTES) throw new Error("Use an image up to 4 MB.");

  const body = new FormData();
  body.set("image", file);
  const { url } = await api<{ url: string }>("/uploads/image", {
    method: "POST",
    body,
  });
  return url;
}

/** Sends a product's file straight to storage. Returns its upload ID. */
export async function uploadProductFile(
  file: File,
  onProgress: (percent: number) => void,
) {
  const fileType = file.name.split(".").pop()?.toLowerCase();
  if (!fileTypes.some((type) => type === fileType)) {
    throw new Error("This type of file isn’t supported.");
  }
  if (file.size === 0) throw new Error("This file is empty.");
  if (file.size > MAX_FILE_BYTES) throw new Error("Use a file up to 50 MB.");

  const { uploadId, uploadUrl } = await api<{
    uploadId: string;
    uploadUrl: string;
  }>("/uploads/product-file", {
    method: "POST",
    body: { fileType, fileSize: file.size },
  });
  await put(uploadUrl, file, onProgress);
  return uploadId;
}

/** XMLHttpRequest, because fetch can't report upload progress. */
function put(url: string, file: File, onProgress: (percent: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const fail = () =>
      reject(new Error("The upload didn’t finish. Please try again."));
    const request = new XMLHttpRequest();
    request.open("PUT", url);
    request.setRequestHeader("content-type", "application/octet-stream");
    request.upload.onprogress = ({ loaded, total }) =>
      onProgress(Math.round((loaded / total) * 100));
    request.onload = () => (request.status < 300 ? resolve() : fail());
    request.onerror = fail;
    request.send(file);
  });
}
