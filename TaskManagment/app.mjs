/** @format */

// import  TaskManager from "./taskManager.mjs"

// const manager = new TaskManager();
// // console.log(manager)
// manager.addTask("Learn Node.js", "high");
// manager.addTask("Practice JavaScript");

// manager.completeTask(1);

// console.log(manager.getTasks());

import { saveTasks ,loadTasks} from "./storage.mjs";

const tasks = [{ id: 1, title: "Learn Node.js", completed: false }];

// const result = await saveTasks(tasks);
console.log(process.cwd());

// console.log(result);


console.log("******************")
const tasksRead= await loadTasks()
console.log(tasksRead)