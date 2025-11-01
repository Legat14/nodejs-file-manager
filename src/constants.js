import { argv } from "node:process";

export const USER_NAME = (
  argv.find((arg) => arg.startsWith("--username=")) || "Mr. X"
).replace("--username=", "");
