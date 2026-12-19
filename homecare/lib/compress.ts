"use client";

/** Shrink photos in the browser (max 1600 px, JPEG ~80%) so uploads stay small. Other files pass through. */
export async function compressImage(file: File, maxSide = 1600): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/heic") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.8));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

/** Copy a form's data, compressing any image files in the given fields. */
export async function formDataWithCompressedImages(form: HTMLFormElement, fields: string[]) {
  const fd = new FormData(form);
  for (const key of fields) {
    const list = fd.getAll(key).filter((f): f is File => f instanceof File && f.size > 0);
    fd.delete(key);
    for (const f of list) fd.append(key, await compressImage(f));
  }
  return fd;
}
