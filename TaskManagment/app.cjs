// const TaskManager = require("./taskManager.cjs");//Exports the class directly.
const { TaskManager } = require("./taskManager.cjs");//Uses object destructuring to retrieve the class.


const manager= new TaskManager()
// console.log(manager)
manager.addTask("Learn Node.js", "high");
manager.addTask("Practice JavaScript");

manager.completeTask(1);

console.log(manager.getTasks());



