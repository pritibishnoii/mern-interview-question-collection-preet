// /** @format */

// const tasks = [
//   {
//     id: 1,
//     title: "Learn JavaScript",
//     priority: "high",
//     completed: false,
//   },
//   {
//     id: 2,
//     title: "Practice coding",
//     priority: "medium",
//     completed: true,
//   },
// ];

// "use strict";

// const task = {
//   title: "Learn JavaScript",

//   getTitle() {
//     return this.title;
//   },
// };

// console.log(task.getTitle());

// const displayTitle = task.getTitle;
// console.log(displayTitle())

// // console.log(displayTitle());

const task = {
  title: "Learn JavaScript",

  getReader() {
    // this = task
    return () => {
      // this = task (outer function se mila)
      return this.title;
    };
  },
};

const anotherTask = {
  title: "Learn Node.js",
};

const reader = task.getReader();

console.log(reader());

console.log(reader.call(anotherTask));

const boundReader = reader.bind(anotherTask);

console.log(boundReader());