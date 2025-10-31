import process, { argv, stdin, stderr } from "node:process";

const userName = (
  argv.find((arg) => arg.startsWith("--username=")) || "Mr. X"
).replace("--username=", "");

console.log(`\nWelcome to the File Manager, ${userName}!\n`);

process.on("SIGINT", () => {
  stdin.destroy();
});

stdin.on("close", () => {
  console.log(`\nThank you for using File Manager, ${userName}, goodbye!\n`);
});

stdin.on("data", (data) => {
  const command = data.toString().trim();
  if (command === ".exit") {
    stdin.destroy();
  }
});
