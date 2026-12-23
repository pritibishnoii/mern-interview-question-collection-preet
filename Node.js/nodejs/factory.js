function createUser(name,age){
    return{
        name,
        age,
        greet(){
            return `Hi I am ${name}`
        }
    }
}


const user1= createUser("priti",26)
const user2= createUser("vipin",33)
console.log(user1)
console.log(user1.name)
console.log(user1.greet())

console.log(user2.greet())




// // 1️⃣ Factory function
// function createUser(name) {
//   return { name, greet: () => `Hi ${name}` };
// }
// const a = createUser('vipin');          // new nahi

// // 2️⃣ Constructor function (purana tareeka)
// function User(name) {
//   this.name = name;
// }
// User.prototype.greet = function () { return `Hi ${this.name}`; };
// const b = new User('vipin');            // new ZAROORI

// // 3️⃣ Class (ES6, constructor ka saaf syntax)
// class UserClass {
//   #secret = 'hidden';                   // private field (ES2022)
//   constructor(name) { this.name = name; }
//   greet() { return `Hi ${this.name}`; }
// }
// const c = new UserClass('Vinay');       // new ZAROORI




class Counter {
  count = 0;
  inc() { this.count++; }
}
const c = new Counter();
setTimeout(c.inc, 100);   // ❌ TypeError: 'this' undefined (method alag ho gaya)

// Factory mein yeh problem hai hi nahi:
function createCounter() {
  let count = 0;
  return { inc: () => ++count };
}
const f = createCounter();
setTimeout(f.inc, 100);   // ✅ chalega, closure hai, 'this' nahi



// "A factory function is a regular function that creates and returns a new object, without using new or classes. It gives us reusable object creation in one place, and because each call creates a new closure, it gives truly private state: variables inside the factory can only be reached through the returned methods. It also avoids this binding bugs, since methods use the closure instead of this, and it supports composition, building objects by combining small behaviours instead of deep inheritance. The trade-off is memory: every object gets its own copies of the methods, while a class shares them on the prototype, and instanceof doesn't work. Node and its ecosystem use factories everywhere: express(), http.createServer(), crypto.createHash(), axios.create() and middleware like cors().";