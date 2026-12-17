import fs from "node:fs/promises";
import path from "node:path";

const IMAGE_DIR = path.join(process.cwd(), "public", "products");

// Admins paste an image address; the server downloads it and stores it with the product.
export async function importProductImage(productId, imageUrl) {
  const res = await fetch(imageUrl);
  const bytes = Buffer.from(await res.arrayBuffer());
  const file = path.join(IMAGE_DIR, `${productId}.jpg`);
  await fs.writeFile(file, bytes);
  return `/products/${productId}.jpg`;
}
