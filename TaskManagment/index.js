// add task

const tasks=[];
function addTask(title, priority = "medium") {
  const task = {
    id: Date.now().toString(),
    title: title,
    priority: priority,
    completed: false,
  };
  tasks.push(task);
  return task;

}

addTask("Learn Node.js", "high");

// console.log(tasks);

console.log("*****************")

function displayTasks(){
return tasks.forEach((item,index) => {
        let status;
        if(item.completed){
            status="completed"
        }else{
            status="pending"
        }
        console.log(`${index + 1} . ${item.title}  -${status} `);
    
})
}
displayTasks()