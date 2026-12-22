// /** @format */

// // ============================================================
// //  libuv Thread Pool Demo
// //  Run:  node threadpool-demo.js 1     (demo 1)
// //        node threadpool-demo.js 2     (demo 2)
// //        node threadpool-demo.js 3     (demo 3)
// // ============================================================

// const crypto = require("crypto");

// const demo = process.argv[2] || "1";
// const start = Date.now();
// const time = () => `${String(Date.now() - start).padStart(5)} ms`;

// // pbkdf2 is CPU-heavy and runs on the libuv THREAD POOL (not the main thread)
// function hash(label) {
//   crypto.pbkdf2("password", "salt", 300000, 64, "sha512", () => {
//     console.log(`${time()}  ✅ ${label} done`);
//   });
// }

// // ------------------------------------------------------------
// // DEMO 1: Default pool = 4 threads
// // Start 6 hashes. First 4 run in parallel, last 2 wait in queue.
// // ------------------------------------------------------------
// if (demo === "1") {
//   console.log(
//     "DEMO 1: 6 hashes, pool size =",
//     process.env.UV_THREADPOOL_SIZE || "4 (default)\n"
//   );
//   for (let i = 1; i <= 6; i++) hash(`Hash ${i}`);
// }

// // ------------------------------------------------------------
// // DEMO 2: Bigger pool = 6 threads
// // Set the size from OUTSIDE, before Node starts:
// //   PowerShell:  $env:UV_THREADPOOL_SIZE=6; node threadpool-demo.js 2
// //   Bash:        UV_THREADPOOL_SIZE=6 node threadpool-demo.js 2
// // (Setting process.env inside the script is NOT reliable, e.g. on Windows.)
// // Now all 6 hashes run together.
// // ------------------------------------------------------------
// if (demo === "2") {
//   console.log(
//     "DEMO 2: 6 hashes, pool size =",
//     process.env.UV_THREADPOOL_SIZE || "4 (default)  <- set it from outside!",
//     "\n"
//   );
//   for (let i = 1; i <= 6; i++) hash(`Hash ${i}`);
// }

// // ------------------------------------------------------------
// // DEMO 3: Async (pool) vs Sync (main thread)
// // A timer ticks every 100ms. It shows whether the main thread is free.
// // ------------------------------------------------------------
// if (demo === "3") {
//   console.log("DEMO 3: is the main thread free?\n");

//   const timer = setInterval(
//     () => console.log(`${time()}  ⏱  tick (main thread is free)`),
//     100
//   );

//   // Part A: async hash -> runs on the pool, ticks keep printing
//   console.log(`${time()}  ▶ async hash started (thread pool)`);
//   crypto.pbkdf2("password", "salt", 1000000, 64, "sha512", () => {
//     console.log(`${time()}  ✅ async hash done`);

//     // Part B: sync hash -> runs on the MAIN thread, ticks STOP
//     console.log(`${time()}  ▶ sync hash started (main thread BLOCKED)`);
//     crypto.pbkdf2Sync("password", "salt", 1000000, 64, "sha512");
//     console.log(`${time()}  ✅ sync hash done`);

//     setTimeout(() => clearInterval(timer), 250);
//   });
// }


// const fn = require("./app.js")

// console.log(fn.inc())


// case 1 use 

// const a1= require("./app.js"); //  () NAHI lagana, yeh object hai
// const a2 = require("./app.js");
// // console.log(a1.get())
// // console.log(a2)

// console.log(a1.inc())
// console.log(a1.inc())
// console.log(a2.inc())// a2 ne a1 ka count dekha

// // console.log(a1.get());



// // case 2  
// const makeB = require('./app.js');  // yeh FUNCTION hai
// // console.log(makeB)
// const b1 = makeB();                        // ✅ () lagake call karo
// const b2 = makeB();

// // console.log(b1.inc())
// b1.inc();   // 1
// b1.inc();   // 2
// b2.inc();   // 3 ❌ phir bhi share
// console.log(b1.get())
// console.log(b1===b2)

// // b2.inc()  -> 3        ← count share ho gaya ❌
// // b1 === b2 -> false    ← lekin objects ALAG hain!




// const createCounter = require('./app.js');  // factory function
// const c1 = createCounter();       // naya counter (0 se)
// const c2 = createCounter();       // ek aur naya counter (0 se)
// const c3 = createCounter(100);    // 100 se shuru (factory options le sakti hai)

// c1.inc();   // c1: 1
// c1.inc();   // c1: 2
// c2.inc();   // c2: 1 ✅ apna alag count
// c3.inc();   // c3: 101
// console.log(c1.get())


const math= require("./app.js");
const name= require("./app.js")
// console.log(math)// got a object {}
console.log(math)  //{}
console.log(math.add(2,3))
// console.log(name)
console.log(name.name)





