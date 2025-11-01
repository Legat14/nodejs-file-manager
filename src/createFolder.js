import { mkdir } from "node:fs/promises";
import { cwd } from "node:process";
import { join } from "node:path";

export async function createFolder(dirPath) {
  const fullPath = join(cwd(), dirPath);
  try {
    if (dirPath === "none") {
      throw new Error("No directory name provided");
    }
    await mkdir(fullPath);

    console.log(`\nFolder ${fullPath} created successfully\n`);
  } catch (error) {
    console.error("\nOperation failed\n");
  }
}
