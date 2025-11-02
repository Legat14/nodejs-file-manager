import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { printDirectory } from "./printDirectory.js";
import { USER_NAME } from "./constants.js";
import { changeDirectory } from "./changeDirectory.js";
import { printDirectoryList } from "./printDirectoryList.js";
import { printFileContent } from "./printFileContent.js";
import { createFile } from "./createFile.js";
import { createFolder } from "./createFolder.js";
import { renameFile } from "./renameFile.js";
import { copyFile } from "./copyFile.js";
import { deleteFile } from "./deleteFile.js";
import { printOsInfo } from "./printOsInfo.js";
import { printFileHash } from "./printFileHash.js";
import { compressFile } from "./compressFile.js";
import { decompressFile } from "./decompressFile.js";

export function initInterface() {
  const readline = createInterface({
    input: stdin,
    output: stdout,
    prompt: "I'm waiting for your command, master > ",
  });

  readline.prompt();

  readline.on("SIGINT", () => {
    stdin.destroy();
    readline.close();
  });

  stdin.on("close", () => {
    console.log(
      `\n\nThank you for using File Manager, ${USER_NAME}, goodbye!\n`
    );
  });

  readline.on("line", (line) => {
    const command = line.trim();
    if (command === ".exit") {
      stdin.destroy();
      readline.close();
    } else if (command.startsWith("cd ")) {
      const path = command.replace("cd ", "") || "none";
      changeDirectory(path);
      printDirectory();
      readline.prompt();
    } else if (command === "up") {
      changeDirectory("..");
      printDirectory();
      readline.prompt();
    } else if (command === "ls") {
      printDirectoryList().then(() => {
        printDirectory();
        readline.prompt();
      });
    } else if (command.startsWith("cat ")) {
      const path = command.replace("cat ", "") || "none";
      printFileContent(path, readline);
    } else if (command.startsWith("add ")) {
      const path = command.replace("add ", "") || "none";
      createFile(path).then(() => {
        printDirectory();
        readline.prompt();
      });
    } else if (command.startsWith("mkdir ")) {
      const path = command.replace("mkdir ", "") || "none";
      createFolder(path).then(() => {
        printDirectory();
        readline.prompt();
      });
    } else if (command.startsWith("rn ")) {
      const pathAndName = command.replace("rn ", "") || "none none";
      const [path, newName] = pathAndName.split(" ");
      renameFile(path, newName).then(() => {
        printDirectory();
        readline.prompt();
      });
    } else if (command.startsWith("cp ")) {
      const paths = command.replace("cp ", "") || "none none";
      const [oldPath, newPath] = paths.split(" ");
      copyFile(oldPath, newPath, readline);
    } else if (command.startsWith("mv ")) {
      const paths = command.replace("mv ", "") || "none none";
      const [oldPath, newPath] = paths.split(" ");
      copyFile(oldPath, newPath, readline, true);
    } else if (command.startsWith("rm ")) {
      const path = command.replace("rm ", "") || "none";
      deleteFile(path).then(() => {
        printDirectory();
        readline.prompt();
      });
    } else if (command.startsWith("os ")) {
      const arg = command.replace("os ", "").trim() || "none";
      printOsInfo(arg);
      printDirectory();
      readline.prompt();
    } else if (command.startsWith("hash ")) {
      const path = command.replace("hash ", "").trim() || "none";
      printFileHash(path, readline);
    } else if (command.startsWith("compress ")) {
      const paths = command.replace("compress ", "") || "none none";
      const [oldPath, newPath] = paths.split(" ");
      compressFile(oldPath, newPath, readline);
    } else if (command.startsWith("decompress ")) {
      const paths = command.replace("decompress ", "") || "none none";
      const [oldPath, newPath] = paths.split(" ");
      decompressFile(oldPath, newPath, readline);
    } else {
      console.log("\nInvalid input\n");
      printDirectory();
      readline.prompt();
    }
  });
}
