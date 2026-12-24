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

'


Phase 3 — Object-oriented JavaScript
We have now covered the factory-function approach. Let's explore another way to structure our application using object-oriented programming.

Our next concepts will be:
- Constructor functions
- this keyword
- new keyword
- Prototypes and prototype chains
- ES6 classes
- Inheritance
- Private class fields
- call(), apply() and bind()
Technical interview question 9 — Constructor functions
Consider the following code:
function Task(title, priority) {
    this.title = title;
    this.priority = priority;
    this.completed = false;
}

const task1 = new Task("Learn JavaScript", "high");
const task2 = new Task("Learn Node.js", "medium");

console.log(task1);
console.log(task2);

What happens internally when we use new?
function Task(title, priority) {
    this.title = title;
    this.priority = priority;
    this.completed = false;
}

const task1 = new Task("Learn JavaScript", "high");


JavaScript performs four major operations when invoking this constructor with new.
1

Creates a new object

Initially, the object has no own properties.
{}




2

Establishes the prototype link

Sets the newly created object's internal prototype to Task.prototype.


3

Binds this and executes the constructor

The constructor initializes the newly created object's properties.
{
    title: "Learn JavaScript",
    priority: "high",
    completed: false
}




4

Returns the object

The newly created object is returned automatically, unless the constructor explicitly returns another object.



This is why we don't need to include a return this statement.
4. Understanding independent instances
const task1 = new Task("Learn JavaScript", "high");
const task2 = new Task("Learn Node.js", "medium");

task1.completed = true;

console.log(task1.completed); // true
console.log(task2.completed); // false

console.log(task1 === task2); // false


Both instances were created using the same constructor, but they have different object identities.
5. Factory function vs. constructor function
Remember the factory function we implemented in our project.
Factory function
function createTask(title) {
    return {
        title,
        completed: false
    };
}

const task = createTask("JS");



Constructor function
function Task(title) {
    this.title = title;
    this.completed = false;
}

const task = new Task("JS");


Technical interview question 9.1 — Prototypes
Suppose we want every task in our application to have a complete() method.
function Task(title) {
    this.title = title;
    this.completed = false;

    this.complete = function () {
        this.completed = true;
    };
}

const task1 = new Task("Learn JavaScript");
const task2 = new Task("Learn Node.js");

console.log(task1.complete === task2.complete);


Will the output be true or false? If we create 1,000 task instances, how many complete() function objects will be created?

Explain your reasoning. This will help you understand why JavaScript provides prototypes and how they enable efficient method sharing.

console.log(task1.complete === task2.complete);
// false


If we create 1,000 task instances, 1,000 separate complete() function objects are created.

However, there are two small corrections:
- The complete() function is created, not invoked, whenever the constructor executes.
- completed is a Boolean property, whereas complete is a method. They are different properties.
3. What is a prototype in JavaScript?
A prototype is an object from which another object can inherit properties and methods.

JavaScript uses prototype-based inheritance to enable objects to reuse functionality instead of defining the same methods repeatedly.
Without prototypes
function Task(title) {
    this.title = title;
    this.completed = false;

    this.complete = function () {
        this.completed = true;
    };
}

const task1 = new Task("Learn JavaScript");
const task2 = new Task("Learn Node.js");


With prototypes
function Task(title) {
    this.title = title;
    this.completed = false;
}

Task.prototype.complete = function () {
    this.completed = true;
};

const task1 = new Task("Learn JavaScript");
const task2 = new Task("Learn Node.js");

console.log(task1.complete === task2.complete);
// true



Prototypes reduce unnecessary function object creation while allowing each instance to maintain independent state.
5. How does JavaScript find a prototype method?
When we execute:
task1.complete();


JavaScript searches for the method in the following order.
task1
Own properties: title, completedcomplete not found

Task.prototype
complete found

Object.prototype
null

JavaScript stops searching as soon as it finds the requested property.
This lookup mechanism is called the prototype chain.
6. Own properties vs. inherited properties
console.log(Object.hasOwn(task1, "title"));
// true

console.log(Object.hasOwn(task1, "complete"));
// false

console.log("complete" in task1);
// true


Although complete() is not directly defined on task1, it is accessible through its prototype.


Although complete() is not directly defined on task1, it is accessible through its prototype.



“The output will be false because the complete() method is defined inside the constructor function.

Every constructor invocation creates a separate function object and assigns it to the newly created instance. Therefore, if we create 1,000 task instances, JavaScript creates 1,000 separate function objects.

We can avoid this duplication by defining the method on the constructor's prototype, allowing all instances to share the same method.”


Prototypes and this
Important interview concept
Consider the following code:
function Task(title) {
    this.title = title;
    this.completed = false;
}

Task.prototype.complete = function () {
    this.completed = true;
};

const task1 = new Task("Learn JavaScript");
const task2 = new Task("Learn Node.js");

task1.complete();

console.log(task1.completed);
console.log(task2.completed);
console.log(task1.complete === task2.complete);



. Correct outputs
console.log(task1.completed); // true
console.log(task2.completed); // false

console.log(task1.complete === task2.complete); // true


Your most important observation was that the value of this depends on how the function is invoked.


2. Correct outputs
console.log(task1.completed); // true
console.log(task2.completed); // false

console.log(task1.complete === task2.complete); // true


Your most important observation was that the value of this depends on how the function is invoked.
3. Understanding shared behavior and independent state
Task.prototype.complete = function () {
    this.completed = true;
};


Although the function is defined on Task.prototype, this does not necessarily refer to Task.prototype.

When we execute:
task1.complete();


this refers to task1.

When we execute:
task2.complete();


this refers to task2.

This is commonly called implicit binding.


Important distinction — Lexical scope vs. this
We previously studied lexical scope and closures. Now let's relate those concepts to this.



const user = {
    name: "Alex",

    greet() {
        console.log(this.name);
    }
};

const admin = {
    name: "David",
    greet: user.greet
};

user.greet();  // Alex
admin.greet(); // David


Both objects use the same function, but this refers to a different object during each invocation.

console.log(user.greet === admin.greet);
// true


This illustrates that a regular function's this binding is not permanently attached to the object where the function was originally defined.




The outputs are true, false, and true.

When we invoke task1.complete(), the this keyword refers to the task1 instance through implicit binding. Therefore, only its completion status is modified, while task2 remains unchanged.

The third expression evaluates to true because both instances inherit the same function object from Task.prototype.

Consequently, prototype-based inheritance allows objects to share methods while maintaining independent state.”




Losing the this binding
Consider this frequently asked interview question:
"use strict";

const task = {
    title: "Learn JavaScript",

    getTitle() {
        return this.title;
    }
};

console.log(task.getTitle());

const displayTitle = task.getTitle;//


console.log(displayTitle());


//Hum function ka reference de rahe hain, lekin uske saath object ka reference automatically bind nahi hota.

JavaScript mein regular function ke andar this ki value depend karti hai ki function ko kaise call kiya gaya hai.


Object ke through call karna
console.log(task.getTitle()); // Learn JavaScript


Yahan getTitle() ko task object ke through call kiya hai.
this === task; // true


Isliye this.title ka matlab task.title hai.
2. Function ka reference store karna
const displayTitle = task.getTitle;
console.log(displayTitle());



Yahan function ka reference same hai.
console.log(displayTitle === task.getTitle); // true


Lekin ab hum function ko independently call kar rahe hain.
displayTitle();


"use strict" ki wajah se this ki value undefined hogi.
return this.title;

// Equivalent to
return undefined.title;
Important: Tumhare code mein undefined print nahi hoga, balki error aayega.
TypeError: Cannot read properties of undefined (reading 'title')







console.log(task.getTitle());
// "Learn JavaScript"

console.log(displayTitle());
// TypeError: Cannot read properties of undefined


Important distinction: In the second invocation, this is undefined, but the function does not return undefined. It throws a TypeError when attempting to access this.title.
3. Deep understanding — Losing the this binding
const displayTitle = task.getTitle;


As you correctly explained, this assignment copies the function reference, not the object or its invocation context.


console.log(displayTitle === task.getTitle);
// true

Standalone invocation — Default binding

Method invocation — Implicit binding


How can we solve this problem?
JavaScript provides three methods for explicitly controlling the this binding:
- call()
- apply()
- bind()
This mechanism is called explicit binding.
call()
Invokes the function immediately with a specified this value and individual arguments.


function introduce(role, experience) {
    console.log(this.name, role, experience);
}

const user = { name: "Alex" };

introduce.call(user, "Developer", 3);

// Alex Developer 3


apply()
Invokes the function immediately with a specified this value and arguments provided through an array or array-like object.
introduce.apply(user, ["Developer", 3]);

// Alex Developer 3


bind()
Creates a new bound function without immediately executing the original function.
const boundFunction = introduce.bind(user);

boundFunction("Developer", 3);

// Alex Developer 3


const task = {
    title: "Learn JavaScript",

    getTitle() {
        return this.title;
    }
};

const displayTitle = task.getTitle.bind(task);

console.log(displayTitle());
// "Learn JavaScript"


Now the returned function retains its bound this value when invoked normally.

This is particularly useful when passing object methods as callbacks.


“The first statement outputs 'Learn JavaScript' because the method is invoked on the task object, establishing an implicit this binding.

However, assigning the method to another variable only copies the function reference. It does not preserve the original receiver.

When the function is subsequently invoked independently, default binding applies. Since strict mode is enabled, this becomes undefined, and attempting to access this.title throws a TypeError.

We can preserve the intended this binding using the bind() method.”



call() and apply() do not permanently bind a function
You repeatedly said that we are binding the function to an object using call() and apply().

A more precise explanation is that they explicitly specify the this value for a particular invocation.



The original function remains unchanged.
bind() creates a new function
You said that bind() returns a function reference.

More precisely, bind() creates and returns a new bound function object.
const boundGreet = greet.bind(user1);

console.log(boundGreet === greet);
// false


The bound function is a different function object from the original function.



Therefore, when we execute:
boundGreet.call(user2, "Good morning");


The bound function uses its stored [[BoundThis]] value, which is user1, rather than the newly supplied receiver.



Additional concept — Partial application using bind()
The bind() method can fix not only the this value but also some of the function's arguments.
function introduce(role, experience) {
    return `${this.name} is a ${role} with ${experience} years of experience`;
}

const user = { name: "Alex" };

const introduceDeveloper = introduce.bind(user, "Developer");

console.log(introduceDeveloper(3));


- this is bound to user.
- role is pre-filled with "Developer".
- experience is supplied during the later invocation.
This technique is called partial application.


“The call() and apply() methods invoke a function immediately while explicitly specifying its this value. The main difference is how they accept arguments.

In contrast, bind() creates a new bound function that can be invoked later.

Once a function has been bound to an object, subsequent invocations using call() or apply() cannot override its bound this value. Therefore, the final statement outputs 'Good morning, Alex' rather than 'Good morning, David'.”


Lexical this in arrow functions



Regular functions determine this based on how they are invoked, whereas arrow functions resolve this lexically.


Arrow functions and lexical binding



const task = {
    title: "Learn JavaScript",

    getReader() {
        return () => {
            return this.title;
        };
    }
};

const anotherTask = {
    title: "Learn Node.js"
};

const reader = task.getReader();

console.log(reader());

console.log(reader.call(anotherTask));

const boundReader = reader.bind(anotherTask);

console.log(boundReader());'''



Minor technical correction
You said that we are invoking getReader() using call().

Actually, we are invoking the arrow function returned by getReader().
const reader = task.getReader();


Here:
- getReader() is a regular method.
- reader holds the returned arrow function.
- The arrow function resolves this from its enclosing lexical environment.


Even after getReader() finishes executing, the arrow function retains access to its enclosing environment through a closure.



Important distinction — When is this determined?
Consider this variation:
const reader1 = task.getReader();

const reader2 = task.getReader.call(anotherTask);

console.log(reader1());
// Learn JavaScript

console.log(reader2());
// Learn Node.js


Why does this work?

Because we are changing the this binding of the regular enclosing method before it creates and returns the arrow function.



What is a class in JavaScript?
A class is a structured syntax for creating objects and defining shared behavior using JavaScript's prototype-based inheritance mechanism.

Classes were introduced in ES6 (ECMAScript 2015).
Constructor function vs. class syntax
Constructor function
function Counter() {
    this.count = 0;
}

Counter.prototype.increment =
    function () {
        return ++this.count;
    };

const c = new Counter();



ES6 class
class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        return ++this.count;
    }
}

const c = new Counter();




Both approaches share methods through a prototype. However, class syntax provides additional semantics, including strict-mode execution and the requirement to use new when invoking a class constructor.














Public vs. private fields
Public field
class Counter {
    constructor() {
        this.count = 0;
    }
}

const counter = new Counter();

counter.count = 100;

console.log(counter.count); // 100


The problem is that external code can directly modify the internal state.
Private field


class Counter {
    #count = 0;

    increment() {
        this.#count++;
    }

    getCount() {
        return this.#count;
    }
}

const counter = new Counter();

counter.increment();

console.log(counter.getCount()); // 1


Trying to access the private field from outside the class is not allowed:

counter.#count; // SyntaxError


JavaScript uses the # prefix to declare private class fields.


Four pillars of OOP
Encapsulation
Protect internal state and control access.

Abstraction
Expose essential functionality and hide implementation details.

Inheritance
Reuse or extend existing behavior.

Polymorphism
Provide different implementations through a common interface.


We will implement each of these concepts through our existing project.











Why is this approach better?
Consider the difference between a plain object and a class instance.


const task1 = {
    id: 1,
    title: "Learn JavaScript",
    completed: false
};

const task2 = new Task(2, "Learn Node.js");


task1.complete(); // TypeError

task2.complete(); // Successfully updates completed



Yahan difference Object Literal aur Class Instance ka hai.

Maan lo tumhari Task class aisi hai.
class Task {
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.completed = false;
    }

    complete() {
        this.completed = true;
    }
}
1. Object Literal
const task1 = {
    id: 1,
    title: "Learn JavaScript",
    completed: false
};

task1.complete(); // TypeError: task1.complete is not a function
JavaScript complete() method ko search karega.
- Pehle task1 object ke andar.
- Phir Object.prototype ke andar.
- Phir null par search khatam ho jayegi.
Kahin bhi complete() method nahi mila.
console.log(task1.complete); // undefined
Aur undefined() call karne se TypeError aata hai.
2. Class Instance
const task2 = new Task(2, "Learn Node.js");

console.log(task2.completed); // false

task2.complete();

console.log(task2.completed); // true
Jab hum new Task() karte hain, JavaScript instance ko Task.prototype se link kar deta hai.

Aur complete() method Task.prototype ke andar available hai.
3. Prototype chain se samjho
task1
  ├── id: 1
  ├── title: "Learn JavaScript"
  ├── completed: false
  └── [[Prototype]]
          ↓
      Object.prototype
          ↓
         null
task2
  ├── id: 2
  ├── title: "Learn Node.js"
  ├── completed: false
  └── [[Prototype]]
          ↓
      Task.prototype
          ├── complete()
          ├── constructor
          ↓
      Object.prototype
          ↓
         null
4. this kaise update ho raha hai?
task2.complete();
Method Task.prototype se milta hai, lekin call task2 ke through hua hai, isliye this = task2.
complete() {
    this.completed = true;
}
Equivalent to:
task2.completed = true;
5. Khud verify karo
console.log(task2.hasOwnProperty("complete")); // false

console.log("complete" in task2); // true

console.log(Object.getPrototypeOf(task2) === Task.prototype);
// true

console.log(task2 instanceof Task); // true

console.log(task1 instanceof Task); // false
Previous concept se connection 🔥
Ab agar tum class instance ki spread copy banaoge:
const task3 = { ...task2 };

console.log(task3);

task3.complete(); // TypeError
Kyun? Kyunki spread syntax object ki own enumerable properties copy karta hai. Prototype copy nahi karta.
console.log(task3 instanceof Task); // false
Isliye agar tumhara newTask ek class instance hai aur tum return { ...newTask } karte ho, toh returned object mein prototype methods available nahi honge.

Interview golden rule: Class instance methods are stored on the class prototype and shared among instances through the prototype chain.



New concept — Composition in JavaScript
Object composition is a design technique in which an object contains or uses other objects to provide its functionality.

Our TaskManager contains multiple instances of the Task class.



“I implemented a TaskManager class that encapsulates its internal task collection and ID counter using private fields.

Rather than duplicating object creation logic, I instantiate the existing Task class. This establishes a composition relationship between the task manager and individual tasks.

Additionally, I return defensive copies through the getDetails() method to prevent unintended external modifications. This approach improves maintainability, reusability, and separation of concerns.”


composition relationship ky h

Composition OOP ka ek concept hai jisme ek class doosri class ke objects ko apne andar rakhti hai aur unka use karti hai.

Ise HAS-A relationship kehte hain.
Real-life examples
- Car HAS-A Engine.
- House HAS-A Room.
- TaskManager HAS-A collection of Tasks.
Tumhare TaskManager wale example se samjho
class Task {
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.completed = false;
    }

    complete() {
        this.completed = true;
    }
}

class TaskManager {
    #tasks = [];
    #nextId = 1;

    addTask(title) {
        const newTask = new Task(this.#nextId++, title);

        this.#tasks.push(newTask);
    }

    completeTask(id) {
        const task = this.#tasks.find(task => task.id === id);

        if (task) {
            task.complete();
        }
    }
}
const manager = new TaskManager();

manager.addTask("Learn JavaScript");
manager.addTask("Learn Node.js");

manager.completeTask(1);
Composition kahan ho raha hai?
const newTask = new Task(this.#nextId++, title);
this.#tasks.push(newTask);
Yahan TaskManager apne andar Task class ke instances create aur store kar raha hai.
TaskManager
    │
    ├── #nextId = 3
    │
    └── #tasks
          ├── Task { id: 1, completed: true }
          └── Task { id: 2, completed: false }
Aur jab hum ye karte hain:
task.complete();
Toh TaskManager apna kaam karwane ke liye Task class ke method ka use karta hai. Ise delegation kehte hain.
Composition vs Inheritance
Feature	Composition	Inheritance
Relationship	HAS-A	IS-A
Example	Car has an Engine	Dog is an Animal
Implementation	Object ko property mein store karna	extends keyword
Code reuse	Object ke methods use karke	Parent class se inherit karke
// Inheritance
class Dog extends Animal {}

// Composition
class Car {
    constructor() {
        this.engine = new Engine();
    }
}
Composition ki zarurat kyun hai?
- Code reusable hota hai.
- Har class ki apni responsibility hoti hai.
- Code maintain aur test karna easy hota hai.
- Classes ke beech flexibility badhti hai.
Strict OOP terminology mein composition ek strong HAS-A relationship hai, jisme owner apne contained objects ki lifecycle bhi manage karta hai.

Interview answer: Composition is an OOP design principle where a class contains and uses instances of other classes to build functionality. It represents a HAS-A relationship.

Defensive Copy ek programming technique hai jisme hum original object ka reference directly expose karne ki jagah uski copy provide karte hain, taaki external code original data ko accidentally modify na kar sake.
1. Without Defensive Copy ❌
class TaskManager {
    #tasks = [];

    addTask(title) {
        const task = {
            title,
            completed: false
        };

        this.#tasks.push(task);

        return task;
    }

    getTasks() {
        return this.#tasks;
    }
}
const manager = new TaskManager();

const task1 = manager.addTask("Learn JS");

task1.completed = true;

console.log(manager.getTasks());
// [{ title: "Learn JS", completed: true }]
Private #tasks hone ke bawajood bahar se data change ho gaya, kyunki same object reference return hua tha.
2. With Defensive Copy ✅
addTask(title) {
    const task = {
        title,
        completed: false
    };

    this.#tasks.push(task);

    return { ...task };
}

getTasks() {
    return this.#tasks.map(task => ({ ...task }));
}
const task1 = manager.addTask("Learn JS");

task1.completed = true;

console.log(manager.getTasks());
// [{ title: "Learn JS", completed: false }]
Ab original data safe hai, kyunki caller ko separate copy mili hai.
3. Array mein important difference
return this.#tasks;
❌ Original array aur objects dono expose honge.
return [...this.#tasks];
⚠️ Array ki copy banegi, lekin andar ke objects ke references same rahenge.
return this.#tasks.map(task => ({ ...task }));
✅ Array aur har task object ki shallow copy banegi.
return structuredClone(this.#tasks);
✅ Nested data ki bhi deep copy banegi, agar data structured cloning support karta hai.

Note: Spread aur structuredClone() custom class ke prototype methods preserve nahi karte.
4. Defensive Copy vs Encapsulation
- Encapsulation: #tasks se direct access restrict karna.
- Defensive Copy: Shared references ke through unwanted modifications rokna.
Dono milkar internal state ko protect karte hain.

Interview answer: Defensive copying is a technique of creating a copy of mutable data before storing or returning it to prevent unintended external modifications and maintain encapsulation.


Next project challenge — Method delegation
Implement a completeTask(id) method inside our TaskManager class.




Identify the mistake
You wrote:
completeTask(id) {
    const task = this.#tasks.find(task => task.id === id);

    return task ? task.complete() : false;
}


Consider our original complete() method:
complete() {
    this.completed = true;
}


There is no return statement. Therefore, it returns undefined.

Your implementation successfully updates the task, but it does not return the updated task details.
Scenario	Your return value	Expected return value
Task exists	undefined	Updated task object
Task does not exist	false	false
3. Correct implementation
completeTask(id) {
    const task = this.#tasks.find(task => task.id === id);

    if (!task) return false;

    task.complete();

    return task.getDetails();
}


Output:
{
    id: 1,
    title: "Learn JavaScript",
    priority: "medium",
    completed: true
}


4. Alternative approach — Method chaining
We could modify our original Task.complete() method to return the current instance.
complete() {
    this.completed = true;
    return this;
}


Now we can simplify the manager method:
completeTask(id) {
    const task = this.#tasks.find(task => task.id === id);

    return task ? task.complete().getDetails() : false;
}


Returning this enables method chaining.

For example, if we also update changePriority():
changePriority(priority) {
    this.priority = priority;
    return this;
}


We can execute multiple operations in a single expression:
task
    .complete()
    .changePriority("high")
    .getDetails();


This design pattern is also known as a fluent interface.

However, returning this exposes the original instance to whoever invokes the method directly. Our manager should continue returning defensive copies.
5. Interview-ready explanation
“I use the find() method to retrieve the required task instance. If the task does not exist, I return false through a guard clause. Otherwise, I delegate the completion logic to the task's complete() method and return a defensive copy using getDetails().”








What is inheritance?
Inheritance is an object-oriented programming mechanism that allows one class to reuse and extend the properties and behavior of another class.

Suppose our task management system now supports different task types.




What is a static method?
A static method is a method that belongs to the class itself rather than its individual instances.

We define static methods using the static keyword.
class User {
    constructor(name) {
        this.name = name;
    }

    getName() {
        return this.name;
    }

    static getRole() {
        return "Developer";
    }
}


Calling an instance method
const user = new User("Alex");

console.log(user.getName());
// Alex


Calling a static method
console.log(User.getRole());
// Developer


But:
user.getRole(); // TypeError

User.getName(); // TypeError


Real-world use cases
You already use built-in static methods in JavaScript:
Array.isArray([]);
Object.keys({});
Number.isNaN(NaN);
Date.now();


These operations do not require creating an instance first.
```