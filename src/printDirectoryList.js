import { readdir } from "node:fs/promises";
import { cwd } from "node:process";

export async function printDirectoryList() {
  try {
    const list = await readdir(cwd(), { withFileTypes: true });

    const { dirsList, filesList } = list.reduce(
      (accum, dirent) => {
        if (dirent.isFile()) {
          accum.filesList.push(dirent.name);
        } else {
          accum.dirsList.push(dirent.name);
        }
        return accum;
      },
      {
        dirsList: [],
        filesList: [],
      }
    );

    const dirsListSorted = dirsList.sort((a, b) => a.localeCompare(b));
    const filesListSorted = filesList.sort((a, b) => a.localeCompare(b));

    const dirsTable = dirsListSorted.map((name) => ({
      Name: name,
      Type: "directory",
    }));
    const filesTable = filesListSorted.map((name) => ({
      Name: name,
      Type: "file",
    }));

    const combinedTable = dirsTable.concat(filesTable);

    if (combinedTable.length > 0) {
      console.table(combinedTable);
    } else {
      console.log("\nDirectory is empty\n");
    }
  } catch (error) {
    console.error("\nOperation failed\n");
  }
}
