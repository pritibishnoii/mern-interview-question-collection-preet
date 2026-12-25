/** @format */

import { writeFile,readFile } from "node:fs/promises";

export async function saveTasks(tasks) {
  try {
    const jsonTasks = JSON.stringify(tasks, null, 2);

    await writeFile(new URL("./tasks.json",import.meta.url), jsonTasks, "utf8");
// console.log(jsonTasks)
    return "Tasks saved successfully";
  } catch (error) {
    console.error("Failed to save tasks:", error.message);
    throw error;
  }
}


export async function loadTasks() {
 try {
    const data = await readFile(new URL("./tasks.json",import.meta.url), "utf8");
    console.log(data)
    return JSON.parse(data)
    
 } catch (error) {
        if (error.code === "ENOENT") {
          return [];
        }

        throw error;

 }
}
