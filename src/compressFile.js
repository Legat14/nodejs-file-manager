import { readFile } from "node:fs/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { printDirectory } from "./printDirectory.js";
import { createBrotliCompress } from "node:zlib";

export async function compressFile(oldPath, newPath, readline) {
  const newPathWithBr = `${newPath}.br`;
  let isOldFileExist = true;
  let isNewFileExist = false;

  try {
    await readFile(oldPath);
  } catch (error) {
    isOldFileExist = false;
  }

  try {
    const dataFromNewFile = await readFile(newPathWithBr);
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
    const brotliCompress = createBrotliCompress();
    const writeStream = createWriteStream(newPathWithBr);

    readStream.on("error", () => {
      console.error("\nOperation failed\n");
      printDirectory();
      readline.prompt();
    });

    brotliCompress.on("error", () => {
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
        `\nFile ${oldPath} was successfully compressed to ${newPathWithBr}\n`
      );
      printDirectory();
      readline.prompt();
      readStream.close();
    });

    readStream.pipe(brotliCompress).pipe(writeStream);
  } catch (error) {
    console.error("\nOperation failed\n");
    printDirectory();
    readline.prompt();
  }
}
