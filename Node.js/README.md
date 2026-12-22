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
Node.js is called single-threaded because one main thread executes JavaScript and manages the event loop, while asynchronous I/O can be handled by the OS, libuv, and its worker pool without blocking that main JavaScript thread.

```js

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
npm (Node Package Manager) is the default package manager for Node.js used to install, manage, update, and share JavaScript packages and dependencies.

```js
npm install express
```
This installs Express and its dependencies into:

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

```



# What is npm ci command?
npm ci is a clean and reproducible dependency installation command that installs the exact dependency versions specified in package-lock.json and is commonly used in CI/CD environments.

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
```

# How require()  works ?
require() is a CommonJS function in Node.js that loads another module and returns the value exported by that module through module.exports.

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
```
Fix: restructure code (move shared logic into a third module), or require lazily inside a function.


## http & Core Modules

### http Module
The Node.js http module is a built-in module that provides APIs for creating HTTP servers and handling HTTP requests and responses. without needing an external framework like Express.
```js
const http = require("http");
const server = http.createServer((req, res) => {
  res.end("Hello from Node.js");
});
server.listen(3000);
```

# HTTP kya hai?
HTTP is an application-layer protocol used for communication between clients and servers through a request-response model.

# What is HTTP request Object ?
HTTP Request object is an object that contains all information sent by the client to the server, such as the HTTP method, URL, headers, and request body.
```js
(req, res) => {
  console.log(req.method);
  console.log(req.url);
}
```

Request
├── Method   → GET, POST, PUT, PATCH, DELETE
├── URL
├── Headers  
└── Body  →   POST/PUT/PATCH


# What is HTTP response Object  ?
HTTP Response object is an object provided by the server to construct and send the response back to the client, including the status code, headers, and response body.
```js
(req, res) => {
  res.statusCode = 200;
  res.end("Hello");
}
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

# fs  module
The fs (File System) module is a built-in Node.js module used to interact with files and directories, such as reading, writing, updating, and deleting files.

```js
const fs = require("fs");

fs.writeFile("hello.txt", "Hello Node.js", (err) => {
  if (err) throw err;

  console.log("File created");
});

fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) throw err;

  console.log(data);
});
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
```
https://example.com/users?id=10
│       │           │      │
│       │           │      └── Query parameter
│       │           └───────── Path
│       └──────────────────── Host
└──────────────────────────── Protocol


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
```

# crypto module
The crypto module is a built-in Node.js module that provides cryptographic functionality such as hashing, encryption, decryption, digital signatures, and random data generation.
```js
const crypto = require("crypto");

const hash = crypto
  .createHash("sha256")
  .update("hello")
  .digest("hex");

console.log(hash);
// 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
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
```



# util module 
The util module provides various utility functions for common Node.js tasks, such as formatting, inspection, and converting callback-based functions into Promise-based functions.

```js
const util = require("util");

console.log(
  util.format("Hello %s, age %d", "Priti", 25)
);//Hello Priti, age 25
```
# buffer module (Binary Data)
The Buffer class is used in Node.js to work with raw binary data outside the normal JavaScript string/object representation.
```js
const buffer = Buffer.from("Hello");

console.log(buffer);//<Buffer 48 65 6c 6c 6f>
console.log(buffer.toString());//Hello
```



## Express.js

# What is Express js
Express.js is a lightweight and flexible web framework for Node.js used to build web servers and REST APIs, providing features such as routing, middleware, and request-response handling.
```js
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


# What is Middleware  ?
Middleware is a function in Express.js that executes between the incoming request and the final response, and it can access req, res, and next() to process the request or pass control to the next middleware/route handler.

Middleware can modify the request/response, perform tasks like authentication or logging, end the request, or call next() to continue the request pipeline.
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



# Router-level middleware?
Router-level middleware is middleware attached to an Express Router instance using router.use() or router.METHOD(), and it is used to process requests for a specific group of routes.
```js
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
```



# What is express.urlencoded() 
express.urlencoded() is built-in Express middleware used to parse application/x-www-form-urlencoded request bodies and make the parsed data available through req.body.
```js
<form method="POST" action="/login">
  <input name="email" />
  <input name="password" />
  <button type="submit">Login</button>
</form>
//After form submited
//email=priti@gmail.com&password=123456

// app.js
const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: true }));//Form URL-encoded body parse   (name=Priti&age=25)

app.post("/login", (req, res) => {
  console.log(req.body);

  res.send("Login received");
});

app.listen(3000);

```
# What is Controller ?
A controller is a layer that handles incoming HTTP requests, coordinates application logic or services, and sends the appropriate HTTP response to the client.
```js
// userController.js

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

# Access token vs Refresh token?
An access token is a short-lived credential used to access protected resources, while a refresh token is a longer-lived credential used to obtain a new access token after the current access token expires.
```js
                        LOGIN
                            ↓
        ┌─────────┴─────────┐
        ↓                                      ↓
    Access Token                   Refresh Token
    15 minutes                        longer-lived
            ↓                                 ↓
    /profile                             /refresh
    /orders                                ↓
    /users                         New Access Token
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

```js
fs.readFile("data.txt", (err, data) => {
  if (err) {
    console.log("File not found");
    return;
  }
});
```
A programmer error is a bug caused by incorrect code, logic, assumptions, or misuse of an API.
```js
const user = null;

console.log(user.name);
// TypeError
```

# How do you handle errors in express 
In a production Express application, I use custom AppError for operational errors, an asyncHandler to forward rejected promises, JWT middleware for authentication, a 404 middleware for unknown routes, and a centralized global error handler to return consistent error responses.

# Global error handler?
A global error handler is a centralized Express error-handling middleware that catches errors from across the application, processes them consistently, and sends an appropriate response to the client.

```js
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

const u1 = createUser('Vinay', 25);
const u2 = createUser('Raj', 30);

u1.greet();      // 'Hi, I am Vinay'
u2.greet();      // 'Hi, I am Raj'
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
```