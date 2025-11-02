import { readFile } from "node:fs/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { printDirectory } from "./printDirectory.js";

export async function copyFile(oldPath, newPath, readline) {
  let isOldFileExist = true;
  let isNewFileExist = false;

  try {
    await readFile(oldPath);
  } catch (error) {
    isOldFileExist = false;
  }

  try {
    const dataFromNewFile = await readFile(newPath);
    if (dataFromNewFile.toString()) {
      isNewFileExist = true;
    }
  } catch (error) {}

  try {
    if (
      !isOldFileExist ||
      isNewFileExist ||
      oldPath === "none" ||
      newPath === "none"
    ) {
      throw new Error("Source file exists or invalid paths provided");
    }

    const readStream = createReadStream(oldPath);
    const writeStream = createWriteStream(newPath);

    readStream.on("error", () => {
      console.error("\nOperation failed\n");
    });

    writeStream.on("error", () => {
      console.error("\nOperation failed\n");
    });

    writeStream.on("finish", () => {
      console.log(`\nFile copied from ${oldPath} to ${newPath} successfully\n`);
    });

    writeStream.on("close", () => {
      printDirectory();
      readline.prompt();
    });

    readStream.pipe(writeStream);
  } catch (error) {
    console.error("\nOperation failed\n");
    printDirectory();
    readline.prompt();
  }
}
