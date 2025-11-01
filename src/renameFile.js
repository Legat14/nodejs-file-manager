import { dirname, join } from "path";
import { rename } from "node:fs/promises";

export async function renameFile(filePath, newFileName) {
  try {
    const dir = dirname(filePath);
    const newPath = join(dir, newFileName);
    await rename(filePath, newPath);
    console.log(`\nFile ${filePath} successfully renamed to ${newPath}\n`);
  } catch (error) {
    console.error("\nOperation failed\n");
  }
}
