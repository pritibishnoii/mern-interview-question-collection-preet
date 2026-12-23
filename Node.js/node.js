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

// const math= require("./app.js");
// const name= require("./app.js")
// // console.log(math)// got a object {}
// console.log(math)  //{}
// console.log(math.add(2,3))
// // console.log(name)
// console.log(name.name)

const crypto = require("crypto"); // built-in module: hashing ke liye
const start = Date.now(); // timer shuru: har callback mein dekhenge kitna time laga

// Loop 5 baar chalega → 5 hashing jobs banenge
// ⚠️ 'let i' use kiya hai: har iteration ka apna alag 'i' banta hai (closure).
//    'var i' hota to saare callbacks 6 print karte (Q1 wala concept!)
for (let i = 1; i <= 5; i++) {
  // crypto.pbkdf2 = password hashing (CPU-heavy kaam, ~1 second)
  // Yeh ASYNC version hai → Node isse main thread pe NAHI chalata,
  // balki libuv ke THREAD POOL ko de deta hai.
  // Main thread turant aage badh jaata hai (loop ka agla round).
  crypto.pbkdf2("pass", "salt", 1_000_000, 64, "sha512", () => {
    // Yeh callback tab chalega jab hashing poori ho jaayegi.
    // Callback hamesha MAIN THREAD pe chalta hai (event loop chalata hai),
    // thread pool pe nahi.
    console.log(i, Date.now() - start); // job number + kitne ms lage
  });
}
// Loop ~1 ms mein khatam. Main thread ab free hai.
// Heavy kaam background mein thread pool ke 4 threads kar rahe hain.

const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");
const os = require("node:os");
const crypto = require("node:crypto");
const { EventEmitter } = require("node:events");
const { setTimeout: sleep } = require("node:timers/promises");
const { promisify } = require("node:util");
const zlib = require("node:zlib");
const gzip = promisify(zlib.gzip);

async function demo() {
  // 📁 files + paths
  const file = path.join(__dirname, "note.txt");
  await fs.writeFile(file, "Hello core modules!");

  // 🗜️ compression
  const zipped = await gzip(await fs.readFile(file));
  console.log("gzipped bytes:", zipped.length);

  // 🔐 crypto
  console.log("id:", crypto.randomUUID());

  // ⚙️ system
  console.log("cores:", os.cpus().length, "| platform:", os.platform());

  // 🔔 events
  const bus = new EventEmitter();
  bus.on("done", (msg) => console.log("event:", msg));
  bus.emit("done", "file processed");

  // ⏱️ promise-based timer
  await sleep(100);

  await fs.unlink(file);
}
demo();

// 🌐 network
http.createServer((req, res) => res.end("ok")).listen(3000);


// Check karna ho ki koi naam core module hai ya nahi:

const { isBuiltin } = require('node:module');
isBuiltin('fs');        // true
isBuiltin('node:test'); // true
isBuiltin('express');   // false