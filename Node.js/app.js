/** @format */

// require("./counter");
// require("./counter");
// require("./counter");

// console.log(Object.keys(require.cache))//
// // console.log(require.cache)

// // [
// //   'c:\\Users\\priti\\Documents\\projects\\MERN-Interview-Question-Collection\\Node.js\\app.js',
// //   'c:\\Users\\priti\\Documents\\projects\\MERN-Interview-Question-Collection\\Node.js\\counter.js'
// // ]

// Case A: sab top level pe
// let count = 0;
// module.exports = { inc: () => ++count };
// // object: 1  |  count: 1  → sab share ❌

// // Case B: object function mein, count bahar
// let count = 0;
// module.exports = () => ({ inc: () => ++count });
// // object: har baar naya  |  count: 1  → data phir bhi share ❌

// // Case C: dono function ke andar ✅
// module.exports = () => {
//   let count = 0;
//   return { inc: () => ++count };
// };
// // // object: har baar naya  |  count: har baar naya  → sab alag ✅

// // Case A: object export karo, seedha use karo/
// // case 1
// let count = 0;// ek bar bana

// module.exports={
//     inc:()=>++count,
//     get:()=>count
// }

// Case B: function export karo, call karke object lo

// let count =0;

// module.exports=function(){// function
//     return {
//         inc:()=>count++,
//     get:()=>count
//     }
// }
// module.exports=()=>({
//     inc:()=>count++,
//     get:()=>count
// })

// case 3
// module.exports= function createCounter(start=0){
//     let count = 0; // Har call pe new

//     return {
//         inc:()=>count++,
//         get:()=>count
//     }
// }

// function counter(){
//     let count=0;
//     return{
//         inc:()=>count++,
//         get:()=>count
//     }
// }

// let c1= counter()
// let c2= counter()
// // console.log(c1().inc())

// console.log(c1.inc())
// console.log(c1.inc())
// console.log(c1.inc())
// console.log(c2.inc())
// console.log(c1===c2)

// exports.add=(a,b)=>a+b
// exports.name = "priti";

// exports aur module.exports ek hi object ko point karte hain. exports.add ne us object ke andar property daali, to module.exports ko bhi dikhi.

// module.exports.add = (a, b) => a + b;
// module.exports.name = "case2";


// exports = {
//   add: (a, b) => a + b,
//   name: "case3",
// };//exports sirf ek local variable hai (wrapper function ka parameter). exports = {...} ne us variable ko naye object ki taraf mod diya. module.exports abhi bhi purane khaali {} pe hai, aur require() sirf module.exports dekhta hai.

// // exports.add = (a, b) => a + b;     // ① purane object mein gaya
// module.exports = {
//   //// ② naya object, purana phenk diya
//   add: (a, b) => a + b,
//   name: "case3",
// };

// function change(obj) {
//   obj = { x: 99 };     // sirf local 'obj' badla
// }
// const o = { x: 1 };
// change(o);
// console.log(o.x);      // 1 (bahar wale pe asar nahi)



const EventEmitter = require('node:events');

const bus = new EventEmitter();
bus.on('greet', (name) => console.log(`Hello ${name}`));   // 👂 suno
bus.emit('greet', 'Vipin');                                // 📢 bhejo → "Hello vipin"