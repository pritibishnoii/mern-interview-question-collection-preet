// const user ={name:"vipin"};
// user.name="priti";

// console.log(user)
// user={}

// for(var i =0;i<3;i++){
//   setTimeout(() => {
//     // console.log(i);
//   }, 1000);
// }//  // only one i exists for the whole loop, and all 3 callbacks share it. That shared variable is the real reason for the bug.
// let creates a new i for each loop iteration, so each callback closes over its own copy.

// for(var i=0;i<3;i++){
//     (function(j){
//         setTimeout(() => {
//             console.log(j)
//         }, 0);
//     })(i)
// }

//
// Fix 3: the third argument of setTimeout

// for (var i = 0; i < 3; i++) {
//   setTimeout((j) => console.log(j), 0, i);
// }//

// SHADOWING

// let name="priti";
// {
//   let name="vipin";// inner name hides (shadow the outer name )
//   console.log(name)
// }

// let name = "Outer";

// function greet() {
//   let name = "Inner"; // shadows the outer 'name'
//   console.log(name); // 'Inner'
// }

// greet();
// console.log(name); // 'Outer', untouched

// // Function parameters shadow too
// let count = 100;
// function show(count) {
//   // the parameter shadow the outer count
//   console.log(count);
// }
// show(5); // 5

// var  no block scope ,so no shadowing
var x = 10;

{
  var x = 20; // not a new variable it;s the same x {function scope}
}
// console.log(x); // 20 the outer value was overwritten

// illegal shadowing (a common )

// let a=1;
// {
//   var a=2; //SyntaxError: Identifier 'a' has already been declared
// }
// console.log(a) //SyntaxError: Identifier 'a' has already been declared
// Why? var ignores the block and moves up to the outer scope, where let a already exists. Two declarations then clash in the same scope.
// The reverse is fine:
var b = 1;
{
  let b = 2; // legal : let stays inside the block
}
// The same var/let clash happens inside functions, but there it is legal, because var can't escape a function:
// let c=1;
// function f(){
//   var c=2;// fine: this var stays inside f's scope
// }

// want a fallback?  use a default parameter
// let countt = 100;
// function show(countt = 20) {
//   console.log(countt);
// }
// show(); // 20
// show(5); // 5
// show(undefined); // 20 (only undefind triggers the default)
// show(null); //   null : null does not trigger the default

// Functions are fully hoisted" is true for function declarations ✅

// Where it went wrong: there are two different kinds of function in this code, and they are hoisted differently.
// sayHello();

// // function sayHello(){
// //   console.log("hello i am hoisted")
// // }

// var sayHello= function(){
//   console.log("hello")
// }

// sayHello(); //ReferenceError: Cannot access 'sayHello' before initialization
// const sayHello = function () {
//   console.log("hello");
// };

// How it's written	Calling it early gives you
// function f() {}	✅ works
// var f = function () {}	❌ TypeError: f is not a function
// let/const f = () => {}	❌ ReferenceError (TDZ)

// console.log("type of fooo---", typeof foo);
// var foo = "hello";
// function foo() {}
// console.log(typeof foo);

// var x="global"
// function show(){
//   // var x; // hoisted here, undefined
//   console.log("***",x) // undefined
//   if(false){
//     var x="vipin"// never runs
//   }

// }
// undefined. var x ignores the if block, is hoisted to the top of show (even though the branch never runs), and shadows the global x.
// show()

// Most log sochte hain ki output "global" aayega, kyunki if (false) toh kabhi chalega hi nahi. Lekin output undefined aata hai. Kyun? 🤔

// Step 1: JS pehle poora function scan karta hai (creation phase)

// Jab show() call hota hai, toh JS code chalane se pehle poore function ko scan karta hai aur saare var declarations dhoondhta hai.

// Use var x mil jaata hai, if block ke andar bhi.

// 👉 Important: JS ko is baat se koi fark nahi padta ki if true hai ya false. Wo sirf dekhta hai ki "kya yahan var x likha hai?" Haan likha hai, toh wo use hoist kar deta hai.

// Step 2: var block scope ko ignore karta hai
// var function scoped hai, block scoped nahi. Isliye if { } ka block uske liye matter hi nahi karta. Wo seedha function ke top par chala jaata hai.

// Toh JS ke liye tumhara code actually aisa ban jaata hai:

// function show() {
//   var x;                   // ⬅ hoisted, value = undefined
//   console.log("***", x);   // undefined
//   if (false) {
//     x = "vipin";           // sirf assignment yahan bacha, jo kabhi run nahi hoga
//   }
// }

// Rule yaad rakho: sirf declaration (var x) upar jaata hai. Assignment (= "vipin") apni jagah par hi rehta hai.

// Step 3: Shadowing ho jaata hai

// Ab show ke andar ek local x exist karta hai, jiski value undefined hai.

// Jab console.log(x) chalta hai, JS x ko dhoondhta hai:

// 1. Kya show() ke andar x hai?  → HAAN (local x = undefined)  ✅ mil gaya, yahin ruk jao
// 2. Global x = "global"          → dekha hi nahi gaya ❌

// Local x ne global x ko chhupa (shadow) diya. Isliye output undefined hai, "global" nahi.

// Step 4: if (false) kabhi nahi chalta

// Isliye x = "vipin" kabhi assign nahi hota, aur x poore function mein undefined hi rehta hai.

// Agar var ki jagah let ho toh?
// var x = "global";

// function show() {
//   console.log("***", x);   // *** global ✅
//   if (false) {
//     let x = "vipin";       // let block ke andar hi rehta hai
//   }
// }
// show();

// let block scoped hai, toh wo if { } ke bahar nikalta hi nahi. Function level par koi local x nahi hai, toh JS bahar jaakar global x le aata hai → "global".

// function add(a=b,b=2){
//   return a+b;
// }
// console.log(add())//ReferenceError: Cannot access 'b' before initialization

// Why it happens
// Default parameters behave like let declarations, created one by one, left to right. So the code works like this:

// function add() {
//   let a = b;    // ❌ b is hoisted but not initialized yet, so it's in the TDZ
//   let b = 2;
//   return a + b;
// }

// add() is called with no arguments, so both defaults are needed.
// First a = b runs. b exists (hoisted) but isn't initialized yet, so it's in the TDZ.
// → ReferenceError: Cannot access 'b' before initialization

// Proof: flip the order and it works /
// function add(a=2,b=a){
//   return a+b;
// }
// console.log(add())// 4  a is ready before b uses it

// function add(){
//   let a=2;
//   let b = a  // 2
//   return a+b ;// 2+2 4

// }

// and if you pass a value for a? /
// function add(a=b,b=2){
//   return a+b;
// }
// console.log(add(1))// 3 the default for a never runs so b is never read early

// ReferenceError: Cannot access 'b' before initialization. Default parameters are initialized left to right like let, so b is still in the TDZ when a's default reads it.

// const p = new Person();// ReferenceError: Cannot access 'Person' before initialization
// class Person{}
// console.log(p)
// function Person(){} // function is fully hoisted

// The question: what happens when this code runs? Does it create the object, or does it throw an error? If it throws, which error?

// const p = new Person();   // line 1: uses Person
// class Person {}           // line 2: defines Person

// The point is the order. Person is used on line 1 but only defined on line 2, so this is a hoisting question.

// You already know how this works for functions:

// const p = new Person();      // ✅ works
// function Person() {}         // a function declaration is fully hoisted

// So the real question is: is a class hoisted like a function declaration (works early), or like let/const (TDZ)?

// function getFinalPrice(price) {
//   let discount = 0;
//   if (price > 100) {
//     let discount = 10; //"Accidental variable shadowing.
//   }
//   return price - discount;
// }

// console.log(getFinalPrice(200)); // expected 190, but it gives 200

// It returns 200 because the let discount inside the if creates a new block-scoped variable that shadows the outer one, so the outer discount stays 0. This is accidental shadowing. The fix is to remove let inside the block, so it assigns to the outer variable. Or, cleaner, compute it with one const and a ternary. Changing it to var won't work, because var would clash with the outer let and throw a SyntaxError."

// function getFinalPrice(price) {
//   let discount = 0;
//   if (price > 100) {
//     discount = 10;      // ✅ no let or var: this updates the outer variable
//   }
//   return price - discount;
// }

// console.log(getFinalPrice(200)); // 190 ✅

// An even cleaner fix, which interviewers like:

// function getFinalPrice(price) {
//   const discount = price > 100 ? 10 : 0;
//   return price - discount;
// }

// var total = 0;
// var items = [10, 20, 30];
// for (var i = 0; i < items.length; i++) {
//   var price = items[i];//
//   total = total + price;
// }
// console.log(i, price); // what does this print with var, and why does it work?

// 3 30. var isn't block-scoped, so i and price leak out of the loop. i ends at 3 because that's the value that fails i < 3, and price keeps the last item, 30.

// Why price can be const: you said it yourself: “every time it’s created new one” ✅. Since a new price is created on each pass and never reassigned within that pass, const works. let isn’t wrong, but const shows you know the rule.

// The last line is missing. Your message stopped at “i”. After the change:

// console.log(i, price);
// // ReferenceError: i is not defined
// Note that the message is “is not defined”, not “before initialization”. i isn’t in the TDZ: it simply doesn’t exist outside the loop’s scope. (That’s the A4 distinction.)

// This is the benefit of the refactor: variables can no longer leak, and using one by mistake outside the loop is caught as an error.

// Final refactored code
// let total = 0;
// const items = [10, 20, 30];
// for (let i = 0; i < items.length; i++) {
//   const price = items[i];
//   total = total + price;
// }
// console.log(total); // 60

// const items = [10, 20, 30];
// const total = items.reduce((sum, price) => sum + price, 0); // 60

// function outer() {
//   let name = "vipin";
//   function inner() {
//     console.log("hello", name);
//   }
//   inner();
// }
// outer();
// "Lexical scope ka matlab hai ki inner function outer ke variables access kar sakta hai, kyunki wo code mein outer ke andar likha hai. Closure tab hota hai jab inner function, outer function ke return hone ke baad bhi un variables ko yaad rakhta hai aur use kar sakta hai, jaise counter ya setTimeout callbacks mein.";

// Lexical scope internally kaise kaam karta hai

// Iske peeche JS engine ki 3 cheezein hain:

// Execution Context
// Lexical Environment: har scope ka ek "dabba" 📦
// [[Environment]]: ek hidden link jo function ke banne (create hone) ke time set hota hai
// 1. Lexical Environment kya hai?

// Har scope (global, function, block) ke liye JS ek Lexical Environment object banata hai. Iske 2 parts hote hain:

// Lexical Environment
// ├── Environment Record   → is scope ke variables  { name: "Vinay", age: 25 }
// └── Outer reference      → parent scope ke Lexical Environment ka pointer

// Ye outer reference hi scope chain banata hai. Har dabba apne parent dabbe ki taraf point karta hai.

// 2. Secret: [[Environment]] jo function ke birth par set hota hai 🎂

// Jab JS ek function create karta hai (call nahi, create), wo function ke andar ek hidden property chupa deta hai:

// function.[[Environment]] = jis scope mein function LIKHA gaya, uska Lexical Environment

// Yahi wajah hai ki scope "kahan likha" se decide hota hai. Ye link function ke birth par hi fix ho jaata hai, aur baad mein kabhi badalta nahi.

// let a = "global";

// function outer() {
//   let b = "outer";

//   function inner() {
//     let c = "inner";
//     console.log(a, b, c);
//   }

//   inner();
// }

// outer();

// ouptput  2
// Hint: does a closure remember the value of x at the moment show was created, or the variable x itself?
// let x = 1;
// function show() {
//   console.log(x);
// }
// x = 2;
// show();
// Closures remember the variable, not the value

// A closure does not take a snapshot (a photo 📸) of x when show is created. It keeps a live link 🔗 to the variable x itself, and it reads the current value at the moment show() runs.

// let x = 1;          // x = 1
// function show() {   // show links to the variable x (not to the value 1)
//   console.log(x);
// }
// x = 2;              // the same variable x changes to 2
// show();             // reads x now → 2

// ska matlab hai ki closure variable ki photo (copy) nahi leta 📸. Wo variable ka live connection (reference) rakhta hai 🔗.

// Isliye agar variable ki value baad mein badalti hai, toh closure ko nayi value dikhti hai, purani nahi.

// Example 1: value badli, closure ko nayi value dikhi
// function outer() {
//   let msg = "Hello";

//   function inner() {
//     console.log(msg);
//   }

//   msg = "Bye";      // inner banne ke BAAD value badli
//   return inner;
// }

// const fn = outer();
// fn();   // "Bye" (Hello nahi!)

// Agar closure value yaad rakhta, toh inner banne ke time "Hello" save hota.
// Lekin closure variable msg yaad rakhta hai. Jab fn() chala, usne msg ko dekha, aur us waqt uski value "Bye" thi.

// closure ke paas [[Environment]] hota hai, jo Lexical Environment ka pointer hai:

// inner ──[[Environment]]──► outer LexEnv { msg: "Hello" }
//                                             ↓  msg = "Bye"
// inner ──[[Environment]]──► outer LexEnv { msg: "Bye" }   ← same dabba, value update

// Closure ke paas wahi dabba (environment) hai, uski copy nahi. Dabbe ke andar jo bhi badlega, closure ko dikhega.

// function greet(city) {
//   console.log(this.name, city);
//   // console.log(city)
// }

// const user={name:"preeti",greet}
// greet("indore") // undefined indore
// user.greet("indore")

// Ye kyun chahiye? Taaki ek hi function alag-alag objects ke liye kaam kare:

// const user2={name:"vipin",greet};
// user2.greet("delhi");

// 2. this kaise decide hota hai?
// Function jahan call hua, us line par ye sawaal isi order mein poocho:

// 1. Arrow function hai?           → bahar wale scope ka this
// 2. new ke saath call hua?        → naya bana object
// 3. bind / call / apply laga hai? → jo object diya
// 4. obj.fn() hai?                 → dot ke left wala object
// 5. Sirf fn() hai?                → strict: undefined, warna global object

// Sirf last dot ke left wala object matter karta hai:
// const company={name:"abc",emp:{name:"vipin",show(){
//   return this.name
// }}}
// let name= company.emp.show()
// console.log(name)

// new ke saath:
// function User(name){
//   this.name=name;// this.name= naya khali object  (undefined value)
//   console.log(this.name)
// }
// // const u = new User("preeti")
// const u = new User()// u.name="vipin"

// Ab agar this khud choose karna ho, toh call, apply aur bind kaam aate hain.

// call  arguments alag-alag
// function intro(city,job){
//   console.log(`${this.name} works in  ${city}  as  ${job}`)
// }

// const userDetails={name:"preeti"};

// intro.call(userDetails,"delhi","sde")
// userDetails object  ke paas intro method hai hi nahi, phir bhi humne use "udhaar" lekar chala diya. Isko method borrowing kehte hain.

// apply: same kaam, arguments array mein
// intro.apply(userDetails,["delhi","sde"])

// with the spread ,
// intro.call(userDetails,...args)

// bind: abhi nahi chalata, naya function deta hai

// let userIntro= intro.bind(userDetails)
// console.log(userIntro)//[Function: bound intro]
// userIntro("delhi","sde")/// baad mein call karo, this fix hai

// Ye tab kaam aata hai jab function koi aur, baad mein call karega:
// setTimeout(user.greet.bind(user), 1000);

// Trap 1: bind ek hi baar lagta hai

// function bindExm() {
//   return this.name;
//   // console.log(this.name)
// }
// const bound = bindExm.bind({ name: "vipin" }); //bind() returns a new function without executing it.
// If you're running this line in the browser console, it displays undefined because variable declarations evaluate to undefined in the console.
// bound()
// undefined
// This happens because bindExm() prints vipin but has no return statement.
// console.log(bound())

// bound.call({ name: "priti" });

// Because bind() permanently fixes the this value for the bound function. You cannot override it using call() or apply().

// const bound = bindExm.bind({ name: "vipin" });

// bound();                       // vipin
// bound.call({ name: "priti" }); // vipin
// bound.apply({ name: "priti" }); // vipin
// Why?
// - bind() creates a new function with this fixed to { name: "vipin" }.
// - call() tries to set this to { name: "priti" }.
// - The bound function ignores the new this value.

// How to print "priti"?
// Use call() on the original function.
// bindExm.call({ name: "priti" }); // priti

// const arrow = () => {
//   this?.name;
// };

// arrow.call({ name: "vipin" });

// There are two reasons why you don't get "vipin".
// 1. Arrow functions don't have their own this
// Arrow functions inherit this from their surrounding scope. This is called lexical this.

// call(), apply(), and bind() cannot change an arrow function's this.

// 2. Missing return statement
// When you use {} in an arrow function, you need an explicit return.
// const arrow = () => { return this?.name };

// Or use an implicit return.
// const arrow = () => this?.name;
// Even then, call() cannot override this.

// Remember: Regular functions have dynamic this, arrow functions have lexical this, and bound functions have fixed this during normal calls.

// const team = {
//   name: "vipin",
//   members: ["A", "B"],
//   show() {
// regular function inside foreach
// Inside show(), this refers to team.
// The regular callback has its own this.
// forEach() doesn't automatically pass team as this.
// this.members.forEach(function (m) {
//   console.log(this.name, m);
// }); //
// // lets use aarow function here
// this.members.forEach((m) => console.log(this.name, m)); //  The arrow function inherits this from its surrounding function, show()

// Can we achieve the same using a regular function?
// Yes! forEach() accepts a second argument called thisArg.
//     this.members.forEach(function (m) {
//       console.log(this.name, m);
//     }, this);

//     // You can also use bind().
//     this.members.forEach(
//       function (m) {
//         console.log(this.name, m);
//       }.bind(this)
//     );
//   },
// };
// team.show();
// Arrow yahan sahi hai, kyunki wo show ka this use karta hai.

// team.show()
//     ↓
// show() → this = team
//     ↓
// arrow function → this = team
//     ↓
// this.name = "vipin"

// Can we achieve the same using a regular function?
// Yes! forEach() accepts a second arrgument ccalled thisArg

// this.members.forEach(
// function(m){
// console.log(this.name,m)
// },this)

// An object's { } is not a scope

// This one is a common trap. What does each line print?

// const user = {
//   name: "Asha",
//   regular() {
//     return this === user;
//   }, //
//   arrow: () => {
//     return this === user;
//   },
// };

// console.log(user.regular());   // line A: true or false?
// console.log(user.arrow());     // line B: true or false?

// Hint: an arrow function uses the this of the surrounding scope. Does an object's { } create a scope, or do only functions and blocks do that?

// An object's { } is not a scope

// The same brackets mean two different things:

// Code	What { } is	Creates a scope?
// if (x) { ... }	a block	✅ Yes
// function f() { ... }	a function body	✅ Yes
// const user = { ... }	an object value	❌ No

// For this, it's even stricter: blocks don't set this either. An arrow looks for the nearest surrounding regular function. Here there isn't one, so it uses the top-level this, which is window in a browser script, not user.

// Why showB worked but this doesn’t
// showB() {                      // regular function: this = user
//   setTimeout(() => { ... });   // arrow INSIDE it → gets user ✅
// }

// arrow: () => { ... }           // no regular function around it → top-level this ❌

// "Line A is true, because regular is called on user. Line B is false, because an object literal doesn't create its own this, so the arrow uses the top-level this. That's why we shouldn't use arrow functions as object methods when they need this.";

// Rule to remember: use a regular function for the method, and an arrow for callbacks inside it.

// // object literal create a scope?

// const userr = {
//   name: "vipin",
//   show() {
//     // console.log(name);// name is not defined refrense error
//     console.log(this.name)
//   },
// };
// userr.show()

// Proof 2: one property can't see another
// const numbers = {
//   a: 10,
//   b: a + 2, // ReferenceError: a is not defined
// };
// numbers.b

// class Button {
//   label = "Save";
//   normal() { return this?.label; }
//   arrows = () => this.label;      // class field
// }
// const { normal, arrows } = new Button();
// normal();   // undefined (this is lost)
// arrows();    // "Save"
// console.log(normal())//
// console.log(arrows())

// (function greet(){
//   console.log("i aspire to become a full stack developer");
// })()

// (function greet(){
//   console.log("i want to acquire new technical skills.");
// })

// const city = "Indore";

// function outer() {
//   const name = "Asha";
//   function inner() {
//     const age = 25;
//     console.log(name, city); // Asha Indore
//   }
//   inner();
//   console.log(age)
// }
// outer();
// // console.log(age)

// Using the code above, what happens if we add this line at the end of outer, right after inner()?

// console.log(age);

// Give the output or the exact error, and explain it using outer reference.

// function Car(brand) {
//   this.brand = brand;
// }
// Car.prototype.drive = function () {
//   return this.brand + " chal rahi hai";
// };

// const c = new Car("Tata");

// console.log(c.drive()); // ?
// console.log(c.hasOwnProperty("drive")); // ?
// console.log(Object.getPrototypeOf(c) === Car.prototype); // ?
// console.log(c.prototype);

// function Car(brand) {
//   this.brand = brand;
// }
// Car.prototype.drive = function () {
//   return "prototype wali drive";
// };

// const c = new Car("Tata");
// c.drive = function () {
//   return "apni drive";
// };

// console.log(c.drive()); // ?
// console.log(c.hasOwnProperty("drive")); // ?
// delete c.drive;
// delete c.drive;
// console.log(c.drive()); // ?

// console.log("hi".__proto__ === String.prototype);
// console.log((5).__proto__ === Number.prototype);
// "Array literal [1, 2] andar se new Array jaisa hi object banata hai, aur engine uska [[Prototype]] Array.prototype par set kar deta hai. Isliye arr.__proto__ === Array.prototype true hai, aur har array ko map, push jaise methods milte hain.

// arr=[1,2]
// console.log(arr.__proto__.__proto__ === Object.prototype); // ?true
// console.log(Array.prototype.__proto__.__proto__); // ? null
// console.log(arr.prototype); //undefined
// console.log(Array.prototype)// object(0)[]
// console.log(Array.prototype.__proto__)//[Object: null prototype] {}

// const obj ={id:"102"};

// const key =Object.keys(obj)
// console.log(key)// ["id"]

// {} ke andar bhi parent set kar sakte ho:
// const animal={
//   eat:"eating..."
// }
// // const obj={__proto__:animal,name:"vipin"}
// const obj={name:"vipin"}
// obj.eat;
// console.log(obj.eat)

const cart = [
  { name: "Phone", price: 500, qty: 1 },
  { name: "Case", price: 20, qty: 2 },
  { name: "Charger", price: 30, qty: 3 },
];
// Use reduce to calculate the total cost of the cart, where each item costs price × qty.

const total = cart.reduce((acc, item) => {
  const costPrice = item.price * item.qty;

  acc = acc + costPrice; //
  return acc;
}, 0);
console.log(total); // 630

const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];

// const count = fruits.reduce((acc,item)=>{
//   //  acc[item]= (acc[item] || 0)+1
//   // acc[item] = acc[item] + 1; // { apple: NaN, banana: NaN, mango: NaN }
//   acc[item]= acc[item]||0;
//   acc[item]++
//   return acc;
// },{});

// console.log(count);
// { apple: 3, banana: 2, mango: 1 }

// const count = fruits.reduce((acc, curr) => {
//   if (acc[curr]) {
//     acc[curr]++;
//   } else {
//     acc[curr] = 1;
//   }

//   return acc;
// }, {});

// const count={}
// for(item in fruits){
// count[item] = fruits[item] || 0;
// count[item]++;
// return count
// }

// const products = [
//   { name: "Phone", price: 500 },
//   { name: "Case", price: 20 },
//   { name: "Laptop", price: 900 },
// ];

// const result = products.sort((a,b)=>b.price-a.price)

// without chnging   origanl product
// const result = [...products].sort((a, b) => b.price - a.price);
// console.log(result)
// console.log(result===products)

// [...products] creates a new array, but there's a catch. Predict the output:

// const products = [
//   { name: 'Phone', price: 500 },
//   { name: 'Case', price: 20 }
// ];

// const copy = [...products];

// copy.push({ name: 'Laptop', price: 900 });
// copy[0].price = 999;

// console.log(products.length);     // line 1
// console.log(products[0].price);   // line 2
// console.log(copy === products);   // line 3
// console.log(copy[0] === products[0]);   // line 4

// // Hint: the spread creates a new outer array. What about the objects inside it: are they copied, or does the new array hold the same references?

// function removeDuplicates(arr) {
//   // your code
//   return arr.filter((item, i) => arr.indexOf(item) == i); // 1 1  2 2 3 2...
// }

// console.log(removeDuplicates([1, 2, 2, 3, 1, 4])); // [1, 2, 3, 4]

// const users = [
//   { name: "A", age: 20 },
//   { name: "B", age: 25 },
// ];

// const result = users.map((user) => {
//   user.age++;
//   return user;
// });
// console.log(users);


// const u1 = { id: 1 };
// const u2 = { id: 2 };

// const obj = {};
// obj[u1] = "Ravi";
// obj[u2] = "Amit";  // dono ki key "[object Object]" bani
// console.log(obj[u1])         // "Amit" ❌ overwrite ho gaya

// const m = new Map();
// m.set(u1, "Ravi");
// m.set(u2, "Amit");
// console.log(m.get(u1))      // "Ravi" ✅



// // A Set has no indexes, so s[0] is undefined. Convert it to an array if you need positions.

// const s = new Set(['a', 'b', 'c']);

// for (const v of s) console.log(v);   // a, b, c (insertion order is kept)
// s.forEach((v) => console.log(v));

// [...s];             // ['a', 'b', 'c']
// Array.from(s);      // ['a', 'b', 'c']




// const arr = [1, 2];

// console.log(arr instanceof Array);    // line 1
// console.log(arr instanceof Object);   // line 2
// console.log(arr instanceof Map);      // line 3
// console.log(arr.push === [].push);    // line 4


let name = 'vipin';
name.toUpperCase();    // returns a NEW string 'VIPIN'
console.log(name);     // 'vipin': the original is unchanged

name = 'asha';         // this is reassignment: the variable points to a new value
console.log(name)