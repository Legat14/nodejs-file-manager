import { cwd } from "node:process";

export function printDirectory() {
  console.log(`\nYou are currently in ${cwd()}\n`);
}
