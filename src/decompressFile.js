import { readFile } from "node:fs/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { printDirectory } from "./printDirectory.js";
import { createBrotliDecompress } from "node:zlib";

export async function decompressFile(oldPath, newPath, readline) {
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
      throw new Error(
        "Source file doesn't exist or destination file exists or invalid paths provided"
      );
    }

    const readStream = createReadStream(oldPath);
    const brotliDecompress = createBrotliDecompress();
    const writeStream = createWriteStream(newPath);

    readStream.on("error", () => {
      console.error("\nOperation failed\n");
      printDirectory();
      readline.prompt();
    });

    brotliDecompress.on("error", () => {
      console.error("\nOperation failed\n");
      printDirectory();
      readline.prompt();
    });

    writeStream.on("error", () => {
      console.error("\nOperation failed\n");
      printDirectory();
      readline.prompt();
    });

    writeStream.on("finish", () => {
      console.log(
        `\nFile ${oldPath} was successfully decompressed to ${newPath}\n`
      );
      printDirectory();
      readline.prompt();
      readStream.close();
    });

    readStream.pipe(brotliDecompress).pipe(writeStream);
  } catch (error) {
    console.error("\nOperation failed\n");
    printDirectory();
    readline.prompt();
  }
}
