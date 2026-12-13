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

let name = "Outer";

function greet() {
  let name = "Inner"; // shadows the outer 'name'
  console.log(name); // 'Inner'
}

greet();
console.log(name); // 'Outer', untouched

// Function parameters shadow too
let count = 100;
function show(count) {
  // the parameter shadow the outer count
  console.log(count);
}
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




var x="global"
function show(){
  // var x; // hoisted here, undefined
  console.log("***",x) // undefined
  if(false){
    var x="vipin"// never runs
  }

}
// undefined. var x ignores the if block, is hoisted to the top of show (even though the branch never runs), and shadows the global x.
show()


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
var x = "global";

function show() {
  console.log("***", x);   // *** global ✅
  if (false) {
    let x = "vipin";       // let block ke andar hi rehta hai
  }
}
show();

// let block scoped hai, toh wo if { } ke bahar nikalta hi nahi. Function level par koi local x nahi hai, toh JS bahar jaakar global x le aata hai → "global".