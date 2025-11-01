import { createReadStream } from "node:fs";
import { stdout } from "node:process";
import { printDirectory } from "./printDirectory.js";

export async function printFileContent(filePath, readline) {
  const stream = createReadStream(filePath);

  stream.on("error", () => {
    console.error("\nOperation failed\n");
  });

  stream.on("close", () => {
    console.log("");
    printDirectory();
    readline.prompt();
  });

  stream.pipe(stdout);
}
