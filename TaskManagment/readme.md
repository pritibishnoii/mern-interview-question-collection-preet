Can map() modify the original array?
You said that map() does not modify the original array.

This is generally correct, but the callback function inside map() can mutate existing objects.
```js

const tasks = [
    { title: "Learn JS", completed: false }
];

const updatedTasks = tasks.map(task => {
    task.completed = true;
    return task;
});

console.log(tasks);
// [{ title: "Learn JS", completed: true }]

```


Although map() creates a new array, both arrays contain a reference to the same object.

To avoid mutation, we can use the spread operator:

```js
const updatedTasks = tasks.map(task => {
    return { ...task, completed: true };
});

```

Does forEach() return anything?
The forEach() method always returns undefined, even if its callback returns a value.

```js
const result = [1, 2, 3].forEach(num => {
    return num * 2;
});

console.log(result); // undefined

```
The callback's return value is ignored.


. Ideal interview-ready answer
“Both map() and forEach() are array iteration methods in JavaScript. However, they serve different purposes.

The forEach() method executes a callback for each element and returns undefined. It is primarily used for side effects, such as logging or displaying data.

In contrast, map() transforms each element and returns a new array containing the results.

Neither method inherently mutates the original array, although their callbacks can perform mutations.

Therefore, I prefer map() when transforming data and forEach() when performing operations that do not require a new array.”




Now we need a feature that allows users to search for a particular task by its ID.

```js
const tasks = [
    { id: 1, title: "Learn JavaScript", completed: false },
    { id: 2, title: "Learn Node.js", completed: true },
    { id: 3, title: "Practice coding", completed: false }
];

Your coding challenge
Implement a function called findTask() using the find() method.
function findTask(id) {
    // Write your logic here
}

console.log(findTask(2));
console.log(findTask(10));
```


— Variable shadowing
Variable shadowing occurs when a variable or parameter in an inner scope has the same name as a variable or parameter in an outer scope.

```js
function findTask(id){
const foundTask= tasks.find((task,id)=>task.id===id)
// here the callback id parameter hides shadows the outer id parameter 
return foundTask? foundTask:"Task not found"
// if(!foundTask){
//   return "Task not found"
// }
// return foundTask
}
```



Moreover, filter() creates a shallow copy containing the selected elements. It does not clone the objects inside the array.

```js
const tasks = [
    { id: 1, completed: false },
    { id: 2, completed: true }
];

const pending = tasks.filter(task => !task.completed);

pending[0].completed = true;

console.log(tasks[0].completed); // true
```

Both arrays reference the same task object. Therefore, modifying that object affects both arrays.

This concept will help you understand immutability and state management in React.


“Both find() and filter() are used to search for elements that satisfy a given condition.

The find() method returns the first matching element and immediately stops iterating. If no matching element exists, it returns undefined.

In contrast, filter() evaluates the array elements and returns a new array containing all matching elements. If no elements satisfy the condition, it returns an empty array.

Neither method inherently mutates the original array, although their callback functions can perform mutations.”



ilter tasks by completion status



```js

// Approach 1: Copy the array, share all objects
const a = tasks.map(task => task);

// Approach 2: Copy the array and every top-level object
const b = tasks.map(task => ({ ...task }));

// Approach 3: Copy the array and only the matching object
const c = tasks.map(task =>
    task.id === 1
        ? { ...task, completed: true }
        : task
);
```



5. Simplified approach using the ternary operator
```js
function getTaskStats() {
    return tasks.reduce((acc, task) => {
        acc.total++;
        task.completed ? acc.completed++ : acc.pending++;
        return acc;
    }, { total: 0, completed: 0, pending: 0 });
}

```
Both implementations work, although the if...else version is arguably easier to read.
6. Your first approach using filter()
You can also correct your commented-out implementation:
function getTaskStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    return { total, completed, pending };
}


This avoids filtering the array twice by calculating the pending count from the total and completed counts.
Performance comparison
Approach	Time complexity	Auxiliary space
Two filter() calls	O(n)	O(n)
One filter() call	O(n)	O(n)
reduce() with counters	O(n)	O(1)
The reduce() approach is more space-efficient here because it maintains only three counters rather than creating intermediate arrays.
7. Important concept — Is mutating the accumulator allowed?
You might wonder why we are modifying the accumulator when we previously learned about immutability.
acc.total++;


This is perfectly acceptable in our implementation because the accumulator is a newly created object dedicated to calculating the statistics.

We are not modifying the original tasks array or its objects.


```js
Agar new object banana ho?

return tasks.reduce((acc, task) => {
  return {
    total: acc.total + 1,
    completed: acc.completed + (task.completed ? 1 : 0),
    pending: acc.pending + (task.completed ? 0 : 1)
  };
}, { total: 0, completed: 0, pending: 0 });
Is case mein har iteration mein new object banega, lekin previous values se calculate hone ki wajah se count phir bhi badhega.



ska matlab hai ki tum har iteration mein naya object bana rahe ho, lekin previous iteration ki values use nahi kar rahe ho.
❌ Wrong approach
const tasks = [
  { completed: true },
  { completed: false },
  { completed: true }
];

return tasks.reduce((acc, task) => {
  return {
    total: 1,
    completed: task.completed ? 1 : 0,
    pending: task.completed ? 0 : 1
  };
}, { total: 0, completed: 0, pending: 0 });
// Har baar previous count lose ho raha hai, kyunki tum acc ko use hi nahi kar rahe ho.


✅ Correct approach
return tasks.reduce((acc, task) => {
  return {
    total: acc.total + 1,
    completed: acc.completed + (task.completed ? 1 : 0),
    pending: acc.pending + (task.completed ? 0 : 1)
  };
}, { total: 0, completed: 0, pending: 0 });



Is mutating the accumulator allowed?
You might wonder why we are modifying the accumulator when we previously learned about immutability.
acc.total++;


This is perfectly acceptable in our implementation because the accumulator is a newly created object dedicated to calculating the statistics.

We are not modifying the original tasks array or its objects.
```





Factory function kya hai?

Ek line mein: Factory function ek normal function hai jo naya object banakar return karta hai. Isme new ya class ki zarurat nahi hoti.

Naam se samjho: factory (kaarkhana) ek hi design se bahut saare products banata hai. Factory function bhi ek hi function se bahut saare objects banata hai.


Data encapsulation using closures
Now let's apply this concept to our task management application.
6. Problem with our existing architecture
Previously, we declared the tasks array globally.
const tasks = [];

function addTask(title) {
    tasks.push(title);
}


The problem is that any code with access to this variable can modify it directly.
tasks.push("Invalid task");
tasks.length = 0;


This makes it difficult to protect our application's internal state.
7. Solution — Factory function
A factory function is a function that creates and returns an object, typically without requiring the new keyword.
```js
function createTaskManager() {
    const tasks = [];

    return {
        // Task management methods
    };
}

```
We can use closures to provide controlled access to the internal array without exposing the array itself.



Exposing internal object references
You wrote:
tasks.push(task);
return task;


Although the array itself is private, returning the original task object allows external code to modify it.
```js
const newTask = manager1.addTask("Learn JavaScript");

newTask.completed = true;
newTask.title = "Modified externally";
```

These changes affect the object inside the private array.

The same problem exists if we return:
return [...tasks];


The array is copied, but the task objects are still shared.

Because our current task objects only contain primitive properties, we can protect them using:
```js
return tasks.map(task => ({ ...task }));


And inside addTask():
return { ...task };
```

If we introduce nested objects later, we will need to handle those nested references separately.