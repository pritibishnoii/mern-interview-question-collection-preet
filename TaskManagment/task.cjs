/** @format */

class Task {
  constructor(id, title, priority = "medium") {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.completed = false;
  }

  complete() {
    this.completed = true;
    return this;
  }

  static isValidPriority(priority) {
    return ["low", "medium", "high"].includes(priority);
  }

  changePriority(priority) {
    if (!Task.isValidPriority(priority)) return false;

    this.priority = priority;
    return true;
  }

  getDetails() {
    return {
      id: this.id,
      title: this.title,
      priority: this.priority,
      completed: this.completed,
    };
  }
}



module.exports = Task; //Direct export
// module.exports={Task}//Object  export
