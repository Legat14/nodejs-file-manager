import { writeFile } from "node:fs/promises";
import { cwd } from "node:process";
import { join } from "node:path";

export async function createFile(filePath) {
  const fullPath = join(cwd(), filePath);
  try {
    if (filePath === "none") {
      throw new Error("No file name provided");
    }
    await writeFile(fullPath, "");

    console.log(`\nFile ${fullPath} created successfully\n`);
  } catch (error) {
    console.error("\nOperation failed\n");
  }
}
