import os from "node:os";
import { changeDirectory } from "./changeDirectory.js";
import { initInterface } from "./initInterface.js";
import { USER_NAME } from "./constants.js";
import { printDirectory } from "./printDirectory.js";

console.log(`\nWelcome to the File Manager, ${USER_NAME}!\n`);
changeDirectory(os.homedir());
printDirectory();
initInterface();
