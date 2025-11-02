import { chdir, cwd } from "node:process";
import { sep, resolve } from "node:path";

export function changeDirectory(path) {
  let target = path;
  if (/^[a-zA-Z]:$/.test(target)) {
    target = path + sep;
  }
  const resolvedTarget = resolve(cwd(), target);
  try {
    if (path === "none") {
      throw new Error("No file name provided");
    }
    chdir(resolvedTarget);
  } catch (error) {
    console.error("\nOperation failed\n");
  }
}
