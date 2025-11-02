import { readFile, rm } from "node:fs/promises";
import { createReadStream, createWriteStream } from "node:fs";
import { printDirectory } from "./printDirectory.js";

export async function copyFile(
  oldPath,
  newPath,
  readline,
  deleteFileAfterCopy = false
) {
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
    const writeStream = createWriteStream(newPath);

    readStream.on("error", () => {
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
      if (deleteFileAfterCopy) {
        try {
          rm(oldPath).then(() => {
            console.log(
              `\nFile moved from ${oldPath} to ${newPath} successfully\n`
            );
            printDirectory();
            readline.prompt();
          });
        } catch (error) {
          console.error("\nOperation failed\n");
        }
      } else {
        console.log(
          `\nFile copied from ${oldPath} to ${newPath} successfully\n`
        );
        printDirectory();
        readline.prompt();
      }
      readStream.close();
    });

    readStream.pipe(writeStream);
  } catch (error) {
    console.error("\nOperation failed\n");
    printDirectory();
    readline.prompt();
  }
}
