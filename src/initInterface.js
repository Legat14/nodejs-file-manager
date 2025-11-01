import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { printDirectory } from "./printDirectory.js";
import { USER_NAME } from "./constants.js";
import { changeDirectory } from "./changeDirectory.js";
import { printDirectoryList } from "./printDirectoryList.js";
import { printFileContent } from "./printFileContent.js";
import { createFile } from "./createFile.js";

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
      const path = command.split(" ")[1] || "none";
      changeDirectory(path);
      printDirectory();
      readline.prompt();
    } else if (command === "cd") {
      changeDirectory("none");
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
      const path = command.split(" ")[1] || "none";
      printFileContent(path, readline);
    } else if (command === "cat") {
      printFileContent("none", readline);
    } else if (command.startsWith("add ")) {
      const path = command.split(" ")[1] || "none";
      createFile(path, readline).then(() => {
        printDirectory();
        readline.prompt();
      });
    } else if (command === "add") {
      createFile("none", readline).then(() => {
        printDirectory();
        readline.prompt();
      });
    } else {
      console.log("\nInvalid input\n");
      printDirectory();
      readline.prompt();
    }
  });
}
