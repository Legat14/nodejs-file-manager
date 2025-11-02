import { readFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { printDirectory } from "./printDirectory.js";
import { createHash } from "node:crypto";

export async function printFileHash(path, readline) {
  let isFileExist = true;

  try {
    await readFile(path);
  } catch (error) {
    isFileExist = false;
  }

  try {
    if (!isFileExist || path === "none") {
      throw new Error("Source file doesn't exist or invalid paths provided");
    }

    const readStream = createReadStream(path);
    const hash = createHash("sha256");

    readStream.on("error", () => {
      throw new Error("Error reading the file");
    });

    readStream.on("data", (data) => {
      console.log(
        `\nFile's ${path} hash: ${hash.update(data).digest("hex")}\n`
      );
      printDirectory();
      readline.prompt();
      readStream.close();
    });
  } catch (error) {
    console.error("\nOperation failed\n");
    printDirectory();
    readline.prompt();
  }
}
