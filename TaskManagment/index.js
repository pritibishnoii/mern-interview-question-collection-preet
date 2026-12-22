// add task

let nextId = 1;
const tasks = [];
function addTask(title, priority = "medium", completed = false) {
  const task = {
    id: nextId++,
    // id: Date.now().toString(),
    title: title,
    priority: priority,
    completed: completed,
  };
  tasks.push(task);
  return task;
}

addTask("Learn Node.js", "high", true);
addTask("Learn javascript.js", "medium");
addTask("Learn react.js", "high");
addTask("Learn mongodb", "high", true);

// console.log(tasks);

console.log("*****************");

// function displayTasks(){
//  tasks.forEach((item,index) => {
//         let status;
//         if(item.completed){
//             status="completed"
//         }else{
//             status="pending"
//         }
//         console.log(`${index + 1} . ${item.title}  -${status} `);

// })
// }

// simplify solution using ternary operator

function displayTasks() {
  tasks.forEach((item, index) => {
    let status = item.completed ? "completed" : "pending";
    // console.log(item.id)
    console.log(`${index + 1} . ${item.title}  -${status} `);
  });
}

displayTasks();

// function findTask(id){
// const foundTask= tasks.find((task)=>task.id===id)
// return foundTask? foundTask:"Task not found"
// // if(!foundTask){
// //   return "Task not found"
// // }
// // return foundTask
// }
// You can simplify it further using the nullish coalescing operator:
function findTask(id) {
  return tasks.find((task) => task.id === id) ?? "Task not found";
}

console.log(findTask(2));

console.log(findTask(10));

// console.log(findTask(tasks[0].id));

// function filterTask(status){
//   // return tasks.filter((task)=>task.completed===status)
//   // avoid modifying origanal array
// return  tasks.filter((task)=>{ return task.completed === status } )

// }

function filterTask(status) {
  if (status === "all") {
    // / avoid modifying origanal array
    return [...tasks];
  } else if (status === "completed") {
    return tasks.filter((task) => task.completed);
  } else if (status === "pending") {
    return tasks.filter((task) => !task.completed);
  }

  return [];
}

// console.log(filterTask("completed"))
console.log(filterTask("pending"));
// console.log(filterTask("all"))
console.log(filterTask(""));

// Update a task   immutable data updates
function completeTask(id) {
return tasks.map(task=>task.id===id? ({...task, completed:true}):task)
}

console.log("***************************")
const updatedTasks = completeTask(1);

console.log(updatedTasks);

console.log(tasks === updatedTasks);       // false
console.log(tasks[0] === updatedTasks[0]); // false
console.log(tasks[1] === updatedTasks[1]); // true



console.log("************************deleted task **************")

function deleteTask(id){
  return tasks.filter((task)=>task.id!==id)
  // let index= tasks.findIndex((task)=>task.id===id)
  // if(index!==-1)tasks.splice(index,1)
  //   return tasks
}

// console.log(deleteTask===tasks)
console.log(deleteTask(2));
console.log(deleteTask(12));



// function getTaskStats() {
//   const total = tasks.length;
//   const completed = tasks.filter((task) => task.completed).length;
//   const pending = total - completed;

//   return { total, completed, pending };
// }

// Generate task statistics
function getTaskStats(){
  // let total= tasks.length+1
  // let completed= tasks.filter((task)=>task.completed).length;
  // let pending=tasks.filter((task)=>!task.completed).length
  // return {
  //   total:total,
  //   completed:completed,
  //   pending:pending
  // }


  // return tasks.reduce((acc, task) => {
  // acc.total++
  // if(task.completed){
  //   acc.completed++;
  // }else{
  //   acc.pending++;
  // }
  // return acc
  // }, {total:0,completed:0,pending:0});

// Agar new object banana ho?
// return tasks.reduce((acc, task) => {
//   return {
//     total: acc.total + 1,
//     completed: acc.completed + (task.completed ? 1 : 0),
//     pending: acc.pending + (task.completed ? 0 : 1)
//   };
// }, { total: 0, completed: 0, pending: 0 });
// Is case mein har iteration mein new object banega, lekin previous values se calculate hone ki wajah se count phir bhi badhega.
  
  // one line  using ternary 
  return tasks.reduce((acc,task)=>{
    acc.total++
    task.completed? acc.completed++: acc.pending++
    return acc

  },{total:0,completed:0,pending:0})
}

console.log(getTaskStats());

// {
//     total: 5,
//     completed: 2,
//     pending: 3
// }