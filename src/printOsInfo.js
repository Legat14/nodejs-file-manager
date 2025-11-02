import { EOL, cpus, homedir, userInfo, arch } from "node:os";

export function printOsInfo(arg) {
  try {
    if (arg === "none") {
      throw new Error("No argument provided");
    }
    if (arg === "--EOL") {
      console.log(`\nEnd of Line marker: ${JSON.stringify(EOL)}\n`);
    } else if (arg === "--cpus") {
      const allCpusInfo = cpus();
      const cpusInfo = allCpusInfo.map((cpu) => ({
        Model: cpu.model,
        Speed: `${cpu.speed / 1000} GHz`,
      }));
      console.table(cpusInfo);
      console.log(`\nLogical CPUs quantity: ${cpusInfo.length}`);
    } else if (arg === "--homedir") {
      console.log(`\nHome directory: ${homedir()}\n`);
    } else if (arg === "--username") {
      console.log(`\nUser name: ${userInfo().username}\n`);
    } else if (arg === "--architecture") {
      console.log(`\nCPU architecture: ${arch()}\n`);
    } else {
      throw new Error("Invalid argument");
    }
  } catch (error) {
    console.error("\nInvalid input\n");
  }
}
