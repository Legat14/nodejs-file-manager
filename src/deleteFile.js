import { rm } from "node:fs/promises";

export async function deleteFile(filePath) {
  try {
    if (filePath === "none") {
      throw new Error("No file name provided");
    }
    await rm(filePath);
    console.log(`\nFile ${filePath} deleted successfully\n`);
  } catch (error) {
    console.error("\nOperation failed\n");
  }
}
