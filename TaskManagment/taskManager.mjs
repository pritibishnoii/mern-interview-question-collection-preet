/** @format */

import {Task} from "./task.mjs"

class TaskManager {
  #tasks = [];
  #nextId = 1;

  addTask(title, priority = "medium") {
    const task = new Task(this.#nextId++, title, priority);

    this.#tasks.push(task);

    return task.getDetails();
  }

  getTasks() {
    return this.#tasks.map((task) => task.getDetails());
  }

  completeTask(id) {
    const task = this.#tasks.find((task) => task.id === id);

    return task ? task.complete().getDetails() : false;
  }
}

export default TaskManager 
