import fs from "node:fs/promises";
import path from "node:path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "avatars");

// Save a customer's avatar image.
export async function saveAvatar(fileName, bytes) {
  if (!fileName.includes(".png") && !fileName.includes(".jpg")) throw new Error("Images only");
  await fs.writeFile(path.join(UPLOAD_DIR, fileName), bytes);
  return `/avatars/${fileName}`;
}
