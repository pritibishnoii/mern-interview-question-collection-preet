// // add task

// let nextId = 1;
// const tasks = [];
// function addTask(title, priority = "medium", completed = false) {
//   const task = {
//     id: nextId++,
//     // id: Date.now().toString(),
//     title: title,
//     priority: priority,
//     completed: completed,
//   };
//   tasks.push(task);
//   return task;
// }

// addTask("Learn Node.js", "high", true);
// addTask("Learn javascript.js", "medium");
// addTask("Learn react.js", "high");
// addTask("Learn mongodb", "high", true);

// // console.log(tasks);

// console.log("*****************");

// // function displayTasks(){
// //  tasks.forEach((item,index) => {
// //         let status;
// //         if(item.completed){
// //             status="completed"
// //         }else{
// //             status="pending"
// //         }
// //         console.log(`${index + 1} . ${item.title}  -${status} `);

// // })
// // }

// // simplify solution using ternary operator

// function displayTasks() {
//   tasks.forEach((item, index) => {
//     let status = item.completed ? "completed" : "pending";
//     // console.log(item.id)
//     console.log(`${index + 1} . ${item.title}  -${status} `);
//   });
// }

// displayTasks();

// // function findTask(id){
// // const foundTask= tasks.find((task)=>task.id===id)
// // return foundTask? foundTask:"Task not found"
// // // if(!foundTask){
// // //   return "Task not found"
// // // }
// // // return foundTask
// // }
// // You can simplify it further using the nullish coalescing operator:
// function findTask(id) {
//   return tasks.find((task) => task.id === id) ?? "Task not found";
// }

// console.log(findTask(2));

// console.log(findTask(10));

// // console.log(findTask(tasks[0].id));

// // function filterTask(status){
// //   // return tasks.filter((task)=>task.completed===status)
// //   // avoid modifying origanal array
// // return  tasks.filter((task)=>{ return task.completed === status } )

// // }

// function filterTask(status) {
//   if (status === "all") {
//     // / avoid modifying origanal array
//     return [...tasks];
//   } else if (status === "completed") {
//     return tasks.filter((task) => task.completed);
//   } else if (status === "pending") {
//     return tasks.filter((task) => !task.completed);
//   }

//   return [];
// }

// // console.log(filterTask("completed"))
// console.log(filterTask("pending"));
// // console.log(filterTask("all"))
// console.log(filterTask(""));

// // Update a task   immutable data updates
// function completeTask(id) {
// return tasks.map(task=>task.id===id? ({...task, completed:true}):task)
// }

// console.log("***************************")
// const updatedTasks = completeTask(1);

// console.log(updatedTasks);

// console.log(tasks === updatedTasks);       // false
// console.log(tasks[0] === updatedTasks[0]); // false
// console.log(tasks[1] === updatedTasks[1]); // true

// console.log("************************deleted task **************")

// function deleteTask(id){
//   return tasks.filter((task)=>task.id!==id)
//   // let index= tasks.findIndex((task)=>task.id===id)
//   // if(index!==-1)tasks.splice(index,1)
//   //   return tasks
// }

// // console.log(deleteTask===tasks)
// console.log(deleteTask(2));
// console.log(deleteTask(12));

// // function getTaskStats() {
// //   const total = tasks.length;
// //   const completed = tasks.filter((task) => task.completed).length;
// //   const pending = total - completed;

// //   return { total, completed, pending };
// // }

// // Generate task statistics
// function getTaskStats(){
//   // let total= tasks.length+1
//   // let completed= tasks.filter((task)=>task.completed).length;
//   // let pending=tasks.filter((task)=>!task.completed).length
//   // return {
//   //   total:total,
//   //   completed:completed,
//   //   pending:pending
//   // }

//   // return tasks.reduce((acc, task) => {
//   // acc.total++
//   // if(task.completed){
//   //   acc.completed++;
//   // }else{
//   //   acc.pending++;
//   // }
//   // return acc
//   // }, {total:0,completed:0,pending:0});

// // Agar new object banana ho?
// // return tasks.reduce((acc, task) => {
// //   return {
// //     total: acc.total + 1,
// //     completed: acc.completed + (task.completed ? 1 : 0),
// //     pending: acc.pending + (task.completed ? 0 : 1)
// //   };
// // }, { total: 0, completed: 0, pending: 0 });
// // Is case mein har iteration mein new object banega, lekin previous values se calculate hone ki wajah se count phir bhi badhega.

//   // one line  using ternary
//   return tasks.reduce((acc,task)=>{
//     acc.total++
//     task.completed? acc.completed++: acc.pending++
//     return acc

//   },{total:0,completed:0,pending:0})
// }

// console.log(getTaskStats());

// // {
// //     total: 5,
// //     completed: 2,
// //     pending: 3
// // }

// // factory function
// function createTaskManager() {
//   const tasks = [];
//   let nextId = 1;

//   // add task implementation
//   function addTask(title, priority = "medium", completed = false) {
//     const task = {
//       id: nextId++,
//       // id: Date.now().toString(),
//       title: title,
//       priority: priority,
//       completed: completed,
//     };
//     tasks.push(task); // Original object store refrenc
//     return { ...task }; // Copy return
//   }

//   // get task
//   function getTask() {
//     // return [...tasks]// this will create shallow copy    Naya array banega, lekin andar ke objects same rahenge.
//     return tasks.map((task) => ({ ...task }));
//     //- map() naya array banayega.
//     // - { ...task } har iteration mein naya object banayega.
//   }
//   function displayTasks() {
//     tasks.forEach((item, index) => {
//       let status;
//       if (item.completed) {
//         status = "completed";
//       } else {
//         status = "pending";
//       }
//       console.log(`${index + 1} . ${item.title}  -${status} `);
//     });
//   }

//   // find task
//   function findTask(id) {
//     const index = tasks.findIndex((task) => task.id === id);
//     return index !== -1 ? { ...tasks[index] } : false;
//     // return index!==-1 ?tasks[index]:false// refrence leak

//     // with find
//     //  const task = tasks.find((task) => task.id === id);
//     //  return task ? { ...task } : false;
//   }

//   // delete task

//   function deleteTask(id) {
//     // return tasks.filter((task)=>task.id!==id)
//     const index = tasks.findIndex((task) => task.id === id);
//     if (index !== -1) {
//       tasks.splice(index, 1);
//       return true;
//     }
//     return false;
//   }

//   // function updateTask(id, updatedData) {
//   //   const index = tasks.findIndex((task) => task.id === id);

//   //   if (index === -1) return false;

//   //   const task = tasks[index];

//   //object destructuring with default values
//   //   const {
//   //     title = task.title,
//   //     priority = task.priority,
//   //     completed = task.completed,
//   //   } = updatedData;

//   //   const newTask = {
//   //     ...task,
//   //     title,
//   //     priority,
//   //     completed,
//   //   };

//   //   tasks[index] = newTask;

//   //   return { ...newTask };
//   // }
//   function unpdateTask(id, updatedData) {
//     // return tasks.map((task)=>task.id===id? ({...task,...updatedData}):task)
//     const index = tasks.findIndex((task) => task.id === id);
//     if (index === -1) return false;
//     const newTask = {
//       ...tasks[index],
//       ...updatedData,
//       id: tasks[index].id,
//     };
//     tasks[index] = newTask;
//     return { ...newTask }; // returning new copy

//     // return   index!==-1 ? newTaks :false
//   }
//   return {
//     addTask,
//     getTask,
//     displayTasks,
//     findTask,
//     deleteTask,
//     unpdateTask,
//   };
// }

//   // // Single object ki copy chahiye
//   // return { ...task };

//   // // Array ke har object ki copy chahiye
//   // return tasks.map((task) => ({ ...task }));'

// const manager1= createTaskManager()
// const manager2= createTaskManager()

// manager1.addTask("learn javascript","high",true)
// manager1.addTask("learn node js","medium",false)

// manager2.addTask("learn react",true)

// const newTask = manager1.addTask("Learn Python");
// console.log(newTask)

// newTask.completed = true;
// newTask.title = "Modified externally";

// console.log(manager1.getTask())
// // console.log(manager2.getTask())

// // console.log(tasks === newTask);       // false
// // console.log(tasks[0] === newTask[0]); // true
// // console.log(tasks[1] === newTask[1]); // true

// // console.log(manager1.findTask(2))

// const task = manager1.findTask(1);

// task.title = "Modified externally";  // refrence leak

// // console.log(manager1.findTask(1))

// // console.log(manager1.deleteTask(12))
// // console.log(manager1.deleteTask(2))

// let result= manager1.unpdateTask(1, {
//   title: "Learn Advanced JavaScript",
//   priority: "high",
//   completed: true,
// });

// console.log(result)

// Can encapsulation and mutation coexist?
// Yes. Inside our factory function, we intentionally use mutating operations:
// tasks.push(task);
// tasks.splice(index, 1);

// However, we protect the internal state from uncontrolled external mutation.

// Create a Task class  work with constructor function and this

// class Task {
//   // Implement constructor

//   constructor(id, title, priority = "medium") {
//     this.id = id;
//     this.title = title;
//     this.priority = priority;
//     this.completed = false;

// }
// // implement complet method
// complete() {
//     this.completed = true;
// }
//     // Implement changePriority()
//     changePriority(priority) {
//        this.priority = priority;
//     };

//     // Implement getDetails()
//     getDetails(){
//       return {
//       id:this.id,
//       title:this.title,
//       priority:this.priority,
//       completed:this.completed
//       }
//     }

// }

// const task1 = new Task(1, "Learn JavaScript", "high");

// task1.complete();
// task1.changePriority("medium");

// console.log(task1.getDetails());

// const task2 = new Task(2, "Learn Node.js");

// console.log(task1.complete === task2.complete);//true

// console.log(Object.hasOwn(task1, "complete")); // false  prototype Task.prototype pe set hai

// console.log(Object.hasOwn(task1, "completed")); // true constructor pe set hai

// console.log(Object.getPrototypeOf(task1) === Task.prototype); // true   task1 ka prototype hai Task.prototype === Task.prototype

class Task {
  // Implement constructor

  constructor(id, title, priority = "medium") {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.completed = false;
  }
  // implement complet method
  complete() {
    this.completed = true;
    return this;
  }
  static isValidPriority(priority) {
    // Your implementation
    // return priority==="high" || priority==="medium" || priority==="low"? true:false
    return ["low", "medium", "high"].includes(priority);
  }

  // Implement changePriority()
  changePriority(priority) {
    // this.priority = priority;
    // return this;
    if (!Task.isValidPriority(priority)) false;
    this.priority = priority;
    return true;
  }

  // Implement getDetails()
  getDetails() {
    return {
      id: this.id,
      title: this.title,
      priority: this.priority,
      completed: this.completed,
    };
  }
}

class RecurringTask extends Task {
  constructor(id, title, priority, frequency) {
    // Your implementation
    super(id, title, priority);
    this.frequency = frequency;
  }

  getDetails() {
    // Your implementation
    // return {
    //   id:this.id,
    //   title:this.title,
    //   priority:this.priority,
    //   completed:this.completed,
    //   frequency:this.frequency,
    // }
    // inherit the Task class method
    // return super.getDetails()
    return {
      ...super.getDetails(),
      frequency: this.frequency,
    };
    // If we use the shorter version of the parent method, return { ...this }, it already includes the frequency property. However, explicitly extending the parent's returned object demonstrates method reuse and makes the child class's responsibility clearer.
    // RecurringTask.prototype
    // getDetails() — overridden method
  }
}

const task = new Task(1, "Learn JavaScript");
console.log(task.changePriority("high"));
// true

console.log(task.changePriority("invalid"));
// false

console.log(task.priority);
// high

// const task = new RecurringTask(1, "Practice JavaScript", "high", "daily");

// task.complete();

// console.log(task.getDetails());

// Task Manager class

class TaskManager {
  #tasks = [];
  #nextId = 1;

  addTask(title, priority = "medium") {
    // // menually create obj
    // const newTask = {
    //   id: this.#nextId++,
    //   title,
    //   priority,
    //   completed: false,
    // };

    // create using Task class
    const newTask = new Task(this.#nextId++, title, priority);
    this.#tasks.push(newTask);
    return newTask.getDetails(); //   Ye bhi defensive copying hai, kyunki getDetails() har baar ek naya object return kar raha hai.
    // return { ...newTask };  //defensive copying.
  }
  getTasks() {
    // return this.#tasks.map((task)=>({...task}));
    return this.#tasks.map((task) => task.getDetails());
  }

  completeTask(id) {
    const task = this.#tasks.find((task) => task.id === id);
    // console.log(task)

    //   if (!task) false;
    //   task.complete();
    //   return task.getDetails();
    // }

    // Method chaining
    return task ? task.complete().getDetails() : false;
    // return task.complete().changePriority("high").getDetails();
    // return task? task.complete():false
  }
}

const manager = new TaskManager();

manager.addTask("Learn JavaScript", "high");
manager.addTask("Learn Node.js");

// console.log(manager.completeTask(1));
// manager.completeTask(2)
// console.log(manager.getTasks());

// Task priority validation
// Our application currently allows invalid priority values.
// task.changePriority("something-invalid");

// Let's introduce a static validation method.

function saveTask(task) {
  // Return a Promise
  return new Promise((resolve, reject) => {
    // if (!task.title) {
    //   return reject(new Error("Task title is required"));
    // }

    // setTimeout(() => {
    //   resolve("Task saved successfully");
    // }, 1000);
    setTimeout(() => {
      task.title
        ? resolve("Task saved successfully")
        : reject(new Error("Task title is required"));
    }, 1000);
  });
  // Simulate a database operation using setTimeout()
}




async function processTask(task) {
  // Your implementation
try {
    const result = await saveTask(task);
      return {
        success: true,
        message:  result
      };
    

} catch (error) {
  console.log(error.message)
  return {
    success: false,
    message: "Task title is required",
  };
}

}


processTask({ title: "Learn Node.js" }).then(result=>console.log(result));

// processTask({ title: "" }).then(result=>console.log(result));

// const taskk = {
//   id: 1,
//   title: "Learn Node.js",
//   completed: false,
// };

// saveTask(taskk)
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error.message));

// console.log("Saving task...");

