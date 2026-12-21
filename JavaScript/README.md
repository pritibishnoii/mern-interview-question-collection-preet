# JavaScript + TypeScript Interview Questions — Master Index

Click any question below to jump straight to it. Click **Back to top** under each question to return here.

## Table of Contents

- **[Basics, var/let/const, Hoisting](#basics-varletconst-hoisting)**
  - [1. What is JavaScript?](#1-what-is-javascript)
  - [2. What are var vs let vs const](#2-what-are-var-vs-let-vs-const)
  - [3. What is hoisting?](#3-what-is-hoisting)
  - [4. What is hoisting in JavaScript, and what happens when you access a var variable before its declaration?](#4-what-is-hoisting-in-javascript-and-what-happens-when-you-access-a-var-variable-before-its-declaration)
  - [5. What is variable shadowing?](#5-what-is-variable-shadowing)
  - [6. Function Declaration vs Function Expression Hoisting](#6-function-declaration-vs-function-expression-hoisting)
  - [7. Function Declaration vs Function Expression](#7-function-declaration-vs-function-expression)
  - [8. Function Declaration Hoisting](#8-function-declaration-hoisting)
  - [9. Function Expression + var](#9-function-expression-var)
  - [10. What is the difference between function declaration and function expression in terms of hoisting?](#10-what-is-the-difference-between-function-declaration-and-function-expression-in-terms-of-hoisting)
- **[Scope, Lexical Scope, Closures](#scope-lexical-scope-closures)**
  - [11. Scope & Lexical Scope](#11-scope-lexical-scope)
  - [12. What is lexical scope in JavaScript?](#12-what-is-lexical-scope-in-javascript)
  - [13. How Lexical Scope Works Internally](#13-how-lexical-scope-works-internally)
  - [14. Why Is It Called "Lexical"?](#14-why-is-it-called-lexical)
  - [15. Lexical Scope vs Shadowing](#15-lexical-scope-vs-shadowing)
  - [16. Lexical Scope vs Closure](#16-lexical-scope-vs-closure)
  - [17. Is scope the same as lexical scope?](#17-is-scope-the-same-as-lexical-scope)
  - [18. Types of Scopes](#18-types-of-scopes)
  - [19. What is the scope chain in JavaScript?](#19-what-is-the-scope-chain-in-javascript)
  - [20. Scope Chain ≠ Call Stack](#20-scope-chain-call-stack)
  - [21. What is Closures](#21-what-is-closures)
  - [22. Why is a closure?](#22-why-is-a-closure)
  - [23. Closure Captures a Reference, Not a Snapshot](#23-closure-captures-a-reference-not-a-snapshot)
  - [24. Why does Closure preserve variables?](#24-why-does-closure-preserve-variables)
  - [25. Does closure capture a snapshot?](#25-does-closure-capture-a-snapshot)
  - [26. What is IIFE](#26-what-is-iife)
  - [27. IIFE with Argument](#27-iife-with-argument)
  - [28. IIFE Can Return a Value](#28-iife-can-return-a-value)
  - [29. Why the Parentheses?](#29-why-the-parentheses)
- **[Execution Context & Environments](#execution-context-environments)**
  - [30. How does JavaScript execute code?](#30-how-does-javascript-execute-code)
  - [31. Execution Context](#31-execution-context)
  - [32. What is the Lexical Environment?](#32-what-is-the-lexical-environment)
  - [33. What is the Variable Environment?](#33-what-is-the-variable-environment)
- **[Objects, Prototypes, `this`](#objects-prototypes-this)**
  - [34. Objects, Prototypes & this](#34-objects-prototypes-this)
  - [35. What is [[Prototype]]?](#35-what-is-prototype)
  - [36. Why does [[Prototype]] exist?](#36-why-does-prototype-exist)
  - [37. Property Shadowing](#37-property-shadowing)
  - [38. prototype vs [[Prototype]]](#38-prototype-vs-prototype)
  - [39. Prototype Chain](#39-prototype-chain)
  - [40. What happens internally when you access obj.property?](#40-what-happens-internally-when-you-access-objproperty)
  - [41. Define prototype chain lookup](#41-define-prototype-chain-lookup)
  - [42. Difference between __proto__ and prototype?](#42-difference-between-proto-and-prototype)
  - [43. Explain constructor functions and prototypes](#43-explain-constructor-functions-and-prototypes)
  - [44. Constructor function vs Class?](#44-constructor-function-vs-class)
  - [45. Is an ES6 class really different from constructor functions and prototypes? Explain how classes work internally.](#45-is-an-es6-class-really-different-from-constructor-functions-and-prototypes-explain-how-classes-work-internally)
  - [46. Why Does .prototype Exist?](#46-why-does-prototype-exist)
  - [47. Why don't we simply put methods inside the constructor?](#47-why-dont-we-simply-put-methods-inside-the-constructor)
  - [48. What is default binding of this in JavaScript?](#48-what-is-default-binding-of-this-in-javascript)
  - [49. JavaScript this — Default Binding](#49-javascript-this-default-binding)
  - [50. this Inside a Method](#50-this-inside-a-method)
  - [51. How bind() Fixes It](#51-how-bind-fixes-it)
  - [52. Call(), Apply(), Bind()](#52-call-apply-bind)
  - [53. What is implicit binding in JavaScript, and what happens when you detach a method from its object?](#53-what-is-implicit-binding-in-javascript-and-what-happens-when-you-detach-a-method-from-its-object)
  - [54. JavaScript Explicit Binding — call(), apply(), bind()](#54-javascript-explicit-binding-call-apply-bind)
  - [55. What happens internally when you use new with a constructor function?](#55-what-happens-internally-when-you-use-new-with-a-constructor-function)
  - [56. What is Object.create()?](#56-what-is-objectcreate)
  - [57. What is the difference between this in a regular function and an arrow function?](#57-what-is-the-difference-between-this-in-a-regular-function-and-an-arrow-function)
  - [58. What is the precedence of this binding rules in JavaScript?](#58-what-is-the-precedence-of-this-binding-rules-in-javascript)
  - [59. Why does this get lost when a class method is passed as a callback, and how do you fix it?](#59-why-does-this-get-lost-when-a-class-method-is-passed-as-a-callback-and-how-do-you-fix-it)
  - [60. What does new actually do?](#60-what-does-new-actually-do)
  - [61. What does Object.create() do?](#61-what-does-objectcreate-do)
  - [62. Object.create() vs {}](#62-objectcreate-vs)
  - [63. Object.create() vs new?](#63-objectcreate-vs-new)
  - [64. What happens when a property doesn't exist on an object?](#64-what-happens-when-a-property-doesnt-exist-on-an-object)
  - [65. Property Lookup Process — How does property lookup work?](#65-property-lookup-process-how-does-property-lookup-work)
  - [66. Object.freeze() vs Object.seal()?](#66-objectfreeze-vs-objectseal)
  - [67. Object.preventExtensions()?](#67-objectpreventextensions)
  - [68. How do getters and setters work?](#68-how-do-getters-and-setters-work)
  - [69. What is a Proxy?](#69-what-is-a-proxy)
  - [70. Explain Proxy and Reflect in JavaScript](#70-explain-proxy-and-reflect-in-javascript)
  - [71. What does instanceof actually do?](#71-what-does-instanceof-actually-do)
  - [72. How does instanceof work in JavaScript?](#72-how-does-instanceof-work-in-javascript)
  - [73. What is the difference between instanceof and typeof in JavaScript?](#73-what-is-the-difference-between-instanceof-and-typeof-in-javascript)
  - [74. hasOwnProperty() vs in](#74-hasownproperty-vs-in)
  - [75. Where does this property come from — the object itself, or its prototype chain](#75-where-does-this-property-come-from-the-object-itself-or-its-prototype-chain)
  - [76. What is prototype pollution, and why is it dangerous?](#76-what-is-prototype-pollution-and-why-is-it-dangerous)
- **[Equality & Type Coercion](#equality-type-coercion)**
  - [77. == vs ===](#77-vs)
  - [78. Type Coercion](#78-type-coercion)
  - [79. Difference between Type Conversion and Type Coercion](#79-difference-between-type-conversion-and-type-coercion)
- **[Pass by Value / Reference, Copying](#pass-by-value-reference-copying)**
  - [80. Pass by value vs pass by reference](#80-pass-by-value-vs-pass-by-reference)
  - [81. Is JavaScript pass-by-reference?](#81-is-javascript-pass-by-reference)
  - [82. Mutation vs Reassignment (Object Reference type)](#82-mutation-vs-reassignment-object-reference-type)
  - [83. Primitive](#83-primitive)
  - [84. NaN](#84-nan)
  - [85. Shallow vs Deep Copy](#85-shallow-vs-deep-copy)
  - [86. Deep Copy](#86-deep-copy)
- **[ES6+ Features](#es6-features)**
  - [87. ES6 + Modern JavaScript](#87-es6-modern-javascript)
  - [88. Arrow function](#88-arrow-function)
  - [89. What is the difference between normal functions and arrow functions?](#89-what-is-the-difference-between-normal-functions-and-arrow-functions)
  - [90. Spread vs Rest](#90-spread-vs-rest)
  - [91. Destructuring](#91-destructuring)
  - [92. What is the difference between array and object destructuring?](#92-what-is-the-difference-between-array-and-object-destructuring)
  - [93. Computed property names [ ]](#93-computed-property-names)
  - [94. Optional Chaining ?.](#94-optional-chaining)
  - [95. Nullish Coalescing (??) vs OR (||)](#95-nullish-coalescing-vs-or)
  - [96. What is the difference between || and ?? in JavaScript? When would you use one over the other?](#96-what-is-the-difference-between-and-in-javascript-when-would-you-use-one-over-the-other)
  - [97. Template Literal](#97-template-literal)
  - [98. What are tagged template literals, and what arguments does the tag function receive?](#98-what-are-tagged-template-literals-and-what-arguments-does-the-tag-function-receive)
  - [99. What is the difference between ||=, &&=, and ??=?](#99-what-is-the-difference-between-and)
  - [100. What's the difference between property shorthand and computed property names?](#100-whats-the-difference-between-property-shorthand-and-computed-property-names)
  - [101. What are Object Shorthand & Computed Keys?](#101-what-are-object-shorthand-computed-keys)
- **[Functions & Async: HOFs, Callbacks, Promises](#functions-async-hofs-callbacks-promises)**
  - [102. Higher-Order Functions](#102-higher-order-functions)
  - [103. Callback](#103-callback)
  - [104. Callback Hell](#104-callback-hell)
  - [105. Promises](#105-promises)
  - [106. Promise Chain](#106-promise-chain)
  - [107. Can a Promise change its state after it is fulfilled or rejected?](#107-can-a-promise-change-its-state-after-it-is-fulfilled-or-rejected)
  - [108. What happens when you return a value, return a Promise, or throw an error inside .then()?](#108-what-happens-when-you-return-a-value-return-a-promise-or-throw-an-error-inside-then)
  - [109. What is the difference between sequential await and Promise.all()? When would you use each?](#109-what-is-the-difference-between-sequential-await-and-promiseall-when-would-you-use-each)
  - [110. What's the difference between .catch() and try/catch with async/await, and what happens if you forget to await a Promise inside a try block?](#110-whats-the-difference-between-catch-and-trycatch-with-asyncawait-and-what-happens-if-you-forget-to-await-a-promise-inside-a-try-block)
  - [111. What actually happens with async/await?](#111-what-actually-happens-with-asyncawait)
  - [112. Is async/await synchronous or asynchronous?](#112-is-asyncawait-synchronous-or-asynchronous)
  - [113. async/await](#113-asyncawait)
  - [114. Asynchronous JavaScript](#114-asynchronous-javascript)
- **[Event Loop & Concurrency Model](#event-loop-concurrency-model)**
  - [115. JavaScript is single-threaded. Then how does it handle asynchronous operations without blocking?](#115-javascript-is-single-threaded-then-how-does-it-handle-asynchronous-operations-without-blocking)
  - [116. Call Stack](#116-call-stack)
  - [117. Are Web APIs part of the JavaScript engine?](#117-are-web-apis-part-of-the-javascript-engine)
  - [118. Event Loop](#118-event-loop)
  - [119. Microtask vs Macrotask (task)](#119-microtask-vs-macrotask-task)
  - [120. Why is Microtask Queue higher priority?](#120-why-is-microtask-queue-higher-priority)
  - [121. Why doesn't setTimeout(fn, 0) execute immediately?](#121-why-doesnt-settimeoutfn-0-execute-immediately)
  - [122. Can a Promise or microtask block a setTimeout(..., 0)?](#122-can-a-promise-or-microtask-block-a-settimeout-0)
- **[Map, Set, WeakMap, WeakSet](#map-set-weakmap-weakset)**
  - [123. What problem does Map solve?](#123-what-problem-does-map-solve)
  - [124. Map() Data Structure](#124-map-data-structure)
  - [125. What does "Strong Reference" mean?](#125-what-does-strong-reference-mean)
  - [126. Map vs Object](#126-map-vs-object)
  - [127. Set](#127-set)
  - [128. What is the difference between Set and WeakSet?](#128-what-is-the-difference-between-set-and-weakset)
  - [129. What is the difference between Map and WeakMap?](#129-what-is-the-difference-between-map-and-weakmap)
  - [130. Which object can be garbage collected?](#130-which-object-can-be-garbage-collected)
- **[Generators & Iterators](#generators-iterators)**
  - [131. Generator Functions](#131-generator-functions)
  - [132. What is a Generator Function, and how is it different from a normal function?](#132-what-is-a-generator-function-and-how-is-it-different-from-a-normal-function)
  - [133. What is an async generator, and how is it different from a normal generator?](#133-what-is-an-async-generator-and-how-is-it-different-from-a-normal-generator)
  - [134. Iterators](#134-iterators)
  - [135. What is the difference between an Iterable and an Iterator?](#135-what-is-the-difference-between-an-iterable-and-an-iterator)
  - [136. What is the difference between yield and yield*?](#136-what-is-the-difference-between-yield-and-yield)
  - [137. yield & yield*](#137-yield-yield)
  - [138. What happens after the delegated iterable finishes?](#138-what-happens-after-the-delegated-iterable-finishes)
  - [139. Symbol (primitive data type introduced in ES6)](#139-symbol-primitive-data-type-introduced-in-es6)
- **[Modules & Memory](#modules-memory)**
  - [140. Modules](#140-modules)
  - [141. How does the JavaScript engine manage memory?](#141-how-does-the-javascript-engine-manage-memory)
  - [142. What causes Stack Overflow?](#142-what-causes-stack-overflow)
  - [143. Regular function vs arrow function?](#143-regular-function-vs-arrow-function)
- **[DOM](#dom)**
  - [144. DOM](#144-dom)
  - [145. What is the DOM, and how is the DOM represented internally?](#145-what-is-the-dom-and-how-is-the-dom-represented-internally)
  - [146. What is DOM?](#146-what-is-dom)
  - [147. DOM Tree](#147-dom-tree)
  - [148. What is the difference between querySelectorAll() and getElementsByClassName()?](#148-what-is-the-difference-between-queryselectorall-and-getelementsbyclassname)
  - [149. querySelector vs querySelectorAll](#149-queryselector-vs-queryselectorall)
  - [150. getElementById](#150-getelementbyid)
  - [151. textContent vs innerHTML](#151-textcontent-vs-innerhtml)
  - [152. createElement](#152-createelement)
  - [153. append vs appendChild](#153-append-vs-appendchild)
  - [154. remove()](#154-remove)
  - [155. setAttribute/getAttribute](#155-setattributegetattribute)
  - [156. classList](#156-classlist)
  - [157. addEventListener](#157-addeventlistener)
  - [158. Event Object (target vs currentTarget, preventDefault)](#158-event-object-target-vs-currenttarget-preventdefault)
  - [159. DOM Traversal](#159-dom-traversal)
  - [160. Event Propagation](#160-event-propagation)
  - [161. Event Bubbling/Capturing](#161-event-bubblingcapturing)
  - [162. stopPropagation() vs stopImmediatePropagation()](#162-stoppropagation-vs-stopimmediatepropagation)
  - [163. Event Delegation](#163-event-delegation)
  - [164. DOMContentLoaded vs load](#164-domcontentloaded-vs-load)
  - [165. Reflow vs Repaint](#165-reflow-vs-repaint)
  - [166. DocumentFragment](#166-documentfragment)
  - [167. Real DOM vs Virtual DOM](#167-real-dom-vs-virtual-dom)
  - [168. What is MutationObserver and why is it asynchronous?](#168-what-is-mutationobserver-and-why-is-it-asynchronous)
  - [169. What is MutationObserver?](#169-what-is-mutationobserver)
  - [170. What is IntersectionObserver?](#170-what-is-intersectionobserver)
  - [171. Why use IntersectionObserver instead of a scroll event with getBoundingClientRect()?](#171-why-use-intersectionobserver-instead-of-a-scroll-event-with-getboundingclientrect)
  - [172. What is DocumentFragment, and why is it useful?](#172-what-is-documentfragment-and-why-is-it-useful)
- **[Stack, Heap, Garbage Collection](#stack-heap-garbage-collection)**
  - [173. What happens when a function returns?](#173-what-happens-when-a-function-returns)
  - [174. Can an object survive after its function returns?](#174-can-an-object-survive-after-its-function-returns)
  - [175. Does const mean the object cannot change?](#175-does-const-mean-the-object-cannot-change)
  - [176. Stack vs Heap?](#176-stack-vs-heap)
  - [177. How are objects stored in memory?](#177-how-are-objects-stored-in-memory)
  - [178. What is Garbage Collection?](#178-what-is-garbage-collection)
  - [179. Why Does JavaScript Need Garbage Collection?](#179-why-does-javascript-need-garbage-collection)
  - [180. Does obj = null Cause GC?](#180-does-obj-null-cause-gc)
  - [181. Explain Stack vs Heap in JavaScript in 30 seconds](#181-explain-stack-vs-heap-in-javascript-in-30-seconds)
  - [182. Heap + Memory Leaks](#182-heap-memory-leaks)
  - [183. Closures Make This More Interesting](#183-closures-make-this-more-interesting)
  - [184. What is the difference between Stack and Heap memory in JavaScript?](#184-what-is-the-difference-between-stack-and-heap-memory-in-javascript)
  - [185. Memory Leaks](#185-memory-leaks)
  - [186. What is a memory leak in JavaScript, and how does garbage collection relate to it?](#186-what-is-a-memory-leak-in-javascript-and-how-does-garbage-collection-relate-to-it)
  - [187. What is the difference between Map and WeakMap, and why would you use WeakMap for caching?](#187-what-is-the-difference-between-map-and-weakmap-and-why-would-you-use-weakmap-for-caching)
- **[Reflect & Type Conversion Internals](#reflect-type-conversion-internals)**
  - [188. What is Reflect?](#188-what-is-reflect)
  - [189. What is ToPrimitive?](#189-what-is-toprimitive)
  - [190. What is ToString?](#190-what-is-tostring)
  - [191. What is ToNumber?](#191-what-is-tonumber)
  - [192. What is Symbol.toPrimitive?](#192-what-is-symboltoprimitive)
- **[Functional Programming](#functional-programming)**
  - [193. What is Function Composition?](#193-what-is-function-composition)
  - [194. What is pipe()?](#194-what-is-pipe)
  - [195. Why Use It? (composition/pipe)](#195-why-use-it-compositionpipe)
  - [196. Pure Function Connection](#196-pure-function-connection)
  - [197. What is a Pure Function?](#197-what-is-a-pure-function)
  - [198. What is Immutability?](#198-what-is-immutability)
  - [199. First-Class Function in JavaScript](#199-first-class-function-in-javascript)
  - [200. Function Stored in a Variable](#200-function-stored-in-a-variable)
  - [201. Function Passed as an Argument](#201-function-passed-as-an-argument)
  - [202. Function Returned from Another Function](#202-function-returned-from-another-function)
  - [203. Function Stored in an Array](#203-function-stored-in-an-array)
  - [204. Function Stored in an Object](#204-function-stored-in-an-object)
  - [205. Implement an Event Emitter](#205-implement-an-event-emitter)
- **[Browser Storage](#browser-storage)**
  - [206. localStorage vs sessionStorage](#206-localstorage-vs-sessionstorage)
  - [207. What is the difference between localStorage and sessionStorage?](#207-what-is-the-difference-between-localstorage-and-sessionstorage)
  - [208. What does "same-origin" mean?](#208-what-does-same-origin-mean)
  - [209. Cookies in JavaScript](#209-cookies-in-javascript)
  - [210. How Cookies Work Internally](#210-how-cookies-work-internally)
  - [211. Cookies vs localStorage — what's the difference](#211-cookies-vs-localstorage-whats-the-difference)
  - [212. What is IndexedDB?](#212-what-is-indexeddb)
  - [213. Why is IndexedDB asynchronous?](#213-why-is-indexeddb-asynchronous)
  - [214. What is IndexedDB, and how is it different from localStorage?](#214-what-is-indexeddb-and-how-is-it-different-from-localstorage)
- **[Networking, CORS, Workers](#networking-cors-workers)**
  - [215. Fetch API](#215-fetch-api)
  - [216. What is the difference between fetch() rejecting and receiving an HTTP error such as 404?](#216-what-is-the-difference-between-fetch-rejecting-and-receiving-an-http-error-such-as-404)
  - [217. What is CORS?](#217-what-is-cors)
  - [218. Why does CORS exist?](#218-why-does-cors-exist)
  - [219. Explain Web Workers](#219-explain-web-workers)
  - [220. What is a Web Worker, and how is it different from the JavaScript event loop?](#220-what-is-a-web-worker-and-how-is-it-different-from-the-javascript-event-loop)
  - [221. Does JavaScript become multithreaded?](#221-does-javascript-become-multithreaded)
  - [222. What is a Service Worker, and how does its lifecycle work?](#222-what-is-a-service-worker-and-how-does-its-lifecycle-work)
  - [223. What exactly is a Service Worker?](#223-what-exactly-is-a-service-worker)
  - [224. What is AbortController?](#224-what-is-abortcontroller)
  - [225. How does it work internally? (AbortController)](#225-how-does-it-work-internally-abortcontroller)
  - [226. How do you cancel a fetch request in JavaScript?](#226-how-do-you-cancel-a-fetch-request-in-javascript)
- **[First-Class Functions (revisited)](#first-class-functions-revisited)**
  - [227. What does it mean that functions are first-class citizens in JavaScript?](#227-what-does-it-mean-that-functions-are-first-class-citizens-in-javascript)
  - [228. What are First-Class Functions?](#228-what-are-first-class-functions)
  - [229. How Does It Work Internally?](#229-how-does-it-work-internally)
  - [230. First-Class Function vs Calling a Function](#230-first-class-function-vs-calling-a-function)
- **[Array Methods](#array-methods)**
  - [231. Array Methods](#231-array-methods)
  - [232. map, filter, reduce](#232-map-filter-reduce)
  - [233. map()](#233-map)
  - [234. map() — Transform Every Element](#234-map-transform-every-element)
  - [235. What is the difference between map(), filter(), and reduce()?](#235-what-is-the-difference-between-map-filter-and-reduce)
  - [236. Can map() / filter() Mutate Objects?](#236-can-map-filter-mutate-objects)
  - [237. filter()](#237-filter)
  - [238. filter() — Select Elements](#238-filter-select-elements)
  - [239. reduce() — Fold Everything Into a Result](#239-reduce-fold-everything-into-a-result)
  - [240. reduce()](#240-reduce)
  - [241. slice()](#241-slice)
  - [242. splice()](#242-splice)
  - [243. find()](#243-find)
  - [244. lastIndexOf()](#244-lastindexof)
  - [245. indexOf()](#245-indexof)
  - [246. findIndex()](#246-findindex)
  - [247. some()](#247-some)
  - [248. every()](#248-every)
  - [249. What's the difference between find, findIndex, some, and every?](#249-whats-the-difference-between-find-findindex-some-and-every)
  - [250. sort()](#250-sort)
  - [251. includes()](#251-includes)
  - [252. flat()](#252-flat)
  - [253. flatMap()](#253-flatmap)
  - [254. What is the difference between map(), flat(), and flatMap()?](#254-what-is-the-difference-between-map-flat-and-flatmap)
  - [255. Objects Are Not Flattened](#255-objects-are-not-flattened)
  - [256. What is the difference between map() and forEach()?](#256-what-is-the-difference-between-map-and-foreach)
  - [257. Array.from()](#257-arrayfrom)
  - [258. Array.isArray()](#258-arrayisarray)
- **[Partial Application, Currying, Debounce, Throttle, Memoization](#partial-application-currying-debounce-throttle-memoization)**
  - [259. How Partial Application Works Internally](#259-how-partial-application-works-internally)
  - [260. What is the difference between partial application and currying?](#260-what-is-the-difference-between-partial-application-and-currying)
  - [261. Currying](#261-currying)
  - [262. What is currying in JavaScript, and how would you implement it?](#262-what-is-currying-in-javascript-and-how-would-you-implement-it)
  - [263. Debouncing](#263-debouncing)
  - [264. What is debounce and how would you implement it?](#264-what-is-debounce-and-how-would-you-implement-it)
  - [265. Throttling](#265-throttling)
  - [266. Implement debounce and explain how leading and trailing execution works](#266-implement-debounce-and-explain-how-leading-and-trailing-execution-works)
  - [267. Memoization](#267-memoization)
  - [268. Memoize with WeakMap](#268-memoize-with-weakmap)
  - [269. Why would you use WeakMap instead of Map when memoizing functions that accept objects as arguments?](#269-why-would-you-use-weakmap-instead-of-map-when-memoizing-functions-that-accept-objects-as-arguments)
  - [270. WeakMap Does NOT Automatically Make Every Memoization Safe](#270-weakmap-does-not-automatically-make-every-memoization-safe)
  - [271. Implement a once() function in JavaScript](#271-implement-a-once-function-in-javascript)
- **[V8, JIT, Performance](#v8-jit-performance)**
  - [272. Explain the V8 JavaScript engine pipeline](#272-explain-the-v8-javascript-engine-pipeline)
  - [273. What is the V8 Pipeline?](#273-what-is-the-v8-pipeline)
  - [274. Why not compile everything directly to machine code?](#274-why-not-compile-everything-directly-to-machine-code)
  - [275. What is JIT compilation in JavaScript, and how does it improve performance?](#275-what-is-jit-compilation-in-javascript-and-how-does-it-improve-performance)
  - [276. What is performance profiling in JavaScript?](#276-what-is-performance-profiling-in-javascript)
  - [277. How would you identify and fix a performance problem in a JavaScript application?](#277-how-would-you-identify-and-fix-a-performance-problem-in-a-javascript-application)
- **[Errors & Exception Handling](#errors-exception-handling)**
  - [278. What is the difference between TypeError, ReferenceError and SyntaxError?](#278-what-is-the-difference-between-typeerror-referenceerror-and-syntaxerror)
  - [279. What is try / catch / finally?](#279-what-is-try-catch-finally)
  - [280. What is the error object?](#280-what-is-the-error-object)
  - [281. Does finally always execute in JavaScript? What happens if try contains a return?](#281-does-finally-always-execute-in-javascript-what-happens-if-try-contains-a-return)
  - [282. Custom Error Classes in JavaScript](#282-custom-error-classes-in-javascript)
  - [283. Why would you create a custom Error class instead of just using new Error()?](#283-why-would-you-create-a-custom-error-class-instead-of-just-using-new-error)
  - [284. How do you handle errors with async/await, and what happens when an awaited Promise rejects?](#284-how-do-you-handle-errors-with-asyncawait-and-what-happens-when-an-awaited-promise-rejects)
  - [285. Explain Custom Error Classes](#285-explain-custom-error-classes)
  - [286. What's the difference between window.onerror and window.onunhandledrejection?](#286-whats-the-difference-between-windowonerror-and-windowonunhandledrejection)
  - [287. Why would you catch an error only to re-throw it?](#287-why-would-you-catch-an-error-only-to-re-throw-it)
  - [288. What is Error Propagation?](#288-what-is-error-propagation)
  - [289. finally vs return Interaction](#289-finally-vs-return-interaction)
- **[TypeScript](#typescript)**
  - [290. TypeScript (overview)](#290-typescript-overview)
  - [291. What are type and interface?](#291-what-are-type-and-interface)
  - [292. What is the difference between type and interface in TypeScript, and when would you use each?](#292-what-is-the-difference-between-type-and-interface-in-typescript-and-when-would-you-use-each)
  - [293. What are generics in TypeScript, and why would you use them instead of any?](#293-what-are-generics-in-typescript-and-why-would-you-use-them-instead-of-any)
  - [294. What are Generics?](#294-what-are-generics)
  - [295. What is the difference between Union and Intersection types in TypeScript?](#295-what-is-the-difference-between-union-and-intersection-types-in-typescript)
  - [296. TypeScript Union (|) & Intersection (&) Types](#296-typescript-union-intersection-types)
  - [297. What is a Type Guard in TypeScript, and what is the difference between built-in and user-defined Type Guards?](#297-what-is-a-type-guard-in-typescript-and-what-is-the-difference-between-built-in-and-user-defined-type-guards)
  - [298. What is a Type Guard?](#298-what-is-a-type-guard)
  - [299. What are TypeScript Utility Types (Partial, Pick, Omit, Record, ReturnType, Awaited)?](#299-what-are-typescript-utility-types-partial-pick-omit-record-returntype-awaited)
  - [300. What are Utility Types?](#300-what-are-utility-types)
  - [301. What are Conditional Types in TypeScript, and what is distributive behavior?](#301-what-are-conditional-types-in-typescript-and-what-is-distributive-behavior)
  - [302. What are mapped types in TypeScript, and how are they different from JavaScript's map()?](#302-what-are-mapped-types-in-typescript-and-how-are-they-different-from-javascripts-map)
  - [303. TypeScript Mapped Types](#303-typescript-mapped-types)
  - [304. What are Template Literal Types in TypeScript, and how do they work with union types?](#304-what-are-template-literal-types-in-typescript-and-how-do-they-work-with-union-types)
  - [305. Template Literal (TS)](#305-template-literal-ts)
  - [306. enum vs const enum vs Union Types](#306-enum-vs-const-enum-vs-union-types)
  - [307. What's the difference between enum, const enum, and union types in TypeScript?](#307-whats-the-difference-between-enum-const-enum-and-union-types-in-typescript)
  - [308. What is the difference between any, unknown, and never in TypeScript?](#308-what-is-the-difference-between-any-unknown-and-never-in-typescript)


# JavaScript Interview Question Collection
```js
1. What is a variable in JavaScript?
A variable is a named binding that allows us to store, access, and work with a value in a program.

JavaScript provides three keywords for declaring variables: var, let, and const.
var name = "Alex";
let age = 25;
const country = "India";


A variable consists of a name (identifier) and can be associated with a value.
let age = 25;

age = 30;

Here:
- let — Declaration keyword
- age — Variable name (identifier)
- 25 — Initial value
- age = 30 — Reassignment
In JavaScript, variables are dynamically typed, which means they are not restricted to holding values of a specific data type.
```
### 1. What is JavaScript?
[↑ Back to top](#table-of-contents)
JavaScript is a high-level, dynamically typed programming language mainly used to add behavior and interactivity to web applications. It runs in browsers using JavaScript engines like V8, and with Node.js it can also run on the server.

**Dynamic typing**


```js
In JavaScript, values have types, but variables are not restricted to a specific type.

let x = 10;      // Number
x = 20;          // Number
x = "20";        // String
x = true;        // Boolean

The variable remains the same, but the type of the value it holds changes.

Also, remember that dynamic typing does not mean JavaScript never produces type errors.
```

Dynamic typing means that type checking happens at runtime rather than before execution. In JavaScript, we do not need to explicitly declare the data type of a variable.

For example, if I declare a variable x and assign it a value of 10, I can later assign a string to the same variable without causing a type error.

This is because JavaScript variables are not restricted to a specific data type.”



```JS
const name = "Priti";
console.log(`Hello ${name}`);

// Dynamic type  
let x = 10;   // x type is not fix   once it holds a number later it could hold   another type  

console.log(typeof x); // "number"

x = "Hello";   

console.log(typeof x); // "string"

x = true;

console.log(typeof x); // "boolean"
```


### 2. What are var vs let vs const
# (warm-up). What is the difference between var, let and const? What is the “temporal dead zone”?
[↑ Back to top](#table-of-contents)
var, let, and const are used to declare variables in JavaScript, but they differ mainly in scope, redeclaration, reassignment, and hoisting behavior.

"var is function-scoped, while let and const are block-scoped. var can be re-declared and re-assigned. let can be re-assigned but not re-declared in the same scope. const can be neither, and it must be given a value when it is declared.

All three are hoisted. var starts as undefined, but let and const are not initialized. The time between the start of the scope and the declaration line is called the Temporal Dead Zone. Reading the variable in that zone throws a ReferenceError.

Also, const makes the binding constant, not the value, so you can still change the properties of a const object."

```JS
var name = "Priti";
name = "Vipin"; // 
var name = "Amit"; // 
```


```javascript
let age = 25;
age = 26; // ✅
// let age = 27; // ❌
```

```javascript
const country = "India";
// country = "USA"; // ❌
```

```js
console.log(a) // undefined (var is hoisted with undefined)
var a=1;


console.log(b); // RefrenceError: can not  access 'b' before initialization (TDZ)
let b=2;

const user = {name:"vipin"};
user.name="priti";   //allowed: changing a property
user={} // TypeError:Assignment to  constant variable



if(true){
  var x=10;
  let y=20;

}
console.log(x) // 10 (var ignores the block )
console.log(y) ; // RefrenceError (let stays  inside the block)
```


### 3. What is hoisting?

[↑ Back to top](#table-of-contents)
Hoisting is the behavior in JavaScript where declarations are processed before execution. var is initialized with undefined, while let and const are hoisted but remain in the TDZ until initialization. Function declarations can be called before their declaration.
var       → Hoisted + initialized as undefined
let       → Hoisted + TDZ
const     → Hoisted + TDZ
function  → Hoisted with function definition
```javascript
console.log(a);
var a = 10; // undefined

Conceptually, JavaScript behaves like:
var a;
console.log(a); // undefined
a = 10;

with let & const
console.log(a); // ReferenceError
let a = 10; 

// function 
sayHello();
function sayHello() {
  console.log("Hello");
}
```

## 1. How var Hoisting Works Internally
Many beginners imagine JavaScript executing it literally from top to bottom:
But that's not the best mental model.
```js
console.log(name); //❓ name doesn't exist yet  
var name = "Priti";
console.log(name);
```
Think in two stages

JavaScript execution involves a setup/creation phase before the statements execute.
```js
                 JavaScript Execution
                         │
   ┌──────────┴──────────┐
   │                                          │
Creation Phase               Execution Phase
        │                                     │
var name → undefined     console.log(name)
                                               ↓
                                         undefined
                                               ↓
                                      name = "Priti"
                                            ↓
                                      console.log(name)
                                            ↓
                                          Priti
      
```
```js
var name;          // declaration
name = "Priti";    // assignment
```
The declaration is hoisted.

The assignment stays exactly where it was.

var is hoisted and initialized with undefined, but its assignment happens during the execution phase at the original line.


```js
var x = 10;
function test() {
    console.log(x);//undefined    (hoisted to function scope)    (function-scoped + hoisted)
    var x = 20;
    console.log(x); //20
}
test();
// undefined
// 20
```
Because the function has its own local var x.

**Scope diagram**
```js
Global Scope
│
├── x = 10
│
└── test()
     │
     └── Function Scope
          │
          └── x = undefined
```
When JavaScript executes:
```js
console.log(x);
```
inside test() function
```js
Look in local function scope
        ↓
Found x
        ↓
x = undefined
```
It doesn't continue looking at the global x because the local x already exists.

This is an extremely important connection between:

Hoisting + Scope + Shadowing

```js
var x = 1;
function foo() {
    console.log(x);
    if (true) {
        var x = 2;
    }
    console.log(x);
}
foo();
// undefined
// 2
```
var does not have block scope.
The function effectively behaves like:

```js
var x = 1;
function foo() {
    var x; // function-scoped + hoisted
    console.log(x);
    if (true) {
        x = 2;
    }
    console.log(x);
}
foo();
```
var ignores block boundaries:
```js
if (true) {
    var x = 10;
}
console.log(x); // 10
```
But let behaves differently:
```js
if (true) {
    let x = 10;
}
console.log(x); // ReferenceError
```

```js

// Functions are fully hoisted" is true for function declarations ✅

// Where it went wrong: there are two different kinds of function in this code, and they are hoisted differently.
sayHello();// 

// function sayHello(){
//   console.log("hello i am hoisted")
// }

var sayHello= function(){
  console.log("hello")
}


function sayHi() { ... }               // 1. function DECLARATION  (declarations are hosted fully )
var sayBye = function () { ... };      // 2. function  expression 



Creation phase (memory):
Name	       Stored value
sayHi	        the whole function ✅
sayBye	undefined (it's just a var)



Execution phase:

sayHi() → the function is already in memory → prints Hi ✅
sayBye() → sayBye is undefined, so this is effectively undefined() → TypeError: sayBye is not a function ❌
Execution stops, and the remaining lines never run.




Why it's a TypeError and not a ReferenceError? 

ReferenceError:  	the variable can't be found or accessed (undeclared, or in the TDZ)

TypeError:	the variable exists, but you used it the wrong way (calling undefined as a function)


sayBye exists and its value is undefined. Calling undefined is a type problem, so you get a TypeError.

What if it were let or const?

sayBye();
const sayBye = () => console.log('Bye');
// ReferenceError: Cannot access 'sayBye' before initialization  (TDZ)



How it's written	Calling it early gives you
function f() {}	✅ works
var f = function () {}	❌ TypeError: f is not a function
let/const f = () => {}	❌ ReferenceError (TDZ)


functions are hoisted" is only true for declarations. A function expression follows the hoisting rules of the variable it's stored in.

Hi, then TypeError: sayBye is not a function. sayHi is a declaration, so it's fully hoisted. sayBye is a var expression, so it's undefined when called.





var a = 1;
function test() {
  console.log(a);
  var a = 2;
}
test();

undefined. The function's own var a is hoisted to the top of the function as undefined and shadows the global a, so the scope chain never reaches the global 1.

```

### 4. What is hoisting in JavaScript, and what happens when you access a var variable before its declaration?

[↑ Back to top](#table-of-contents)
Hoisting is the behavior where JavaScript processes declarations before executing the code in their scope. For var, the declaration is hoisted to the top of its function scope and the variable is initialized with undefined. The assignment remains at its original position. Therefore, if we access a var variable before its assignment, we get undefined rather than a ReferenceError.

**var Inside Loops**
```js
for (var i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
//3
// 3
// 3
```
Because var is function-scoped, not block-scoped.

All three callbacks refer to the same i.

By the time the callbacks execute:

Loop finishes
     ↓
i = 3
     ↓
Callbacks execute
     ↓
3
3
3

Fix: use `let`. A `for (let ...)` loop creates a fresh binding of `i` for each iteration, so each callback closes over its own `i`:
```js
for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}
// 0
// 1
// 2
```

**Scope**

Where can I access this variable?
```js
function test() {
    var x = 10;
}
console.log(x);// ReferenceError
```
Because x belongs to the function scope of test.

**var vs let**
Both declarations are hoisted in the JavaScript execution model, but their initialization behavior differs.
```js
console.log(a);
var a = 10;//undefined

// let 
console.log(a);
let a = 10;//referenceError
```
let and const declarations are hoisted in the sense that their bindings are created before execution, but they remain uninitialized in the Temporal Dead Zone until execution reaches the declaration.


**Function Declaration vs var**

```js
foo();// TypeError: foo is not a function

var foo = function () {
    console.log("Hello"); 
};
```
The var foo declaration is hoisted and initialized to undefined.
Conceptually:
```js
var foo;
foo(); // undefined()
```
Compare that with a function declaration:
```js
foo();//Hello
function foo() {
    console.log("Hello");
}
```
This works because function declarations are available during the setup of the execution context.
Because a function declaration is hoisted with its function definition, not merely initialized to undefined.

```js
Global Execution Context
│
├── foo → function foo() { ... }   //foo already points to the actual function.
│
└── execution starts
```
So when JavaScript reaches:  foo();
foo already points to the actual function.
```js
// Creation phase
foo = function foo() {
    console.log("Hello");
};
// Execution phase
foo();
```
Function declarations are hoisted with their complete function definition, so they can be called before their declaration. var function expressions only hoist the variable and initialize it to undefined; the function assignment happens later.

**DRY RUN**
```js
Step 1 — Identify the scope
Ask:
Is this variable global?
Function-scoped?
Block-scoped?

Step 2 — Find declarations
Look for:
var
let
const
function

Step 3 — Separate declaration from assignment
Convert mentally:
                      var x = 20; 
INTO -->
          var x;
          x = 20;
    
Step 4 — Execute line by line

var x = 10;
function test() {
    console.log(x);
    var x = 20;
    console.log(x);
}

test();

Mental transformation:
var x = 10;

function test() {
    var x;
    console.log(x);//undefined
    x = 20;
    console.log(x);//20 
}

test();


THEN:
First console → undefined
Assignment    → x = 20
Second console → 20
```

#  What is Temporal Dead Zone? 
The Temporal Dead Zone is the stretch of time between the start of a scope and the line where a let/const variable is declared. During that time the variable already exists (it's hoisted), but you can't touch it. Any read or write throws a ReferenceError.

Why does TDZ exist?
```js
It is the period from:

Entering the scope

until:

The declaration is executed
```

It prevents you from accidentally using a variable before it has been initialized.

```javascript

{
  // ─── TDZ for 'a' starts here ───
  console.log(a);   // ❌ ReferenceError: Cannot access 'a' before initialization
  a = 5;            // ❌ ReferenceError
  // ─── TDZ ends here ───
  let a = 10;       // a is initialized now
  console.log(a);   // ✅ 10
}

{
  // TDZ is the time during which the lexical binding exists but hasn't been initialized.
    // TDZ starts 
    console.log(age); // ❌ ReferenceError
    let age = 25;

    // TDZ ends
    console.log(age); // ✅ 25
}
```
```javascript 
var
 ↓
Hoisted
 ↓
Initialized with undefined
 ↓
Can access before declaration


let / const
 ↓
Hoisted
 ↓
TDZ
 ↓
Cannot access
 ↓
Initialization
 ↓
Can access
```
```js
 ## How it happens: the 2 phases
Before running a scope, javascript first scans it and creates all it's variables. Then it runs the code line by line



# Phase 1: Creation(hoisting)
var : created and set to undefined
let/ const :  created but uninitialized, so it's in the TDZ
function declaration:  created with the full function

# Phase 2: execution 
var  : usable at any point
let /const :  usable only after its declaration line
function declaration :  usable at any point

So let/const are hoisted. They're just not initialized. That's why the error says "before initialization" and not "is not defined".

```

# Why the TDZ exists ? 
To catch bugs early. With var , using a variable too early silently gives undefined, and the bug spreads:
```js
console.log(total*2) // NaN , with no error, hard to track down
var total=20;
```
With 'let' , you get a loud,clear error right where the mistake is,.

To make const make sense. A 'const' must only ever hold one value. if it started as 'undefined' like 'var' . it would have two values (undefined ,then the real one).The TDZ ensures nobody can ever see a const before its real value


To make shadowing behave correctly
```js
let x="outer";

{
  console.log(x) // RefrenceError, Not 'outer'
  let x= "inner"
}
```

The inner 'x' already owns this block from its first line, so javascript won't quietly use the outer one . Silently mixing up the two variables would be a nasty bug , and the TDZ prevents it . This is also why ' function show(count=count)' from th last ans fails.

it encourages good habits: declare first, use later.

"let, const and class are hoisted but not initialized. The time from the start of the scope until the declaration runs is the Temporal Dead Zone, and touching the variable there throws a ReferenceError. It exists to catch use-before-declare bugs that var hides by giving undefined, and to guarantee that a const is never seen without its value."

```js
console.log(age); //it finds the binding, but the binding is still uninitialized.  Therefore: Reference Error
```
it finds the binding, but the binding is still uninitialized.


This is where scope + TDZ become important.
```js
let x = 100;

{
    console.log(x);  // Reference Error

    let x = 200; //    

    console.log(x);
}
```
You might think:   There is an outer x = 100, so the first console.log(x) should print 100. but  ❌ It doesn't.
Because the block creates another x:
```js
{
    let x = 200;
}
```
That x belongs to the block.

The local x shadows the outer x.
Therefore JavaScript does not say:  "Local x isn't initialized, so let's use outer x."

```js
let x = 10;

function test() {
    console.log(x);

    let x = 20;
}

test();
//Reference Error
// Because test() creates a new lexical environment.
Conceptually:
let x = 10;

function test() {

    let x; // uninitialized

    console.log(x); // ❌ TDZ

    x = 20;
}

test();

The local x shadows the global x.

Therefore the outer x is not used.
```
Yes, let and const declarations are hoisted in the sense that their lexical bindings are created when the scope is initialized. However, unlike var, they are not initialized with undefined. They remain uninitialized until execution reaches their declaration. The period between entering the scope and reaching the declaration is called the Temporal Dead Zone. Accessing the variable during this period results in a ReferenceError.
```js
console.log(x);  //ReferenceError
// The binding exists, but:  x → uninitialized
// Therefore: ReferenceError
let x = 10;
// After:  let x = 10; the binding becomes initialized.


console.log(typeof somethingThatDoesNotExist);//  returns:  "undefined"

// BUT
console.log(typeof x);  //ReferenceError   Because x is in the TDZ.    So don't memorize:
let x = 10;


console.log(typeof abc); // "undefined"

console.log(typeof xyz); // ReferenceError

let xyz = 10;
```

**const Does NOT Make Objects Immutable**
```js
const user = {
    name: "Priti"
};
user.name = "Vipin";// This is allowed.  
// because const prevents reassignment of the binding, not mutation of the object.

// YOU CAN'T DO (reassigning the binding)
user = {}; // TypeError: Assignment to constant variable.

// BUT YOU CAN DO 
user.name = "Vipin";//user cannot point to another object, but the existing object can be mutated.
```


**TDZ + Closures**
```js
function outer() {
    let count = 0;   //There is only one count:  No Shadowing
    return function inner() {
        count++;
        console.log(count);
    };
}
const increment = outer();
increment();
increment();


// INSTEAD OF  
let count = 100;
function outer() {
    let count = 0;   // local count shadows the global count  (a variable declared in an inner scope has the same name as a variable in an outer scope. The inner variable takes precedence within that scope and hides the outer variable.)
    function inner() {
        console.log(count);//0
    }
    inner();
}
outer();
```

### 5. What is variable shadowing?

[↑ Back to top](#table-of-contents)
"Shadowing is when an inner scope declares a variable with the same name as an outer one, so the inner one hides the outer inside that scope. With let/const the outer variable is untouched. Declaring var inside a block when the outer scope already has let with that name is illegal shadowing, because var moves up and clashes with it."


```js
let name = 'Outer';

function greet() {
  let name = 'Inner';   // shadows the outer 'name'
  console.log(name);    // 'Inner'
}

greet();
console.log(name);      // 'Outer', untouched
```
These are two different variables that happen to share a name. Changing the inner one never affects the outer one.


Shadowing in a block

```js
let x=10;
{
  let x=20; // new x , only inside this block
  console.log(x)//20
}
console.log(x) // 10 
```


The 'var' trap: no block scope, so no shadowing
```js
var x=10;
{
  var x=20; // Not a new variable: it's the same x (function scope)
}
console.log(x) // 20 the outer value was overwritten
```
```js
// var  no block scope ,so no shadowing
var x= 10;

{
  var x=20 // not a new variable it;s the same x {function scope}
}
console.log(x)// 20 the outer value was overwritten



// illegal shadowing (a common )

let a=1;
{
  var a=2; //SyntaxError: Identifier 'a' has already been declared
}
console.log(a) //SyntaxError: Identifier 'a' has already been declared
// Why? var ignores the block and moves up to the outer scope, where let a already exists. Two declarations then clash in the same scope.
// The reverse is fine:
var b=1;
{
  let b=2; // legal : let stays inside the block
}
//  The same var/let clash happens inside functions, but there it is legal, because var can't escape a function:
 
let c=1;
function f(){
  var c=2;// fine: this var stays inside f's scope
}

// Function parameters shadow too
let count =100;
function show(count){ // the parameter shadow the outer count
  console.log(count)
}
show(5)// 5



let count = 100;
function show(count) {
  console.log(count);
}
show();   // undefined

// Why Not 100?  The parameter count always exists inside the function, even when you pass nothing . A missing argument is simply set ti 'undefined' The local 'count' still shadows the outer one , so javascript never looks at the outer 100

// show()  →  local count = undefined  →  found locally, stop searching
//                                         (the outer count = 100 is never checked)

// Compaire: no paramenter ,so no shadowing 

let count  =100;
function show(){
  console.log(count) // no local, so it looks outward
}
show()//100



// want a fallback?  use a default parameter
let countt =100;
function show(countt=20){
console.log(countt)
}
show()// 20
show(5)// 5
show(undefined) // 20 (only undefind triggers the default)
show(null) //   null : null does not trigger the default



// This one is a classic trap
let count = 100;
function show(count = count) { }   // ❌ ReferenceError
show();

// The default value count refers to the parameter itself, which is still in its TDZ at that point. It does not refer to the outer count.
```
### 6. Function Declaration vs Function Expression Hoisting

[↑ Back to top](#table-of-contents)

''A function declaration is a named function written as its own statement.  function declaration are fully  hoisted ( both their name and function body) and initialized with their function objects before code execution begins. Therefore,we can call them before their declaration"  

A function expression is a function created as a value, usually stored in a variable.The variable holding it follows the hoisting rules of var ,let or const
Function Expression with const	Uninitialized (TDZ)	ReferenceError

### 7. Function Declaration vs Function Expression
A function declaration is a named function written as its own statement. A function expression is a function created as a value, usually stored in a variable.

"A function declaration is a standalone named function, and it's fully hoisted, so I can call it before it's defined. A function expression is a function assigned as a value, so it follows the hoisting rules of its variable. With const or let, calling it early throws a ReferenceError, and with var it throws a TypeError."

```js
// Declaration
function add(a, b) {
  return a + b;
}

// Expression
const subtract = function (a, b) {
  return a - b;
};
The main difference: hoisting
sayHi();    // ✅ Hi
sayBye();   // ❌ ReferenceError: Cannot access 'sayBye' before initialization

function sayHi() { console.log('Hi'); }
const sayBye = function () { console.log('Bye'); };
```

[↑ Back to top](#table-of-contents)
**Function Declaration**
```js
// This is a function declaration.
function greet() {
    console.log("Hello");
}
```
**Function Expression**
```js
// The function is being created as part of an expression and assigned to a variable.
const greet = function () {
    console.log("Hello");
};

// const greet
//       ↓
// stores
//       ↓
// function
```

**Arrow Function**
This is also a function expression.
The arrow function itself doesn't get special function-declaration hoisting.
Its availability depends on the variable:
                                                      const → TDZ
                                                      let   → TDZ
                                                      var   → undefined
```js
const greet = () => {
    console.log("Hello");
};
```

### 8. Function Declaration Hoisting
```js
var ka declaration hoist hota hai, lekin assignment nahi.

Conceptually, JavaScript ise aise execute karta hai:
var sayBye; // undefined

sayBye(); // undefined() → TypeError   TypeError: sayBye is not a function

sayBye = function () {
  console.log("Bye");
};
```

[↑ Back to top](#table-of-contents)
```js
// Because the function declaration is fully available when the execution context is initialized.
foo();
function foo() {
    console.log("Hello");//hello
}

// Conceptual setup  in JS EXECUTION PHASE 

foo = function foo() {
    console.log("Hello");
};

// Actual execution

foo();
```
### 9. Function Expression + var

[↑ Back to top](#table-of-contents)
```js
foo();

var foo = function () {
    console.log("Hello");
};

// This does not work.
// You get:
// TypeError: foo is not a function 
// Because only the var declaration is hoisted.

// CONCEPTUALLY    During the creation phase:  foo =undefined NOT foo → function
var foo;
foo(); // ❌ foo is undefined

foo = function () {
    console.log("Hello");
};
```

```js
var foo = "global";
function test() {
    console.log(foo);  //[Function: foo]   Because inside test() there is a function declaration named foo.
    // The local function declaration is fully hoisted.

    function foo() { //function declaration named foo.
        console.log("function");
    }
}
test();
```

### 10. What is the difference between function declaration and function expression in terms of hoisting?

[↑ Back to top](#table-of-contents)

A function declaration is fully hoisted, meaning both its function name and complete function body are available during the creation phase of the execution context. Therefore, we can call a function declaration before it appears in the source code.

A function expression does not behave the same way. If it is assigned to a var, only the variable declaration is hoisted and initialized to undefined; the function assignment happens during execution. Calling it before the assignment results in a TypeError.

If the function expression is assigned to let or const, the variable is in the Temporal Dead Zone until its declaration is executed, so accessing it before that point results in a ReferenceError.

An arrow function expression doesn't receive function-declaration hoisting. Its availability follows the hoisting behavior of the variable holding it.

```js
console.log(foo);  // The arrow function itself isn't available yet; foo is merely initialized to undefined.
var foo = () => {
    console.log("Hello");
};


// LET 
console.log(foo);//ReferenceError   Because foo is in TDZ.
let foo = () => {
    console.log("Hello");
};

// CONST 
console.log(foo);//ReferenceError
const foo = () => {
    console.log("Hello");
};
```
Hoisting does not mean "the code physically moves to the top." It describes how JavaScript creates and initializes bindings before executing the code.

## Scope, Lexical Scope, Closures
A closure is a function that remembers variables from its lexical scope, even after the outer function has returned and been popped from the call stack. The inner function finds the variable through the scope chain, and the closure keeps that variable alive in memory. For example, a counter function returned from outer keeps incrementing the same count.

```js
function outer() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
```



### 11. Scope & Lexical Scope

```js

// Lexical scope ka matlab hai ki function kin variables ko access kar sakta hai, ye depend karta hai function kahan define hua hai, kahan call hua hai us par nahi.
let x = 10;

function print() {
  console.log(x);
}

function outer() {
  let x = 20;
  print();
}

outer();
Why not 20?
- print() global scope mein define hua hai.
- print() ko outer() ke andar call kiya gaya hai.
- print() ka lexical parent global scope hai.
- Isliye x ki value 10 milegi.



Jab JavaScript ko koi variable current scope mein nahi milta, toh woh uske outer lexical scope mein search karta hai. Is process ko scope chain kehte hain.

Case 1: inner() ko outer ke andar hi call karna (lexical scope)
function outer() {
  let name = "Vipin";

  function inner() {
    console.log(name);   // outer ka variable use kar raha hai
  }

  inner();   // ⬅ inner ko yahin, outer ke ANDAR call kiya
}

outer();   // Vipin

Kya ho raha hai:

outer() start  →  name = "Vinay" bana
   inner() call →  name chahiye → apne paas nahi → outer mein dekha → mil gaya ✅
outer() khatam

Jab inner() chala, tab outer abhi bhi chal raha tha, toh name memory mein tha hi. Ye simple lexical scope / scope chain hai: inner function bahar wale variables ko dekh sakta hai. Isme koi magic nahi hai.
```

```js
Case 2: inner ko return karna, phir baad mein call karna (closure)
function outer() {
  let name = "vipin";

  function inner() {
    console.log(name);
  }

  return inner;   // ⬅ call nahi kiya, function ko hi bahar bhej diya
}

const fn = outer();   // outer chala aur KHATAM ho gaya
// ... time beet gaya ...
fn();                 // vipin 😲

Kya ho raha hai:

outer() start  →  name = "vipin" bana
outer() return inner  →  outer KHATAM ho gaya
                          normally name ab delete ho jaana chahiye tha... 🤔

fn() call (baad mein) → name chahiye → mil gaya! ✅ "vipin"

Magic yahi hai: outer khatam ho chuka hai, phir bhi inner ko name yaad hai. Kyunki inner apne saath ek "backpack" 🎒 le kar gaya, jisme outer ke wo variables hain jo use chahiye. Isi backpack ko closure kehte hain.



function createCounter() {
  let count = 0;            // private variable
  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();   // createCounter khatam
counter();   // 1
counter();   // 2
counter();   // 3  ← count yaad hai aur badh raha hai!

console.log(count);   // ❌ ReferenceError: bahar se access nahi ho sakta
count sirf returned function ke backpack mein hai, koi aur use touch nahi kar sakta. Isse data privacy milti hai.
```

### 12. What is lexical scope in JavaScript?
[↑ Back to top](#table-of-contents)
Lexical scope means that the scope of a variable or function is determined by where it is written in the source code, rather than where the function is called. When JavaScript looks up a variable, it starts from the function's current lexical environment and moves outward through its lexical scope chain until it finds the variable or reaches the global scope.

Lexical Scope means scope is determined by where the code is written, not where the function is called.

JavaScript decides variable access by looking at the physical/nested structure of the code.
```js
let name = "Priti";
function greet() {
    console.log(name);
}
greet();
```
greet() can access name because greet was written inside the scope where name exists. This is called lexical scope

```js
let x = "global";

function printX() {
  console.log(x);      // printX global level par LIKHA hai
}

function test() {
  let x = "local";
  printX();            // printX ko yahan CALL kiya
}

test();   // "global" ✅ ("local" nahi!)


printX ko test ke andar call kiya gaya, phir bhi use test ka x nahi dikhta. Kyunki printX global level par likha gaya tha, toh uski scope chain hai: printX → global. Ye chain kabhi test se hokar nahi jaati.

Agar scope "call hone ki jagah" se decide hota (isko dynamic scope kehte hain), toh output "local" aata. JS dynamic scope use nahi karta.


"Lexical scope ka matlab hai ki variable ka scope is baat se decide hota hai ki code kahan likha gaya hai, na ki function kahan call hua hai. Jab JS koi variable dhoondhta hai, wo current scope se shuru karke bahar ki taraf scope chain mein dhoondhta jaata hai, global scope tak. Ye chain code likhte waqt hi fix ho jaati hai. Isi wajah se closures kaam karte hain. Haan, normal functions mein this lexical nahi hota, wo call-site par depend karta hai. Sirf arrow functions this lexically lete hain."
```
### 13. How Lexical Scope Works Internally

[↑ Back to top](#table-of-contents)
```js
let a = "global";

function outer() {
  let b = "outer";

  function inner() {
    let c = "inner";
    console.log(a, b, c);
  }

  inner();
}
outer();



Lexical scope internally kaise kaam karta hai

Iske peeche JS engine ki 3 cheezein hain:

Execution Context
Lexical Environment: har scope ka ek "dabba" 📦
[[Environment]]: ek hidden link jo function ke banne (create hone) ke time set hota hai
1. Lexical Environment kya hai?

Har scope (global, function, block) ke liye JS ek Lexical Environment object banata hai. Iske 2 parts hote hain:

Lexical Environment
├── Environment Record   → is scope ke variables  { name: "Vinay", age: 25 }
└── Outer reference      → parent scope ke Lexical Environment ka pointer

Ye outer reference hi scope chain banata hai. Har dabba apne parent dabbe ki taraf point karta hai.

2. Secret: [[Environment]] jo function ke birth par set hota hai 🎂

Jab JS ek function create karta hai (call nahi, create), wo function ke andar ek hidden property chupa deta hai:

function.[[Environment]] = jis scope mein function LIKHA gaya, uska Lexical Environment

Yahi wajah hai ki scope "kahan likha" se decide hota hai. Ye link function ke birth par hi fix ho jaata hai, aur baad mein kabhi badalta nahi.




Step 1: Global code start

Global LexEnv
  record: { a: "global", outer: <function> }
  outer ref: null
  
outer.[[Environment]] = Global LexEnv   ← outer global mein likha hai
Step 2: outer() call hua, toh naya Execution Context aur naya LexEnv bana

outer LexEnv
  record: { b: "outer", inner: <function> }
  outer ref: → outer.[[Environment]] = Global LexEnv

inner.[[Environment]] = outer LexEnv   ← inner, outer ke andar bana
Step 3: inner() call hua

inner LexEnv
  record: { c: "inner" }
  outer ref: → inner.[[Environment]] = outer LexEnv


  Poori chain kuch aisi banti hai:

┌───────────────┐      ┌───────────────┐      ┌────────────────┐
│ inner LexEnv  │ ───► │ outer LexEnv  │ ───► │ Global LexEnv  │ ───► null
│ { c }         │      │ { b }         │      │ { a }          │
└───────────────┘      └───────────────┘      └────────────────┘

Agar global tak bhi nahi mila, aur outer ref null hai, toh ReferenceError: x is not defined.



let x = "global";
function printX() { console.log(x); }   // printX.[[Environment]] = Global

function test() {
  let x = "local";
  printX();     // printX ka naya LexEnv → outer ref = Global (test nahi!)
}
test();   // "global"

printX LexEnv ───► Global LexEnv { x: "global" }  ✅
                   (test LexEnv chain mein hai hi nahi)



Block scope internally
let/const wale har { } block ke liye bhi ek chhota LexEnv banta hai:

function f() {
  var a = 1;
  if (true) {
    let b = 2;   // block LexEnv { b } → outer ref → f ka LexEnv { a }
  }
}


var block wala LexEnv skip karke seedha function ke record mein chala jaata hai. Isi wajah se var block ko ignore karta hai.

for (let i...) loop mein har iteration ke liye naya LexEnv banta hai, isliye setTimeout wala loop 0 1 2 print karta hai.


"Har scope ka ek Lexical Environment hota hai, jisme variables ka record aur parent environment ka reference hota hai. Jab function create hota hai, JS uske hidden [[Environment]] slot mein us scope ka reference store karta hai jahan wo likha gaya. Call hone par naye environment ka parent yahi [[Environment]] banta hai, caller nahi. Isliye scope lexical hai. Variable lookup is chain ko follow karta hai, aur kyunki environments heap par rehte hain, closures outer function ke return hone ke baad bhi unhe access kar paate hain."




Technically var aur let alag jagah store hote hain

Function ke Lexical Environment mein:

Function Execution Context
├── VariableEnvironment   → var + function declarations  (function-level)
└── LexicalEnvironment    → let / const / class          (block-level, har { } ka naya)

Isliye var block ko ignore karke function level par chala jaata hai, aur let block ke andar hi rehta hai.

Hoisting koi physical code movement nahi hai. Har execution context ke creation phase mein JS saare declarations scan karke unke liye Environment Record mein memory bana deta hai. var ko undefined milta hai, function declarations ko poora function, aur let/const/class uninitialized rehte hain, jo TDZ banata hai. Phir execution phase mein code line by line chalta hai aur values assign hoti hain. Same naam par function declaration var se jeet jaata hai."
```


```js
Closure internally kaise kaam karta hai 🎒
function createCounter() {
  let count = 0;
  return function inc() { return ++count; };
}
const counter = createCounter();
counter();  // 1
createCounter() chala aur uska LexEnv { count: 0 } bana.
inc create hua, toh inc.[[Environment]] = createCounter ka LexEnv.
createCounter khatam ho gaya, aur uska Execution Context call stack se hat gaya.
Lekin uska LexEnv delete nahi hua, kyunki inc.[[Environment]] abhi bhi use point kar raha hai.

Call Stack: (createCounter gone)

Heap memory:
counter (inc) ──[[Environment]]──► { count: 0 }  ← zinda hai! 


Garbage Collector sirf unhi cheezon ko delete karta hai jinka koi reference nahi bacha. Yahan reference hai, isliye count bacha rehta hai. Yahi closure hai.

Jab counter = null kar doge, tab koi reference nahi bachega aur GC us LexEnv ko delete kar dega.

Ye bhi samjho: Execution Context stack par rehta hai aur function khatam hote hi chala jaata hai. Lexical Environment heap par rehta hai aur tab tak zinda rehta hai jab tak koi use reference kare.

```
### 14. Why Is It Called "Lexical"?

[↑ Back to top](#table-of-contents)
"Lexical" basically means:  Based on where the code is written.
Look At:
```js
let x = 10;
function test() {//
    console.log(x);
}
```
When JavaScript sees the function definition:
it can determine the surrounding lexical environment from the code structure.

It doesn't matter where you eventually call it.

```js
let x = 10;
function test() {
    console.log(x);//10
}
function another() {
    let x = 100;
    test();//It doesn't matter where you eventually call it.
}
another(); 
// output is 10 NOT 100
// Because test was written in the global scope, where x = 10 exists.
// It was not written inside another().
```
The function doesn't need to be called immediately.
Its lexical scope is determined when the function is defined/written.

**Nested Functions**
```js
function outer() {
    let name = "Priti";
    function inner() {
        console.log(name);//priti
    }
    inner();
}
outer();

// Why can inner() access name?
// Because inner is written inside outer.
// This is lexical scope.
```
Why can inner() access name?
Because inner is written inside outer.

**"Where Called" vs "Where Written"**
Never think:  "A function uses the variables from where it is called."

Instead think:  "A function uses variables according to where it was defined."

```js
let name = "Global";
function printName() {
    console.log(name);
}
function test() {
    let name = "Local";
    printName();
}
test();
```
printName was written here
        ↓
Global Scope
        ↓
name = "Global"

Even though: printName() was called inside test()


### 15. Lexical Scope vs Shadowing

[↑ Back to top](#table-of-contents)
```js
let x = 10;
function outer() {
    let x = 20;
    function inner() {
        console.log(x); //20
    }
    inner(); 
}
outer();

// inner searches its lexical scope:
// inner
//  ↓
// outer
//  ↓
// x = 20
// It finds the nearest x.
// The global:  x = 10  is shadowed.
```

### 16. Lexical Scope vs Closure

[↑ Back to top](#table-of-contents)
Lexical : Where a function can access variables based on where it was written.
Closure:When a function retains access to variables from its outer lexical environment even after the outer function has finished executing.


### 17. Is scope the same as lexical scope?

[↑ Back to top](#table-of-contents)
Not exactly. They're closely related, but they answer different questions:

Scope is where a variable can be used. JavaScript has global, function, block and module scope.
Lexical scope is the rule that decides it: a function's scope depends on where the function is written in the code, not where it is called.

SCOPE
↓
Where can I access the variable?

LEXICAL SCOPE
↓
Where the code is written determines
which variables it can access.

```js
const name = 'Asha';

function show() {
  console.log(name);
}

function test() {
  const name = 'Ravi';
  show();
}

test();   // Asha
```
show is called inside test, where name is Ravi. But it was written at the top level, so it looks for name in its own scope, then in the global scope, and finds Asha. It never looks inside test.
If JavaScript used the place of the call instead (called dynamic scope), this would print Ravi.

# TYPES OF SCOPS:   ↓
### 18. Types of Scopes

[↑ Back to top](#table-of-contents)

```javascript
Global Scope
    ↓
Function Scope
    ↓
Block Scope
    ↓
Module Scope

(Lexical scope is not a separate "type" of scope — it is the RULE
 that decides how all these scopes nest, based on where code is written.)
```
Global Scope
A global variable refers to a variable that is declared outside any function or block {}, so it can be used anywhere in the program, both inside functions and in the main code. 
```javascript
let globalVar = "I am global";
function test() {
    console.log(globalVar); // Accessible here
}
```

Local Scope
A local variable is a variable declared within a function, making it accessible only inside that function. It cannot be used outside the function. When you put a let or const variable inside any curly braces {}—like an if statement or a for loop—it becomes local to that specific block
```javascript
if (true) {
    let localToBlock = "Secret";
    // This variable only exists inside these braces
}
console.log(localToBlock); // ReferenceError: Not defined outside!
```
Function Scope
Each function creates its own scope. Variables declared inside a function (whether using var, let, or const) Any variable declared inside a function is local to that function. Nothing leaks out are only visible inside that specific function
```javascript 
function myFunction() {
    var x = 1;
    let y = 2;
}
console.log(x); // Error! (Function scope protected it)
```

Block Scope
Block scope in JavaScript means variables declared with let or const inside { } are accessible only within that block, and accessing them before declaration (TDZ) causes a ReferenceError.

```Variables declared with var do not have block scope. If declared inside a function, they are accessible throughout that function regardless of blocks such as if statements or loops. In classic scripts, a var declared outside any function becomes globally scoped. In ES modules, top-level var is module-scoped.```

```javascript
if (true) {
    let blockVar = "I am trapped in this block";
    var notBlocked = "I escape block scope"; 
}
console.log(notBlocked); // Works fine!
console.log(blockVar);   // ReferenceError: blockVar is not defined

function outer(){
    let x= 10 ; // Local variable 
    {
        let y=20;
        console.log(y)// block scope
    }
    function inner(){
        console.log(x)//Lexical scope
    }
    inner()
}
outer()
```

Module scope
When working with JavaScript modules (type="module"), variables declared at the top level of a file are private to that file unless they are explicitly exported

### 19. What is the scope chain in JavaScript?

[↑ Back to top](#table-of-contents)
Scope Chain = the path JavaScript follows when it tries to find a variable.

If JavaScript cannot find a variable in the current scope, it searches the outer/enclosing lexical scope, then continues outward until the global scope. If it still cannot find it, you get a ReferenceError

The chain is determined by lexical structure / where the function is defined, not by where the function is called.


```js
let a = 10;
function outer() {
    let b = 20;
    function inner() {
        let c = 30;
        console.log(c);
        console.log(b);
        console.log(a);
    }
    inner();
}
outer();
```

**How It Works Internally**
When JavaScript creates a function, conceptually the function has a connection to the lexical environment where it was created.

Function
   │
   ├── function code
   │
   └── outer lexical environment
                │
                ▼
          parent scope

**Scope Chain Is NOT Created When the Function Is Called**
```js
let x = 10;
function foo() {
    console.log(x);
}
function bar() {
    let x = 20;
    foo();
}
bar();

```
foo() is called inside bar(), so it should use bar's x  No.
Because foo was defined in the global scope.
Its lexical relationship is
foo
 ↓
Global
 ↓
x = 10

SO:
WHERE FUNCTION IS WRITTEN
             ↓
      determines scope chain

NOT :
     WHERE FUNCTION IS CALLED

 ```js
 function test() {
    console.log(x);  // ReferenceError: x is not defined
}

test();
Find variable
        ↓
Current scope
        ↓
    Found?
 ┌───┴────┐
YES           NO
 │               │
Return        ▼
value   Outer scope
                 ↓
            Found?
          ┌───┴────┐
      YES               NO
       │                  │
     Return            ▼
                    Continue
                      ↓
                    Global
                      ↓
                  Not found
                      ↓
                ReferenceError
 ```
The scope chain is the chain of lexical environments JavaScript follows when resolving a variable. When a variable is not found in the current scope, JavaScript searches the enclosing lexical scope, then continues outward until it reaches the global scope. If the variable is not found anywhere in the chain, JavaScript throws a ReferenceError. The scope chain is determined by the lexical structure of the code, meaning where a function is defined, not where it is called.

### 20. Scope Chain ≠ Call Stack

[↑ Back to top](#table-of-contents)
```js
let x = 10;

function foo() {
    console.log(x);
}

function bar() {
    let x = 20;
    foo();
}

bar();
//The call stack during execution looks roughly like:
// bar()
//  ↓
// foo()
// But foo's lexical scope chain is:
// foo
//  ↓
// global'

// SO:
// Call Stack
// → Where the function was called from

// Scope Chain
// → Where the function was defined
```
🚨 Scope chain follows lexical structure, not the call stack. A function searches the scope where it was defined and its enclosing scopes — not the scope from which it was called.

"The call stack tracks function execution, so it depends on the order of calls. The scope chain is used to look up variables, and it depends on where functions are written. A function can be called from anywhere, but its scope chain stays the same."



### 21. What is Closures

[↑ Back to top](#table-of-contents)
Lexical Scope → Scope Chain → Functions → Closures → Callbacks → setTimeout → Data Privacy

A closure is created when a function retains access to variables from its outer lexical scope even after the outer function has finished executing. The inner function maintains access to the outer lexical environment rather than simply copying the values. Closures are useful for data privacy, maintaining state between function calls, callbacks, event handlers, and asynchronous code.

```javascript
function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(count);
  }
  return inner;
}
const counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3
// JavaScript does NOT copy count into inner — inner keeps a reference to outer's lexical environment, so the same count is updated each time.
```
The JavaScript engine's garbage collector can reclaim objects/environments that are no longer reachable. But because the returned function still has a reference path to the needed lexical environment, that environment remains reachable.

### 22. Why is a closure?

[↑ Back to top](#table-of-contents)
Closures exist because sometimes a function needs to remember and access data from its outer scope even after the outer function has finished executing.

Closures exist because of two facts about JavaScript:

Lexical scope: an inner function can use the variables of the function it’s written inside.

Functions are values: you can return a function or pass it around, so it may run after the outer function has finished.

Together these create a problem: the inner function still needs variables from a function that’s already gone from the call stack. JavaScript solves it by keeping those variables in memory for as long as the inner function can still be used. That is a closure.
```js
Closure remembers references, not copies ⭐

function createCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();   // createCounter has finished
counter();   // 1
counter();   // 2, count is still alive
```
Closure gives a function “memory”.
```javascript
without clousre;
function outer(){
    let count =0
}
outer() //outer finish you can't directly access count;
with clousre
function outer() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter = outer();

counter(); // 1
counter(); // 2
counter(); // 3
Why is this useful?

Because counter remembers count.
```

### 23. Closure Captures a Reference, Not a Snapshot
Closure variable ki initial value ki copy store nahi karta. Woh variable ke binding ka reference retain karta hai, isliye updated value milti hai.
```js
// closure ke case mein sahi hai: jin variables ko inner function use karta hai, wo heap mein rakhe jaate hain.
function outer() {
   let x = 10;      // inner use karta hai → heap
  let temp = 100;     // koi use nahi karta → outer ke saath 

  function inner() {
    console.log(x);
  }

  x = 20;

  return inner;
}

const fn = outer();
fn(); // 20
```

[↑ Back to top](#table-of-contents)

OUTPUT :
1
2
3

Why isn't it:
1
1
1

Because the closure doesn't capture: count = 0  as a frozen snapshot.  It retains access to the same variable binding.


***What's happening?**

createCounter() runs once.
```js
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```
createCounter() runs once.
It creates:  count = 0
THEN:  returns a function
NOW : counter() access the same count 



### 24. Why does Closure preserve variables?

[↑ Back to top](#table-of-contents)
Because the inner function still has a reference to the lexical environment where those variables were created.
Because the inner function still holds a reference to it. JavaScript's garbage collector only removes things that nothing can reach any more. As long as the inner function can be used, its variables can still be reached, so they stay in memory.

```js
"JavaScript mein jab koi function create hota hai, toh woh apne lexical environment ka reference retain karta hai.
Jab tak function reachable hai, uske required outer variables bhi reachable rehte hain. Isliye Garbage Collector (GC) unhe memory se remove nahi karta."

The chain of references
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
counter  →  inner function  →  outer's lexical environment  →  count


When a function is created, it stores a hidden link to the place where it was written. The specification calls this link [[Environment]]. After outer returns, its call stack entry is gone, but this link still leads to count.


When is the variable not preserved?
// 1. The inner function isn't kept anywhere
function outer() {
  let count = 0;
  function inner() { count++; }
  inner();
}
outer();          // nothing refers to inner now, so count can be removed

// 2. You remove the last reference (needs `let counter`, not `const`)
counter = null;   // count can now be garbage collected

It preserves the variable, not a copy of its value

That's why counter() gives 1, then 2, then 3: every call updates the same count.
```

### 25. Does closure capture a snapshot?

[↑ Back to top](#table-of-contents)
No. It retains access to the variable/binding, so changes to that variable can be observed by the closure
```js
// Closure Captures Variables, Not Values  (variable/binding  ,, X  not  10  closure does not copies 10 ,,  closure  copies  x)
function outer() {
    let x = 10;
    return function () {
        console.log(x);//10
    };
}
const fn = outer();
fn();
```
 NOW :
 ```js
 function outer() {
    let x = 10;
    return {
        get: function () {
            return x;
        },
        set: function (value) {
            x = value;
        }
    };
}
const obj = outer();
console.log(obj.get());//10
obj.set(50);
console.log(obj.get()); //50

// Both functions close over the same x binding.
// Closure value ki frozen copy nahi rakhta; closure variable/binding (X) tak access retain karta hai.
// Binding = variable name ka kisi stored value/environment ke saath connection.
// let x= 10 
// x ─────────► 10
// ↑
// binding
// THEN:
// x = 50;
// same binding ke through value change  (X  is Same only Value changed)
// x ─────────► 50
```

🚨 A closure doesn't remember "what the value was"; it remembers how to access the variable from its surrounding lexical environment.


### 26. What is IIFE

[↑ Back to top](#table-of-contents)
IIFE = Immediately Invoked Function Expression
An IIFE is a function expression that is created and executed immediately.
IIFE creates a private function scope an immedetly runs it

An IIFE, or Immediately Invoked Function Expression, is a function expression that is executed immediately after it is created. It creates its own function scope, which allows variables declared inside it to remain private and prevents them from polluting the global scope. Before ES6 modules and block-scoped let and const became widely used, IIFEs were commonly used to implement private state and module-like patterns. IIFEs can also create closures when inner functions retain access to variables from the IIFE.
```js
(function () {
    console.log("Hello");
})();

Bahar wale ( ) kyun chahiye?

Line function se shuru ho toh JS use declaration samajhta hai, jise naam chahiye aur jo wahin call nahi ho sakta:

function () { }();     // ❌ SyntaxError
(function () { })();   // ✅ brackets ne ise expression bana diya
// Alag-alag forms
(() => { console.log("arrow"); })();          // arrow
((a, b) => console.log(a + b))(2, 3);         // arguments: 5
const total = (() => 10 + 20)();              // return value: 30
(async () => { await Promise.resolve(); })(); // async

// The first part creates a function expression.
// () The second part immediately calls it
```
Before ES6 introduced let, const, and ES modules, IIFEs were commonly used to prevent variables from polluting the global scope and to create private state.
Why do we use it?

1. To keep variables out of the global scope
**IIFE Creates Private Scope**
```js
(function () {
    let secret = "password123";

    console.log(secret);
})();

//this works: password123
//but outside 
(function () {
    let secret = "password123";
})();
  console.log(secret);// Reference error


  // secret belongs to the IIFE's scope.
  // The global scope cannot directly access it
```
Private Variable
2. To create private data with a closure
```js
const counter = (function () {
    let count = 0;
    return {
        increment: function () {
            count++;
        },

        getCount: function () {
            return count;
        }
    };
})();
console.log(counter.getCount());//0
counter.increment();//
counter.increment();
console.log(counter.getCount());//2
```
This is your createCounter, but called immediately, so there's only one counter. It's called the module pattern

What's happening?

The IIFE runs immediately:
```js
(function () {
    let count = 0;
    return {
        increment() {
            count++;
        },
        getCount() {
            return count;
        }
    };
})();
//It returns an object.

// That object is stored in:  const counter
// But const itself not returned
// SO :
// counter
// │
// ├── increment()
// │
// └── getCount()

// Private:
// count = 0
// Both methods close over the count 
// This gives us:

// IIFE + Closure + Private State

```
3. To use await where top-level await isn’t available
```js
(async () => {
  const data = await getData();
})();
```
Why are the outer brackets needed?
Without them, a line starting with function is read as a declaration, which needs a name and can’t be called on the spot:

function () { }();   // ❌ SyntaxError


### 27. IIFE with Argument

[↑ Back to top](#table-of-contents)
```js
(function (name) {
    console.log("Hello " + name);
})("Priti");
```

### 28. IIFE Can Return a Value

[↑ Back to top](#table-of-contents)
```js
const result = (function (a, b) {
  return a + b;
})(2, 3);

console.log(result);// 5 
console.log(typeof result);  // number

// First line: 5 ✅. The IIFE runs immediately with 2 and 3, and returns 5.
// Second line: number, not function ❌. The (2, 3) at the end calls the function, so result holds what it returned, not the function itself.
// Rule: look for () at the end. If the function is called, you get its return value. If it isn't, you get the function.


const x = (function () {
  console.log('Hi');
})();

console.log(x);
console.log(typeof x);

First line: Hi ✅. The IIFE runs immediately and logs it.

Second and third lines ❌. The function prints 'Hi', but it doesn't return it. A function with no return gives back undefined, so x is undefined, and typeof x is the string "undefined".


Your answer would be correct for this version:

const x = (function () {
  console.log('Hi');
  return 'Hi';          // ← now x gets 'Hi'
})();

console.log(x);          // Hi
console.log(typeof x);   // string


Rule: to find what's in x, ignore every console.log inside the function and look only for return. No return means undefined.

This matters a lot in coding rounds: if you log the answer instead of returning it, the tests fail even when your logic is right.

function add(a, b) {
  console.log(a + b);
}

function multiply(a, b) {
  return a * b;
}

const p = add(2, 3);
const q = multiply(2, 3);

console.log(p);
console.log(q);

5
undefined
6
What you got right:

add(2, 3) prints 5 while it runs ✅
multiply(2, 3) returns 6, so console.log(q) prints 6 ✅
What you missed: the middle line, console.log(p). add prints 5 but has no return, so p is undefined.
```
### 29. Why the Parentheses?

[↑ Back to top](#table-of-contents)
The parentheses essentially tell JavaScript:
"Treat this function as an expression."

Without them, a line starting with function is read as a declaration, which needs a name and can't be called on the spot:

An IIFE is a function expression that runs immediately after it's defined. It creates its own scope, so it avoids polluting the global scope and can keep data private. It was very common before ES6, but let, const and modules have replaced most of its uses."


```js
const first = (a, b) => a + b;
const second = (a, b) => { a + b };

console.log(first(2, 3));    // line A
console.log(second(2, 3));   // line B
The only difference is the { }. What do lines A and B print, and why?


An arrow function without curly braces returns its expression automatically, which is called an implicit return. With curly braces, it needs an explicit return, otherwise it returns undefined."


One related trap: to return an object without return, wrap it in round brackets. Otherwise JavaScript reads { } as a function body:

const bad =()=>{name:"priti"}; // return undefined
const good =()=>({name:"priti"})// returns the object 
```


## Execution Context & Environments

### 30. How does JavaScript execute code?

[↑ Back to top](#table-of-contents)
The engine first parses(AST) the code and compiles(jit) it. Then it creates a global execution context, which has a creation phase, where memory is set up variables, functions, and the lexical environment, and an execution phase, where code code is executed  (runs line by line.) Function calls are managed through the call stack.  Each function call creates its own execution context, which is pushed onto the call stack and popped off when the function finishes.For asynchronous operations, the event loop coordinates callbacks and queues with the call stack..

```js
var x = 2;

function square(n) {
  return n * n;
}

var result = square(x);
console.log(result);   // 4


Global creation phase: x = undefined, square = the whole function, result = undefined
Global execution phase: x becomes 2, then square(2) is called
A new execution context for square is pushed onto the call stack
square returns 4, and its context is popped off
result becomes 4, and 4 is printed
```
```javascript 
             JavaScript Code
                    ↓
             JavaScript Engine
                    ↓
          Create Execution Context
                    ↓
             Creation Phase
          ┌─────────┴─────┐
          ↓                              ↓
     Hoisting          Lexical Environment
          │
          ↓
  Execution Phase
                    ↓
          Call Stack
                    ↓
          Synchronous Execution
                    ↓
       Async work → Event Loop
                    ↓
               Final Output
```

Two stages

Stage 1: prepare the code. The JavaScript engine (V8 in Chrome and Node):

Parses the code and checks the syntax. A SyntaxError is found here, before anything runs.
Compiles it to bytecode. Code that runs often is later compiled to faster machine code. This is called JIT (just-in-time) compilation.

Stage 2: run the code. The engine creates an execution context, the environment where code runs. Each one has two phases:


Phase -->>	What happens
Creation	-->>>memory is set up: var → undefined, let/const → TDZ , function declarations → stored completely
Execution-->>>	code runs line by line, and variables get their real values

```js
console.log('Hello');
let a = 1;
let a = 2;


// Does Hello print? Explain why or why not, using the two stages above


// SyntaxError: Identifier 'a' has already been declared
// What you got right: a can't be declared twice with let ✅.

// What went wrong: the timing. This is a SyntaxError, so the engine finds it in Stage 1, while parsing the whole file. Stage 2 never starts, so not even line 1 runs.
```

### 31. Execution Context

[↑ Back to top](#table-of-contents)

An execution context is the environment in which code runs. It contains the variables, the reference to the outer scope, and this. The global context is created once, and a new function context is created for every function call. The call stack manages them.


JavaScript creates an Execution Context to execute code.
There are mainly:

Type	>>>>>  Created when>>>>	How many
Global	->>> the script starts --->>>	one
Function	-->>>a function is called	---->>>a new one for every call
(eval also creates one, but it's rarely used.)

```js

// The call stack manages them
function first() {
  second();
}
function second() {
  console.log('Hi');
}
first();
// The context on top is the one running. When its function finishes, it's popped off.



How many execution contexts are created in total, including the global one?
What is the largest number on the call stack at the same time? (Don’t count console.log.)
function a() { b();//Every call creates a new context, even for the same function: }
function b() { console.log('b'); }

a();
b();// Every call creates a new context, even for the same function:

// 4 execution contexts in total
// 3 on the stack at the same time
What you got right: your last line, "global(the script starting), then a(), then b()(b() inside a) b again from the last line", is exactly the stack at its largest. That's 3, so count them up and say the number.

What you missed: b runs twice, once from inside a and once from the last line. Every call creates a new context, even for the same function:
```

Creation Phase

Before executing the statements, JavaScript prepares the execution context.

For example:
```javascript
var x = 10;


function test() {
  console.log("Hello");
}

Conceptually:

Creation Phase
│
├── x → undefined
│
└── test → function definition
```
This is related to hoisting.

Execution Phase

Now JavaScript executes the code.
```javascript
var x = 10;
console.log(x);

Conceptually:

Creation Phase
     ↓
x → undefined
     ↓
Execution Phase
     ↓
x → 10
     ↓
console.log(x)
     ↓
10
```
```javascript
Execution Context
│
├── Creation Phase
│   ├── Memory setup
│   ├── Variables setup
│   ├── Function declarations setup
│   └── Lexical Environment setup
│
└── Execution Phase
    ├── Code line-by-line execute 
    ├── Variables ko values milti hain
    └── Functions execute hote hain
```

Creation phase and execution phase are two phases of an execution context. First, JavaScript creates the execution context and prepares its environment; then it executes the code.
```javascript
Global Execution Context
        │
        ├── Creation Phase
        │      ↓
        │   x → undefined
        │   test → function
        │
        └── Execution Phase
               ↓
             x = 10
               ↓
             test()
               ↓
          Function Execution Context
               │
               ├── Creation Phase
               └── Execution Phase
```


### 32. What is the Lexical Environment?

[↑ Back to top](#table-of-contents)

A lexical environment stores the variables of a scope(identifier bindings), plus a reference to its outer lexical environment. JavaScript follows these references to look up variables, which forms the scope chain

```javascript
// A lexical environment is the structure where JavaScript keeps the variables of a scope. It has two parts:
// // Part->>>>>	What it holds
// Environment record	-->>>  the variables and functions of this scope
// Outer reference-->>>	a link to the lexical environment where the code was written


const city = 'Indore';

function outer() {
  const name = 'Asha';
  function inner() {
    const age = 25;
    console.log(name, city);   // Asha Indore
  }
  inner();
}
outer();

// inner  { age: 25 }
//   ↓ outer reference
// outer  { name: 'Asha', inner: function }
//   ↓ outer reference
// global { city: 'Indore', outer: function }
//   ↓
// null

// Following these outer references is the scope chain. A closure is a function that keeps its outer reference after the outer function has returned.

// Blocks with let or const get their own lexical environment too. That's how block scope works.

// Using the code above, what happens if we add this line at the end of outer, right after inner()?

console.log(age);

// Give the output or the exact error, and explain it using outer reference.

// ReferenceError: age is not defined. And "we can go upward, not downward"



// "outer's outer reference points to global, not to inner, so age is never found."
// This is the scope chain, not a closure. A closure is about variables staying available after the outer function has returned.



const name = "Priti";

function greet() {
  const message = "Hello";

  console.log(name);
  console.log(message);
}

greet();

Global Lexical Environment
│
├── name → "Priti"
│
└── greet → function
       │
       ↓
   Function Lexical Environment
   │
   └── message → "Hello"
       │
       └── Outer → Global Environment

When greet() looks for:

name

it doesn't find name in its own environment, so it follows the outer environment reference:
This is the basis of the scope chain.
```

### 33. What is the Variable Environment?

[↑ Back to top](#table-of-contents)
A Variable Environment is a component of the JavaScript execution context that identifies the environment record containing bindings created by var declarations. 



In simple terms, it helps JavaScript keep track of variables declared using var within the relevant scope

Each execution context has two environments:

	Stores               >>>>>>           	Scope
Variable Environment	>>>>>>>  var and function declarations	the whole function
Lexical Environment	>>>>>>      let, const, class	the current block


```js
// When a function starts, both cover the same function scope. The difference appears when code enters a block: a new lexical environment is created for the block, but the variable environment stays the same.

function test() {
  var a = 1;
  let b = 2;
  {
    var c = 3;   // goes to the function's variable environment
    let d = 4;   // goes to the block's new lexical environment
  }
  console.log(a, b, c);   // 1 2 3
  console.log(d);         // ReferenceError: d is not defined
}
test()

When the block ends, its lexical environment is dropped, so d is gone. c is still there, because it was never stored in the block. This is why var ignores blocks.

// ⚠️ Closure ka exception: agar block ke andar ka koi function d use kar raha hai aur block ke baad bhi zinda hai, toh wo block environment memory mein bacha rehta hai. Phir bhi bahar se d likhkar access nahi kar sakte.
```

```javascript
var x = 10;

function test() {
  var y = 20;

  console.log(x);
  console.log(y);
}

test();
Global Execution Context
│
├── Variable Environment
│     ├── x
│     └── test
│
└── Lexical Environment
      └── let/const/class bindings

inside test()
Function Execution Context
│
├── Variable Environment
│     └── y
│
└── Lexical Environment
      └── ...
```


```js
How does the Variable Environment work?
Consider the following example:
var a = 10;
var b = 20;

var result = a + b;

console.log(result);

You can understand its execution through two conceptual phases.

Phase 1: Memory creation phase
Before executing the statements, JavaScript creates the relevant variable bindings and initializes these var bindings with undefined.

// Variable Environment
// Identifier	Value
// a	undefined
// b	undefined
// result	undefined
// Before the assignment statements are executed.

Phase 2: Code execution phase
JavaScript executes the statements and assigns the actual values to the variables.
Variable Environment
Identifier	Value
a	10
b	20
result	30
After the assignment statements are executed.

This behavior also helps explain hoisting.
console.log(a); // undefined

var a = 10;

console.log(a); // 10


The first statement outputs undefined because the binding already exists, but the assignment has not yet been executed.
```

## Objects, Prototypes, `this`

```js
What is an object?

An object is a collection of key–value pairs that describes one thing.


const user = {
  name: 'Asha',                    // property
  age: 25,
  address: { city: 'Indore' },     // an object inside an object
  greet() {                        // method: a function in an object
    return `Hi, ${this.name}`;
  }
};

user.name;            // 'Asha'     dot notation
user['age'];          // 25         bracket notation
user.email = 'a@x.com';   // add
user.age = 26;            // update
delete user.email;        // delete


Use brackets when the key is in a variable: user[key]. Writing user.key looks for a property actually named "key".


Why do we need objects?

Without them, related data is spread across separate variables:

const userName = 'Asha';
const userAge = 25;
const userCity = 'Indore';   // now imagine 100 users

An object keeps the data and the functions that use it together, so you can pass it around as one value.

Arrays, functions and dates are objects too.


The most important interview point: references

A variable doesn't hold the object itself. It holds a reference to it.


const a = { n: 1 };
const b = a;        // copies the reference, not the object
b.n = 5;
console.log(a.n);   // 5: both point to the same object

const c = { ...a }; // a new object (a shallow copy)
c.n = 9;
console.log(a.n);   // 5: not affected


// An object is a collection of key–value pairs used to group related data and behaviour. Objects are stored by reference, so assigning one to another variable copies the reference, not the object




const p1 = { name: 'Asha' };
const p2 = p1;
const p3 = { name: 'Asha' };

p2.name = 'Ravi';

console.log(p1.name);     // line A
console.log(p1 === p2);   // line B
console.log(p1 === p3);   // line C
// What do lines A, B and C print, and why? 
Line A ✅ Ravi: p1 and p2 point to the same object.

Line B ❌ It's true. Your rule is right, that === compares references, but follow it through: p2 = p1 copied the reference, so both hold the same one. Same reference means true.

Line C ✅ false: p3 is a separate object. (By this point the contents differ too, since p1.name is now Ravi. But even with identical contents, it would be false.)


```


### 34. Objects, Prototypes & this
```js
// objects reference se copy hote hain, aur this call se decide hota hai.
const user1 = {
  name: 'Asha',
  getName() {
    return this.name;
  }
};

const user2 = { name: 'Ravi', getName: user1.getName };
const user3 = user1;
user3.name = 'Meera';

console.log(user1.getName());   // line A
console.log(user2.getName());   // line B    

Output
Meera    ← line A
Ravi     ← line B

Two ideas decide this: objects are copied by reference, and this comes from the call.

Step 1: create user1
user1 ──► Object #1 { name: 'Asha', getName: fn }

getName is stored once, as a function inside Object #1.

Step 2: create user2
const user2 = { name: 'Ravi', getName: user1.getName };

This is a new object, Object #2. user1.getName is only read here, not called, so user2 gets a reference to the same function:

user1 ──► Object #1 { name: 'Asha', getName ─┐ }
                                             ├──► the same function
user2 ──► Object #2 { name: 'Ravi', getName ─┘ }

The function doesn't carry user1 with it. It has no fixed this.

Step 3: user3 = user1
const user3 = user1;

⚠️ This does not copy the object. It copies the reference (the address), so user1 and user3 now point to the same object:

user1 ──┐
        ├──► Object #1 { name: 'Asha' }
user3 ──┘
Step 4: user3.name = 'Meera'

user3 points to Object #1, so Object #1 changes, and user1 sees the change too:

user1 ──┐
        ├──► Object #1 { name: 'Meera' }   ✏️
user3 ──┘

user3 is a const, but that's fine: const locks the binding, not the object's properties.

Step 5: line A, user1.getName()

user1 is before the dot, so this = Object #1, and this.name is 'Meera'.

Step 6: line B, user2.getName()

It's the same function, but now user2 is before the dot, so this = Object #2, and this.name is 'Ravi'.

The function was originally written in user1, but that doesn't matter. Only the call decides this.




const variable ek address (pata) rakhta hai, object khud nahi. const sirf ye kehta hai ki ye address kabhi nahi badlega. Us address par jo object rakha hai, uske andar ki cheezein badal sakti hain.

Memory mein kya hota hai
const user = { name: "Asha" };
Variable           Heap memory
┌──────────┐      ┌───────────────────┐
│ user     │ ───► │ { name: "Asha" }  │
│ 🔒 locked│      │ ✏️ badal sakta hai│
└──────────┘      └───────────────────┘

🔒 ye arrow (binding) lock hai. Object ke andar ka data lock nahi hai.



Example 1: object ke andar badlav ✅
const user = { name: "Asha" };

user.name = "Meera";   // ✅ property badli
user.age = 25;         // ✅ nayi property
delete user.name;      // ✅ property hatayi

console.log(user);     // { age: 25 }

Teeno mein user wahi object point kar raha hai. Sirf andar badla.

Example 2: naya object dena ❌
const user = { name: "Asha" };
user = { name: "Meera" };   // ❌ TypeError: Assignment to constant variable

Yahan tum user ko naye object (naye address) par point karwana chahte ho. Yahi const rokta hai.


Example 3: array bhi object hai
const nums = [1, 2];
nums.push(3);     // ✅ [1, 2, 3]
nums[0] = 100;    // ✅ [100, 2, 3]
nums = [9];       // ❌ TypeError
Example 4: number ya string
const age = 25;
age = 26;   // ❌ TypeError

Number ke andar koi "property" nahi hoti jise badla ja sake. Badalne ka ek hi tareeka hai: naya value dena, aur wahi const rokta hai. Isliye primitives const ke saath poore fixed lagte hain.



const user1 = { name: "Asha" };
const user3 = user1;      // dono ke paas same address
user3.name = "Meera";     // ✅ address wahi, sirf andar badla
console.log(user1.name);  // "Meera"
Object ko sach mein lock karna ho toh
const user = Object.freeze({ name: "Asha" });
user.name = "Meera";   // ignore ho jaata hai (strict mode mein TypeError)
console.log(user.name);   // "Asha"



⚠️ freeze shallow hai. Nested object abhi bhi badal sakta hai:

const obj = Object.freeze({ info: { city: "Delhi" } });
obj.info.city = "Pune";   // ✅ chal jaata hai



const variable ko re-assign hone se rokta hai, value ko immutable nahi banata. Object ya array ki properties badal sakte hain, kyunki variable wahi object point karta rehta hai. Object ko lock karna ho toh Object.freeze use karte hain, jo shallow hota hai."





const user1 = {
  name: 'Asha',
  getName() { return this.name; }
};

const user2 = { name: 'Ravi', getName: user1.getName() };   // 👈 () laga diya
const user3 = user1;
user3.name = 'Meera';

console.log(user1.getName());   // line A
console.log(user2.getName());   // line B
Output
Meera
TypeError: user2.getName is not a function
() lagane se kya badla?



Step by step
Step 1: user2 banate waqt function turant chala
getName: user1.getName()

Ye call abhi, isi line par hua. Dot ke left mein user1 hai, toh this = user1. Us waqt user1.name = 'Asha' tha, toh result 'Asha' aaya.

Ab user2 ban gaya:

user2 = { name: 'Ravi', getName: 'Asha' }   // 👈 function nahi, sirf string
Step 2: user1 ka naam badla
user3.name = 'Meera';

user1 ka object badal gaya. Lekin user2.getName mein jo 'Asha' string pehle hi save ho chuki thi, wo nahi badlegi. Wo ek alag value hai, user1 se juda hua link nahi.

Step 3: line A

user1.getName() → this = user1 → 'Meera' ✅ (pehle jaisa hi)

Step 4: line B
user2.getName()   →   'Asha'()

'Asha' ek string hai, aur string ko call nahi kar sakte. Isliye TypeError: user2.getName is not a function.

(Variable user2 exist karta hai aur access ho raha hai. Galti uski value ko call karne mein hai, isliye ReferenceError nahi, TypeError.)
```

### 35. What is [[Prototype]]?

[↑ Back to top](#table-of-contents)

[[Prototype]] is a hidden internal link that every object has to another object, or to null.

When you read a property  that the object doesn't have (JavaScript first checks the object's own properties), JavaScript follows this link(object's [[Prototype]] ) and looks there. It continues until it finds the property or reaches null. This is the prototype chain.This mechanism enables prototype-based inheritance and property sharing between objects.

object
   |
   | [[Prototype]]
   ↓
another object
   |
   | [[Prototype]]
   ↓
another object
   |
   ↓
null

```js
const animal = {
  eats: true,
  walk() { return 'walking'; }
};

const dog = Object.create(animal);   // dog's [[Prototype]] is animal
dog.barks = true;

dog.barks;   // true       found on dog
dog.eats;    // true       not on dog, found on animal
dog.walk();  // 'walking'  found on animal
dog.fly;     // undefined  not found anywhere


dog { barks }  →  animal { eats, walk }  →  Object.prototype { toString, ... }  →  null


You can't write [[Prototype]] directly

The double square brackets mean it's an internal slot. To reach it:



Way	Notes
Object.getPrototypeOf(dog)	✅ the recommended way to read it
Object.create(animal)	✅ creates an object with a chosen prototype
dog.__proto__	⚠️ older; works, but avoid it in new code




const arr = [1, 2, 3];
arr.map(...);   // arr has no map of its own; it comes from Array.prototype


arr  →  Array.prototype { map, filter, push, ... }  →  Object.prototype  →  null



const animal = { eats: true };
const dog = Object.create(animal);

dog.eats = false;

console.log(dog.eats);      // line A
console.log(animal.eats);   // line B
What do lines A and B print? Does writing dog.eats = false change animal?

It doesn't change the animal's object eat property. It's it added a new property for the dog object, that is that value holds false. So the dog dot eat will print false, and animal dot eat will print true.


false
true
writing a property always goes to the object itself and never changes the prototype. Reading a property is what follows the chain.

That has a name: property shadowing. dog.eats now hides animal.eats, just as an inner let hides an outer variable.
```

This is the foundation of prototype chain

you can not do 👇 
obj.[[Prototype]]

Instead, JavaScript provides ways to access/manipulate it, such as:
```js
Object.getPrototypeOf(obj)
// and historically:
obj.__proto__

const obj = {};

console.log(Object.getPrototypeOf(obj));
// gives:👇

Object.prototype



[[Prototype]]: har object ka hidden link

Har object ke andar ek chhupa hua link hota hai jo uske parent object ki taraf point karta hai.

const animal = { eats: true };
const dog = Object.create(animal);   // dog.[[Prototype]] = animal
dog.barks = true;

dog.barks;   // true  ← dog ki apni property
dog.eats;    // true  ← dog mein nahi mili, toh animal mein dhoondha
dog { barks } ──[[Prototype]]──► animal { eats } ──► Object.prototype ──► null
Isi chain ko prototype chain kehte hain. Ye scope chain jaisi hai, par properties ke liye, variables ke liye nahi.

[[ ]] ka matlab hai internal slot. Code mein obj.[[Prototype]] aise likh nahi sakte:

Object.getPrototypeOf(dog) === animal;   // true ✅ (recommended)
dog.__proto__ === animal;                // true (purana tareeka)


prototype: function ki normal property

Har normal function ke saath ek prototype naam ka object apne aap banta hai. Jab tak tum new use nahi karte, wo kuch nahi karta.



function User(name) {
  this.name = name;
}
User.prototype.greet = function () {
  return "Hi " + this.name;
};

const asha = new User("Asha");
asha.greet();   // "Hi Asha"
new ka kaam (yahan dono milte hain):

1. Naya khaali object banao               {}
2. Uska [[Prototype]] = User.prototype    ← connection yahan banta hai
3. this = naya object, User() chalao      { name: "Asha" }
4. Object return karo
asha { name } ──[[Prototype]]──► User.prototype { greet } ──► Object.prototype ──► null
Object.getPrototypeOf(asha) === User.prototype;   // true
Ek line mein: User.prototype wo object hai jo new User() se bane har object ka [[Prototype]] banega.

3. Sabse bada confusion
User.prototype === Object.getPrototypeOf(User);   // false ❗
User.prototype → User se bane objects ka parent
Object.getPrototypeOf(User) → User function khud ka parent, jo Function.prototype hai
asha.prototype;   // undefined  ← normal object ke paas prototype property nahi hoti



4. Kya hai kiske paas
	.prototype hai?	[[Prototype]] hai?
Normal object {}	❌	✅
Normal function	✅	✅
Class	✅	✅
Arrow function	❌ (isliye new nahi chalta)	✅


5. Prototype par method kyun rakhte hain?
const a = new User("Asha");
const b = new User("Ravi");
a.greet === b.greet;   // true ✅ memory mein ek hi function


greet har object mein copy nahi hota. Sab objects chain ke through wahi ek function share karte hain, aur this batata hai kaun sa object hai.


6. Class bhi andar se yahi hai
class User {
  constructor(name) { this.name = name; }
  greet() { return "Hi " + this.name; }   // apne aap User.prototype par jaata hai
}
typeof User;                     // "function"
typeof User.prototype.greet;     // "function"

Class sirf syntax hai. Andar se wahi function + prototype system chalta hai.


[[Prototype]] har object ka hidden link hai jo prototype chain banata hai, aur property na milne par lookup wahan jaata hai. prototype sirf functions ki ek normal property hai. new Fn() se bane object ka [[Prototype]] Fn.prototype set hota hai. Methods prototype par rakhne se saare instances ek hi copy share karte hain.



function Car(brand) { this.brand = brand; }
Car.prototype.drive = function () { return this.brand + " chal rahi hai"; };

const c = new Car("Tata");

console.log(c.drive());                                   // ?
console.log(c.hasOwnProperty("drive"));                   // ? 
console.log(Object.getPrototypeOf(c) === Car.prototype);  // ?
console.log(c.prototype);


Tata chal rahi hai 
false 
true 
undefined

false kyun?

false kyun?
hasOwnProperty poochta hai: “kya ye property is object ki APNI hai?” Ye prototype chain mein nahi dekhta.

c { brand: "Tata" } ──[[Prototype]]──► Car.prototype { drive }
     ↑ apni property                        ↑ drive yahan hai, c mein nahi
c.hasOwnProperty("brand");   // true  ← constructor mein this.brand se bana
c.hasOwnProperty("drive");   // false ← Car.prototype par hai
"drive" in c;                // true  ← in poori chain dekhta hai





c.drive() chal gaya kyunki method call chain mein dhoondhta hai. Iska matlab ye nahi ki drive c ka apna hai.

Mazedaar baat: hasOwnProperty bhi c ka apna nahi hai. Wo Object.prototype se aata hai:

c ──► Car.prototype ──► Object.prototype { hasOwnProperty, toString... } ──► null

4 undefined kyun?

.prototype property sirf functions ke paas hoti hai. c ek normal object hai, toh:

c.prototype;                       // undefined (error nahi)
Car.prototype;                     // { drive, constructor }
Object.getPrototypeOf(c);          // Car.prototype  ← c ka asli parent yahan se milta hai

Error kyun nahi aaya? Missing property padhne par hamesha undefined milta hai


"hasOwnProperty('drive') false deta hai, kyunki drive Car.prototype par hai, c par nahi. c.drive() phir bhi chalta hai, kyunki property lookup prototype chain follow karta hai, lekin hasOwnProperty sirf object ki apni properties check karta hai."



function Car(brand) { this.brand = brand; }
Car.prototype.drive = function () { return "prototype wali drive"; };

const c = new Car("Tata");
c.drive = function () { return "apni drive"; };// 

console.log(c.drive());                    // ?
console.log(c.hasOwnProperty("drive"));    // ?
delete c.drive;
console.log(c.drive());                    // ?

// Hint: jab object aur uske prototype dono mein same naam ki property ho, toh lookup kahan ruk jaata hai? (Variable shadowing yaad karo.)



// apni drive
// true
// prototype wali drive


c ki apni drive hai, toh lookup wahin ruk gaya. Prototype wali drive tak jaana hi nahi pada. Isko property shadowing kehte hain, bilkul variable shadowing jaisa.

c { brand, drive: "apni" }  ← yahan mil gaya, STOP ✋
   └──► Car.prototype { drive: "prototype wali" }   (chhup gaya


3: delete ke baad kya hua?
delete c.drive;

delete sirf object ki apni property hatata hai. Prototype wali drive ko chhoota bhi nahi.

c { brand }                  ← drive nahi mila, aage dekho
   └──► Car.prototype { drive: "prototype wali" }  ← mil gaya ✅

Ab chhupi hui prototype wali drive phir se dikhne lagi, toh output "prototype wali drive".

Agar ek baar aur delete c.drive karo, toh bhi kuch nahi badlega. c ke paas ab koi apni drive hai hi nahi, aur delete kabhi chain mein upar nahi jaata.


"Object ki apni property prototype ki same naam wali property ko shadow karti hai, isliye pehle apni drive aata hai. delete c.drive sirf apni property hatata hai, toh lookup phir chain mein jaakar prototype wali drive dhoondh leta hai."



function Car() {}
Car.prototype.wheels = 4;

const a = new Car();
const b = new Car();

a.wheels = 6;
Car.prototype.wheels = 8;

console.log(a.wheels);   // ?
console.log(b.wheels);   // ?
console.log(Car.prototype.wheels);   // ?

b.wheels 8 kyun hai?

Tumne bilkul sahi kaha ki b ki apni wheels property nahi hai. Lekin wahan ruko mat. Property nahi mili, toh JS prototype chain mein aage dhoondhta hai, aur Car.prototype par wheels mil jaata hai.

a { wheels: 6 }  ← apni property, STOP ✋ → 6
   └──► Car.prototype { wheels: 8 }

b { }            ← nahi mili, aage chalo
   └──► Car.prototype { wheels: 8 }  ← mil gayi ✅ → 8

undefined tab aata jab poori chain mein kahin wheels na hoti, Object.prototype aur null tak.

Rule: "object ki apni property nahi hai" ≠ undefined. Pehle poori chain check karo.

4 nahi, 8 kyun?
b ke paas value ki copy nahi hai. Uske paas sirf Car.prototype ka link hai. Jab b.wheels padha, us waqt prototype par 8 tha. Ye wahi idea hai: reference, copy nahi.

Car.prototype.wheels = 8;   // ek jagah badla → sab objects ko dikha
Aur a par asar kyun nahi hua? Kyunki a.wheels = 6 ne a ki apni property bana di, jo prototype wali ko shadow karti hai.

Ek important baat: assignment chain mein upar nahi jaata
a.wheels = 6;   // a par apni property BANATA hai, prototype nahi badalta


"a.wheels 6 hai, kyunki a ki apni property prototype ko shadow karti hai. b ki apni property nahi hai, toh lookup Car.prototype tak jaata hai aur 8 milta hai. Objects prototype ko reference karte hain, copy nahi, isliye prototype badalne ka asar un sab objects par dikhta hai jinki apni property nahi hai.


function Car() {}
Car.prototype.wheels = 4;

const a = new Car();
Car.prototype = { wheels: 10 };   // 👈 badla nahi, poora naya object diya
const b = new Car();

console.log(a.wheels);   // ?
console.log(b.wheels);   // ?
Hint: a ka [[Prototype]] link kab set hua tha, aur kis object par?


4
10
Car.prototype ek normal property hai, aur normal property ko naya object assign karna bilkul allowed hai. Ye "redeclare" nahi hai, kyunki yahan let/const se koi variable dobara declare nahi ho raha. Aur Car const hota tab bhi chalta, kyunki ye property badal rahi hai, variable nahi.



Step by step
Step 1: Car.prototype.wheels = 4

Car.prototype ──► Object #1 { wheels: 4 }
Step 2: const a = new Car()
new ne a ka link isi waqt jo object Car.prototype mein tha, us par set kar diya:

a ──[[Prototype]]──► Object #1 { wheels: 4 }
Step 3: Car.prototype = { wheels: 10 }
Car.prototype ab ek naye object ki taraf point karta hai. Lekin a ka link apne aap nahi badalta. Wo abhi bhi purane object se juda hai:

a ──────────────► Object #1 { wheels: 4 }    ← purana, abhi bhi zinda

Car.prototype ──► Object #2 { wheels: 10 }   ← naya

Step 4: const b = new Car()
b ab bana, toh use naya object mila:

b ──[[Prototype]]──► Object #2 { wheels: 10 }

Step 5: print

a.wheels → Object #1 → 4
b.wheels → Object #2 → 10


let x = { v: 1 };
const y = x;        // y ke paas Object #1 ka address
x = { v: 2 };       // x naye object par chala gaya
console.log(y.v);   // 1, y abhi bhi purane par hai

new object banate waqt uska [[Prototype]] us object par set karta hai jo us waqt Car.prototype mein hai. Car.prototype ko poora naya object dene se purane instances ka link nahi badalta, isliye a ko 4 aur b ko 10 milta hai. Prototype ki property badalne se sabko dikhta, par poora object badalne se sirf naye instances ko


Ek side-effect bhi jaan lo: naya object dene par b.constructor === Car false ho jaata hai, kyunki naye object mein constructor property nahi hai. Isliye prototype replace karne ki jagah properties add karna behtar hai.


function Car(brand) {
  this.brand = brand;
}
Car.prototype.wheels = 4;

const c1 = new Car('Tata');
const c2 = new Car('Kia');

Car.prototype.wheels = 6;

console.log(c1.wheels, c2.wheels);

What does this print? c1 and c2 were created before the change. Do they still see it?

6 6
Correct. To make it a 10, always add the reason:

“Neither object has its own wheels, so both look it up on Car.prototype through the prototype chain. The prototype is a shared live object, not a copy, so changing it after the objects were created still affects both.”

It’s the same rule you learned with closures: JavaScript keeps a link, not a snapshot. A closure links to a variable, and an object links to its prototype.

When it would not be 6
c1.wheels = 4;            // c1 gets its own property, which shadows the prototype
Car.prototype.wheels = 8;

console.log(c1.wheels, c2.wheels);   // 4 8
```

```js

person
┌────────────┐
│ name: "Priti"   
│                 │
│ [[Prototype]] ───────┐
└────────────┘      
                                   ↓
                  Object.prototype
                  ┌──────────┐
                  │ toString: fn     
                  │ hasOwnProperty   
                  │ valueOf          
                  │ ...              
                  │                  
                  │ [[Prototype]] ─────→ null
                  └──────────┘
```

```js
console.log(Person.prototype);
console.log(Object.getPrototypeOf(person));

// They refer to the same object:
Person.prototype === Object.getPrototypeOf(person)//true
```
 
 # Why does [[Prototype]] exist?
 The main purpose is property and method inheritance.

 "[[Prototype]] exists so objects can share behaviour without copying it. When an object doesn't have a property, it can ask its prototype instead. This is called delegation."


 ```js
 Mainly so that objects can share behaviour instead of each having its own copy. That gives JavaScript three things:


 1. It saves memory

Without a prototype, every object gets its own copy of every method:

function User(name) {
  this.name = name;
  this.greet = function () { return 'Hi ' + this.name; };   // a new function for every user
}

With 1,000 users, that's 1,000 identical greet functions.

With the prototype, there is one greet, shared by all of them:

function User(name) {
  this.name = name;            // own data for each user
}
User.prototype.greet = function () {
  return 'Hi ' + this.name;    // one function for everyone
};

this makes the shared function work for each object, because it's set by whoever calls it.

2. It's how inheritance works

JavaScript has no copy-based classes. One object simply links to another to reuse its features:

class Animal {
  eat() { return 'eating'; }
}
class Dog extends Animal {
  bark() { return 'woof'; }
}

const d = new Dog();
d.bark();   // found on Dog.prototype
d.eat();    // not there, so found on Animal.prototype

class and extends are just a cleaner way to write [[Prototype]] links.

3. Built-in methods

Every array gets map, filter and push without storing them, because they all live once on Array.prototype. The same goes for strings (toUpperCase) and every object (toString).

Bonus: because it's a live link, adding a method to a prototype gives it to all existing objects immediately, as in the wheels question.



"[[Prototype]] exists so objects can share properties and methods through a link instead of copying them. This saves memory, since one method serves every object, and it's how JavaScript implements inheritance. Even class and extends use prototypes under the hood."





// What do the two lines print, and why? Use what you learned about comparing references.

function A() {
  this.f = function () {}; // runs on EVERY new A()
}

function B() {}
B.prototype.f = function () {};

console.log(new A().f === new A().f);   // line 1
console.log(new B().f === new B().f);   // line 2




Each new A() runs this line again, and every time it creates a new function. So the two objects have two different functions, with two different references.

It's the "count the { }" rule you learned with objects: a function written inside a constructor is created once for every object.

Line 2: true
B.prototype.f = function () {};   // runs ONCE

There's only one f, on B.prototype. Neither object has its own f, so both find the same function through the prototype chain, with the same reference.

new A() → { f: function #1 }
new A() → { f: function #2 }     #1 !== #2 → false

new B() → { } ─┐
               ├──→ B.prototype { f: function #1 }    same → true
new B() → { } ─┘

Tip: to decide whether two references are the same, ask how many times the line that creates the value runs. Once means shared. Once per object means separate.



class Person {
  constructor() {
    this.walk = () => {};
  }
  talk() {}// methods written in the class body , like , are put on /\Person.prototype once , so every object shares the same function
}

const a = new Person();
const b = new Person();

console.log(a.walk === b.walk);   // line 1
console.log(a.talk === b.talk);   // line 2
Use the tip: how many times does each function get created?


false
true
Both are correct, and the reason for line 1 is exactly right: the constructor runs on every new, so each object gets its own walk function.

For a 10, explain line 2 as well:

"Methods written in the class body, like talk, are put on Person.prototype once, so every object shares the same function."

Rule to remember for classes
class Person {
  constructor() {
    this.walk = () => {};   // inside the constructor → a copy on every object
  }
  talk() {}                 // in the class body → once, on the prototype, shared
}

Why would anyone write walk that way? Arrow functions take this from where they're created, so walk stays tied to its object even when passed as a callback, for example to setTimeout or a click handler. The cost is extra memory. Interviewers like it if you mention that trade-off.


Kyun?
constructor har new par chalta hai.

const a = new Person();   // constructor chala → naya walk function bana → a mein rakha
const b = new Person();   // constructor phir chala → ek aur naya walk bana → b mein rakha

this.walk = () => {} har baar ek naya function banata hai.

Class body ka talk() {} sirf ek baar banta hai, jab class define hoti hai. JS use apne aap Person.prototype par rakh deta hai.


const a = new Person();
const b = new Person();

a.walk === b.walk;              // false ❌ alag-alag functions
a.talk === b.talk;              // true  ✅ wahi ek function

a.hasOwnProperty("walk");       // true  ← a ki apni property
a.hasOwnProperty("talk");       // false ← prototype par hai



class Person {
  constructor(name) {
    this.name = name;
    this.walk = () => this.name;    // this = ye object, hamesha
  }
  talk() { return this?.name; }     // this = jo call kare
}

const p = new Person("Asha");
const { walk, talk } = p;   // methods ko alag nikala

walk();   // "Asha"     ✅ this fix hai
talk();   // undefined  ❌ this kho gaya

 ```

 before learning prototype
what is the output 
```javascript
let numberArr = [10, 20, 30];
console.log(numberArr.length); // 3
console.log(numberArr.push); // [Function :push]
console.log(numberArr.map); // [Function :map]

```
come from? did we write them ?
no then who creted them ?
```javascript
let userObj = {
name: "PRiti",
};
console.log(userObj.toString); // [Function: toString

```
did we write toString(); ? no
then where did it come from
- call, apply, bind
```javascript
function demo() {}
console.log(demo.bind);
console.log(demo.call);
console.log(demo.apply);
```
 ```javascript has a mechanism called Prototype  -everything starts from prototype.```
first understand Object
when you create
```javascript
let user = {
name: "Priti",
};
```
user created in memory -> user={name:"Priti"}
now looks
user.name
js ask ?
does user have "name"?
answer ? yess
```javascript
return Priti
```
```javascript
user.toString()
```
there is no toString() inside user
then why does this work ?

javascript search process
js does not stop
instead it ask's 
current Object (user) ?Found ? no
Then -->   Go to prototype  & search again
That hidden link is called [[prototype]] or __proto__
thats why "user.toString()" works
```javascript
Object.prototype
toString()
hasOwnProperty()
valueOf()
```

The object doesn't own those methods.  It borrows them
```javascript
Array.prototype
push()
pop()
map()
filter()
reduce()
sort()
```
All array methods live inside
 ```javascript
 Array.prototype 
 ```
 every array points to the same prototype
Every Type Has Its Own Prototype
Value Prototype
Array Array.prototype
Function Function.prototype
Object Object.prototype
String String.prototype
Number Number.prototype
Boolean Boolean.prototype

- Prototype & Prototype Chain ?
```javascript
let arr = [1, 2, 3];
console.log(arr.xyz);
```
javscript search in arr  ? Found ? No Then it check Array.prototype ? Found ? No  --> it check Object.prototype ?Found ? No   --> reaches null (end of chain) and returns undefined. 
this is called prototype chain
```javascript
let ar = [];
console.log(ar.__proto__ == Array.prototype); // true
// because ever arrays prototype points to Array.prototype
console.log(Array.prototype.__proto__ === Object.prototype); // true

// Because Array.prototype
// Object.prototyp
console.log(Object.prototype.__proto__); // null
// Because the prototype chain ends there
```


 ```javascript 
let arr1=[]
let arr2=[]
let arr3=[]
 ```
 if Every array stroes its own -

 ```javascript
    push()
    map()
    filter()
    reduce()
```
memory would explode , instead, javascript stroes them once 

# Prototype  vs  __proto__ ? 
these are the same ? No 
```javascript

__proto__ = [[Prototype]]
function Person(){}
console.log(Person.prototype)//{}
console.log(Person.__proto__)// Function.prototype (because Person is a function object)

```
```js
function Car(brand) { this.brand = brand; }
Car.prototype.drive = function () {};

const c = new Car("Tata");

c.__proto__ === Car.prototype;   // true ✅


Car (function)
 └── .prototype ──► { drive }  ◄── c.__proto__
                                                                │
c { brand } ────────────────────────┘



new ne yahi link banaya: object ka __proto__ = function ka prototype.

Yaad rakhne ka trick: prototype function ke paas hota hai aur bachchon ke liye hai. __proto__ object ke paas hota hai aur apne parent ki taraf jaata hai.


c.prototype;                      // undefined ← object ke paas prototype property nahi
Car.__proto__ === Function.prototype;   // true ← Car khud ek function hai, uska parent
Car.__proto__ === Car.prototype;  // false ❗ dono alag cheezein


Poori chain __proto__ se
c.__proto__                       // Car.prototype
c.__proto__.__proto__             // Object.prototype
c.__proto__.__proto__.__proto__   // null (chain khatam)

__proto__ use karna chahiye?

Ye purana aur legacy tareeka hai, aur un objects mein nahi hota jinka parent null ho:

const bare = Object.create(null);
bare.__proto__;   // undefined, kyunki Object.prototype hai hi nahi

Aaj ye use karo:

Object.getPrototypeOf(c);         // padhna
Object.setPrototypeOf(c, other);  // badalna (slow hai, kam use karo)
Object.create(parent);            // shuru se hi parent set karna

Object literal mein { __proto__: animal } likhna standard aur theek hai.



prototype functions ki property hai jo new se bane objects ka parent decide karti hai. __proto__ kisi bhi object ka apne parent ([[Prototype]]) tak pahunchne ka accessor hai. Isliye new Car().__proto__ === Car.prototype. Modern code mein __proto__ ki jagah Object.getPrototypeOf use karte hain


Object literal mein bhi yahi tha:

const user = { name: "Asha" };
user.__proto__ === Object.prototype;   // true, new nahi likha phir bhi
user.hasOwnProperty("name");           // isi link se hasOwnProperty mila


Toh "object kaise banaya" se kya fark padta hai?

Har object ka parent kisi na kisi tareeke se set hota hai:

Kaise banaya	Parent
Literal [], {}	Engine apne aap set karta hai
new Fn()	Fn.prototype
Object.create(x)	x
class B extends A	A.prototype

Bonus: string / number

"hi".toUpperCase() kaise chalta hai, jabki "hi" object bhi nahi hai? JS call ke waqt use thodi der ke liye String object mein wrap karta hai, method chalata hai, aur wrapper hata deta hai. Isko auto-boxing kehte hain.

"hi".__proto__ === String.prototype;   // true
(5).__proto__ === Number.prototype;    // true


"Array literal [1, 2] andar se new Array jaisa hi object banata hai, aur engine uska [[Prototype]] Array.prototype par set kar deta hai. Isliye arr.__proto__ === Array.prototype true hai, aur har array ko map, push jaise methods milte hain.



console.log(arr.__proto__.__proto__ === Object.prototype); // ?
console.log(Array.prototype.__proto__.__proto__);          // ?
console.log(arr.prototype);
```

```javascript 
when you create
 function Person(){} 
javascript creates a function object 

Person
├── name
├── length
├── prototype 
└── __proto__
A function has both prototype and __proto__ but they mean different things 
Every normal function automatically gets a property called  prototype

function Person(){}//
console.log(Person.prototype)// { constructor:Person}

initialy its only contains constructor 

```
### 37. Property Shadowing

[↑ Back to top](#table-of-contents)

Property Shadowing

Matlab: object ki apni property ka naam prototype ki kisi property jaisa ho, toh apni wali prototype wali ko chhupa deti hai. Ye variable shadowing jaisa hi hai, bas scope chain ki jagah prototype chain mein.


"Jab object ki apni property ka naam prototype ki property jaisa ho, toh apni property use shadow karti hai, kyunki lookup pehli match par ruk jaata hai. Assignment hamesha object par property banata hai, parent ko nahi badalta, aur delete karne par prototype wali phir dikhne lagti hai. Do exceptions hain: prototype par setter ya read-only property ho toh shadowing nahi hoti."
```js

const animal = { sound: "..." };
const dog = Object.create(animal);
dog.sound = "bhau";            // dog ki apni property

dog.sound;      // "bhau"   ← apni wali mili, lookup ruk gaya
animal.sound;   // "..."    ← prototype wali badli nahi
dog { sound: "bhau" }  ← mil gaya, STOP ✋
   └──► animal { sound: "..." }   (chhupi hui, par zinda)


   1. Padhna: pehli match par rukta hai
Lookup object se shuru hota hai aur pehli matching property par ruk jaata hai.

2. Likhna: hamesha object par banta hai

dog.sound = "bhau";   // animal nahi badla, dog par nayi property bani
Assignment chain mein upar jaakar parent ko nahi badalta. Isi se shadowing banti hai.

3. delete: sirf apni property hatata hai

delete dog.sound;
dog.sound;   // "..." ← chhupi hui prototype wali phir dikhne lagi
4. Check karna

Object.hasOwn(dog, "sound");   // apni hai ya nahi
"sound" in dog;                // chain mein kahin bhi hai ya nahi


Method shadowing (overriding)

Class mein yahi cheez method override kehlaati hai:

class Animal {
  speak() { return "..."; }
}
class Dog extends Animal {
  speak() { return "bhau + " + super.speak(); }   // shadow kiya, phir parent wala bhi bulaya
}
new Dog().speak();   // "bhau + ..."
super.speak() chhupi hui parent method tak pahunchne ka rasta hai.


⚠️ Trap 1: badalna ≠ assign karna
const base = { tags: [] };
const a = Object.create(base);
const b = Object.create(base);

a.tags.push("x");   // ❌ shadowing NAHI hui
b.tags;             // ["x"] 😲 b ko bhi dikha

a.tags.push ne tags ko padha (chain se mila base ka array) aur usi array ko badal diya. Koi assignment nahi hua, toh a par apni property bani hi nahi.

a.tags = ["y"];     // ✅ ab assignment hua → a ki apni property, shadowing
b.tags;             // ["x"], b par asar nahi


⚠️ Trap 2: kabhi-kabhi shadowing hoti hi nahi
Prototype par setter ho:

const base = { set name(v) { this._n = v.toUpperCase(); } };
const o = Object.create(base);
o.name = "asha";
Object.hasOwn(o, "name");   // false ← setter chala, own property nahi bani
o._n;                       // "ASHA"




const parent = {
    name: "Parent"
};

const child = Object.create(parent);

console.log(child.name);

child.name = "Child";

console.log(child.name);
console.log(parent.name);

// Output:

// Parent
// Child
// Parent

// child.name// finds the property on parent.

// Then:

// child.name = "Child";

// creates an own property on child.


const parent = {
    x: 10
};

const child = Object.create(parent);

console.log(child.x);
console.log(child.hasOwnProperty("x")); //hasOwnProperty  Checks only the object itself:

console.log("x" in child);  //in   Checks the entire prototype chain:
// 10
// false
// true
```

null Prototype

You can intentionally create an object whose prototype is null:
```js
const obj = Object.create(null);

console.log(Object.getPrototypeOf(obj));//null
// obj.toString//undefined 
```




### 40. What happens internally when you access obj.property?

[↑ Back to top](#table-of-contents)
When JavaScript evaluates obj.property, it first checks whether the property exists as an own property of obj. If it exists, JavaScript returns that value immediately. If it doesn't, JavaScript follows the object's internal [[Prototype]] link and checks the prototype. It continues traversing the prototype chain until it finds the property or reaches null. If the property is not found anywhere in the chain, the result is undefined.
```js
const grandParent = {
    country: "India"
};

const parent = Object.create(grandParent);

const child = Object.create(parent);

console.log(child.country);

```

### 41. Define prototype chain lookup

[↑ Back to top](#table-of-contents)
Prototype chain lookup is JavaScript's property-resolution mechanism where it searches an object's own properties first and, if the property isn't found, recursively searches its [[Prototype]] chain until the property is found or the chain reaches null.

### 43. Explain constructor functions and prototypes
```js
1. Constructor function kya hai?
Ek normal function jise new ke saath call karke objects banate hain. Ye objects banane ki factory hai.


Constructor function ek normal function hai jise new ke saath call karte hain. new ek khaali object banata hai, uska [[Prototype]] Fn.prototype par set karta hai, this ko us object par point karke function chalata hai, aur object return karta hai. Data constructor mein this par rakhte hain, aur methods prototype par, taaki sab instances ek copy share karein. ES6 classes isi system ke upar saaf syntax hain."
function User(name, age) {   // naam capital letter se (sirf convention)
  this.name = name;
  this.age = age;
}

const a = new User("Asha", 25);
const b = new User("Ravi", 30);
Problem jo ye solve karta hai: har user ke liye { name, age } haath se likhna padta. Constructor ek baar likho, jitne chahe objects banao.

2. new ke 4 steps (sabse important)
const a = new User("Asha", 25);
1. Khaali object banao                          {}
2. Uska [[Prototype]] = User.prototype          {} ──► User.prototype
3. User chalao, this = naya object              { name: "Asha", age: 25 }
4. Wo object return karo (agar User ne koi
   doosra object return nahi kiya)


   function myNew(Fn, ...args) {
  const obj = Object.create(Fn.prototype);   // steps 1 + 2
  const result = Fn.apply(obj, args);        // step 3
  return result instanceof Object ? result : obj;   // step 4
}
myNew(User, "Asha", 25);   // { name: "Asha", age: 25 }


3. Data constructor mein, methods prototype par
function User(name) {
  this.name = name;                 // har object ka apna data
}
User.prototype.greet = function () {
  return "Hi " + this.name;         // sab objects ka shared method
};

const a = new User("Asha");
a.greet();   // "Hi Asha"
a { name: "Asha" } ──┐
                     ├──► User.prototype { greet, constructor } ──► Object.prototype ──► null
b { name: "Ravi" } ──┘



4. constructor property

Har function ke prototype object mein apne aap ek constructor property hoti hai jo wapas function ki taraf point karti hai:

User.prototype.constructor === User;   // true
a.constructor === User;                // true (chain se mila)
User ──.prototype──► User.prototype
  ▲                                      │
  └───── .constructor ────┘

⚠️ User.prototype = { ... } se poora replace karoge, toh constructor kho jaata hai (pichla Car example).

5. instanceof andar se kya karta hai
a instanceof User;   // true

Ye poochta hai: "kya User.prototype a ki prototype chain mein kahin bhi hai?"

a instanceof Object;   // true, kyunki Object.prototype bhi chain mein hai
6. new bhool gaye toh? ⚠️
const c = User("Raj");   // new nahi likha
this naya object nahi hai, toh strict mode mein this = undefined → TypeError
Bina strict mode ke this = window → window.name = "Raj" 😱, aur c = undefined

Isi wajah se constructors ka naam Capital rakhte hain, taaki new yaad rahe. Classes isse bachati hain: class ko bina new ke call karo toh hamesha TypeError.
```

### 44. Constructor function vs Class?

[↑ Back to top](#table-of-contents)
Constructor functions are the traditional way of creating objects and implementing inheritance in JavaScript using functions and prototypes. ES6 classes provide a cleaner syntax for the same prototype-based object model. Classes have stricter behavior, require new, and provide cleaner inheritance using extends and super. Internally, class methods are still stored on the prototype.

```javascript
Constructor function ek normal function hai jise new ke saath call karte hain. new ek khaali object banata hai, uska [[Prototype]] Fn.prototype par set karta hai, this ko us object par point karke function chalata hai, aur object return karta hai. Data constructor mein this par rakhte hain, aur methods prototype par, taaki sab instances ek copy share karein. ES6 classes isi system ke upar saaf syntax hain."


Short answer: class andar se constructor function hi hai. Dono same prototype system use karte hain. Class sirf zyada saaf aur safe syntax hai, jisme kuch extra features bhi hain.


Class andar se constructor function aur prototype hi hai, isliye typeof 'function' deta hai. Farak ye hain: class bina new call nahi hoti, TDZ mein hoisted hoti hai, hamesha strict mode mein chalti hai, uske methods non-enumerable hote hain, aur usme extends, super, static aur private #fields milte hain. Yaani class zyada safe aur saaf syntax hai, naya mechanism nahi


class User {}
typeof User;   // "function"
Same kaam, dono tareeke se
// Constructor function
function User(name) {
  this.name = name;
}
User.prototype.greet = function () {
  return "Hi " + this.name;
};
User.create = function (n) { return new User(n); };   // static

// Class
class User {
  constructor(name) {
    this.name = name;
  }
  greet() {                       // apne aap User.prototype par
    return "Hi " + this.name;
  }
  static create(n) { return new User(n); }
}
Dono mein memory ka structure bilkul same banta hai:

obj { name } ──► User.prototype { greet, constructor } ──► Object.prototype ──► null

1. new zaroori hai
function F() { this.x = 1; }
F();           // ❌ chal jaata hai, chupchaap bug (window.x = 1 ya TypeError)

class C {}
C();           // ❌ TypeError: Class constructor C cannot be invoked without 'new'
2. Hoisting
new F();   // ✅ function declaration poora hoist hota hai
function F() {}

new C();   // ❌ ReferenceError: Cannot access 'C' before initialization (TDZ)
class C {}



3. Class ka code hamesha strict mode mein
class C {
  show() { return this; }
}
const { show } = new C();
show();   // undefined (strict), window nahi

Constructor function mein 'use strict' khud likhna padta hai.

4. Methods for...in mein nahi dikhte
for (let k in new F()) console.log(k);   // x, aur prototype ke methods bhi 😬
for (let k in new C()) console.log(k);   // sirf apni properties

Class methods non-enumerable hote hain. Function wale tareeke mein F.prototype.greet = ... enumerable hota hai.


5. Inheritance bahut aasaan
// Function: 3 steps, galti karna aasaan
function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

// Class: ek line
class Dog extends Animal {
  constructor(name) { super(name); }
}

Child class mein super() se pehle this use karoge toh ReferenceError aata hai.

6. Built-ins ko extend karna sirf class se theek chalta hai
class MyArray extends Array {}
const m = new MyArray();
m.push(1);
m.length;   // 1 ✅

Constructor function se Array ya Error ko properly extend karna bahut mushkil hai.

7. Sirf class mein milne wale features
class Account {
  #balance = 0;                 // private field, bahar se access nahi
  static count = 0;             // static field
  owner = "Asha";               // class field (har object par)
  deposit(x) { this.#balance += x; }
  get balance() { return this.#balance; }
}
const acc = new Account();
acc.#balance;   // ❌ SyntaxError

Constructor function mein privacy ke liye closures use karne padte the.
// Constructor Function 
function User(name, age) {
  this.name = name;
  this.age = age;
}
User.prototype.greet = function () {
  console.log(`Hello ${this.name}`);
};
const user1 = new User("Priti", 25);
user1.greet();

user1.__proto__ === User.prototype
// true

//Inheritance with Constructor function 
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log("Animal speaks");
};
function Dog(name) {
  Animal.call(this, name);
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.bark = function () {
  console.log("Woof!");
};
```
1. New empty object create
        ↓
2. Object ka prototype User.prototype se link
        ↓
3. `this` → new object
        ↓
4. Constructor function execute
        ↓
5. Object return

```javascript
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hello ${this.name}`);
  }
}
const user1 = new User("Priti", 25);
user1.greet();

// Inheritance
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log("Animal speaks");
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name);
  }

  bark() {
    console.log("Woof!");
  }
}

```
Biggest Difference: new

```javascript
function User(name) {
  this.name = name;
}
const user = User("Priti");
console.log(user); // undefined — without new, the function returns nothing.
// (non-strict: this = globalThis, so it creates a global `name`; strict mode: TypeError because this is undefined)


class User {
  constructor(name) {
    this.name = name;
  }
}

const user = User("Priti");//TypeError: Class constructor User cannot be invoked without 'new'
// Class constructor ko new ke saath hi call karna padta hai.
```
### 45. Is an ES6 class really different from constructor functions and prototypes? Explain how classes work internally.

[↑ Back to top](#table-of-contents)
JavaScript classes are built on top of the existing prototype-based object model. A class declaration defines a constructor and methods, but the methods defined in the class body are placed on the class's prototype rather than copied onto every instance. When we create an object using new, the object's internal [[Prototype]] is linked to ClassName.prototype. Therefore, property lookup can traverse from the instance to the class prototype and then further up the prototype chain.

With extends, JavaScript establishes prototype inheritance so that Child.prototype inherits from Parent.prototype. This allows child instances to access methods defined on the parent prototype.

So classes provide cleaner syntax and additional class semantics, but they still fundamentally use JavaScript's prototype-based inheritance model.


Class methods are not own properties :
```js
class User {
    greet() {
        console.log("Hello");
    }
}

const user = new User();

console.log(user.hasOwnProperty("greet"));//false
console.log(User.prototype.hasOwnProperty("greet")); //true

// Because 
user
 └── [[Prototype]]
          ↓
     User.prototype
          └── greet

```


### 47. Why don't we simply put methods inside the constructor?

Constructor har new par chalta hai, toh usme method rakhne se har instance ki alag copy banti hai, jo memory waste karti hai. Prototype par method ek baar banta hai aur saare instances share karte hain. Isse ek jagah se update ho jaata hai, aur inheritance mein override aur super sahi kaam karte hain. Constructor mein method tabhi rakhte hain jab closure se private data chahiye ya callback ke liye this fix karna ho.

[↑ Back to top](#table-of-contents)
```js

Constructor har new par chalta hai, toh usme method rakhne se har instance ki alag copy banti hai, jo memory waste karti hai. Prototype par method ek baar banta hai aur saare instances share karte hain. Isse ek jagah se update ho jaata hai, aur inheritance mein override aur super sahi kaam karte hain. Constructor mein method tabhi rakhte hain jab closure se private data chahiye ya callback ke liye this fix karna ho.

// Rakh sakte ho, code chalega bhi. Lekin zyada tar cases mein ye nuksaan ka deal hai.

// Option A: constructor ke andar
function User(name) {
  this.name = name;
  this.greet = function () { return "Hi " + this.name; };
}

// Option B: prototype par
function User(name) {
  this.name = name;
}
User.prototype.greet = function () { return "Hi " + this.name; };

// Dono mein new User("Asha").greet() → "Hi Asha"

Farak andar hai 👇

1. Har object mein naya function banta hai
Constructor har new par chalta hai, toh har baar ek naya greet function banta hai:

const a = new User("Asha");
const b = new User("Ravi");
a.greet === b.greet;   // A: false (2 copies) | B: true (1 copy)

Har function memory leta hai, aur banane mein time bhi. Code same hai, toh copy banana bekaar hai.

2. Ek jagah se sab update nahi hote

User.prototype.greet = function () { return "Namaste " + this.name; };

Option B: saare purane aur naye users ko naya greet turant mil jaata hai
Option A: har object ke paas apni copy hai, toh prototype badalne ka koi asar nahi. Apni property prototype ko shadow karti hai

3. Inheritance mein override mushkil
class Animal {
  constructor() { this.speak = () => "..."; }   // har object par
}
class Dog extends Animal {
  speak() { return "bhau"; }                    // Dog.prototype par
}
new Dog().speak();   // "..." 😲 Dog ka method kabhi nahi chalta

Parent ne object par apni property bana di, jo Dog.prototype wale method ko shadow kar deti hai. Override aur super.speak() dono toot jaate hain.

4. Debugging aur speed

Engines (jaise V8) shared prototype methods ko achhe se optimize karte hain. Har object ke alag functions banane se ye fayda kam hota hai.


Toh kab constructor mein rakhna sahi hai?
Do valid reasons hain:

a) Private data (closure se)

function Account() {
  let balance = 0;                              // bahar se access nahi
  this.deposit = (x) => { balance += x; };
  this.getBalance = () => balance;
}
Prototype methods ko balance dikhta hi nahi, kyunki wo constructor ke scope mein hai. Aaj ye kaam class ke #balance se ho jaata hai.

b) this fix chahiye (callbacks ke liye)

class Button {
  constructor() { this.onClick = () => console.log(this); }
}
document.addEventListener("click", new Button().onClick);   // this kabhi nahi khota




function Person(name) {
    this.name = name;

    this.sayHello = function () {
        console.log(`Hello ${this.name}`);
    };
}

const objP1= new Person("Preeti");  // Each object gets its own function: objP1 → sayHello function A
const objP2= new Person("Vipin");  // Each object gets its own function: objP2 → sayHello function B
const objP3= new Person("priti");  //Each object gets its own function: objP3 → sayHello function C
```
Instead of : 👇
```js
function Person(name) {
    this.name = name;
}

Person.prototype.sayHello = function () {
    console.log(`Hello ${this.name}`);
};

p1 ───┐
          │
p2 ───┼──→ Person.prototype
           │        │
p3 ───┘         └── sayHello()

// The method can be shared.

// This is one reason prototype-based inheritance is useful.
```
Changing .prototype after creating instances
```js
function Person() {}

const p1 = new Person();

Person.prototype.sayHello = function () {
    console.log("Hello");
};

p1.sayHello();  //This works.  Because p1 already points to the same prototype object:👇 
p1
 ↓
Person.prototype

// When you add a property to that object:   p1 can see it.



// But this is different:👇 
function Person() {}
const p1 = new Person();
Person.prototype = {
    sayHello() {
        console.log("Hello");
    }
};
const p2 = new Person();
console.log(p1.sayHello);   // p1.sayHello → undefined
console.log(p2.sayHello);  // p2.sayHello → function

// Because p1 already has its [[Prototype]] pointing to the old object.

// Changing:  Person.prototype = newObject;     doesn't magically change the prototype of existing instances.
```

### 48. What is default binding of this in JavaScript?

[↑ Back to top](#table-of-contents)

Default binding wo rule hai jo tab lagta hai jab function ko bilkul plain call kiya jaaye: na dot, na new, na call/apply/bind.

Default binding is the rule applied when a regular function is invoked as a standalone function, without an explicit receiver or explicit this binding. In non-strict mode, this is bound to the global object, such as window in a browser. In strict mode, this is undefined.


```js
Default binding tab lagti hai jab function plain fn() ki tarah call hota hai. Strict mode mein this undefined hota hai, aur non-strict mein global object (window). Ye sabse kam priority wala rule hai, aur aksar tab lagta hai jab method ko variable mein nikalkar ya callback mein pass karke call kiya jaata hai.

fn();   // koi object nahi bataya → default binding

```
2. Simple Default Binding
```js
function greet() {
    console.log(this); //global window in browser 
}

greet();

// IN STRICT MOOD 
"use strict";

function greet() {
    console.log(this);//undefined
}

greet();



function show() { return this; }
show();   // non-strict: window

'use strict';
function show2() { return this; }
show2();  // undefined
Strict mode kab hota hai? 'use strict' likha ho, ya code class ke andar ho, ya ES module (import/export) mein ho. Aaj ka zyada tar modern code strict hi hota hai.

⚠️ Strict mode is baat se decide hota hai ki function kahan likha gaya, is baat se nahi ki kahan se call hua.

Default binding kahan-kahan lag jaata hai (bina pata chale)
1. Method ko alag nikalkar call karna

const user = { name: "Asha", greet() { return this?.name; } };
const fn = user.greet;
fn();   // default binding → undefined (strict)

2. Callback mein method pass karna

setTimeout(user.greet, 0);   // dot gayab, plain call

(Browser mein setTimeout khud this = window set karta hai, isliye wahan window dikh sakta hai.)

3. Method ke andar normal function

const user = {
  name: "Asha",
  show() {
    function inner() { return this; }
    return inner();   // plain call → default binding
  },
};

4. IIFE

(function () { console.log(this); })();   // default binding
Non-strict mode ka khatra 😬
function setName(n) { this.name = n; }
setName("Asha");        // new bhool gaye
console.log(window.name);   // "Asha" ← galti se global variable ban gaya

Strict mode mein yahi line TypeError deti, aur bug turant pakda jaata. Isliye strict mode better hai.

Kis par default binding nahi lagti?
Arrow function: apna this hota hi nahi, bahar ke scope se leta hai
bind kiya hua function: this pehle se fix hai
```
For a standalone regular-function call, default binding gives the global object in non-strict mode and undefined in strict mode.

### 50. this Inside a Method

[↑ Back to top](#table-of-contents)
```js
const user = {
    name: "Priti",
    greet: function () {
        console.log(this.name);
    }
};
user.greet();
```
Is this default binding? NO 
Because this is not  : greet() 
it is : user.greet();
This function is being called as a method  So the relevant this is  user.greet()
user.greet()
     ↓
this = user

THEREFORE:  this.name means user.name and gives priti

```js
const user = {
    name: "Priti",

    greet: function () {
        console.log(this.name);
    }
};

const greet = user.greet; // does not preserve the user receiver.  It simply stores the function in another variable.
greet()  // undefined (non-strict: this = global object) — or TypeError in strict mode (this = undefined)

// Now it's a standalone call.

greet()
 ↓
default binding

So in non-strict mode:

this → global object

and in strict mode:

this → undefined
```

3. Passing a Method as a Callback**
```js
const user = {
    name: "Priti",

    greet: function () {
        console.log(this.name);
    }
};

setTimeout(user.greet, 1000); //The callback is eventually invoked without the user receiver.
// So the original:  user.greet();  relationship has been lost.
// This is why methods often "lose this" when passed as callbacks.
```

### 51. How bind() Fixes It

[↑ Back to top](#table-of-contents)
bind() doesn't immediately execute the function.

It returns a new function with this bound.
```js
// bind kiya hua function: this pehle se fix hai
const user = {
    name: "Priti",
    greet: function () {
        console.log(this.name);
    }
};
setTimeout(user.greet.bind(user), 1000);
//Priti


bind(user)
    ↓
creates new function
    ↓
this permanently bound to user
    ↓
callback executes
    ↓
this = user
```
call() invokes the function immediately.
```js
function greet() {
    console.log(this.name);
}

const user = {
    name: "Priti"
};
// Explicit binding
greet.call(user);
```
apply() also invokes immediately, but arguments are supplied as an array-like value.
```js
function greet(message) {
    console.log(message, this.name);
}

const user = {
    name: "Priti"
};
// Explicit binding
greet.apply(user, ["Hello"]);
```
Arrow functions are special.

They do not have their own this binding.
Arrow functions take this lexically from their surrounding scope.
```js
const user = {
    name: "Priti",
    greet: () => {
        console.log(this.name);// undefined — `this` is NOT user here; it is the `this` of the surrounding (module/global) scope.
    }
};

// user.greet(); // undefined  → so don't use arrow functions as object methods when you need `this`.

// Arrow function
//  ↓
// doesn't create its own this
//  ↓
// inherits lexical this
```


### 52. Call(), Apply(), Bind()

[↑ Back to top](#table-of-contents)

call, apply, and bind are used to explicitly set this for a function. call invokes the function immediately with arguments passed individually, apply invokes it immediately with arguments passed as an array, and bind returns a new function with this bound, which can be called later

call() immediately invokes the function and allows us to specify this.
```javascript
call, apply, bind

Teeno ek hi kaam karte hain: function ka this khud choose karna. Ye this ke 4 rules mein explicit binding hai,

function intro(city, job) {
  return `${this.name}, ${city}, ${job}`;
}
const asha = { name: "Asha" };
call
intro.call(asha, "Delhi", "Dev");   // "Asha, Delhi, Dev"

Use case: method borrowing. Ek object ka method doosre par chalana:
function sum(){
  return Array.prototype.reduce.call(arguments,(a,b)=>a+b,0)

}
sume(1,2,3)//6

arguments array nahi hai ,uske pass reduce nhi . call se Array ka reduce udhar liya


apply
intro.apply(asha, ["Delhi", "Dev"]);

Use case: jab arguments pehle se array mein hon.

const nums = [5, 1, 9];
Math.max.apply(null, nums);   // 9
Math.max(...nums);            // 9 ← aaj spread se yahi aasaan hai

Yahan this ki zaroorat nahi, isliye null diya.


bind
const ashaIntro = intro.bind(asha);
ashaIntro("Delhi", "Dev");   // baad mein call
Use case 1: callback mein this bachana

setTimeout(user.greet.bind(user), 1000);
button.addEventListener("click", obj.handle.bind(obj));
Use case 2: partial application (kuch arguments fix karna)

const multiply = (a, b) => a * b;
const double = multiply.bind(null, 2);
double(5);   // 10


function show(a, b) { return this.x + a + b; }

const s1 = show.bind({ x: 1 }, 2);
const s2 = s1.bind({ x: 50 }, 3);

console.log(s2());    // ?
console.log(s2(4));   // ?


Correct output:

6
6

This one is hard. Here's the whole picture.

Two rules
this stays from the first bind. The second bind can't change it, so x = 1, not 50.
Arguments add up. Each bind can fix more arguments, in order.
Step by step
const s1 = show.bind({ x: 1 }, 2);
s1: this = { x: 1 }   a = 2   b = still empty
const s2 = s1.bind({ x: 50 }, 3);
s2: this = { x: 1 }   ← { x: 50 } ignored
    a = 2             ← from s1
    b = 3             ← from s2, fills the next empty slot

You said b was missing, but it isn't: the 3 from the second bind fills it. ✅

s2() → 6
this.x + a + b  =  1 + 2 + 3  =  6
s2(4) → 6 again

All the arguments are already filled, so show actually receives:

show(2, 3, 4)

show only has two parameters, a and b, so the extra 4 is ignored. JavaScript doesn't throw an error when you pass extra arguments.

Where 53 went wrong

You took this.x = 50. That's the trap: a bound this never changes. Only the arguments carry forward.


Both print 6. The second bind can't change this, so x stays 1. It can still add arguments, so a = 2 and b = 3. In s2(4), the 4 becomes a third argument, which show ignores.
```

### 53. What is implicit binding in JavaScript, and what happens when you detach a method from its object?

[↑ Back to top](#table-of-contents)
Implicit binding occurs when a regular function is called as a method using dot notation, such as obj.method(). In that case, the object before the dot becomes the function's this value. However, if the method is detached and stored in another variable, such as const fn = obj.method, calling fn() becomes a standalone function call, so the original object is no longer the implicit receiver. Default binding rules then apply.

Implicit Binding is the rule used when a regular function is called as an object method.

The core rule is:

When you call obj.method(), this inside method refers to the object immediately before the dot.
```js
Implicit binding

Jab function ko kisi object ke through call kiya jaata hai, obj.method(), toh this apne aap dot ke left wala object ban jaata hai. Ise implicit kehte hain kyunki tum this khud nahi batate. Call ka tareeka hi bata deta hai.

const user ={
  name:"asha",
  greet(){return "Hi"+this.name}
}
user.greet()  // 


3 important points

1. Sirf call ke waqt decide hota hai
Function kahan likha gaya, usse farak nahi padta:

function greet() { return this.name; }
const a = { name: "Asha", greet };
const b = { name: "Ravi", greet };
a.greet();   // "Asha"
b.greet();   // "Ravi"


2. Sirf last dot ka object

const company = {
  name: "ABC",
  emp: { name: "Asha", show() { return this.name; } },
};
company.emp.show();   // "Asha" ("ABC" nahi)
3. Prototype se mila method bhi

class User { constructor(n) { this.name = n; } greet() { return this.name; } }
new User("Ravi").greet();   // "Ravi" → greet prototype par hai, par this = object


Method detach karne par kya hota hai?

Detach = method ko object se alag nikal lena, aur bina dot ke call karna. Tab implicit binding khatam ho jaati hai, aur default binding lagti hai.

'use strict';
const fn = user.greet;   // sirf function ka reference copy hua, user saath nahi aaya
fn();                    // ❌ TypeError: Cannot read properties of undefined (reading 'name')

Kyun? Function aur object ke beech koi permanent link nahi hota. Object sirf function ka address rakhta hai. Dot hataya, toh JS ko pata hi nahi ki kaun sa object tha.


Detachment kahan chupke se hota hai 🕵️
const fn = user.greet;                          // 1. variable mein rakhna
const { greet } = user;                         // 2. destructuring
setTimeout(user.greet, 1000);                   // 3. callback mein pass karna
button.addEventListener("click", user.greet);   // 4. event handler (this = button)
[1, 2].forEach(user.greet);                     // 5. array method callback

Har case mein tumne sirf function diya, object nahi. Use koi aur, apne tareeke se call karta hai.

Fixes
setTimeout(() => user.greet(), 1000);     // 1. arrow wrapper: dot ke saath call
setTimeout(user.greet.bind(user), 1000);  // 2. bind: this hamesha user
fn.call(user);                            // 3. call: sirf is call ke liye

Class mein: constructor mein this.greet = this.greet.bind(this), ya arrow class field greet = () => ....

Ulta case: implicit binding ke saath bhi arrow nahi badalta
const user = {
  name: "Asha",
  arrow: () => this?.name,   // apna this nahi
};
user.arrow();   // dot hai, phir bhi user nahi milta
Interview one-liner

"Implicit binding tab hoti hai jab method obj.method() ki tarah call ho: this dot ke left wala object ban jaata hai. Agar method ko object se alag karke call karo, jaise variable mein rakhkar, destructure karke ya callback mein pass karke, toh wo link toot jaata hai aur default binding lagti hai: strict mode mein this undefined hota hai, isliye aksar TypeError aata hai. Fix ke liye bind, arrow wrapper ya call use karte hain."



'use strict';
const counter = {
  count: 5,
  get() { return this?.count; },
};

const a = counter.get;
const b = { count: 9, get: counter.get };
const c = counter.get.bind(counter);

console.log(counter.get());   // ?
console.log(a());             // ?
console.log(b.get());         // ?
console.log(c());             // ?


5
undefined
9
5

// a mein binding detach ho gayi hai.
a()--> undefined kyun?
const a = counter.get;   // sirf function copy hua, counter saath nahi aaya
a();                     // plain call → default binding


Strict mode, toh this = undefined
this?.count → ?. ne error rok diya → undefined

?. na hota (this.count), toh TypeError aata.

Rule: detach hua = object ka link gaya. Detached function ko kabhi bhi original object ki value nahi milti (jab tak bind/call na karo).


counter.get() 5 deta hai, implicit binding se. a mein method detach ho gaya, toh plain call par strict mode mein this undefined hai, aur ?. ki wajah se result undefined. b.get() 9 deta hai, kyunki call b ke through hua. c bound hai, toh hamesha 5.

```
### 54. JavaScript Explicit Binding — call(), apply(), bind()

[↑ Back to top](#table-of-contents)
Explicit binding means we explicitly tell a regular function what this should be.

```js
Explicit binding: call(), apply(), bind()

Explicit binding = this ko khud, saaf-saaf batana. Implicit binding mein dot ka object this banta hai. Yahan tum seedha kehte ho: "is function ka this ye object hoga.

function intro(city) { return `${this.name} from ${city}`; }
const asha = { name: "Asha" };

intro.call(asha, "Delhi");      // turant, comma args  
intro.apply(asha, ["Delhi"]);   // turant, array args
intro.bind(asha)("Delhi");      // naya function, baad mein

// intro();//default binding
Teeno ka result: "Asha from Delhi". asha ke paas intro method hai hi nahi, phir bhi chal gaya.



1. new              ← sabse upar (bind ko bhi hara deta hai)
2. Explicit binding ← call / apply / bind
3. Implicit binding ← obj.fn()
4. Default binding  ← fn()
Isliye explicit binding, implicit ko hara deti hai:

const user = { name: "Ravi", intro };
user.intro.call(asha, "Pune");   // "Asha from Pune" ← dot ka user ignore
Detach problem ka solution
Pichle topic mein method alag karne par this kho jaata tha. Explicit binding usi ka fix hai:

const fn = user.intro;
fn.call(user, "Pune");                          // ek call ke liye
const safe = user.intro.bind(user);             // hamesha ke liye
setTimeout(() => safe("Pune"), 1000);

5 rules jo yaad rakhne hain
bind sirf ek baar lagta hai. Baad ka bind/call/apply this nahi badal sakta.
Har bind arguments jodta jaata hai, left se right.
Arrow function par teeno ka this ignore hota hai (arguments phir bhi jaate hain).
new bound function ka this bhi override kar deta hai.
bind har baar naya function banata hai (removeEventListener trap).


"Explicit binding mein call, apply ya bind se this khud set karte hain. call aur apply function turant chalate hain, call comma arguments leta hai aur apply array. bind fixed this wala naya function deta hai. Ye implicit aur default binding se upar hai, sirf new isse jeet sakta hai, aur arrow functions par iska this kaam nahi karta."
```
All three methods can explicitly control the this value of a regular function. call() invokes the function immediately and accepts arguments individually. apply() also invokes the function immediately, but accepts arguments as an array or array-like object. bind() does not invoke the function immediately; it returns a new function with this bound to the provided object, and it can also pre-fill arguments.


### 55. What happens internally when you use new with a constructor function?

[↑ Back to top](#table-of-contents)

When a constructor function is called with new, JavaScript creates a new object, links that object's internal [[Prototype]] to the constructor's prototype, binds this inside the constructor to the newly created object, and executes the constructor body. Normally the newly created object is returned. However, if the constructor explicitly returns an object, that returned object is used instead. Returning a primitive does not replace the newly created object.

```js

new andar se kya karta hai?
function User(name) {
  this.name = name;
}
User.prototype.greet = function () { return "Hi " + this.name; };

const u = new User("Asha");
4 steps
① Naya khaali object banao                   obj = {}
② Prototype link jodo                        obj.[[Prototype]] = User.prototype
③ Function chalao, this = naya object         User.call(obj, "Asha")  → obj.name = "Asha"
④ Return decide karo                         object return kiya? → wahi
                                              nahi?              → obj
Memory mein result:

u { name: "Asha" } ──[[Prototype]]──► User.prototype { greet, constructor } ──► Object.prototype ──► null



Har step ko detail mein
① Khaali object
Har new par bilkul naya object banta hai, isliye do users kabhi same object nahi hote.

② Prototype link
Yahi step u.greet() ko possible banata hai. greet u mein nahi hai, chain se User.prototype par milta hai.

Ye link isi pal banta hai. Baad mein User.prototype = {...} poora badal do, toh u ka link purane object par hi rehta hai (Car wala example).

Edge case: agar User.prototype object nahi hai (jaise User.prototype = 5), toh link Object.prototype par lagta hai.

③ this = naya object
Ye this ka sabse upar wala rule hai. bind kiya hua this bhi yahan hara jaata hai:

const Bound = User.bind({ name: "ignored" });
new Bound("Asha");   // { name: "Asha" }
Function ke andar new.target bhi milta hai, jisse pata chalta hai ki new se call hua ya nahi:

function User(name) {
  if (!new.target) return new User(name);   // new bhool gaye toh khud theek karo
  this.name = name;
}
User("Asha");   // ab bhi kaam karta hai
④ Return rules
Constructor ne kya return kiya	new kya deta hai
Kuch nahi	Naya object ✅
Primitive (return 5, return "x")	Ignore, naya object
Object / array / function	Wahi, naya object phenk diya
function A() { this.x = 1; return { y: 2 }; }
new A();   // { y: 2 }


Kin cheezon par new nahi chalta
const Arrow = () => {};
new Arrow();               // ❌ TypeError: Arrow is not a constructor

const obj = { m() {} };
new obj.m();               // ❌ TypeError (method shorthand)

Inke paas prototype property aur andar ka [[Construct]] hota hi nahi.


new chaar kaam karta hai: ek naya khaali object banata hai, uska [[Prototype]] Fn.prototype par set karta hai, this ko us object par point karke constructor chalata hai, aur agar constructor ne koi object return nahi kiya toh naya object return karta hai. Isi link ki wajah se instances prototype ke methods use kar paate hain."
```


Normally new returns the newly created object.

But there's an important exception:

If the constructor explicitly returns an object, that object becomes the result of the new expression.
```js
function User(name) {
  this.name = name;

  return {
    name: "Returned Object",
  };
}

const user = new User("Priti");

console.log(user.name); //Returned Object


Side effect: prototype ka link bhi gaya ⚠️

Return kiya gaya object ek normal object literal hai. new ne use nahi banaya, toh uska parent Object.prototype hai, User.prototype nahi:


User.prototype.greet = function () { return "Hi " + this.name; };

const user = new User("Priti");
user instanceof User;   // false ❗
user.greet();           // ❌ TypeError: user.greet is not a function
user.constructor;       // Object, User nahi
Primitive return karte toh?
function User(name) {
  this.name = name;
  return "hello";   // primitive → ignore
}
new User("Priti").name;   // "Priti"


if the constructor explicitly returns an object, that object becomes the result of new, and the object this pointed to is discarded. The returned object isn't linked to User.prototype, so instanceof User is false and prototype methods aren't available. Returned primitives are ignored.
```

# What If Constructor Returns a Primitive?
```js
function User(name) {
    this.name = name;
    return 100;// A primitive return does not replace the newly created object.
}

const user = new User("Priti");

console.log(user.name);//priti  
// Primitive return karne par wo ignore ho jaata hai, aur new normal tarah se this wala naya object hi deta hai.


Kaun-kaun se primitives ignore hote hain

number, string, boolean, undefined, null, symbol, bigint. Sab ka ek hi result: naya object.

function A() { this.x = 1; return "hello"; }
function B() { this.x = 1; return null; }      // typeof null === "object", phir bhi ignore
function C() { this.x = 1; return; }           // khaali return = undefined

new A();   // { x: 1 }
new B();   // { x: 1 }
new C();   // { x: 1 }
Kyun ignore hota hai?

new ka kaam hai object dena. Primitive object nahi hai, toh new usse kaam nahi chala sakta, aur apna bana hua this object hi deta hai. Rule simple hai:

Return value object hai (array aur function bhi) → wahi milega. Kuch bhi aur → this.


Bina new ke call karo toh?
Tab ye normal function hai, toh primitive sach mein return hota hai:

'use strict';
function D() { return 42; }
D();       // 42
new D();   // {} (D ne this par kuch nahi rakha)


Class mein ek twist ⚠️
Normal class: function jaisa hi, primitive ignore.

class P { constructor() { this.x = 1; return 5; } }
new P();   // { x: 1 }
Child class (extends): undefined ke alawa primitive return karna TypeError deta hai:

class Q extends P { constructor() { super(); return 5; } }
new Q();   // ❌ TypeError: Derived constructors may only return object or undefined


"Constructor primitive return kare toh new use ignore kar deta hai aur this wala naya object deta hai, jiska prototype link bhi sahi rehta hai. null bhi ignore hota hai. Sirf object return karne par result badalta hai. Child class mein undefined ke alawa koi primitive return karna TypeError deta hai."
```


### 56. What is Object.create()?

[↑ Back to top](#table-of-contents)
Object.create(proto) creates a new object whose internal [[Prototype]] points to the object passed as proto.

Object.create(proto) creates a new object and sets its internal [[Prototype]] to the object passed as proto. The new object doesn't copy the prototype's properties; instead, property lookup follows the prototype chain when a property isn't found directly on the object. Unlike new, Object.create() doesn't invoke a constructor. It's therefore a direct way to create objects with prototype-based inheritance

```javascript
// Ek naya khaali object banata hai, jiska parent ([[Prototype]]) tum khud chunte


const animal = {
  eat() { return this.name + " kha raha hai"; },
};

const dog = Object.create(animal);   // dog = {}, parent = animal
dog.name = "Tommy";

dog.eat();                                 // "Tommy kha raha hai"
Object.getPrototypeOf(dog) === animal;     // true
Object.hasOwn(dog, "eat");                 // false (animal se aaya)

dog { name } ──[[Prototype]]──► animal { eat } ──► Object.prototype ──► null


Ye copy nahi hai. dog khaali object hai jo animal se link hai. animal badlega toh dog ko bhi dikhega.


Object.create(proto, propertiesObject?)

proto: naye object ka parent. Object ya null hona chahiye, warna TypeError.
propertiesObject (optional): property descriptors

const user = Object.create(animal, {
  name: { value: "Asha", writable: true, enumerable: true },
  id:   { value: 1 },   // writable/enumerable/configurable default false
});
user.id = 5;   // ignore (strict mode mein TypeError), kyunki writable false



Object.create(x);   // khaali object, x se LINKED
{ ...x };           // x ki properties ki COPY, x se koi link nahi


Use 1: constructor ke bina inheritance
Sirf objects se:

const person = { greet() { return "Hi " + this.name; } };
const asha = Object.create(person);
asha.name = "Asha";
asha.greet();   // "Hi Asha"
Use 2: constructor functions mein inheritance
function Animal(name) { this.name = name; }
Animal.prototype.eat = function () { return "eating"; };

function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);   // 👈 chain jodi
Dog.prototype.constructor = Dog;

Dog.prototype = Animal.prototype kyun nahi? Tab dono same object ho jaate. Dog.prototype.bark = ... likhte hi saare Animal bhi bhaunkne lagte 😄. Object.create ek naya object deta hai jo sirf Animal.prototype se link hai.

new Animal() kyun nahi? Wo constructor chala deta, aur Dog.prototype par faltu name: undefined jaisa data aa jaata.

Use 3: Object.create(null), ekdum khaali object
const dict = Object.create(null);
dict.toString;     // undefined ← Object.prototype hai hi nahi
"toString" in dict;   // false


dict ──► null   (koi chain nahi)
Iska use lookup table / dictionary mein hota hai, jahan "toString" ya "constructor" jaise keys se takraav nahi chahiye. Aaj kal iske liye Map bhi use hota hai.

Dhyan do: dict.hasOwnProperty bhi nahi milega, toh Object.hasOwn(dict, "key") use karo.

function myCreate(proto) {
  function F() {}           // khaali constructor
  F.prototype = proto;      // uska prototype = proto
  return new F();           // new ne link proto par jod diya
}

Object.create(proto) ek naya khaali object banata hai jiska [[Prototype]] proto set hota hai, bina koi constructor chalaye. Ye copy nahi, link banata hai. Iska use constructor functions mein inheritance ke liye Child.prototype = Object.create(Parent.prototype) mein hota hai, aur Object.create(null) se aisa object banta hai jiske paas koi inherited property nahi hoti."


const userPrototype = {
  greet() {
    console.log("Hello!");
  }
};
const user = Object.create(userPrototype);
user.name = "Priti";
console.log(user.name); // Priti
user.greet(); // Hello!
```


### 57. What is the difference between this in a regular function and an arrow function?

[↑ Back to top](#table-of-contents)

A regular function has its own this, and its value is determined by how the function is invoked. For example, when called as obj.method(), this refers to obj. An arrow function does not have its own this; instead, it lexically inherits this from its surrounding scope where the arrow was created. Therefore, call(), apply(), and bind() cannot change an arrow function's this, and arrow functions cannot be used as constructors with new.

```js

Regular function: this call ke waqt decide hota hai (kisne aur kaise call kiya)
Arrow function: apna this hota hi nahi. Wo this ko bahar wale scope se leta hai, jahan wo likha gaya, bilkul ek normal variable ki tarah

Regular function ka this dynamic hai: call-site se decide hota hai, aur call/apply/bind se badal sakta hai. Arrow function ka apna this nahi hota, wo lexical scope se this leta hai, aur call/bind se bhi nahi badalta. Isliye object methods ke liye regular function, aur methods ke andar callbacks ke liye arrow function sahi hai. Arrow functions new ke saath use nahi ho sakte aur unke paas arguments bhi nahi hota.

Same object, dono functions
'use strict';
const user = {
  name: "Asha",
  regular() { return this?.name; },
  arrow: () => this?.name,
};

user.regular();   // "Asha"     ← dot ke left user
user.arrow();     // undefined  ← object scope nahi banata, toh bahar ka this

Object literal ka { } scope nahi hai, isliye arrow ko user kabhi nahi milta.


Arrow ka this “fixed” hai, lekin kab fix hota hai?
Arrow jis waqt bana, us waqt bahar wale function ka jo this tha, wahi le leta hai:

function outer() {
  return () => this?.name;
}
const f1 = outer.call({ name: "Asha" });
const f2 = outer.call({ name: "Ravi" });
f1();   // "Asha"
f2();   // "Ravi"
f1.call({ name: "X" });   // "Asha" ← badla nahi
```

### 58. What is the precedence of this binding rules in JavaScript?

[↑ Back to top](#table-of-contents)
For regular functions, the common interview priority is new binding first, then explicit binding through call, apply, or bind, then implicit binding through obj.method(), and finally default binding through a standalone function call. Arrow functions are different because they don't have their own this; they lexically inherit it from their surrounding scope, so the normal binding rules don't override it.

Then add:

bind() is special because it creates a bound function. Once a regular function's this is bound, subsequent call() or apply() calls on that bound function don't replace its bound this. However, when a constructable bound function is called with new, construction uses the newly created instance as this.
```js
new Foo()
→ new binding

foo.call(obj)
→ explicit binding

obj.foo()
→ implicit binding

foo()
→ default binding
```

### 59. Why does this get lost when a class method is passed as a callback, and how do you fix it?

[↑ Back to top](#table-of-contents)
A class method is not automatically bound to its instance. When the method is called as instance.method(), implicit binding makes this equal to the instance. But when the method is passed as a callback, such as setTimeout(instance.method, 1000), it is later invoked without the original instance as its receiver. Since class bodies run in strict mode, this becomes undefined. We can preserve the instance context by binding the method with bind(this) in the constructor or by using an arrow class field, which lexically captures this.

this in Classes
Core rule: In a normal class method, this refers to the instance when the method is called through that instance.
```js
Class methods prototype par rehte hain aur object se bound nahi hote. Method ko callback mein pass karne par sirf function ka reference jaata hai, object nahi, aur baad mein wo plain function ki tarah call hota hai. Class code strict mode mein hota hai, toh this undefined ho jaata hai. Fix ke liye arrow wrapper, bind, constructor mein bind, ya arrow class field use karte hain. Last do har instance par copy banate hain, par callbacks ke liye sabse convenient hain.



class Timer {
  constructor() { this.seconds = 0; }
  tick() { this.seconds++; console.log(this.seconds); }
}

const t = new Timer();
setTimeout(t.tick, 1000);   // ❌ TypeError: Cannot read properties of undefined (reading 'seconds')

een wajah, ek saath:

1. Method object ka hissa nahi hai. tick Timer.prototype par rakha ek normal function hai. Object aur function ke beech koi permanent link nahi hota.

2. t.tick sirf function deta hai. Bina () ke likhoge toh method padha jaata hai, call nahi hota. setTimeout ko sirf function mila, t nahi:

setTimeout(t.tick, 1000);
// asal mein aisa hai:
const fn = t.tick;          // detach ho gaya
setTimeout(fn, 1000);       // baad mein fn() → plain call


3. Class hamesha strict mode mein. Plain call par this = undefined, toh this.seconds par TypeError. Isi wajah se class mein ye galti turant crash karti hai, chupchaap window par nahi jaati.

t.tick()        → dot ke left t → this = t ✅
fn() (callback) → dot nahi      → this = undefined ❌
4 fixes
Fix 1: arrow wrapper (call ki jagah par)
setTimeout(() => t.tick(), 1000);   // ✅ andar dot ke saath call

Simple aur clear. Har jagah likhna padta hai.

Fix 2: bind (call ki jagah par)
setTimeout(t.tick.bind(t), 1000);   // ✅

⚠️ Har bind naya function banata hai, toh removeEventListener ke saath kaam nahi karega.

Fix 3: constructor mein bind (ek baar, hamesha ke liye)
class Timer {
  constructor() {
    this.seconds = 0;
    this.tick = this.tick.bind(this);   // object par bound copy rakhi
  }
  tick() { this.seconds++; }
}
setTimeout(t.tick, 1000);   // ✅ ab seedha pass kar sakte ho

React class components ka purana standard pattern.

Fix 4: arrow class field (sabse modern)
class Timer {
  seconds = 0;
  tick = () => { this.seconds++; };   // har object par, this hamesha wahi object
}
setTimeout(new Timer().tick, 1000);   // ✅

Class fields construction ke waqt chalte hain, jab this naya object hai, toh arrow wahi this pakad leta hai.


Rule of thumb: kabhi-kabhi callback banana hai toh arrow wrapper. Ek method baar-baar callback banta hai (event handlers) toh arrow class field ya constructor bind.

Removing listeners ka sahi tareeka
class Btn {
  onClick = () => console.log(this);
  mount(el)   { el.addEventListener("click", this.onClick); }
  unmount(el) { el.removeEventListener("click", this.onClick); }   // ✅ same function
}


```

# Object.create() Can Also Define Properties
Object.create() allows you to explicitly choose the object's prototype.
```js
Object.create() ka doosra argument: properties define karna
Object.create(proto, propertiesObject)

Doosra argument ek object hai jisme har key ek property hai, aur uski value us property ka descriptor (settings) hai. Ye wahi format hai jo Object.defineProperties() leta hai.

// Object.create(proto, propertiesObject)
const person = {
    greet() {
        console.log("Hello");
    }
};

const user = Object.create(person, {
     name: { value: "Asha", writable: true, enumerable: true, configurable: true },
  id:   { value: 101 },
});
console.log(user.name);
user.greet();
user.id//

Trap dekho: id ka kya hua
user.id = 999;
user.id;                  // 101 ← writable false (strict mode mein TypeError)

Object.keys(user);        // ["name"] ← id gayab, enumerable false
JSON.stringify(user);     // '{"name":"Asha"}'

delete user.id;           // false ← configurable false
user.id;                  // 101

id exist karta hai, padha bhi ja sakta hai, par chhupa, read-only aur permanent hai.


Object.create ka doosra argument property descriptors leta hai, jaise Object.defineProperties. Har property ke liye value, writable, enumerable, configurable, ya get/set de sakte ho. Jo flag nahi diya wo default false hota hai, isliye aisi property read-only, hidden aur non-deletable hoti hai, jo normal assignment se alag hai.
``` 

**Property Shadowing**
Property shadowing occurs when an object has its own property with the same name as a property inherited from its prototype.

The object's own property takes priority over the inherited property.
The parent property hasn't disappeared.

It's simply no longer reached when looking up child.name.
```js
const parent = {
    name: "Parent",
    age:20
};

const child = Object.create(parent);

console.log(child.name);

child.name = "Child";

console.log(child.name);
console.log(parent.name);

Here, child.name shadows parent.name without modifying the parent object.



What happens if we delete the shadowing property?
delete child.name;
console.log(child.name)// 

Once the own property is deleted, the inherited property becomes accessible again.


How to check for an own property?
console.log(Object.hasOwn(child, "age")); // false
console.log("age" in child);              // true
- Object.hasOwn() checks only the object's own properties.
- in checks both own and inherited properties.



"Property shadowing is a mechanism in JavaScript where an object's own property hides an inherited property with the same name. JavaScript prioritizes own properties during prototype chain lookup, while the original prototype property remains unchanged."
```

```js
const parent = {
    x: 10
};

const child = Object.create(parent);

console.log(Object.getPrototypeOf(child) === parent);

// To change a prototype after creation, there's also:
Object.setPrototypeOf(child, anotherObject);

- Object.create(parent) creates a new object whose prototype is parent.
- Object.getPrototypeOf(child) returns the actual prototype of child.
- === returns true because both refer to the same object in memory.


Property Shadowing
console.log(child.x); // 10 (inherited)

child.x = 20; // Property shadowing

console.log(child.x);  // 20 (own property)
console.log(parent.x); // 10 (unchanged)

console.log(Object.getPrototypeOf(child) === parent); // true
```


### 62. Object.create() vs {}

[↑ Back to top](#table-of-contents)
Both are used to create objects, but they differ in how the prototype is assigned.

An object literal `{}` always gets `Object.prototype` as its [[Prototype]] (so it inherits toString, hasOwnProperty, etc.). `Object.create(proto)` lets you choose the prototype yourself — `Object.create(Object.prototype)` is equivalent to `{}`, while `Object.create(null)` creates a bare object with no prototype at all (useful as a pure dictionary/map with no inherited keys).

Object.create(proto) creates a brand-new object whose internal [[Prototype]] points to proto.

It does not copy the properties of proto.

It creates a prototype relationship.

```javascript
// {} hamesha Object.prototype se linked object banata hai. Object.create(x) mein parent tum chunte ho.
1. Object Literal {}
Creates an object with Object.prototype as its default prototype.

const obj ={};
console.log(Object.getPrototypeOf(obj)===Object.prototype) // true
console.log(obj.toString())//"[object Object]

2. Object.create()
Creates an object with a specified prototype.
const parent = {
    x: 10
};

const child = Object.create(parent);

console.log(child.x); // 10
console.log(Object.getPrototypeOf(child) === parent); // true
console.log(Object.hasOwn(child, "x")); // false

3. Object.create(null)
Creates an object without any prototype.


const obj = Object.create(null);

console.log(Object.getPrototypeOf(obj)); // null
console.log(obj.toString);              // undefined
console.log(obj.hasOwnProperty);        // undefined

Are {} and Object.create(Object.prototype) equivalent?


Yes, both create empty ordinary objects with the same prototype.


const obj1 = {};
const obj2 = Object.create(Object.prototype);

console.log(
    Object.getPrototypeOf(obj1) === Object.getPrototypeOf(obj2)
); // true

console.log(obj1 === obj2); // false (different references)
"{} creates an object with Object.prototype as its default prototype, whereas Object.create() allows us to explicitly specify the prototype of a new object, including null. It is particularly useful for implementing prototypal inheritance."

 1: inheritance
const animal = { eat() { return "eating"; } };

const x = {};
x.eat;   // undefined

const y = Object.create(animal);
y.eat();   // "eating" ← animal se mila



2: built-in methods
const obj = {};
obj.toString();         // "[object Object]" ✅
"toString" in obj;      // true

const dict = Object.create(null);
dict.toString;          // undefined ❌ koi built-in nahi
"toString" in dict;     // false
Object.create(null) kab achha hai? Jab object ko dictionary/map ki tarah use karna ho aur koi key built-in naam se na takraye:

const counts = {};
counts["constructor"];   // ƒ Object() 😬 pehle se kuch mila

const safe = Object.create(null);
safe["constructor"];     // undefined ✅


3: property banana
const p1 = { id: 1 };
Object.keys(p1);   // ["id"]

const p2 = Object.create(Object.prototype, { id: { value: 1 } });
Object.keys(p2);   // [] ← enumerable default false
p2.id = 5;         // ignore, writable false



{} ke andar bhi parent set kar sakte ho:

const animal = { eat() { return "eating"; } };

const x = {};
x.eat;   // undefined

const y = Object.create(animal);
y.eat();   // "eating" ← animal se mila

const obj={__proto__:animal,name:"vipin"}
const obj={name:"vipin"}
obj.eat;
console.log(obj.eat)



"{} ek object banata hai jiska parent hamesha Object.prototype hota hai, isliye usme toString, hasOwnProperty jaise methods milte hain. Object.create(proto) se parent khud chun sakte hain, jo inheritance mein kaam aata hai, aur Object.create(null) se bina kisi prototype ka bilkul khaali object banta hai. Doosre argument se properties ke flags bhi set kar sakte hain, jinke defaults false hote hain."
```
Its prototype is:
user
 ↓
null

```javascript
const dictionary = Object.create(null);
dictionary.name = "Priti";
dictionary.age = 25;

// This object has no Object.prototype in its prototype chain.

// Therefore:
dictionary.toString  //undefined 
// because toString() normally comes from Object.prototype.
```

### 63. Object.create() vs new?

[↑ Back to top](#table-of-contents)
Object.create(proto) directly creates an object with its internal [[Prototype]] set to proto, without invoking a constructor. new Constructor() creates a new object whose prototype is Constructor.prototype, invokes the constructor with the new object as this, and returns the resulting object according to the constructor-return rules

Object.create(proto) creates a brand-new object whose internal [[Prototype]] points to proto.

It does not copy the properties of proto.

It creates a prototype relationship.


When the new operator is used with a constructor function, JavaScript creates a new object, sets its internal [[Prototype]] to the constructor's prototype object, invokes the constructor with the newly created object as this, and then returns the new object unless the constructor explicitly returns an object or function.

```javascript
dono naya object banate hain aur uska parent set karte hain. Farak ye hai ki new constructor bhi chalata hai, aur Object.create sirf link banata hai.

function User(name) {
  this.name = name;//constructor ka kam
}

User.prototype.greet = function () {
  console.log(`Hello ${this.name}`);
};
// Using new
const user1 = new User("Priti");
// Constructor execute
user1.name // "Priti"


// Using Object.create()    
const user2 = Object.create(User.prototype);
// Prototype set hua, but constructor execute nahi hua.
// Therefore:
console.log(user2.name);
// undefined
// You would have to manually initialize it:
user2.name = "Priti";
user2.greet();

//////////////////////////////////////
const parent = {
  greet() {
    console.log("Hello");
  }
};
// Object.create() lets you establish the prototype relationship directly:
const child = Object.create(parent);
Object.getPrototypeOf(child) === parent
// true
child.__proto__ === parent
// true
Object.getPrototypeOf(child)
Object.setPrototypeOf(child, parent)



Kab kya use karein?

new: jab constructor/class ho aur object ko initialize karna ho

const u = new User("Asha");

Object.create: jab constructor nahi chahiye, sirf link chahiye

Plain objects se inheritance
const animal = { eat() { return "eating"; } };
const dog = Object.create(animal);
Constructor inheritance mein (yahan new galat hai)
Dog.prototype = Object.create(Animal.prototype);   // ✅ sirf link
Dog.prototype = new Animal();                      // ❌ constructor chal gaya

new Animal() se Dog.prototype par faltu name: undefined aa jaata hai, aur agar Animal ko arguments chahiye ya koi side-effect hai (API call, counter), toh wo bhi chal jaata hai.

Bina prototype ka object: Object.create(null)


"new ek naya object banata hai, uska prototype Fn.prototype set karta hai aur constructor chalakar data initialize karta hai. Object.create(proto) sirf naya object banata hai aur prototype link karta hai, constructor nahi chalata. Isliye new = Object.create(Fn.prototype) + constructor call. Inheritance setup mein Object.create sahi hai, kyunki wahan constructor chalana nahi chahiye."
```


### 64. What happens when a property doesn't exist on an object?

[↑ Back to top](#table-of-contents)
When a property doesn't exist directly on an object, JavaScript searches for that property in the object's prototype chain. If it finds the property, it returns its value. If the property isn't found anywhere in the prototype chain and the chain reaches null, JavaScript returns undefined.
```javascript
const user = {
  name: "Priti"
};

console.log(user.age);
```

### 65. Property Lookup Process — How does property lookup work?

[↑ Back to top](#table-of-contents)

```javascript
ab tum obj.x likhte ho, JS ye algorithm chalata hai:

1. obj ki APNI properties mein x hai?      → haan: value do, STOP ✋
2. Nahi → obj.[[Prototype]] par jao
3. Wahan x hai?                            → haan: value do, STOP ✋
4. Nahi → uske [[Prototype]] par jao ...
5. [[Prototype]] = null aa gaya            → undefined


const animal = { eats: true, legs: 4 };
const dog = Object.create(animal);
dog.barks = true;
dog.legs = 3;
// dog { barks, legs: 3 } ──► animal { eats, legs: 4 } ──► Object.prototype { toString, ... } ──► null

1. Pehli match par rukta hai

Isi se property shadowing hoti hai. Neeche wali property upar wali ko chhupa deti hai.

2. Value undefined ho tab bhi "mil gayi" maani jaati hai
dog.eats = undefined;   // dog ki apni property, value undefined
dog.eats;               // undefined ← animal ka true nahi dikhega

Lookup property ke hone par rukta hai, value par nahi.

3. Prototype par mile method mein this = original object
const animal = { describe() { return this.name; } };
const dog = Object.create(animal);
dog.name = "Tommy";
dog.describe();   // "Tommy"

describe animal par mila, lekin call dog.describe() hai, toh this = dog. Getters ke saath bhi yahi hota hai.


Primitives bhi lookup karte hain
"hi".toUpperCase();
JS "hi" ko thodi der ke liye String object mein wrap karta hai, phir chain dekhta hai: String.prototype → Object.prototype → null.

null aur undefined ke paas koi chain nahi hai, isliye:

null.x;   // ❌ TypeError: Cannot read properties of null

"eats" in dog;            // true
Object.hasOwn(dog, "eats");   // false


Property padhte waqt JS pehle object ki apni properties dekhta hai. Nahi mili toh [[Prototype]] chain mein upar jaata hai, aur pehli match par ruk jaata hai. Chain null tak khatam ho gayi toh undefined milta hai. Inherited method mein bhi this original object hi rehta hai (Matlab: method kahan mila aur method kis par chala, ye do alag baatein hain. this hamesha us object ka hota hai jis par tumne call kiya, us object ka nahi jahan method store hai.). Assignment chain mein upar nahi jaata, object par hi property banata hai.


const animal = {
  name: "Generic animal",
  describe() { return "Main hoon " + this.name; },
};

const dog = Object.create(animal);
dog.name = "Tommy";

dog.describe();   // "Main hoon Tommy" ✅  ("Generic animal" nahi)  this points here


Lookup sirf function dhoondhne ka kaam karta hai. Function milne ke baad this ka rule wahi purana hai: dot ke left wala object.


Kyun zaroori hai?

Isi wajah se ek method saare objects ke liye kaam karta hai:

const cat = Object.create(animal);
cat.name = "Billi";

dog.describe();   // "Main hoon Tommy"
cat.describe();   // "Main hoon Billi"

describe ek hi hai (animal par), par har call mein this alag object hai. Agar this hamesha animal hota, toh har jagah "Generic animal" aata aur prototype ka koi fayda nahi hota.


Class mein bhi yahi hota hai:

class User { constructor(n) { this.name = n; } greet() { return this.name; } }
new User("Asha").greet();   // greet User.prototype par mila, this = Asha wala object
Ek aur interesting case
Method this par likhe, toh property original object par banti hai, prototype par nahi:

const animal = { setName(n) { this.name = n; } };
const dog = Object.create(animal);

dog.setName("Tommy");
Object.hasOwn(dog, "name");      // true  ← dog par bani
Object.hasOwn(animal, "name");   // false ← animal nahi badla


"Prototype chain sirf method dhoondhne ke liye use hoti hai. Method milne ke baad this call-site se decide hota hai, toh dog.describe() mein this = dog hota hai, chahe describe animal par store ho. Isi se ek shared method har instance ke apne data par kaam karta hai."


Rule 1: this = jis par call hua
dog.setName("Tommy");
setName dog mein nahi hai, toh lookup animal tak gaya aur wahan mila
Lekin call dog.setName(...) hai, dot ke left dog hai, toh this = dog
Rule 2: this.name = n ka matlab

Function ke andar likha hai:

this.name = n;

this = dog, toh ye line asal mein ban jaati hai:

dog.name = "Tommy";

Ab kahin animal ka naam hi nahi hai. Line seedha dog par likh rahi hai.

Rule 3: assignment chain mein upar nahi jaata

dog.name = "Tommy" chalte waqt JS sirf dog par property banata hai. Wo ye nahi sochta ki "name parent mein hai kya, wahan likh doon".


Poora flow
dog.setName("Tommy")
   │
   ├─ 1. setName dhoondho → dog ❌ → animal ✅ (method mila)
   ├─ 2. this = dog (dot ke left)
   └─ 3. this.name = "Tommy"  →  dog.name = "Tommy"  →  dog par nayi property
Pehle:  dog { }              ──► animal { setName }
Baad:   dog { name: "Tommy" } ──► animal { setName }   ← animal bilkul nahi badla
Proof: do dogs, alag naam
const d1 = Object.create(animal);
const d2 = Object.create(animal);

d1.setName("Tommy");
d2.setName("Moti");

d1.name;   // "Tommy"
d2.name;   // "Moti"

Agar naam animal par banta, toh dono ka naam same hota (aakhri wala, "Moti"). Har dog ka apna data hai, sirf method shared hai.

////////////////////////////////////////

const parent = {
  age: 25
};
const child = Object.create(parent);
child.name = "Priti";
console.log(child.age); //age is not  inside child.
```
JavaScript  follows prototype chain
```javascript
child
 ├── name: "Priti"
 │
 ↓ [[Prototype]]

parent
 ├── age: 25
 │
 ↓ [[Prototype]]

Object.prototype
 │
 ↓
null

So:
console.log(child.age);
// 25
```


### 66. Object.freeze() vs Object.seal()?

[↑ Back to top](#table-of-contents)
Object.seal() prevents adding and deleting properties, but allows modification of existing property values. Object.freeze() goes one step further and also prevents modification of existing properties. Both are shallow operations.

```javascript
Dono object ko lock karte hain, bas lock ka level alag hai.

seal = shape lock 🔒. Nayi property add nahi, delete nahi, par value badal sakte ho
freeze = poora lock 🧊. Kuch bhi nahi badal sakte


//////////////////////////////////
const user = {
  name: "Priti",
  age: 25
};
Object.seal(user);
console.log(Object.isSealed(user)); // true
user.name = "Vipin";  // ✅ Allowed
user.city = "Delhi";  // ❌ Not allowed (silently ignored; TypeError in strict mode)
delete user.age;      // ❌ Not allowed


Use: jab object ki shape fixed chahiye, par values update hoti rahein. Jaise form ka state object, jisme galti se typo wali nayi key na ban jaaye. 


// Object.freeze()
// ❌ New properties
// ❌ Delete properties
// ❌ Modify existing properties
Use: constants, config, ya aisa data jo kabhi nahi badalna chahiye.

const frozenUser = { name: "Priti", age: 25 };
Object.freeze(frozenUser);
console.log(Object.isFrozen(frozenUser)); // true
frozenUser.name = "Vipin";  // ❌ (silently ignored; TypeError in strict mode)
frozenUser.city = "Delhi";  // ❌
delete frozenUser.age;      // ❌

// Object.freeze() is shallow, not deep.
⚠️ Trap 2: dono shallow hain

Sirf pehla level lock hota hai:

const user = {
  name: "Priti",

  address: {
    city: "Bhopal"
  }
};


Object.freeze(user);



// Can  Not  change:
user.name = "Vipin";  // ❌ ignore
// but  can change 
user.address.city = "Delhi";//✅ badal gaya 😬

address ek alag object hai, wo freeze nahi hua.



Deep freeze khud likhna padta hai:

function deepFreeze(obj) {
  Object.values(obj).forEach((v) => {
    if (typeof v === "object" && v !== null) deepFreeze(v);
  });
  return Object.freeze(obj);
}

// (Circular references wale objects ke liye ye simple version kaam nahi karega.)


⚠️ Trap 3: const se confuse mat karo
	Kya lock karta hai
const	Variable (re-assign nahi)
Object.freeze	Object ki properties


const a = { x: 1 };
a.x = 2;          // ✅ const object ko freeze nahi karta

let b = Object.freeze({ x: 1 });
b = { x: 5 };     // ✅ freeze variable ko lock nahi karta

Poori safety chahiye toh dono saath: const config = Object.freeze({...}).


⚠️ Trap 4: wapas unlock nahi hota
Freeze ya seal hone ke baad koi unfreeze nahi hai. Badalna ho toh copy banao:

const copy = { ...config, timeout: 10 };   // naya, normal object
Arrays ke saath
const arr = Object.freeze([1, 2]);
arr.push(3);   // ❌ TypeError (push nayi property banata hai)
arr[0] = 9;    // ❌ ignore / TypeError
const s = Object.seal([1, 2]);
s[0] = 9;      // ✅ [9, 2]
s.push(3);     // ❌ TypeError

Object.isFrozen(config);      // true
Object.isSealed(user);        // true
Object.isExtensible(user);    // false
Object.isSealed(config);      // true ← frozen object sealed bhi hota hai


"Object.seal naye properties add karna aur delete karna rokta hai, lekin existing values badal sakte hain. Object.freeze iske saath values badalna bhi rok deta hai. Dono shallow hain, nested objects lock nahi hote. Non-strict mode mein badlav chupchaap ignore hote hain, strict mode mein TypeError aata hai. const sirf variable ko lock karta hai, object ko nahi."
```
### 67. Object.preventExtensions()?

[↑ Back to top](#table-of-contents)
Object.preventExtensions() is a static JavaScript method that prevents new properties from ever being added to an object.It stops the object from growing, but it does not protect existing properties from being deleted or modified.
Blocks additions: Any attempt to add new properties will fail (silently in non-strict mode, or throw a TypeError in strict mode).
Allows deletions: Existing properties can still be completely removed.
Allows modifications: Existing property values can still be changed.
Irreversible: Once an object is made non-extensible, it cannot be made extensible again.
```javascript
"use strict";
const user = { name: "Alice",age:26 };
// Prevent new properties
Object.preventExtensions(user);
// ❌ Throws TypeError: Cannot add property age, object is not extensible

user.city = "Delhi";  // ❌ ignore (strict mode mein TypeError)
user.age = 25; 
//  Works fine (Modifying existing properties is allowed)
user.name = "Bob"; 
//  Works fine (Deleting existing properties is allowed)
delete user.name; 




⚠️ Delete karke wapas add nahi kar sakte
'use strict';
const o = Object.preventExtensions({ a: 1 });
delete o.a;   // ✅
o.a = 5;      // ❌ TypeError: Cannot add property a, object is not extensible
Delete karne ke baad a “nayi” property ban jaati hai, aur nayi property add karna band hai.

⚠️ Prototype se aane wali properties
Object par add nahi kar sakte, lekin prototype mein jodne se object ko wo dikhegi:

const proto = {};
const o = Object.preventExtensions(Object.create(proto));
proto.hi = "hello";   // prototype par add kiya
o.hi;                 // "hello" ✅ chain se mili


Aur object ka prototype badalna bhi band ho jaata hai:

Object.setPrototypeOf(o, {});   // ❌ TypeError
Wapas nahi hota

Ek baar non-extensible hua toh hamesha ke liye. Badalna ho toh copy banao: { ...o, newProp: 1 }.

Check kaise karein
Object.isExtensible(user);   // false
Object.isSealed(user);       // false (delete abhi bhi ho sakta hai)

⚠️ Edge case: khaali object ko preventExtensions karo, toh isSealed aur isFrozen dono true aate hain, kyunki lock karne ko koi property hai hi nahi.

Kab use karein?
Jab object mein galti se typo wali nayi key na ban paaye, par purani keys badal ya hata sako:

'use strict';
const settings = Object.preventExtensions({ theme: "dark" });
settings.theem = "light";   // ❌ TypeError, typo turant pakda gaya



"Object.preventExtensions sirf naye properties add karna rokta hai. Existing properties badal bhi sakte ho aur delete bhi kar sakte ho. seal iske upar delete bhi rokta hai, aur freeze value badalna bhi. Teeno shallow hain, reversible nahi hain, aur strict mode mein violation par TypeError dete hain."
```

### 68. How do getters and setters work?

[↑ Back to top](#table-of-contents)
Getters and setters are special methods that let you control how a property is read and updated.

Getters and setters are accessor properties in JavaScript. A getter is automatically executed when a property is read, while a setter is automatically executed when a property is assigned a value. They are commonly used for computed properties, validation, transformation, and controlling access to internal data.
```javascript

// Getter aur setter aise functions hain jo property ki tarah dikhte hain. Tum obj.x padhte ho toh getter chalta hai, obj.x = 5 likhte ho toh setter chalta hai. Call karne ke liye () nahi lagta.
const user = {
  firstName: "Priti",
  lastName: "Bishnoi",

  get fullName() {  //padne read par chala
    return `${this.firstName} ${this.lastName}`;
  },

  set fullName(value) {   //likhne par chala
    const [first, last] = value.split(" ");

    this.firstName = first;
    this.lastName = last;
  }
};
console.log(user.fullName);
// We don't call it like a function:
// user.fullName(); // ❌ TypeError: user.fullName is not a function (it returns a string)
user.fullName = "Alice Doe";


full naam ki koi data property store nahi hoti. Har baar function chalta hai, isliye value hamesha fresh hoti hai.


Kyun use karte hain?
1. Computed (calculated) values

const rect = {
  w: 4, h: 5,
  get area() { return this.w * this.h; },
};
rect.area;   // 20
rect.w = 10;
rect.area;   // 50 ← apne aap update
2. Validation

const account = {
  _balance: 0,
  get balance() { return this._balance; },
  set balance(v) {
    if (v < 0) throw new Error("Balance negative nahi ho sakta");
    this._balance = v;
  },
};
account.balance = 100;   // ✅
account.balance = -5;    // ❌ Error
3. Read-only property (sirf getter)

'use strict';
const config = { get version() { return "1.0"; } };
config.version = "2.0";   // ❌ TypeError (non-strict mein ignore)
Class mein
class Temperature {
  #celsius = 0;                                   // private field
  get fahrenheit() { return this.#celsius * 9 / 5 + 32; }
  set fahrenheit(f) { this.#celsius = (f - 32) * 5 / 9; }
}

const t = new Temperature();
t.fahrenheit = 212;
t.fahrenheit;   // 212
Class ke getter/setter Temperature.prototype par rehte hain, aur sab instances share karte hain. this wahi object hota hai jis par access hua.

Object.defineProperty se
const obj = {};
Object.defineProperty(obj, "now", {
  get() { return Date.now(); },
  enumerable: true,
});
obj.now;   // har baar naya time
⚠️ Trap 1: infinite loop
const user = {
  set name(v) { this.name = v; },   // ❌ setter khud ko hi call karta rahega
};
user.name = "Asha";   // RangeError: Maximum call stack size exceeded
this.name = v dobara usi setter ko chalata hai. Fix: value ko doosre naam mein rakho, jaise this._name ya private #name.

⚠️ Trap 2: getter ke bina setter
const o = { set x(v) { this._x = v; } };
o.x = 5;
o.x;   // undefined ← padhne ke liye getter nahi hai
⚠️ Trap 3: prototype par setter shadowing rok deta hai
const base = { set name(v) { this._n = v; } };
const child = Object.create(base);
child.name = "Asha";
Object.hasOwn(child, "name");   // false ← setter chala, own property nahi bani
(Property shadowing wale topic mein ye exception dekha tha.)

⚠️ Trap 4: JSON aur spread
JSON.stringify(user);   // getter ki VALUE aati hai, function nahi
const copy = { ...user };
// copy.full ab normal string hai, getter nahi raha

// Setters are useful when you want to validate or transform data before storing it
const user = {
  _age: 0,

  set age(value) {
    if (value < 0) {
      throw new Error("Age cannot be negative");
    }

    this._age = value;
  },

  get age() {
    return this._age;
  }
};
user.age = 25;
console.log(user.age);
```

### 69. What is a Proxy?

[↑ Back to top](#table-of-contents)
A Proxy is a JavaScript object that wraps another object or function and allows us to intercept and customize operations such as property access, assignment, deletion, and function calls using traps like get, set, deleteProperty, and apply.
```javascript
const proxy = new Proxy(target, handler);
const user = {
  name: "Priti",
  age: 25,
  role: "Developer"
};

const proxyUser = new Proxy(user, {

  // 1️⃣ GET
  // Triggered when reading a property
  get(target, property) {
    console.log(`GET → Reading property: ${String(property)}`);

    return target[property];
  },

  // 2️⃣ SET
  // Triggered when adding/updating a property
  set(target, property, value) {
    console.log(
      `SET → Changing ${String(property)} from ${target[property]} to ${value}`
    );

    // Validation
    if (property === "age" && value < 0) {
      throw new Error("Age cannot be negative");
    }

    target[property] = value;

    // IMPORTANT:
    // set trap must return true if operation succeeds
    return true;
  },

  // 3️⃣ HAS
  // Triggered by: "property" in object
  has(target, property) {
    console.log(`HAS → Checking property: ${String(property)}`);

    return property in target;
  },

  // 4️⃣ DELETE
  // Triggered by: delete object.property
  deleteProperty(target, property) {
    console.log(`DELETE → Deleting property: ${String(property)}`);

    if (!(property in target)) {
      console.log("Property does not exist");
      return false;
    }

    delete target[property];

    return true;
  }
});
// get 
console.log(proxyUser.name);

                                                                                    proxyUser.       name
                                                                                            ↓
                                                                                        get()
                                                                                            ↓
                                                                                        target.name
                                                                                            ↓
                                                                                        "Priti"
proxyUser.name = "vipin";//  SET → Changing name from Priti to vipin
console.log(proxyUser.name);//GET → Reading property: name vipin

// SET
proxyUser.age = 30;

// HAS
console.log("role" in proxyUser);

// DELETE
delete proxyUser.role;

// HAS again
console.log("role" in proxyUser);



target: asli object
handler: object jisme traps hain (functions jo operations ko intercept karte hain)
Tumhara code ──► Proxy (traps) ──► target object
                    ↑
            yahan rok/badal/log kar sakte ho



 har read ko log karo
const user = { name: "Asha", age: 25 };

const p = new Proxy(user, {
  get(target, prop) {
    console.log("Padha gaya:", prop);
    return target[prop];
  },
});

p.name;   // log: "Padha gaya: name" → "Asha"
p.age;    // log: "Padha gaya: age"  → 25


Use cases

1. Validation

const person = new Proxy({}, {
  set(target, prop, value) {
    if (prop === "age" && typeof value !== "number") {
      throw new TypeError("Age number hona chahiye");
    }
    target[prop] = value;
    return true;              // ⚠️ set trap ko true return karna zaroori
  },
});
person.age = 25;     // ✅
person.age = "abc";  // ❌ TypeError

set ne false return kiya, toh strict mode mein TypeError aata hai.

2. Default value (undefined ki jagah)

const dict = new Proxy({}, {
  get: (t, prop) => (prop in t ? t[prop] : "Not found"),
});
dict.hello;   // "Not found"

3. Negative array index (Python jaisa)

const arr = new Proxy([10, 20, 30], {
  get(t, prop) {
    const i = Number(prop);
    return i < 0 ? t[t.length + i] : t[prop];
  },
});
arr[-1];   // 30

4. Private keys chhupana

const safe = new Proxy({ name: "Asha", _secret: 123 }, {
  get: (t, p) => (String(p).startsWith("_") ? undefined : t[p]),
  ownKeys: (t) => Reflect.ownKeys(t).filter((k) => !String(k).startsWith("_")),
});
safe._secret;        // undefined
Object.keys(safe);   // ["name"]

5. Reactivity: Vue 3 ka reactivity system isi par bana hai. Data padha toh track karo, data badla toh UI dobara render karo.

Reflect: Proxy ka saathi

Trap ke andar "default kaam" karne ka sahi tareeka Reflect hai:

const p = new Proxy(obj, {
  get(target, prop, receiver) {
    console.log(prop);
    return Reflect.get(target, prop, receiver);   // target[prop] se behtar
  },
});

Reflect.get receiver pass karta hai, toh getters ke andar this sahi rehta hai, aur inheritance wale cases bhi theek chalte hain. Har trap ke liye same naam ka Reflect method hai.


⚠️ Dhyan rakhne wali baatein
Proxy aur target alag objects hain. Seedha target badloge toh traps nahi chalenge:
user.name = "Ravi";   // proxy ka set trap nahi chala
p === user;           // false
Thoda slow hai normal objects se, toh hot code mein avoid karo.
Invariants: proxy JS ke kuch basic rules nahi tod sakta. Jaise frozen target ki non-writable property ke liye get trap alag value return kare toh TypeError.
Revocable proxy: access baad mein band kar sakte ho:
const { proxy, revoke } = Proxy.revocable({ a: 1 }, {});
revoke();
proxy.a;   // ❌ TypeError

"Proxy ek object ke around wrapper hai jo traps ke through uske basic operations, jaise property read, write, delete, in, keys, function call aur new, ko intercept karke customize karne deta hai. Iska use validation, default values, logging, access control aur reactivity (jaise Vue 3) mein hota hai. Getters ek specific property par kaam karte hain, jabki Proxy saari properties par, nayi properties samet. Trap ke andar default behaviour ke liye Reflect use karte hain

```

### 70. Explain Proxy and Reflect in JavaScript

[↑ Back to top](#table-of-contents)
"Proxy is a meta-programming feature that allows us to intercept fundamental operations on an object or function, such as getting or setting properties, checking properties, deleting properties, calling functions, and constructing objects. These interceptions are implemented using traps like get, set, has, apply, and construct.

Reflect is a built-in object that provides methods corresponding to many of these fundamental operations. In Proxy traps, I generally use Reflect to forward the operation to the target while preserving normal JavaScript behavior, especially around getters, prototypes, and this.

So the simple mental model is: Proxy intercepts the operation, while Reflect performs or forwards the operation."
```js
Proxy = operation ko rokna (intercept) 🛑
Reflect = operation ka normal (default) kaam karna ▶️


const p = new Proxy(user, {
  get(target, prop, receiver) {
    console.log("padha:", prop);                  // Proxy: rok kar apna kaam
    return Reflect.get(target, prop, receiver);   // Reflect: default kaam
  },
});


Reflect kya hai?

Reflect ek built-in object hai (constructor nahi, new Reflect nahi hota) jisme static methods hain. Har method JS ke kisi andar ke operation ka function version hai:


const p = new Proxy(user, {
  get(target, prop, receiver) {
    console.log("padha:", prop);                  // Proxy: rok kar apna kaam
    return Reflect.get(target, prop, receiver);   // Reflect: default kaam
  },
});
Proxy (short recap)
Ek wrapper jo object ke operations ko traps se pakadta hai:

const proxy = new Proxy(target, {
  get() {}, set() {}, has() {}, deleteProperty() {}, ...
});
Detail upar wale answer mein hai. Ab Reflect par focus karte hain.

Reflect kya hai?
Reflect ek built-in object hai (constructor nahi, new Reflect nahi hota) jisme static methods hain. Har method JS ke kisi andar ke operation ka function version hai:

Normal code	Reflect version
obj.x	Reflect.get(obj, "x")
obj.x = 1	Reflect.set(obj, "x", 1)
"x" in obj	Reflect.has(obj, "x")
delete obj.x	Reflect.deleteProperty(obj, "x")
Object.keys (+ symbols, non-enumerable)	Reflect.ownKeys(obj)
fn.apply(thisArg, args)	Reflect.apply(fn, thisArg, args)
new Fn(...args)	Reflect.construct(Fn, args)
Object.getPrototypeOf(obj)	Reflect.getPrototypeOf(obj)
Object.defineProperty(...)	Reflect.defineProperty(...)
Har Proxy trap ka exactly same naam aur same arguments wala Reflect method hai. Isliye ye perfect jodi hai.

Reflect kyun? target[prop] kaafi nahi?
Reason 1: receiver (sabse important)
Getter ke andar this sahi rakhne ke liye:

const user = {
  _name: "Asha",
  get name() { return this._name; },
};

const p = new Proxy(user, {
  get(target, prop, receiver) {
    if (prop === "_name") return "🔒 hidden";
    return target[prop];    // ❌ getter mein this = target
  },
});
p.name;   // "Asha" ← getter ne target._name padha, proxy ko bypass karke
// Reflect ke saath
get(target, prop, receiver) {
  if (prop === "_name") return "🔒 hidden";
  return Reflect.get(target, prop, receiver);   // ✅ getter mein this = proxy
}
p.name;   // "🔒 hidden" ← getter ka this._name bhi proxy se guzra
receiver = jis object par access hua (yahan proxy). Reflect.get getter ko isi this ke saath chalata hai. Inheritance mein bhi yahi bachaata hai, jab proxy kisi object ka prototype ho.

Reason 2: error ki jagah true/false
const frozen = Object.freeze({ a: 1 });

Object.defineProperty(frozen, "a", { value: 2 });   // ❌ TypeError throw
Reflect.defineProperty(frozen, "a", { value: 2 });  // false, error nahi

Reflect.set(frozen, "a", 5);   // false
set trap ko boolean return karna hota hai, aur Reflect.set wahi deta hai:

set(target, prop, value, receiver) {
  console.log("set:", prop);
  return Reflect.set(target, prop, value, receiver);   // ✅ sahi boolean
}
Reason 3: operators ko function ki tarah
in, delete, new operators hain, unhe variable mein ya map mein pass nahi kar sakte. Reflect se kar sakte ho:

["a", "z"].map((k) => Reflect.has(obj, k));   // [true, false]
Reflect.construct(Date, [2024, 0, 1]);         // new Date(2024, 0, 1)
Reason 4: Reflect.ownKeys sab keys deta hai
const s = Symbol("id");
const o = { a: 1, [s]: 2 };
Object.defineProperty(o, "hidden", { value: 3 });

Object.keys(o);       // ["a"]
Reflect.ownKeys(o);   // ["a", "hidden", Symbol(id)]
Poora example: logging + validation
function createSafe(obj) {
  return new Proxy(obj, {
    get(t, prop, r) {
      console.log(`GET ${String(prop)}`);
      return Reflect.get(t, prop, r);
    },
    set(t, prop, value, r) {
      if (prop === "age" && value < 0) {
        console.log("Galat age");
        return false;                       // strict mode mein TypeError
      }
      console.log(`SET ${String(prop)} = ${value}`);
      return Reflect.set(t, prop, value, r);
    },
    deleteProperty(t, prop) {
      if (prop === "id") return false;      // id delete nahi hoga
      return Reflect.deleteProperty(t, prop);
    },
  });
}

const u = createSafe({ id: 1, age: 20 });
u.age = 21;     // SET age = 21
u.age;          // GET age → 21
delete u.id;    // false (strict mode mein TypeError)

```

### 71. What does instanceof actually do?

[↑ Back to top](#table-of-contents)
obj instanceof Constructor checks whether Constructor.prototype is found anywhere in obj's prototype chain.

```js
obj instanceof Fn

"obj ko Fn ne banaya?" nahi poochta. Ye poochta hai:

"Kya Fn.prototype obj ki prototype chain mein kahin bhi hai?"


function Person(name) {
    this.name = name;
}

const person = new Person("Priti");//JavaScript creates an object whose prototype points to:  Person.prototype

console.log(person instanceof Person); // true  it means "Is Person.prototype somewhere in person's prototype chain?"
console.log(person instanceof Object); // true    because Object.prototype is also in the chain.

// const person = new Person("Priti");//JavaScript creates an object whose prototype points to:

// Person.prototype


// Manually Creating the Prototype Relationship

const person2 = Object.create(Person.prototype);

console.log(person2 instanceof Person);        // true  (constructor never ran, but the prototype link exists)
console.log(person2.constructor === Person);   // true  (constructor is inherited from Person.prototype)


function Animal() {}

function Dog() {}

Dog.prototype = Object.create(Animal.prototype);

const dog = new Dog();

console.log(dog instanceof Dog);    // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Object); // true

Algorithm
1. proto = Object.getPrototypeOf(obj)
2. proto === Fn.prototype?  → true
3. Nahi → proto = Object.getPrototypeOf(proto), upar jao
4. proto === null?          → false
Example
class Animal {}
class Dog extends Animal {}
const d = new Dog();
d ──► Dog.prototype ──► Animal.prototype ──► Object.prototype ──► null
d instanceof Dog;      // true  (1st step par mila)
d instanceof Animal;   // true  (2nd step)
d instanceof Object;   // true  (3rd step)
d instanceof Array;    // false (null tak nahi mila)


ye constructor nahi, chain dekhta hai
1. new ke bina bhi true

function User() {}
const fake = Object.create(User.prototype);   // User kabhi chala hi nahi
fake instanceof User;   // true 😲
2. Prototype badal do, result badal jaata hai

function Car() {}
const c = new Car();
c instanceof Car;           // true
Car.prototype = {};         // naya object
c instanceof Car;           // false 😲 c ab


"obj instanceof Fn check karta hai ki Fn.prototype obj ki prototype chain mein kahin hai ya nahi. Ye ye nahi dekhta ki object ko Fn ne banaya tha, isliye Object.create(Fn.prototype) bhi true deta hai, aur Fn.prototype replace karne par purane objects ke liye false aa sakta hai. Primitives par ye false deta hai, aur alag iframes mein fail ho sakta hai, isliye arrays ke liye Array.isArray behtar hai



function A() {}
function B() {}
B.prototype = Object.create(A.prototype);

const b = new B();
const x = Object.create(B.prototype);

console.log(b instanceof A);      // ?
console.log(x instanceof B);      // ?
console.log(A.prototype.isPrototypeOf(x));   // ?
console.log(b instanceof Function);   // ?



function A() {}
// A is a function. JS automatically creates A.prototype = { constructor: A }
// A.prototype ──► Object.prototype ──► null

function B() {}
// B is a function. JS automatically creates B.prototype = { constructor: B }

B.prototype = Object.create(A.prototype);
// Replace B.prototype with a NEW empty object whose parent is A.prototype
// B.prototype ──► A.prototype ──► Object.prototype ──► null
// (Side effect: the new object has no own `constructor`, so B.prototype.constructor is now A, via the chain)

const b = new B();
// new does 4 steps:
// ① obj = {}
// ② obj's parent = B.prototype (the object from the line above)
// ③ run B with this = obj (B is empty, so nothing is added)
// ④ B returned nothing, so b = obj
// b ──► B.prototype ──► A.prototype ──► Object.prototype ──► null

const x = Object.create(B.prototype);
// New empty object, parent = B.prototype. B is NOT run.
// x ──► B.prototype ──► A.prototype ──► Object.prototype ──► null
// Same chain as b

console.log(b instanceof A);
// Question: is A.prototype in b's chain?
// Step 1: b's parent = B.prototype       → equal to A.prototype? no
// Step 2: B.prototype's parent = A.prototype → equal? YES
// → true

console.log(x instanceof B);
// Question: is B.prototype in x's chain?
// Step 1: x's parent = B.prototype → equal? YES
// (It doesn't matter that B never ran: instanceof only checks the chain)
// → true

console.log(A.prototype.isPrototypeOf(x));
// Question: is A.prototype anywhere in x's chain?
// Step 1: x's parent = B.prototype           → A.prototype? no
// Step 2: B.prototype's parent = A.prototype → YES
// (Same check as `x instanceof A`, just written the other way)
// → true

console.log(b instanceof Function);
// Question: is Function.prototype in b's chain?
// Step 1: B.prototype      → no
// Step 2: A.prototype      → no
// Step 3: Object.prototype → no
// Step 4: null             → chain ended, never found
// (b is a plain object. B the constructor is a function, but b isn't)
// → false
```


### 72. How does instanceof work in JavaScript?

[↑ Back to top](#table-of-contents)
instanceof checks whether the prototype property of a constructor exists anywhere in the prototype chain of an object. For obj instanceof Constructor, JavaScript starts from the object's internal [[Prototype]] and walks upward until it finds Constructor.prototype or reaches null. If it finds it, the result is true; otherwise it's false. It's therefore a prototype-chain check rather than simply a check of which constructor created the object. Its behavior can also be customized using Symbol.hasInstance

```js
"obj instanceof Fn walks up obj's prototype chain and returns true if it finds Fn.prototype anywhere in it, or false once it reaches null. It doesn't check whether Fn actually created the object, only whether Fn.prototype is in the chain."

function myInstanceOf(obj, Fn) {
  if (obj === null || (typeof obj !== "object" && typeof obj !== "function")) return false;
  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    if (proto === Fn.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}

class Animal {}
class Dog extends Animal {}
const d = new Dog();
// d ──► Dog.prototype ──► Animal.prototype ──► Object.prototype ──► null


Case 1: myInstanceOf(d, Animal) → true
// obj = d, Fn = Animal, target = Animal.prototype

// Guard: d is an object, not null → continue

// proto = Object.getPrototypeOf(d) = Dog.prototype

// Loop 1: proto = Dog.prototype
//   Dog.prototype === Animal.prototype? ❌
//   proto = Object.getPrototypeOf(Dog.prototype) = Animal.prototype

// Loop 2: proto = Animal.prototype
//   Animal.prototype === Animal.prototype? ✅
//   return true



Case 2: myInstanceOf(d, Array) → false
// obj = d, Fn = Array, target = Array.prototype

// Guard: d is an object → continue
// proto = Dog.prototype

// Loop 1: Dog.prototype    === Array.prototype? ❌ → proto = Animal.prototype
// Loop 2: Animal.prototype === Array.prototype? ❌ → proto = Object.prototype
// Loop 3: Object.prototype === Array.prototype? ❌ → proto = null

// while (null !== null) → false, so the loop stops
// return false


Case 3: myInstanceOf(5, Number) → false
// obj = 5, Fn = Number

// Guard: typeof 5 === "number"
//   not "object", not "function" → return false right away
// The loop never runs

```

### 73. What is the difference between instanceof and typeof in JavaScript?

[↑ Back to top](#table-of-contents)
: typeof tells you what kind of value something is. instanceof tells you whether an object is linked to a constructor's prototype.
```js
typeof: all the possible results
typeof 42;            // "number"
typeof "hi";          // "string"
typeof true;          // "boolean"
typeof undefined;     // "undefined"
typeof 10n;           // "bigint"
typeof Symbol();      // "symbol"
typeof function(){};  // "function"
typeof class {};      // "function"
typeof {};            // "object"
typeof [];            // "object"  ⚠️
typeof null;          // "object"  ⚠️ a famous bug from 1995
typeof new Date();    // "object"

Only 8 answers are possible. Every non-function object is just "object", so typeof can't tell an array from a date from a plain object.


instanceof: specific object types
class Dog {}
const d = new Dog();

d instanceof Dog;          // true
[] instanceof Array;       // true
new Date() instanceof Date;   // true
d instanceof Object;       // true (via the chain)
But it can’t handle primitives:

5 instanceof Number;       // false
"hi" instanceof String;    // false
null instanceof Object;    // false


Two traps
1. typeof null === "object". Always check null separately.

2. typeof doesn’t throw for undeclared variables, but it does in the TDZ:

typeof notDeclared;   // "undefined" (safe)
typeof y;             // ❌ ReferenceError: Cannot access 'y' before initialization
let y = 1;


"typeof returns a string describing a value's basic type, and it's best for primitives and functions, though it reports null and arrays as "object". instanceof returns a boolean by checking whether a constructor's prototype is in an object's prototype chain, so it's best for classes and custom objects, and it always returns false for primitives. For arrays, use Array.isArray."


console.log(typeof typeof 5);              // ?  typeof always returns a string, so typeof typeof anything is always "string".

console.log(typeof [] === typeof null);    // ?
console.log([] instanceof Object);         // ?
console.log(typeof Dog);                   // ? (class Dog {})

typeof 5        → "number"     ← this is a string!
typeof "number" → "string"
typeof always returns a string, so typeof typeof anything is always "string".


Line 2: typeof [] === typeof null → true
typeof []   → "object"
typeof null → "object"   ⚠️ the famous bug
"object" === "object" → true

Both traps from the table are in this one line: arrays and null both report "object".


Line 3: [] instanceof Object → true ✅
[] ──► Array.prototype ──► Object.prototype ✅
Line 4: typeof Dog → "function"

A class is a constructor function underneath:

class Dog {}
typeof Dog;         // "function"
typeof new Dog();   // "object"  ← the instance is an object

"undefined" would only appear if Dog were never declared. Remember the earlier lesson: typeof Dog before class Dog {} throws a ReferenceError (TDZ). After it, Dog exists and is a function.

3 rules to remember
typeof always returns a string. Nest it and you get "string".
[] and null both give "object". Use Array.isArray and === null.
A class is a function. Its instances are objects.

```


### 74. hasOwnProperty() vs in
hasOwnProperty checks only the object itself. in checks the object and its whole prototype chain.

"hasOwnProperty returns true only for properties on the object itself, while the in operator also checks the prototype chain. Both check existence rather than value, so they work when a property is set to undefined, and both ignore enumerability. Since hasOwnProperty can be missing or overridden, modern code uses Object.hasOwn."
```js
hasOwnProperty checks only the object itself. in checks the object and its whole prototype chain.

"hasOwnProperty returns true only for properties on the object itself, while the in operator also checks the prototype chain. Both check existence rather than value, so they work when a property is set to undefined, and both ignore enumerability. Since hasOwnProperty can be missing or overridden, modern code uses Object.hasOwn."

const animal = { eats: true };
const dog = Object.create(animal);  //animal is parent of dog obj
dog.barks = true;

dog { barks } ──► animal { eats } ──► Object.prototype { toString, ... } ──► null


Both check existence, not the value
const o = { a: undefined };

o.a;                    // undefined
o.b;                    // undefined ← can't tell these apart by value!

"a" in o;               // true  ← a exists
"b" in o;               // false
o.hasOwnProperty("a");  // true
This is the main reason to use either one instead of o.a !== undefined.

Neither one cares about enumerable
const o = {};
Object.defineProperty(o, "hidden", { value: 1 });   // non-enumerable

Object.keys(o);              // []      ← hides it
o.hasOwnProperty("hidden");  // true    ← still found
"hidden" in o;               // true


Both work with Symbol keys too.

Arrays
const arr = [10, 20];
0 in arr;                   // true (index 0 exists)
5 in arr;                   // false
"length" in arr;            // true
"map" in arr;               // true  (Array.prototype)
arr.hasOwnProperty("map");  // false

⚠️ in checks keys (indexes), not values: 10 in arr is false.

⚠️ hasOwnProperty can break, so use Object.hasOwn


hasOwnProperty tumhare object ka apna method nahi hai. Wo Object.prototype par rakha hai, aur har object use chain se udhaar leta hai.
Agar object ka parent Object.prototype hai hi nahi, toh hasOwnProperty milega hi nahi:

const dict = Object.create(null);   // koi parent nahi
dict.a = 1;
dict { a } ──► null     ← Object.prototype nahi, toh hasOwnProperty bhi nahi
dict.hasOwnProperty("a");   // ❌ TypeError: dict.hasOwnProperty is not a function

dict.hasOwnProperty padhne par undefined mila, aur undefined() call karne par TypeError.

hasOwnProperty is itself inherited from Object.prototype, which causes two problems:


1. Objects with no prototype don’t have it

const dict = Object.create(null);
dict.a = 1;
dict.hasOwnProperty("a");   // ❌ TypeError: not a function
2. It can be overwritten

const o = { hasOwnProperty: () => false, a: 1 };
o.hasOwnProperty("a");      // false 😬 wrong
The fix is Object.hasOwn (ES2022):

Object.hasOwn(dict, "a");   // true ✅
Object.hasOwn(o, "a");      // true ✅
In older code you’ll see Object.prototype.hasOwnProperty.call(o, "a"), which does the same thing.

in vs for...in
for...in also walks the chain, but it only lists enumerable keys. So it’s common to filter with hasOwn:

for (const k in dog) {
  if (Object.hasOwn(dog, k)) console.log(k);   // only "barks"
}


Problem 2: object ki apni property usse chhupa de (shadowing)
Agar object mein khud hasOwnProperty naam ki property ho, toh lookup wahin ruk jaata hai. Asli method tak pahunchta hi nahi:

const o = {
  a: 1,
  hasOwnProperty: () => false,   // ⚠️ apni property
};
o.hasOwnProperty("a");   // false 😬 galat jawab!
o { a, hasOwnProperty: fake } ← yahan mil gaya, STOP
   └──► Object.prototype { hasOwnProperty: asli }   (chhup gaya)
Ye bahar se aane wale data mein ho sakta hai, jaise API ka JSON jisme "hasOwnProperty" naam ki key ho.

Solution: Object.hasOwn(obj, key)
Ye method object se nahi, seedha Object se aata hai. Toh object ke andar kya hai, isse koi fark nahi padta:

Object.hasOwn(dict, "a");   // true ✅ (Problem 1 solve)
Object.hasOwn(o, "a");      // true ✅ (Problem 2 solve)
```

### 75. Where does this property come from — the object itself, or its prototype chain

[↑ Back to top](#table-of-contents)

hasOwnProperty() checks only own properties, while in checks both own and inherited properties.

hasOwnProperty() checks whether a property exists directly on the object itself, whereas the in operator checks whether the property exists either directly on the object or anywhere in its prototype chain.

For example, if an object inherits name from its prototype, name in obj returns true, but obj.hasOwnProperty("name") returns false.

In modern JavaScript, I prefer Object.hasOwn(obj, "name") because it safely checks own properties without relying on the object's hasOwnProperty method.

Use Object.hasOwn(obj, key) to check whether a property is the object's own. If that's false but key in obj is true, it's inherited. To find exactly which prototype owns it, walk up with Object.getPrototypeOf and check Object.hasOwn at each level until you reach null."
```js

Use Object.hasOwn(obj, key) to check whether a property is the object's own. If that's false but key in obj is true, it's inherited. To find exactly which prototype owns it, walk up with Object.getPrototypeOf and check Object.hasOwn at each level until you reach null."

const parent = {
    role: "admin"
};

const user = Object.create(parent);

user.name = "Priti";

user.hasOwnProperty("name"); // true
user.hasOwnProperty("role"); // false



"name" in user; // true      in does not checks the value 
"role" in user; // true

// ************************************************
hasOwnProperty
      ↓ comes from 👇
ONLY object itself

     in
      ↓
object itself
      ↓
prototype
      ↓
prototype's prototype
      ↓
...
      ↓
    null

// hasOwnProperty() checks only own properties, while in checks both own and inherited properties.

// *****************************************
Object.hasOwn(obj, "property");   //It was introduced in ES2022.

const user = {
    name: "Priti"
};

console.log(Object.hasOwn(user, "name"));
// true

console.log(Object.hasOwn(user, "toString"));
// false



// ***************************************************************
const obj = {
    name: "Priti",
    hasOwnProperty: function () {
        return false;
    }
};

console.log(obj.hasOwnProperty("name"));//false 

// Because obj itself contains:👇

hasOwnProperty: function () {
    return false;
}

// So this:👇
obj.hasOwnProperty("name");
// doesn't call the original Object.prototype.hasOwnProperty.

// It calls the object's own function:

obj
│
├── name
│
└── hasOwnProperty()  ← this shadows Object.prototype method


// How to safely check it

// Use:
console.log(Object.hasOwn(obj, "name")); // this works 
// true


// **********************
const obj = Object.create(null);

obj.name = "Priti";

console.log(obj.hasOwnProperty("name"));//TypeError: obj.hasOwnProperty is not a function

// BECAUSE:  Object.create(null)   ← creates an object with no prototype.   Therefore it doesn't inherit:  hasOwnProperty  from Object.prototype

// Object.create(null)
//    ↓
// null


// in does not checks the values   Even though: obj.name==undefined   
const obj={
  name:undefined,
}
const name= "name" in obj;
console.log(name)// true    because The Property exists

// So don't do this:👇
if (obj.name !== undefined) {
    // property exists
}


// ****Constructor Function *********
function User(name) {
    this.name = name;
}

User.prototype.sayHello = function () {
    console.log(`Hello ${this.name}`);
};

const user = new User("Priti");
Object.hasOwn(user, "name");
// true

Object.hasOwn(user, "sayHello");
// false

"sayHello" in user;
// true
// This explains why prototype methods can be shared by all instances.

// for in loop 
const parent = {
    role: "admin"
};

const child = Object.create(parent);

child.name = "Priti";

for (const key in child) {
    console.log(key);  // Because for...in can enumerate enumerable inherited properties too.
}// name role


// BUT  Object.keys(child);  returns only own enumerable properties:
Object.keys(child);  //["name"]



Which object in the chain exactly?

in only tells you "somewhere above". To find the exact owner, walk the chain yourself:

function findOwner(obj, key) {
  let current = obj;
  while (current !== null) {
    if (Object.hasOwn(current, key)) return current;
    current = Object.getPrototypeOf(current);
  }
  return null;   // not found anywhere
}

findOwner(d, "name") === d;                   // true  (own)
findOwner(d, "bark") === Dog.prototype;       // true
findOwner(d, "eat") === Animal.prototype;     // true
findOwner(d, "toString") === Object.prototype; // true
findOwner(d, "fly");                          // null

This is the same loop the engine uses for every property lookup, except it returns where the property was found instead of its value.
```


### 76. What is prototype pollution, and why is it dangerous?

[↑ Back to top](#table-of-contents)
Prototype pollution means changing Object.prototype.

Prototype Pollution is a JavaScript security vulnerability where an attacker is able to modify a shared prototype, commonly Object.prototype. Since normal JavaScript objects inherit from Object.prototype, polluted properties can become visible on many unrelated objects.

For example, if Object.prototype.isAdmin = true, then an object like {} can access user.isAdmin even though isAdmin was never defined directly on user.

This can lead to security issues when application logic trusts inherited properties, such as checking if (user.isAdmin).

Prototype pollution commonly occurs through unsafe handling of user-controlled keys such as __proto__, constructor, and prototype, especially in recursive merge or object-path utilities.

To prevent it, we should validate keys, avoid modifying built-in prototypes, safely handle untrusted object paths, and use objects created with Object.create(null) when we need a dictionary that doesn't inherit from Object.prototype

1. What exactly is Prototype Pollution?
First remember the prototype chain:

user
  ↓
Object.prototype
  ↓
null

Suppose:
```js
const user = {
    name: "Priti"
};
```
user
 │
 ├── own properties
 │      name: "Priti"
 │
 ↓
Object.prototype
 │
 ├── toString
 ├── hasOwnProperty
 └── ...
 │
 ↓
null

Now imagine someone does:
```js
Object.prototype.admin = true;

// THEN
const user = {};

console.log(user.admin);  //true

// But we never actually put admin inside user.
user.admin
    ↓
Does user have "admin"?
    ↓
NO
    ↓
Check user.__proto__
    ↓
Object.prototype
    ↓
Does Object.prototype have "admin"?
    ↓
YES
    ↓
true

// So prototype pollution is essentially poisoning the prototype chain.
```
2. Why is it dangerous?
Imagine an application contains:
```js
function isAdmin(user){
return user.admin==true
}

const user = {
    name: "Priti"
};

console.log(isAdmin(user));//false

// BUT
Object.prototype.admin = true;
console.log(isAdmin(user));//true

// The application may accidentally believe that every user is an admin.

// That's why prototype pollution is a security issue.

console.log(Object.hasOwn(user, "admin"));//false   
console.log("admin" in user);//true   Because in checks the prototype chain too.



const obj = {};

obj.__proto__.admin = true;

const user1 = {};
const user2 = {};

console.log(user1.admin); // true
console.log(user2.admin); // true
// obj.__proto__   points to:  Object.prototype




const payload = JSON.parse(
    '{"__proto__": {"isAdmin": true}}'
);

console.log(payload.isAdmin); //undefined

// Because JSON.parse() creates an own property literally named __proto__. It does not automatically invoke the legacy __proto__ setter just because the JSON contains that key.

```


Fix this using :
1. Never directly modify Object.prototype Avoid 
Object.prototype.admin = true;
obj.__proto__.admin = true;
Because if obj.__proto__ is Object.prototype, you're modifying the shared prototype.

2. Use Object.create(null) for dictionaries instead of const data = {};
```js
const data = Object.create(null);

data.name = "Priti";
data.age = 25;

console.log(data.name);
```

3. Freeze prototypes when appropriate

I prevent prototype pollution by never modifying Object.prototype, validating or allowlisting keys from untrusted input, blocking dangerous keys such as __proto__, constructor, and prototype, avoiding unsafe recursive merge operations, and using Object.create(null) or Map for dictionary-like data. I also use Object.hasOwn() when I need to distinguish own properties from inherited properties.


```js
Prototype pollution happens when untrusted input changes a shared prototype, usually Object.prototype. Since almost every object inherits from it, one bad write affects every object in the app.

Object.prototype.isAdmin = true;   // one change...

const user = {};
user.isAdmin;   // true 😱 ...and every object now "has" it

Nobody writes this line on purpose. It sneaks in through code that copies user data into objects.

How it happens: an unsafe deep merge
function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === "object" && source[key] !== null) {
      if (!target[key]) target[key] = {};
      merge(target[key], source[key]);   // recurses into nested keys
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

Now some JSON arrives from a request body:

const payload = JSON.parse('{"__proto__": {"isAdmin": true}}');
merge({}, payload);

({}).isAdmin;   // true 😱

Why it works:

JSON.parse creates a real own key named "__proto__", so the loop sees it.
target["__proto__"] doesn't read a normal property. It goes through the __proto__ accessor and returns Object.prototype.
The merge then writes isAdmin into Object.prototype itself.
target["__proto__"]  →  Object.prototype
Object.prototype.isAdmin = true   →   every object inherits it

constructor.prototype as a key path reaches the same object, so blocking only __proto__ isn't enough.

Why it's dangerous

The pollution itself only adds a property. The damage comes from other code that later reads a property it expects to be missing (a "gadget"):


How to prevent it

1. Block the dangerous keys when merging, cloning or setting paths:

const BLOCKED = new Set(["__proto__", "constructor", "prototype"]);
for (const key of Object.keys(source)) {
  if (BLOCKED.has(key)) continue;
  // ...
}

2. Use objects with no prototype for key-value data, or a Map:

const store = Object.create(null);   // no Object.prototype to reach
const map = new Map();               // keys are never properties

3. Check own properties, so inherited junk is ignored:

if (Object.hasOwn(user, "isAdmin") && user.isAdmin) { ... }

4. Validate input with a schema, so only expected keys get through.

5. Lock the prototype in apps where nothing should change it:

Object.freeze(Object.prototype);

In Node you can also run with --disable-proto=delete to remove the __proto__ accessor.

6. Keep dependencies updated and run npm audit, since many reports are in merge/clone utilities.

Interview one-liner

"Prototype pollution is when attacker-controlled input modifies a shared prototype like Object.prototype, usually through keys like __proto__ or constructor.prototype in an unsafe deep merge or path setter. Because nearly every object inherits from it, the injected property shows up everywhere, which can lead to auth bypass, crashes, XSS, or even remote code execution through gadget code. You prevent it by blocking those keys, using Object.create(null) or Map for untrusted data, checking Object.hasOwn, validating input, and keeping libraries patched."
```
## Equality & Type Coercion

```js
"Type coercion mein JS values ko automatically number, string ya boolean mein badalta hai. === type aur value dono compare karta hai bina conversion ke, jabki == alag types ko pehle convert karta hai: string aur boolean number bante hain, objects primitive bante hain, aur null sirf undefined ke barabar hota hai. + mein koi string ho toh concatenation hota hai. NaN khud ke barabar nahi hota, isliye Number.isNaN use karte hain, aur objects reference se compare hote hain."

1. Type coercion kya hai?

Jab JS ek type ki value ko apne aap doosre type mein badal deta hai, taaki operation chal sake.

"5" * 2;    // 10    ← "5" number ban gaya
"5" + 2;    // "52"  ← 2 string ban gaya
if ("hi")   // "hi" boolean true ban gaya
	Kaun karta hai	Example
Implicit coercion	JS khud	"5" * 2
Explicit conversion	Tum khud	Number("5"), String(5), Boolean(x)

JS sirf 3 types mein convert karta hai: number, string, boolean.

2. Teen conversion rules
ToBoolean: sirf 8 falsy values
false, 0, -0, 0n, "", null, undefined, NaN

Baaki sab truthy hai, inme ye bhi shaamil hain:

Boolean("0");      // true  ← khaali string nahi hai
Boolean("false");  // true
Boolean([]);       // true  ← khaali array bhi
Boolean({});       // true
ToNumber
Value	Number
"", "  "	0
"42"	42
"42px"	NaN
true / false	1 / 0
null	0
undefined	NaN
[]	0 ([] → "" → 0)
[5]	5
[1, 2]	NaN
{}	NaN
ToString
String(null);        // "null"
String([1, 2]);      // "1,2"
String([]);          // ""
String({});          // "[object Object]"

Objects pehle primitive bante hain (valueOf(), phir toString()), uske baad number ya string. Isi wajah se [] → "".

3. + operator ka special rule
Koi bhi side string hai?  → dono string, jodo
Nahi                      → dono number, add karo
"5" + 2;        // "52"
5 + 2 + "1";    // "71"  ← left se: 7, phir "7" + "1"
"1" + 5 + 2;    // "152"
[] + [];        // ""    ← dono "" ban gaye
[] + {};        // "[object Object]"
true + 1;       // 2

Baaki maths operators (-, *, /, %) hamesha number banate hain:

"5" - 2;   // 3
"5" * "2"; // 10
"a" - 1;   // NaN
4. === vs ==
=== strict equality

Type alag → seedha false. Koi conversion nahi.

5 === "5";        // false
null === undefined;   // false
== loose equality

Type alag ho toh pehle convert karta hai, phir compare. Rules (short mein):

1. Same type?             → === jaisa compare
2. null == undefined      → true (aur kisi se bhi nahi!)
3. number vs string       → string ko number banao
4. boolean                → boolean ko number banao (true→1, false→0)
5. object vs primitive    → object ko primitive banao
5 == "5";            // true   (rule 3)
0 == "";             // true   ("" → 0)
true == "1";         // true   (true → 1, "1" → 1)
null == undefined;   // true   (rule 2)
null == 0;           // false  ❗ (null sirf undefined ke barabar)
[] == "";            // true   ([] → "")
[1] == 1;            // true
Famous trap: [] == ![] → true 😵
![]          → [] truthy hai → false
[] == false  → false ko number: 0
[] == 0      → [] ko primitive: ""
"" == 0      → "" ko number: 0
0 == 0       → true
true se compare mat karo
"2" == true;   // false ❗ (true → 1, "2" → 2)
if ("2")       // truthy ✅
5. Special values
NaN kisi ke barabar nahi, khud ke bhi nahi
NaN === NaN;          // false
Number.isNaN(NaN);    // true ✅
isNaN("abc");         // true ⚠️ pehle convert karta hai
Number.isNaN("abc");  // false
Object.is: === jaisa, 2 fark ke saath
Object.is(NaN, NaN);  // true   (=== mein false)
Object.is(0, -0);     // false  (=== mein true)
Objects reference se compare hote hain
{} === {};     // false (do alag objects)
[] == [];      // false
const a = {};
a === a;       // true (same address)

Content same ho tab bhi false. Sirf same object hi barabar hai.

6. Comparison < > mein bhi coercion
"10" < "9";    // true ❗ dono string, toh letter by letter ("1" < "9")
"10" < 9;      // false (number mein: 10 < 9)
null >= 0;     // true  ❗ (null → 0)
null == 0;     // false ❗ (== ka special rule)
Kab kya use karein?
Hamesha === use karo
Ek exception: x == null ek saath null aur undefined dono check karta hai, kuch teams ye allow karti hain
NaN check: Number.isNaN
Explicit conversion: Number(), String(), Boolean(), taaki code clear rahe



Implicit conversion ya coercion tab hota hai jab JS operation ke liye khud type badalta hai, jaise '5' * 2 mein string ko number banana, ya if mein value ko boolean banana. Explicit conversion mein developer khud Number(), String() ya Boolean() call karta hai. Explicit zyada readable aur safe hai, kyunki implicit coercion se '5' + 2 = '52' jaise surprising bugs aate hain.

const qty = "2";          // input field se hamesha string aati hai
const total = qty + 3;    // "23" 😬 implicit: string concat

const total2 = Number(qty) + 3;   // 5 ✅ explicit


Best practice
Input, API data, URL params ko explicit convert karo (Number(), String())
Comparison mein === use karo, taaki implicit coercion na ho
if (x) jaisa truthy check theek hai, bas falsy values (0, "") ka dhyan rakho:
const count = 0;
if (count) { }            // ❌ 0 falsy hai, block nahi chalega
if (count !== undefined) { }   // ✅


⚠️ && aur || boolean return nahi karte. Wo check boolean se karte hain, par original value lautate hain:

"" || "default";   // "default"
"hi" && 0;         // 0


Number() vs parseInt() (common sawaal):

Number("42px");     // NaN ← poori string number honi chahiye
parseInt("42px");   // 42  ← shuru se jitna number mile, padh leta hai
Number("");         // 0
parseInt("");       // NaN
parseInt("08", 10); // 8   ← radix (base) hamesha do
⚠️ x.toString() null/undefined par TypeError deta hai. String(x) safe hai:

String(null);      // "null"
null.toString();   // ❌ TypeError


Implicit (coercion): JS apne aap type badalta hai, operation chalane ke liye
Explicit (type casting): Tum khud function call karke type badalte ho
"5" * 2;          // 10 ← implicit: JS ne "5" ko number banaya
Number("5") * 2;  // 10 ← explicit: tumne khud banaya
```

### 77. == vs ===

[↑ Back to top](#table-of-contents)

== performs loose equality comparison and can convert types before comparing. === performs strict equality comparison, so both the type and value must match. In modern JavaScript, === is generally preferred because it avoids unexpected type coercion.

==  → value comparison + type coercion
=== → value + type comparison
```javascript

=== (strict): type aur value dono same hone chahiye. Koi conversion nahi.
== (loose): type alag ho toh pehle convert karta hai, phir value compare karta hai.
5 === "5";   // false ← number vs string, type alag
5 == "5";    // true  ← "5" ko 5 bana diya, phir compare
=== kaise kaam karta hai
Type alag?   → false (khatam)
Type same?   → value compare
Bas do exceptions: NaN === NaN → false, aur 0 === -0 → true.

== kaise kaam karta hai
1. Same type?                  → === jaisa
2. null aur undefined?         → true (sirf aapas mein)
3. number vs string            → string → number
4. Koi boolean hai?            → boolean → number (true=1, false=0)
5. object vs primitive         → object → primitive (valueOf / toString)
6. Phir se compare karo


Objects mein dono same
Objects mein koi conversion nahi hota jab dono taraf objects hon. Dono sirf reference (address) dekhte hain:

const a = { x: 1 };
const b = { x: 1 };
a == b;    // false
a === b;   // false
a === a;   // true


"=== type aur value dono compare karta hai bina kisi conversion ke, isliye predictable hai. == alag types ko pehle convert karta hai, jaise string aur boolean ko number, objects ko primitive, aur null ko sirf undefined ke barabar maanta hai. Isse 0 == '' jaise surprising results aate hain, isliye hamesha === use karna chahiye. Sirf x == null ek common exception hai, jo null aur undefined dono check karta hai."

[]==false// true  because == performs type coercion but
[]===false// false --   []-object and false- boolean     different types   
10 == 10       // true
10 === 10      // true

10 == "10"     // true
10 === "10"    // false

true == 1      // true
true === 1     // false

false == 0     // true
false === 0    // false

null == undefined   // true
null === undefined  // false
```


## Pass by Value / Reference, Copying
```js
// ========== 1. Storing a function ==========
const sayA = () => "A";
// The function is created in the heap as #1
// sayA: [ #1 ] ──► #1 () => "A"
// sayA holds an ADDRESS, not the text "A"


// ========== 2. Copy the reference (no parentheses) ==========
let fn = sayA;
// The address #1 is copied into a new box
// sayA: [ #1 ] ──┐
//                ├──► #1 () => "A"
// fn:   [ #1 ] ──┘
console.log(fn === sayA);   // true → same address, same function


// ========== 3. Store the result (with parentheses) ==========
const result = sayA();
// #1 is CALLED, and its return value "A" is stored
// result: [ "A" ]   a primitive value, no address
console.log(typeof fn);     // "function"
console.log(typeof result); // "string"


// ========== 4. Copy from the copy ==========
const backup = fn;
// backup gets the address that fn holds RIGHT NOW: #1
// It is not linked to the variable fn
// sayA, fn, backup: all [ #1 ]


// ========== 5. Reassign one variable ==========
fn = () => "B";
// A NEW function #2 is created, and only fn's box changes
// sayA:   [ #1 ] ──► #1 () => "A"
// backup: [ #1 ] ──► #1
// fn:     [ #2 ] ──► #2 () => "B"
console.log(sayA());     // "A" → not affected
console.log(backup());   // "A" → still holds #1
console.log(fn());       // "B"
console.log(result);     // "A" → a stored value, never changes on its own


// ========== 6. Mutate the shared function ==========
// A function is also an object, so it can have properties
backup.label = "first";
// This changes the function #1 ITSELF, not a box
// Everyone pointing to #1 sees the change
console.log(sayA.label); // "first" → same function #1
console.log(fn.label);   // undefined → fn now points to #2


// ========== 7. The same rules with an object ==========
const user = { name: "Ravi", greet: sayA };
// user: [ #3 ] ──► #3 { name: "Ravi", greet: #1 }
// The property greet holds address #1, like a variable would

const sameUser = user;           // copies address #3
sameUser.name = "Amit";          // MUTATION of object #3
console.log(user.name);          // "Amit" → both see it

let otherUser = user;            // also #3
otherUser = { name: "Neha" };    // REASSIGNMENT → new object #4
console.log(user.name);          // "Amit" → user still #3


// ========== 8. Taking a method out of an object ==========
const greetFn = user.greet;      // copies #1, not called
user.greet = () => "Hello";      // only the property changes, to #5
console.log(greetFn());          // "A" → still #1
console.log(user.greet());       // "Hello"


sayA     : [ #1 ] ──► #1 () => "A"   (label: "first")
backup   : [ #1 ] ──► #1
greetFn  : [ #1 ] ──► #1
fn       : [ #2 ] ──► #2 () => "B"
result   : [ "A" ]
user     : [ #3 ] ──► #3 { name: "Amit", greet: #5 }
sameUser : [ #3 ] ──► #3
otherUser: [ #4 ] ──► #4 { name: "Neha" }


"Functions are objects, so variables hold references to them. Assigning without parentheses copies the reference, while calling stores the returned value. Reassigning a variable changes only that variable, but mutating the shared function or object is visible through every reference to it."
```

### 80. Pass by value vs pass by reference

[↑ Back to top](#table-of-contents)
Pass by value means a copy of the value is passed to a function, so changing the parameter does not change the original variable.

Pass by reference means the reference to the same object is passed, so changes can affect the original object.
```js
Primitives (copy hoti hain)	Objects (reference share hota hai)
number, string, boolean, null, undefined, symbol, bigint	{}, [], functions, Date, Map...
Variable mein value khud hoti hai	Variable mein object ka address hota hai
Immutable (andar se badal nahi sakte)	Mutable (andar se badal sakte ho)
2. Primitives: value copy
let a = 10;
let b = a;   // 10 ki COPY
b = 20;

console.log(a);   // 10 ✅ a par asar nahi
a [ 10 ]
b [ 20 ]   ← alag dabba
3. Objects: address copy
const a = { name: "Asha" };
const b = a;   // address ki copy, object ki nahi
b.name = "Ravi";

console.log(a.name);   // "Ravi" 😲
a ──┐
    ├──► { name: "Ravi" }   ← ek hi object
b ──┘

Ye wahi user3 = user1 wala example hai.

4. Functions mein: JS hamesha "pass by value" hai

Sabse important point: JS mein sab kuch value se pass hota hai. Objects ke case mein wo value khud ek reference (address) hai. Ise "pass by sharing" kehte hain.

Primitive pass kiya
function change(x) { x = 100; }
let n = 5;
change(n);
n;   // 5 ✅ copy badli, original nahi
Object pass kiya, aur andar badla (mutate)
function rename(obj) { obj.name = "Ravi"; }
const user = { name: "Asha" };
rename(user);
user.name;   // "Ravi" 😲 same object badla
Object pass kiya, aur naya object assign kiya
function replace(obj) { obj = { name: "Ravi" }; }
const user = { name: "Asha" };
replace(user);
user.name;   // "Asha" ✅ bahar wala nahi badla
Call ke waqt:     user ──┐
                         ├──► { name: "Asha" }
                  obj  ──┘
obj = {...} ke baad:
                  user ────► { name: "Asha" }
                  obj  ────► { name: "Ravi" }   ← sirf local copy ne naya address liya

Agar JS sach mein "pass by reference" hota, toh obj = {...} se user bhi badal jaata. Nahi badla, isliye JS "pass by value" hai.


Function ke andar	Bahar wala object badla?
obj.x = 1 (mutate)	✅ Haan
obj.push(1) (mutate)	✅ Haan
obj = {...} (reassign)	❌ Nahi
5. Copying objects
Shallow copy: sirf pehla level copy
const user = { name: "Asha", address: { city: "Delhi" } };

const c1 = { ...user };              // spread
const c2 = Object.assign({}, user);  // Object.assign
const arr2 = [...arr];               // arrays: spread
const arr3 = arr.slice();            // ya slice / Array.from
c1.name = "Ravi";            // ✅ user.name abhi bhi "Asha"
c1.address.city = "Pune";    // 😬 user.address.city bhi "Pune"!
user { name: "Asha", address ──┐ }
                               ├──► { city: "Pune" }   ← nested object SHARED
c1   { name: "Ravi", address ──┘ }
Naya bahar wala object bana, lekin andar ke objects ke address wahi copy hue.

Deep copy: har level ki nayi copy
1. structuredClone (modern, best)

const deep = structuredClone(user);
deep.address.city = "Pune";
user.address.city;   // "Delhi" ✅
Ye Date, Map, Set, circular references sab handle karta hai. Functions aur DOM nodes copy nahi kar sakta (error deta hai), aur class instances ka prototype kho jaata hai.

2. JSON.parse(JSON.stringify(obj)) (purana trick)

const deep = JSON.parse(JSON.stringify(user));

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;   // primitive
  const copy = Array.isArray(obj) ? [] : {};
  for (const key of Object.keys(obj)) {
    copy[key] = deepClone(obj[key]);                          // har level copy
  }
  return copy;
}


React connection

React mein state ko mutate nahi karte, nayi copy banate hain, kyunki React reference compare karta hai:

setUser({ ...user, name: "Ravi" });                                  // ✅
setUser({ ...user, address: { ...user.address, city: "Pune" } });    // nested bhi copy
user.name = "Ravi"; setUser(user);                                   // ❌ same reference, re-render nahi


"JS mein sab kuch pass by value hota hai, lekin objects ki value ek reference hoti hai, isliye ise pass by sharing kehte hain. Function ke andar object ko mutate karne se bahar wala object badalta hai, lekin parameter ko naya object assign karne se nahi. Spread aur Object.assign shallow copy banate hain, jisme nested objects shared rehte hain. Deep copy ke liye structuredClone best hai; JSON wala tareeka Date, functions, undefined aur circular references ko handle nahi karta."
```

### 81. Is JavaScript pass-by-reference?

[↑ Back to top](#table-of-contents)
JavaScript uses pass-by-value. For objects, the value passed to a function is a reference to the object. Therefore,
mutating the object's properties inside the function affects the original object, but reassigning the parameter does
not change the caller's variable.


```javascript 
No. JavaScript is always pass-by-value. For objects, the value that gets copied is a reference (an address). This is often called pass-by-sharing.

"JS mein sab kuch pass by value hota hai, lekin objects ki value ek reference hoti hai, isliye ise pass by sharing kehte hain. Function ke andar object ko mutate karne se bahar wala object badalta hai, lekin parameter ko naya object assign karne se nahi. Spread aur Object.assign shallow copy banate hain, jisme nested objects shared rehte hain. Deep copy ke liye structuredClone best hai; JSON wala tareeka Date, functions, undefined aur circular references ko handle nahi karta."

The test that proves it

In a true pass-by-reference language, reassigning the parameter would change the caller's variable. In JavaScript it doesn't:

function replace(obj) {
  obj = { name: "Ravi" };   // reassign the parameter
}

const user = { name: "Asha" };
replace(user);
console.log(user.name);   // "Asha" ← caller's variable unchanged
Before reassign:  user ──┐
                         ├──► { name: "Asha" }
                  obj  ──┘
After reassign:   user ────► { name: "Asha" }
                  obj  ────► { name: "Ravi" }

obj was only a copy of the address. Pointing that copy somewhere else can't affect user.

Why people think it's pass-by-reference

Because mutating through the copied address changes the shared object:

function rename(obj) {
  obj.name = "Ravi";   // follow the address and change the object
}
rename(user);
console.log(user.name);   // "Ravi"

Both variables hold the same address, so they see the same object. The variable itself was still passed by value.


// #Pass by Value
let a= 10 ;
let b= a;
b= 20;
console.log(a)//10
console.log(b)//20
```
```javascript
// function Example
let a = 10;
function change(x) {
  x = 20;// here X gets a copy of  a 10  changing x does not change a
}
change(a);
console.log(a); // 10
```
Pass by Reference  ->
```javascript
const Person={
    name:"priti"
}
//there is one object two variable hold a reference to that object ,this will chnage the orignal object too
function changeName(user){
    user.name="Vipin";
}
changeName(Person)
console.log(Person.name)// vipin  
```

why? 
Before function call: 
```javascript
Person={name:priti}
Then :
changeName(Person) 

The Function recieves the value stored in Person object  
For an Object ,that value is a reference to the object.inside
function changeName(userData){}
Now :
person ──────┐
                       │
                       ▼
                   Object
                       ▲
                       │
user ────────    

Both points the same object
```
```javascript 
 # Mutation 
inside the  function  :
user.name="vipin"
We are modifying the shared object
Person ──────┐
                       │
                       ▼
┌───────────────┐
│ name: Vipin            │
└───────────────┘
                        ▲
                        │
user ────────┘
Therefore: 
console.log(Person.name)//vipin

this is call by reference ?Object are passed by reference
javascript passes the value .
For an object,that value happens to be a reference.
javascript pass by value  ,   Object's value= reference
```

Mutaion happens,
but now 
```javascript
function changeName(user){
    user={
        name:"vipin"
    };//Reassignment
}
const Person={
    name:"priti",
}
changeName(Person);
console.log(Person.name)//priti

"No. JavaScript is always pass-by-value. For objects, the value being copied is a reference, so it's sometimes called pass-by-sharing. That's why mutating an object inside a function affects the caller, but reassigning the parameter to a new object doesn't. In true pass-by-reference, the reassignment would change the caller's variable too."
```
why? 



### 82. Mutation vs Reassignment (Object Reference type)

[↑ Back to top](#table-of-contents)
"Mutation ka matlab hai existing object ke andar badlav karna, jaise property set karna ya push, toh us object ke saare references ko badlav dikhta hai. Reassignment variable ko naya value ya object deta hai, jo sirf usi variable ko affect karta hai. const reassignment rokta hai, mutation nahi. Functions mein parameter ko mutate karne se caller ka object badalta hai, lekin reassign karne se nahi. React state mein isliye mutation ki jagah nayi copy banate hain."

```js
Mutation = object ke andar kuch badalna. Address wahi rehta hai, toh jo bhi us object ko point kar raha hai, sabko badlav dikhta hai.
Reassignment = variable ko naya object/value dena. Sirf wahi ek variable naye address par jaata hai, baaki sab purane par rehte hain.


"Mutation ka matlab hai existing object ke andar badlav karna, jaise property set karna ya push, toh us object ke saare references ko badlav dikhta hai. Reassignment variable ko naya value ya object deta hai, jo sirf usi variable ko affect karta hai. const reassignment rokta hai, mutation nahi. Functions mein parameter ko mutate karne se caller ka object badalta hai, lekin reassign karne se nahi. React state mein isliye mutation ki jagah nayi copy banate hain."

const a = { x: 1 };
let b = a;          // dono same object

b.x = 2;            // MUTATION
console.log(a.x);   // 2 ← a ko bhi dikha

b = { x: 99 };      // REASSIGNMENT
console.log(a.x);   // 2 ← a par asar nahi
Mutation ke baad:         Reassignment ke baad:
a ──┐                     a ────► { x: 2 }
    ├──► { x: 2 }         b ────► { x: 99 }
b ──┘






Trick: = ke left mein sirf variable naam hai (obj = ...) → reassignment. Left mein dot ya bracket hai (obj.x = ...) → mutation.

const ke saath
const reassignment rokta hai, mutation nahi:

const user = { name: "Asha" };
user.name = "Ravi";   // ✅ mutation allowed
user = {};            // ❌ TypeError, reassignment
Mutation bhi rokni ho toh Object.freeze.

Functions ke saath
function f(obj) {
  obj.count = 10;    // mutation → bahar dikhega
  obj = { count: 0 };  // reassignment → sirf local
  obj.count = 99;    // ye ab NAYE object ka mutation hai, bahar nahi dikhega
}
const data = { count: 1 };
f(data);
console.log(data.count);   // 10
Reassignment ke baad obj ka bahar wale object se rishta toot jaata hai.

Properties par bhi same rule
const x = { info: { k: 1 } };
const y = { ...x };      // shallow copy, info shared

y.info.k = 2;            // mutation of shared object → x.info.k = 2
y.info = { k: 3 };       // reassign y ki property → x.info nahi badla


Array methods: kaun mutate karta hai?
Mutate karte hain (original badalta hai)	Naya array dete hain (original safe)
push, pop, shift, unshift	map, filter, slice, concat
splice, sort, reverse, fill	toSorted, toReversed, toSpliced, with (ES2023)
const nums = [3, 1, 2];
const sorted = nums.sort();   // ⚠️ nums bhi sort ho gaya
sorted === nums;              // true, same array

const safe = nums.toSorted(); // ✅ naya array


React reference compare karta hai (oldState === newState). Mutation se reference nahi badalta, toh React ko badlav dikhta hi nahi:

// ❌ mutation: same reference, re-render nahi
items.push(newItem);
setItems(items);

// ✅ naya array: naya reference, re-render
setItems([...items, newItem]);
setUser({ ...user, name: "Ravi" });
```
initially :
```javascript
person ───────┐
                         ▼
                    Object A
                    name:Priti
user ─────────┘

inside function
user={name:"vipin"}// 
Now user is Reassigned
person ─────────────► Object A 
                                                 name: Priti

user ────────────────► Object B 
                                                name: Vipin


The Orignal Person still points to object A so 
console.log(Person.name);//returns priti



#Mutation 
user.name="vipin"   chnages the orignal object

#Reassignment
user={name:"vipin"}
 Only changes what the local paramenter variable points to

Mutation
↓
Shared object changes
but----------->
Reassignment
↓
Local variable gets new reference
```


### 83. Primitive

[↑ Back to top](#table-of-contents)
```javascript
function change(x){
    // x gets its own copy of the value
    x=20;// then x=20 only changes x 
}
let a= 10;
change(a);
console.log(a)//10  

                               JavaScript
                                     │
                            Pass by Value
                                     │
               ┌──────────┴────────┐
               ↓
            Primitive                              ↓
                 │                               Object
                 │                                   ↓
                 │
                 ↓
            Value copied

                                    Reference value copied
                                                │
                            ┌─────────┴─────────┐
                            ↓                                      ↓
                        Mutation                       Reassignment
                            │                                        ↓
                            ↓                                 Only local
                                                               parameter changes
                            ↓                                    
                    Original object
                        changes
                            
                            
JavaScript is pass-by-value. For primitive values, the actual value is copied. For objects, the value being copied is a reference to the object, so both the original variable and the parameter can refer to the same object. Therefore, mutating the object inside the function can affect the original object, but reassigning the parameter does not.
```


### 84. NaN

[↑ Back to top](#table-of-contents)
NaN stands for Not-a-Number. It is a special value of the JavaScript number type that represents an invalid or undefined numeric result. Interestingly, NaN is not equal to itself, so we use Number.isNaN() to check for it.
NaN is actually of type number.
```javascript
NaN ek special value hai jo batati hai: “ye calculation ka result ek valid number nahi hai.”

Ajeeb baat ye hai ki NaN khud number type ka hai:

typeof NaN;   // "number" 😄

typeof NaN
// "number"
console.log("hello" - 5);//NaN  Because JavaScript tries to convert "hello" into a number, but it cannot.
0 / 0   // NaN

Number("hello") // NaN
const result = "abc" - 10;//NaN  Instead of crashing JavaScript, the result becomes:NaN
console.log(NaN === NaN);//false
NaN == NaN //false
// NaN represents an invalid/unrepresentable numeric result, and it is defined to be unequal to itself.
Number.isNaN(value)

Number.isNaN(NaN);
// true

Number.isNaN(10);
// false



NaN kab aata hai?
Code	Result	Kyun
Number("abc")	NaN	String number nahi ban sakti
parseInt("hello")	NaN	Shuru mein koi digit nahi
"a" * 2	NaN	Maths operator, string invalid
undefined + 1	NaN	undefined → NaN
0 / 0	NaN	Maths mein undefined
Math.sqrt(-1)	NaN	Real number nahi
NaN + 5	NaN	NaN aage bhi phailta hai

⚠️ 1 / 0 NaN nahi hai, ye Infinity hai.

NaN phailta hai (propagation): ek baar calculation mein aa gaya, toh aage ka har result NaN:

const price = Number("abc");      // NaN
const total = price * 2 + 100;    // NaN
Sabse ajeeb rule: NaN khud ke barabar nahi
NaN === NaN;   // false
NaN == NaN;    // false
NaN !== NaN;   // true

NaN dunia ki akeli value hai jo khud ke barabar nahi hai. Isliye x === NaN se check kabhi kaam nahi karta.


NaN check kaise karein?
✅ Number.isNaN(x) (best)

Sirf tab true jab value sach mein NaN ho:

Number.isNaN(NaN);       // true
Number.isNaN("abc");     // false ← string hai, NaN nahi
Number.isNaN(undefined); // false
⚠️ Global isNaN(x) (purana, confusing)

Ye pehle value ko number mein convert karta hai, phir check karta hai:

isNaN(NaN);        // true
isNaN("abc");      // true 😬 "abc" → NaN
isNaN(undefined);  // true 😬
isNaN("");         // false ("" → 0)

Matlab ye poochta hai "kya ye number nahi ban sakta?", na ki "kya ye NaN hai?".

Doosre tareeke
Object.is(x, NaN);   // true agar NaN hai
x !== x;             // true sirf NaN ke liye (purana trick)


Arrays mein NaN
[NaN].indexOf(NaN);    // -1 😬 (=== use karta hai)
[NaN].includes(NaN);   // true ✅ (SameValueZero use karta hai)
Valid number check karna ho toh
Number.isFinite(5);        // true
Number.isFinite(NaN);      // false
Number.isFinite(Infinity); // false
Number.isFinite("5");      // false (convert nahi karta)
Form input validate karne ke liye ye best hai:

const age = Number(input);
if (!Number.isFinite(age)) console.log("Valid number daalo");



"NaN ek special number value hai jo invalid maths ya failed number conversion ka result hota hai, aur typeof NaN 'number' hai. Ye akeli value hai jo khud ke barabar nahi hoti, isliye x === NaN kaam nahi karta. Check karne ke liye Number.isNaN use karte hain, kyunki global isNaN pehle value ko number mein convert karta hai aur 'abc' jaisi strings par bhi true deta hai. Arrays mein indexOf NaN nahi dhoondh paata, par includes dhoondh leta hai."
```


### 85. Shallow vs Deep Copy

[↑ Back to top](#table-of-contents)
A shallow copy creates a new top-level object, but nested objects and arrays still share their references with the original object. For example, the spread operator and Object.assign() perform shallow copies. Therefore, modifying a nested object in the copy can also modify the original. A deep copy recursively creates independent copies of nested objects as well, so changes to the copy don't affect the original. In modern JavaScript, structuredClone() can be used for deep cloning of supported values.

```javascript 
Shallow copy creates a new object, but nested objects are still shared between the original and copied object.

Deep copy creates a completely independent copy, including nested objects.

objects are reference types in JS. A plain assignment copies the reference, not the object.
const user1= {
    name:"priti"
    };
const user2=user1;// same object ,two labels
user2.name= "vipin";
console.log(user1.name)// vipin--  They were never sesparte object


Shallow copy vs deep copy
Ek line mein:

Shallow copy: sirf upar ka level naya. Andar ke (nested) objects shared rehte hain.
Deep copy: har level naya. Koi cheez share nahi hoti.
const user = { name: "Asha", address: { city: "Delhi" } };
SHALLOW                                  DEEP
user { name, address ──┐ }               user { name, address ──► { city: "Delhi" } }
                       ├──► { city }
copy { name, address ──┘ }               copy { name, address ──► { city: "Delhi" } }  ← alag
Proof
const shallow = { ...user };
const deep = structuredClone(user);

shallow.name = "Ravi";           // user.name abhi bhi "Asha" ✅ (top level alag)
shallow.address.city = "Pune";   // user.address.city = "Pune" 😬 (shared)

deep.address.city = "Mumbai";    // user par asar nahi ✅


Shallow copy kaise banayein
Objects	Arrays
{ ...obj }	[...arr]
Object.assign({}, obj)	arr.slice()
	Array.from(arr)
	arr.map(x => x)


  ⚠️ Array of objects ka shallow copy bhi objects share karta hai:

const list = [{ id: 1 }];
const copy = [...list];
copy[0].id = 99;
list[0].id;   // 99 😬



Deep copy kaise banayein
Tareeka	Achha	Problem
structuredClone(obj)	Nested, Date, Map, Set, circular sab ✅	Functions/DOM par error, class ka prototype kho jaata hai
JSON.parse(JSON.stringify(obj))	Simple data ke liye theek	undefined/functions gayab, Date string, Map → {}, circular par error
Recursive function / lodash cloneDeep	Full control	Khud likhna ya library chahiye


const original = { d: new Date(), f() {}, u: undefined };
JSON.parse(JSON.stringify(original));   // { d: "2026-...Z" } ← Date string, f aur u gayab
⚠️ Common confusion: assignment copy nahi hai
const a = { x: 1 };
const b = a;   // ❌ ye copy hi nahi, sirf address share


"Shallow copy naya top-level object banata hai, lekin nested objects ke references copy karta hai, toh nested badlav original mein bhi dikhte hain. Spread, Object.assign aur slice shallow copy dete hain. Deep copy har level ki nayi copy banata hai. Modern tareeka structuredClone hai; JSON.parse(JSON.stringify()) simple data ke liye chalta hai par Date, functions, undefined aur circular references ko sahi handle nahi karta."
```


##  Shallow Copy -- creates a new object, but nested objects are still shared between the original and copied object.
```javascript
const user1= {
    name:"priti",
    address:{
        city:"Delhi"
    }
    }
const user2= {...user1}// / or Object.assign({}, user1)
user2.name="vipin";
console.log(user1.name)// priti  -
// fine ,primitive field 
// Both the spread operator ({...obj} ) and  Object.assign() are shallow — they don't recursively clone nested objects/arrays
user2.address.city="Mumbai"
console.log(user1.address.city)// Mumbai" — leaked! nested object is shared

```

### 86. Deep Copy
[↑ Back to top](#table-of-contents)
## --  creates a completely independent copy, including nested objects.
```javascript
const user2 = JSON.parse(JSON.stringify(user1));
// But JSON.parse(JSON.stringify(...)) has limitations and should not be treated as a general-purpose deep-copy solution.
const user2 = structuredClone(user1);
user2.address.city="Mumbai";
console.log(user1.address.city)// "Delhi" — fully independent 



const [user, setUser] = useState({
  name: "Priti",
  age: 25,
  address: {
    city: "Indore",
    country: "India"
  }
});
//new reference at each level that changed
//updating nested state without mutating the original object.
setUser({
    ...user,// the spread create new top -evel object  copy 
address:{ // we are assigning  a new  object   to address properties (reassign/replace) 
//then  
    ...user.address,  // copies the existing address properties
    city:"mumbai"// override city  update city
}})
```


## ES6+ Features

### 87. ES6 + Modern JavaScript

[↑ Back to top](#table-of-contents)

### 88. Arrow function

[↑ Back to top](#table-of-contents)
Arrow functions do not create their own this, arguments, or prototype, and they cannot be used as constructors.

Arrow functions were introduced in ES6. They provide concise function syntax, support implicit returns for expression bodies, and most importantly they have lexical this rather than their own dynamically determined this. They also don't have their own arguments, don't have a prototype, and cannot be called with new. They're especially useful for callbacks and nested functions where I want to preserve the surrounding this, but I generally avoid them for object methods when the method needs the object's this
```js
const add = (a, b) => {
    return a + b;
};

// Normal function gets its own this
const user = {
    name: "Priti",

    greet: function () {
        console.log(this.name);
    }
};

user.greet();

// Arrow function does NOT create this
const user = {
    name: "Priti",

    greet: () => {
        console.log(this.name);// An arrow function gets this lexically from its surrounding scope.
    }
};

user.greet(); // undefined — `this` is the outer (module/global) this, not user

// Arrow Functions and arguments
// Normal functions have their own arguments object:
function test(a, b) {
    console.log(arguments);
}

test(10, 20);

// arguments
//     ↓
// {
//     0: 10,
//     1: 20
// }
// Arrow functions don't have their own arguments.
const test = () => {
    console.log(arguments); // ReferenceError: arguments is not defined (in ES modules / browser global scope)
};

// This does not create an arrow-specific arguments.

// Instead, if an outer normal function has arguments, the arrow can access that outer arguments.
function outer(a, b) {

    const inner = () => {
        console.log(arguments[0]);
    };

    inner();
}

outer(10, 20);

const test = (...args) => {
    console.log(args);
};

test(10, 20, 30);

// Arrow Functions Have No prototype
// Normal functions can have a prototype property:
function Person(name) {
    this.name = name;
}

console.log(Person.prototype);

// You get an object.

// But: With arrow function   Arrow Functions Have No prototype
// Because arrow functions aren't designed to participate in constructor-based prototype inheritance.

const Person = (name) => {
    this.name = name;
};

console.log(Person.prototype);

Output:

undefined

// Arrow Functions Cannot Be Constructors
function Person(name) {
    this.name = name;
}

const p = new Person("Priti");

console.log(p.name);//priti

const Person = (name) => {
    this.name = name;
};

const p = new Person("Priti");

// Throws:

// TypeError: Person is not a constructor

// Why?

// Because new expects a constructor function.



```

```js
ES6+ features

ES6 (ES2015) JavaScript ka sabse bada update tha. Uske baad har saal ek naya version aata hai (ES2016, ES2017...). Interview ke liye ES6+ ka matlab hai ye sab modern features.

Inme se kai hum already detail mein kar chuke hain (✔️ mark kiye hain).

ES6 (2015): sabse important
1. let / const ✔️

Block scope, TDZ. var ki jagah.

2. Arrow functions ✔️
const add = (a, b) => a + b;

Short syntax, apna this nahi, arguments nahi, new nahi.

3. Template literals
const name = "Asha";
`Hi ${name}, 2 + 2 = ${2 + 2}`;   // expressions andar
`Multi
line string`;                     // multi-line bhi
4. Destructuring
const { name, age = 18, address: { city } } = user;   // object (default + nested)
const [first, , third] = [1, 2, 3];                   // array (skip bhi)
[a, b] = [b, a];                                      // swap
function greet({ name }) { return name; }             // parameters mein
5. Default parameters ✔️
function greet(name = "Guest") { }

Sirf undefined par default lagta hai, null par nahi.

6. Rest aur spread (...)
function sum(...nums) { }          // REST: bache hue arguments ek array mein
const arr2 = [...arr1, 4];         // SPREAD: array kholna
const obj2 = { ...obj1, x: 1 };    // object spread (ES2018), shallow copy

Rest = ikattha karna, spread = phailana.

7. Enhanced object literals
const name = "Asha";
const key = "role";
const user = {
  name,                 // name: name
  greet() { },          // method shorthand
  [key]: "admin",       // computed key → role: "admin"
};
8. Classes ✔️

class, extends, super, static, getters/setters. Prototype ke upar syntax.

9. Modules
// math.js
export const PI = 3.14;
export default function add(a, b) { return a + b; }

// app.js
import add, { PI } from "./math.js";

Har module ka apna scope, aur hamesha strict mode.

10. Promises
fetch("/api")
  .then((res) => res.json())
  .catch((err) => console.error(err));

Callback hell ka solution. (Event loop ke microtasks ✔️)

11. for...of aur iterators
for (const ch of "hi") { }          // values deta hai
for (const [k, v] of map) { }

for...in keys deta hai, for...of values (iterables par: arrays, strings, Map, Set).

12. Map / Set / WeakMap / WeakSet
const set = new Set([1, 2, 2]);     // { 1, 2 } ← unique values
[...new Set(arr)];                  // array se duplicates hatao

const map = new Map();
map.set({ id: 1 }, "data");         // key kuch bhi ho sakti hai, object bhi
map.size;

WeakMap/WeakSet ki keys garbage collect ho sakti hain (memory leak se bachav).

13. Symbol

Unique, kabhi takraane wali key nahi:

const id = Symbol("id");
user[id] = 123;   // Object.keys mein nahi dikhta
14. Generators
function* counter() { yield 1; yield 2; }
const g = counter();
g.next();   // { value: 1, done: false }

Function ko beech mein pause/resume kar sakte ho.

15. Proxy / Reflect ✔️
ES2016 – ES2020
Feature	Example
Array.prototype.includes (2016)	[NaN].includes(NaN) → true
Exponent ** (2016)	2 ** 3 → 8
async / await (2017)	const data = await fetch(url);
Object.values / Object.entries (2017)	Object.entries({a: 1}) → [["a", 1]]
padStart / padEnd (2017)	"5".padStart(3, "0") → "005"
Object rest/spread (2018)	const { a, ...rest } = obj;
Promise.prototype.finally (2018)	Success ya fail, dono mein chale
flat / flatMap (2019)	[1, [2, [3]]].flat(Infinity) → [1, 2, 3]
Object.fromEntries (2019)	Entries se wapas object
Optional catch binding (2019)	try {} catch { } (error variable zaroori nahi)
Optional chaining ?. (2020)	user?.address?.city
Nullish coalescing ?? (2020)	count ?? 10
BigInt (2020)	9007199254740993n
Promise.allSettled (2020)	Sab promises ka result, fail wale bhi
globalThis (2020)	Har environment mein global object
?? vs || (bahut poochha jaata hai)
0 || 10;    // 10 ← || har falsy value par default leta hai
0 ?? 10;    // 0  ← ?? sirf null/undefined par
"" ?? "x";  // ""
ES2021 – ES2025
Feature	Example
replaceAll (2021)	"a-b-c".replaceAll("-", "")
Logical assignment (2021)	x ??= 5; y ||= "d"; z &&= z + 1;
Numeric separators (2021)	1_000_000
Promise.any (2021)	Pehla successful promise
Private fields #x (2022) ✔️	class A { #secret = 1; }
Top-level await (2022)	Modules mein function ke bahar await
.at() (2022)	arr.at(-1) → last element
Object.hasOwn (2022) ✔️	Object.hasOwn(obj, "x")
Error cause (2022)	new Error("fail", { cause: err })
findLast / findLastIndex (2023)	Peeche se dhoondo
toSorted / toReversed / toSpliced / with (2023)	Bina original badle naya array
Object.groupBy (2024)	Object.groupBy(users, u => u.role)
Promise.withResolvers (2024)	resolve/reject bahar nikalna
Set methods (2025)	a.union(b), a.intersection(b), a.difference(b)

structuredClone ✔️ bhi aaj har jagah milta hai, par ye Web/Node API hai, ECMAScript feature nahi.
```

### 89. What is the difference between normal functions and arrow functions?

[↑ Back to top](#table-of-contents)
The biggest difference is how this works. Normal functions have their own this, and its value is determined by how the function is called. Arrow functions don't have their own this; they lexically capture this from the surrounding scope.


```js
"Arrow functions short syntax aur implicit return dete hain, lekin unka apna this, arguments, super ya prototype nahi hota. Wo this apne lexical scope se lete hain, aur call/bind se bhi nahi badalta. Arrow functions new ke saath use nahi ho sakte aur generator nahi ban sakte. Isliye object methods aur constructors ke liye normal functions, aur callbacks ke liye arrow functions sahi hain."

1. Syntax
function add(a, b) { return a + b; }   // normal (declaration)
const add2 = function (a, b) { return a + b; };   // normal (expression)

const add3 = (a, b) => a + b;          // arrow

Arrow ke shortcuts:

const square = x => x * x;             // ek parameter: () optional
const greet = () => "hi";              // koi parameter nahi: () zaroori
const sum = (a, b) => { return a + b; };   // {} lagaya toh return likhna padega
const make = () => ({ id: 1 });        // object return: () mein lapeto

⚠️ () => { id: 1 } undefined deta hai. JS {} ko function body samajhta hai.

2. this (sabse bada farak) ✔️
Normal: this call ke waqt decide (kaise call hua)
Arrow: apna this nahi, bahar ke scope se leta hai (lexical)
'use strict';
const user = {
  name: "Asha",
  normal() { return this?.name; },
  arrow: () => this?.name,
  later() {
    setTimeout(() => console.log(this.name), 0);   // ✅ arrow: later ka this
  },
};
user.normal();   // "Asha"
user.arrow();    // undefined
user.later();    // "Asha"

call/apply/bind arrow ka this nahi badal sakte.

3. arguments object
function normal() { return arguments.length; }
normal(1, 2, 3);   // 3

const arrow = () => arguments.length;
arrow(1, 2, 3);    // ❌ ReferenceError (global mein) / bahar wale function ka arguments

Arrow mein rest parameters use karo:

const arrow2 = (...args) => args.length;   // 3 ✅
4. Constructor (new)
function User(name) { this.name = name; }
new User("Asha");   // ✅

const Person = (name) => { this.name = name; };
new Person("Asha"); // ❌ TypeError: Person is not a constructor

Arrow ke paas prototype property bhi nahi hoti.

5. Hoisting ✔️
hello();                       // ✅ "hi" (declaration poora hoist)
function hello() { return "hi"; }

bye();                         // ❌ ReferenceError (const ka TDZ)
const bye = () => "bye";

Ye arrow ki wajah se nahi, const + expression ki wajah se hai. const f = function(){} bhi same behave karta.
```


### 90. Spread vs Rest

[↑ Back to top](#table-of-contents)

```Spread and Rest both use the ... syntax, but   their purpose is opposite .Spread expands or unpacks elements from an array or properties from an object, while Rest collects multiple values or remaining properties into a single array or object.```
```javascript
// Spread {...}
const arr = [10,20,30];
const newArrClopy= [...arr]//
console.log(newArrClopy);
const user = {
  name: "Priti",
  age: 25
};
const copy = {
  ...user
};

// Rest Operator (...)
function sum(...num){   // rest: collects all arguments into an array
    console.log(num)
}
const number = [1,2,3,4,5]
sum(...number) // spread: expands the array into arguments → [1, 2, 3, 4, 5]

// Rest in Destructuring

const [first ,...rest]= number;
console.log(first)//1
console.log(rest)//[2,3,4,5]

// Object Rest
const user = {
  name: "Priti",
  age: 25,
  city: "Mumbai"
};

const { name, ...otherDetails } = user;

console.log(name);
// Priti

console.log(otherDetails);
// { age: 25, city: "Mumbai" }

// Spread with object 
const user = {
    name: "Priti",
    age: 24
};

const updatedUser = {
    ...user,
    role: "Developer"
};

console.log(updatedUser);


// Rest + spread 
function addBonus(...numbers) {
    return [...numbers, 100];
}

const result = addBonus(10, 20, 30);

console.log(result);




Dono same syntax ... use karte hain, par kaam ulta hai:

Spread = phailana (ek array/object ko alag-alag items mein kholna) 📤
Rest = ikattha karna (bache hue items ko ek array/object mein jodna) 📥
Pehchaan ka trick: ... kahan likha hai?

= ke right side ya function call mein → spread
= ke left side (destructuring) ya function definition ke parameters mein → rest
Spread: kholna
Arrays
const a = [1, 2];
const b = [...a, 3, 4];        // [1, 2, 3, 4]  ← jodna
const copy = [...a];           // shallow copy
const merged = [...a, ...b];
Function call mein
const nums = [5, 1, 9];
Math.max(...nums);   // Math.max(5, 1, 9) → 9
Objects (ES2018)
const user = { name: "Asha", age: 25 };
const updated = { ...user, age: 26 };   // { name: "Asha", age: 26 }
⚠️ Order matter karta hai. Baad wali key jeet-ti hai:

({ age: 26, ...user });   // { age: 25, name: "Asha" } ← user ki age ne overwrite kiya
Kisi bhi iterable ko
[..."hi"];                  // ["h", "i"]
[...new Set([1, 1, 2])];    // [1, 2] ← duplicates hatao
⚠️ Array spread ke liye value iterable honi chahiye:

[...{ a: 1 }];   // ❌ TypeError: object is not iterable
({ ..."hi" });   // { 0: "h", 1: "i" } ← object spread chal jaata hai
Rest: ikattha karna
Function parameters
function sum(...nums) {          // saare arguments ek ASLI array mein
  return nums.reduce((t, n) => t + n, 0);
}
sum(1, 2, 3);   // 6

function log(level, ...messages) { }   // pehla alag, baaki sab ikatthe
Array destructuring
const [first, ...others] = [1, 2, 3, 4];
first;    // 1
others;   // [2, 3, 4]
Object destructuring
const { password, ...safeUser } = { name: "Asha", password: "123" };
safeUser;   // { name: "Asha" } ← password hata diya
Rest ke rules ⚠️
function f(...a, b) {}       // ❌ SyntaxError: rest hamesha LAST mein
const [...x, y] = arr;       // ❌ SyntaxError
function g(...a, ...b) {}    // ❌ sirf ek rest
Rest vs arguments
function old() { return arguments; }   // array jaisa, par ASLI array nahi
old(1, 2).map;   // undefined ❌

const modern = (...args) => args.map(x => x * 2);   // ✅ asli array, arrow mein bhi


"Spread aur rest dono ... use karte hain. Spread ek iterable ya object ko alag-alag elements ya properties mein kholta hai, jaise array copy, merge ya function call mein arguments dena. Rest bache hue values ko ek array ya object mein jodta hai, jaise function parameters ya destructuring mein, aur wo hamesha last position par hota hai. Rest arguments ka modern replacement hai, kyunki wo asli array deta hai aur arrow functions mein bhi chalta hai."
```


### 91. Destructuring

[↑ Back to top](#table-of-contents)
```Destructuring is an ES6 feature that allows us to extract values from arrays or properties from objects and assign them to variables using a concise syntax. Array destructuring works based on position, while object destructuring works based on property names..```
```javascript
Simple definition: array ya object ke andar se values nikaal kar seedha variables mein daalna, ek hi line mein.

Socho ek dabba (object/array) hai. Destructuring us dabbe ko kholkar har cheez ko apne alag naam wale variable mein rakh deta hai. 📦➡️

Bina destructuring ke
const user = { name: "Asha", age: 25 };
const name = user.name;
const age = user.age;
Destructuring ke saath
const { name, age } = user;   // ek line mein dono
Object destructuring: naam se match
const user = { name: "Asha", age: 25 };
const { name, age } = user;          // name = "Asha", age = 25
const { name: userName } = user;     // naya naam: userName = "Asha"
const { city = "Delhi" } = user;     // default value
Array destructuring: position se match
const colors = ["red", "green", "blue"];
const [first, second] = colors;      // first = "red", second = "green"
const [, , third] = colors;          // skip karke: third = "blue"
	Object	Array
Brackets	{ }	[ ]
Match kaise	Key ke naam se	Position (index) se
Interview one-liner

"Destructuring ek ES6 syntax hai jisse array ya object ki values ko alag-alag variables mein ek line mein nikaal sakte hain. Objects naam se match hote hain aur arrays position se. Isme default values, renaming, nested values aur rest (...) bhi use kar sakte hain."


// without destructuring
const user={
    name:"priti",
    age:25,
     address: {
    city: "Mumbai",
    country: "India"
  }
}
const name=user.name;
const age= user.age;


// with destructuring 
const {name,age}= user;

// Rename Object Property
const { name: userName, age: userAge } = user;
console.log(userName); // Priti
console.log(userAge);  // 25

// Default Value 
const { name, age = 25 } = user;

// Nested Destructuring
const {
  address: { city }
} = user;

// Array 
const numbers = [10, 20, 30];

const [a, b, c] = numbers;

console.log(a); // 10
console.log(b); // 20
console.log(c); // 30

// Skip values
const [first, , third] = numbers;
console.log(first); // 10
console.log(third); // 30

// Skipping values/

// You can skip elements using an empty comma:
const arr = ["A", "B", "C"];

const [a, , c] = arr;

console.log(a); // A
console.log(c); // C


// Renaming During Destructuring
const user = {
  name: "Priti",
  
};

// You want the variable to be called username.

// Write:👇

const { name: username } = user;

console.log(username); // Priti

// Default Values

// You can provide a default value.
const { name, age = 25 } = user; // Because age doesn't exist, the default is used.

const { x: renamed = defaultValue } = obj;



const user = {
  name: "Priti",
  address: {
    city: "Indore"
  }
};

const {
  name: username,
  age = 25,
  address: {
    city
  }
} = user;

console.log(username); // Priti
console.log(age);      // 25
console.log(city);     // Indore

// for...of + Destructuring
const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 }
];

for (const { name, age } of users) {
  console.log(name, age);
}
const users = [
  { name: "A", age: 20 },
  { name: "B", age: 25 },
  { name: "C", age: 30 }
];

for (const { name, age } of users) {
  console.log(name, age);
}


// undefined vs null
// Default values activate only when the extracted value is:undefined 
// undefined → default applies
// null      → default does NOT apply
const user = {
  name: undefined,
  age: null
};

const {
  name = "Guest",
  age = 18
} = user;

console.log(name); // "Guest"  (undefined → default applies)
console.log(age);  // null     (null → default does NOT apply)


// ({ name } = user);
// The parentheses tell JavaScript:

// "This is an expression/assignment, not a block."
let name;

const user = {
  name: "Priti"
};

({ name } = user);

console.log(name); // Priti

// Destructuring + Rest 
const user = {
  name: "Priti",
  age: 25,
  city: "Indore"
};

const { name, ...other } = user;

console.log(name);  // Priti
console.log(other); // { age: 25, city: "Indore" }

// Destructuring → extracting
// Rest          → collecting remaining values


// Destructuring vs Spread
const newUser = {
  ...user// Expands/copies properties into another object.
};
```

### 92. What is the difference between array and object destructuring?

[↑ Back to top](#table-of-contents)
Array destructuring is positional, while object destructuring is property-name based.

In array destructuring, variables receive values according to their position in the iterable:

const [a, , c] = arr;

Here a receives the first value and c receives the third value.

In object destructuring, variables are matched with object properties by name:
const { name, age } = user;

We can also rename properties and provide defaults:

const { name: username, age = 18 } = user;

Destructuring can also be used in function parameters, loops, and other ES6+ syntax.

```js
Sabse bada farak: array position (index) se match karta hai, object key ke naam se.

const [a, b] = [10, 20];              // a = 10, b = 20 (pehla, doosra)
const { x, y } = { y: 2, x: 1 };      // x = 1, y = 2 (naam se, order se fark nahi)
1. Order
// Array: order matter karta hai
const [first, second] = ["red", "green"];   // first = "red"
const [second2, first2] = ["red", "green"]; // second2 = "red" ← naam se fark nahi padta

// Object: order matter nahi karta
const { age, name } = { name: "Asha", age: 25 };   // sahi values
2. Naam rakhna
// Array: koi bhi naam rakh lo
const [hero, villain] = ["Asha", "Ravi"];

// Object: key ka naam hi chahiye, ya rename karo
const { name: userName } = { name: "Asha" };   // userName = "Asha"
Isi wajah se React mein useState array return karta hai, taaki tum apne naam rakh sako:

const [count, setCount] = useState(0);
const [name, setName] = useState("");
3. Skip karna
// Array: commas se
const [, , third] = [1, 2, 3];   // 3

// Object: bas wo key mat likho
const { age } = { name: "Asha", age: 25 };
4. Default values (dono mein same rule)
const [a = 1] = [];               // 1
const { b = 2 } = {};             // 2
const { c = 3 } = { c: null };    // null ⚠️ default sirf undefined par
5. Rest
const [head, ...tail] = [1, 2, 3];          // tail = [2, 3] (array)
const { id, ...others } = { id: 1, a: 2 };  // others = { a: 2 } (object)
6. Kis par kaam karta hai
// Array destructuring: koi bhi ITERABLE
const [c1, c2] = "hi";                // "h", "i"
const [s1] = new Set([5]);            // 5
const [[k, v]] = new Map([["a", 1]]); // "a", 1
const [z] = { 0: "x" };               // ❌ TypeError: not iterable

// Object destructuring: koi bhi value (sirf null/undefined nahi)
const { length } = "hello";           // 5
const { toFixed } = 5;                // number ka method
const { 0: zero, length: len } = ["a", "b"];   // array ko object ki tarah
⚠️ Dono null / undefined par TypeError dete hain:

const { a } = null;   // ❌ TypeError
const [b] = undefined; // ❌ TypeError
7. Swap (sirf array style se aasaan)
let a = 1, b = 2;
[a, b] = [b, a];   // a = 2, b = 1
8. Already declared variables
let x, y;
[x, y] = [1, 2];       // ✅ seedha chal jaata hai
({ x, y } = { x: 3, y: 4 });   // ✅ object mein () zaroori
{ x, y } = obj;        // ❌ SyntaxError: { ko block samajhta hai


Kab kya use karein?
Array: jab position ka matlab ho, jaise useState, Object.entries ke pairs, swap, function se multiple values return karna
Object: jab naam ka matlab ho, jaise API data, function options, props
for (const [key, value] of Object.entries(obj)) { }   // array style
function Card({ title, price }) { }                   // object style (React props)



"Array destructuring values ko position ke hisaab se nikalta hai, isliye order matter karta hai aur variable ka koi bhi naam rakh sakte ho. Object destructuring key ke naam se match karta hai, order matter nahi karta, aur alag naam ke liye renaming chahiye. Array destructuring kisi bhi iterable par chalta hai, jabki object destructuring null aur undefined ke alawa kisi bhi value par. Defaults dono mein sirf undefined par lagte hain."
```

### 93. Computed property names [ ]

[↑ Back to top](#table-of-contents)
Computed property names let you create object keys dynamically inside an object literal. You wrap a variable, function call, or string math expression in square brackets []. JavaScript evaluates this code at runtime to set the final property name

```js

Simple definition: object banate waqt key ka naam ek variable ya expression se dena. [ ] ke andar jo likha hai, JS use calculate karke key bana deta hai.

const dynamicKey = "role";
const user = {
  name:"priti",
 [dynamicKey]: "Admin" 
 };
// Result: { role: "Admin" }


const prefix = "item";
const cart = { [`${prefix}_id`]: 101 };
// Result: { item_id: 101 }


ES6 se pehle kaise karte the
const user = { name: "Asha" };
user[key] = "admin";   // object banane ke BAAD, alag line mein
Ab ek hi object literal mein ho jaata hai.

[ ] ke andar koi bhi expression
const i = 2;
const prefix = "user";

const obj = {
  ["item" + i]: "pen",          // item2
  [`${prefix}_id`]: 101,         // user_id
  [i * 10]: "twenty",            // "20" (key hamesha string ban jaati hai)
  [getKey()]: "from function",   // function ka return
};
Bina [ ] ke kya hota?
const key = "role";
const a = { key: "admin" };     // { key: "admin" }  ← literal naam "key"
const b = { [key]: "admin" };   // { role: "admin" } ← variable ki value
Bina brackets ke naam literal hai, brackets ke saath value use hoti hai.

Methods, getters aur classes mein bhi
const action = "save";

const api = {
  [action]() { return "saved"; },              // save()
  [`${action}All`]() { return "all saved"; },  // saveAll()
  get [`is${action}`]() { return true; },      // getter: issave
};
api.save();   // "saved"

class Store {
  [action]() { }                 // class method bhi
  static ["create" + "One"]() { }
}
Symbols ke saath (bahut common)
Symbol ko key banane ka ek hi tareeka brackets hai:

const id = Symbol("id");
const user = { [id]: 123, name: "Asha" };
user[id];   // 123
Object.keys(user);   // ["name"] ← symbol keys chhupi rehti hain
Built-in symbols bhi aise hi use hote hain, jaise [Symbol.iterator]() aur static [Symbol.hasInstance]() ✔️.

React form handler: real use
const [form, setForm] = useState({ email: "", password: "" });

function handleChange(e) {
  const { name, value } = e.target;
  setForm({ ...form, [name]: value });   // ek function, saare inputs
}
// <input name="email" onChange={handleChange} />
// <input name="password" onChange={handleChange} />
Bina computed keys ke har input ke liye alag handler likhna padta.

Destructuring mein bhi
const field = "email";
const { [field]: value } = { email: "a@b.com" };
value;   // "a@b.com"
Computed key ke saath naya naam dena zaroori hai (: value).

⚠️ Traps
1. Key hamesha string (ya symbol) banti hai

const obj = { [1 + 1]: "two", [true]: "yes" };
Object.keys(obj);   // ["2", "true"]
2. Object ko key banaya toh sab "[object Object]"

const a = { id: 1 }, b = { id: 2 };
const map = { [a]: "A", [b]: "B" };
map;   // { "[object Object]": "B" } 😬 dono same key, B ne overwrite kiya
Object ko key banana ho toh Map use karo.

3. Same key do baar → baad wali jeet-ti hai

const k = "x";
const k = "x";
({ x: 1, [k]: 2 });   // { x: 2 }

⚠️ Traps
1. Key hamesha string (ya symbol) banti hai

const obj = { [1 + 1]: "two", [true]: "yes" };
Object.keys(obj);   // ["2", "true"]
2. Object ko key banaya toh sab "[object Object]"

const a = { id: 1 }, b = { id: 2 };
const map = { [a]: "A", [b]: "B" };
map;   // { "[object Object]": "B" } 😬 dono same key, B ne overwrite kiya
Object ko key banana ho toh Map use karo.

3. Same key do baar → baad wali jeet-ti hai

const k = "x";
({ x: 1, [k]: 2 });   // { x: 2 }


"Computed property names ES6 feature hai jisse object literal ya class ke andar key ka naam [ ] mein kisi variable ya expression se de sakte hain. JS expression ko evaluate karke string ya symbol key bana deta hai. Iska use dynamic keys, symbol keys, aur React jaise forms mein [name]: value se ek hi handler likhne mein hota hai. Objects ko key banane par sab '[object Object]' ban jaate hain, uske liye Map use karte hain."
```


### 94. Optional Chaining ?.

[↑ Back to top](#table-of-contents)
Optional chaining ?. is a modern JavaScript operator that safely accesses properties, methods, or computed properties by short-circuiting to undefined when the value being accessed is null or undefined, instead of throwing a TypeError.

?. lets you safely access a property, method, or array element when the value before it might be null or undefined.
```js

Simple definition: property padhne se pehle check karta hai ki left side null ya undefined to nahi. Agar hai, toh error dene ki jagah chupchaap undefined return kar deta hai. (ES2020)

const user = null;

// without ? 
// null.name

// That's invalid → TypeError.
console.log(user?.name);//undefined

console.log(user.name);

// You get: / TypeError: Cannot read properties of null

const user = {
    name: "Priti"
};

console.log(user?.name);
user.address.city;    // ❌ TypeError: Cannot read properties of null

// JavaScript essentially performs this check:👇

if (user === null || user === undefined) {
    return undefined;
} else {
    return user.name;
}


// Three ways to use Optional Chaining
//A  Property access
obj?.property

// B. Method call
obj?.method()

// C. Bracket / array access
obj?.[key]


const user = {
    profile: {
        name: "Priti"
    }
};

console.log(user?.profile?.name);


const users = ["Priti", "Vipin", "Aman"];

console.log(users?.[0]);

// Optional Chaining + Dynamic Properties
const user = {
    name: "Priti",
    age: 24
};

const key = "name";

console.log(user?.[key]);




// Protect the object
// user?.greet()

// If user is null/undefined → undefined.

// But if greet exists and isn't a function → error.

// 2. Protect the method
// user.greet?.()

// If greet is null/undefined → undefined.
const user = {};

console.log(user.greet?.());//undefind 


// Optional Chaining + Nullish Coalescing👇
const value = obj?.property ?? defaultValue;

// This is better than blindly using || when 0, false, or "" are valid values.
const user = null;

const name = user?.name ?? "Guest";

console.log(name);



const user = {
    age: 0
};

console.log(user?.age ?? 18);//0  — ?? only falls back for null/undefined; 0 is kept (|| would give 18)



// Optional Chaining + Functions
function processData(callback) {
    callback?.("Data processed");
}

processData();



const city = user && user.address && user.address.city;   // lamba aur repetitive
const city2 = user?.address?.city;                         // ✅ ES2020
```
Optional chaining does not protect against every kind of error. It only short-circuits when the value being optionally accessed is null or undefined. It can be used for property access, method calls, and computed property access such as obj?.[key].

```js
const user = { name: "Asha", address: null };

user.address.city;    // ❌ TypeError: Cannot read properties of null
user.address?.city;   // undefined ✅
Pehle kaise likhte the
const city = user && user.address && user.address.city;   // lamba aur repetitive
const city2 = user?.address?.city;                         // ✅ ES2020
3 forms
Form	Kis ke liye	Example
obj?.prop	Property	user?.name
obj?.[expr]	Dynamic key / array index	user?.["first-name"], arr?.[0]
fn?.()	Function call (agar function exist kare)	user.greet?.(), onClick?.()
const key = "email";
user?.[key];          // dynamic key
list?.[0]?.title;     // array ka pehla item, agar hai
props.onSave?.(data); // callback diya ho tabhi call karo
Ye kaise kaam karta hai
user?.address?.city

1. user null/undefined?        → haan: poora result undefined, STOP
2. user.address null/undefined? → haan: undefined, STOP
3. user.address.city            → normal value
Sirf null aur undefined par rukta hai. 0, "", false par nahi:

const data = { count: 0 };
data.count?.toFixed(1);   // "0.0" ✅ 0 par nahi ruka
Short-circuit: poori chain rukti hai
const user = null;
user?.address.city.name;   // undefined ✅ (koi error nahi)
user null mila, toh aage ka poora chain skip ho gaya, .city.name tak pahuncha hi nahi.

Lekin agar user exist karta hai aur beech mein kuch null hai, toh har level par ?. chahiye:

const user = { address: null };
user?.address.city;    // ❌ TypeError (address null hai, uske baad ?. nahi tha)
user?.address?.city;   // undefined ✅
?.() ka trap
const obj = { run: "not a function" };
obj.run?.();   // ❌ TypeError: obj.run is not a function
?.() sirf null/undefined check karta hai, ye nahi ki value function hai ya nahi.

?? ke saath (best combo)
const city = user?.address?.city ?? "Unknown";   // undefined ho toh default
const count = data?.count ?? 0;
Kahan use nahi kar sakte ⚠️
1. Assignment ke left side

user?.name = "Ravi";   // ❌ SyntaxError
2. Undeclared variable par

notDeclared?.x;   // ❌ ReferenceError (variable hi nahi hai)
?. sirf value check karta hai, variable exist karta hai ya nahi ye nahi. Uske liye typeof x !== "undefined".

3. new ke saath nahi chalta, aur template literal tags ke saath bhi nahi.

delete user?.address chal jaata hai (user null ho toh true deta hai, error nahi).

⚠️ Zyada use mat karo
user?.profile?.settings?.theme?.color?.hex   // 😬
Har jagah ?. lagane se asli bugs chhup jaate hain. Agar user kabhi null nahi hona chahiye aur ho gaya, toh crash hona behtar hai taaki bug pata chale. ?. sirf wahan lagao jahan value sach mein optional hai (API data, optional props, user input).

Interview one-liner
“Optional chaining ?. property access, bracket access ya function call se pehle check karta hai ki left side null ya undefined to nahi. Agar hai, toh TypeError ki jagah undefined return karta hai aur baaki chain short-circuit ho jaati hai. Ye sirf null/undefined par rukta hai, 0 ya '' par nahi. Assignment ke left side use nahi ho sakta, aur aksar ise ?? ke saath default value ke liye use karte hain.”

```

### 95. Nullish Coalescing (??) vs OR (||)

[↑ Back to top](#table-of-contents)
### 96. What is the difference between || and ?? in JavaScript? When would you use one over the other?
"|| uses JavaScript truthiness and returns the right-hand value when the left-hand value is falsy, such as 0, false, an empty string, NaN, null, or undefined.

?? is the nullish coalescing operator. It returns the right-hand value only when the left-hand value is null or undefined.

Therefore, I use ?? when values like 0, false, or "" are valid and should be preserved. I use || when any falsy value should trigger the fallback.

```js
a ?? b
   ↓
Use b ONLY when a is null or undefined

a || b
   ↓
Use b when a is ANY falsy value
```

```js
a ?? b

means:

if (a === null || a === undefined) {
    return b;
}

return a;

So only two values trigger the fallback:

null
undefined

Everything else is preserved:

0
""
false
NaN

a || b

works using JavaScript's truthiness.

Conceptually:

if (!a) {
    return b;
}

return a;
The following are falsy:

false
0
-0
0n
""
null
undefined
NaN
```

```js
const username = null;

console.log(username ?? "Guest");
console.log(username || "Guest");

const age = 0;

console.log(age ?? 18);// 0
console.log(age || 18);// 18


const user = {
    name: "Priti",
    age: 0,
    isAdmin: false,
    bio: ""
};

Suppose we want defaults:

console.log(user.age ?? 18);//0
console.log(user.isAdmin ?? true);//false
console.log(user.bio ?? "No bio"); //""

console.log(user.age || 18);//18
console.log(user.isAdmin || true); //true
console.log(user.bio || "No bio"); //No bio


console.log(false || "JavaScript"); // "JavaScript"
console.log(false ?? "JavaScript"); // false

console.log(0 || 100);  // 100
console.log(0 ?? 100);  // 0

console.log("" || "Default"); // "Default"
console.log("" ?? "Default"); // ""

console.log(NaN || 50); // 50
console.log(NaN ?? 50); // NaN


// Traditional approach
// Before ??, developers often wrote:

const username =
    value === null || value === undefined
        ? "Guest"
        : value;

// With nullish coalescing:

const username = value ?? "Guest";








Dono default value dene ke liye use hote hain. Farak sirf ye hai ki “khaali” kisko maante hain:

|| (OR): left side falsy ho toh right side do
?? (nullish coalescing): left side sirf null ya undefined ho toh right side do
0 || 10;    // 10 ← 0 falsy hai
0 ?? 10;    // 0  ← 0 null/undefined nahi hai


Falsy = false, 0, -0, 0n, "", null, undefined, NaN
Nullish = sirf null, undefined

Real bug jo || se hota hai
function setVolume(level) {
  const volume = level || 50;
  return volume;
}
setVolume(0);   // 50 😬 user ne mute kiya tha, par 0 "khaali" maana gaya
const volume = level ?? 50;
setVolume(0);   // 0 ✅

Aise hi cases: count = 0, name = "", isActive = false. Ye sab valid values hain jo || galti se replace kar deta hai.


Kab kya use karein
Situation	Use
0, "", false valid values hain	??
Koi bhi falsy value "khaali" maani jaaye (jaise empty name ko default)	||
const page = query.page ?? 1;            // 0 page bhi valid ho sakta hai
const displayName = user.name || "Guest";   // "" naam ho toh bhi Guest dikhao
Dono short-circuit karte hain

Right side tabhi chalti hai jab zaroorat ho:

const v = 5 ?? expensive();   // expensive() call hi nahi hua
?. ke saath best combo
const city = user?.address?.city ?? "Unknown";
⚠️ && / || ke saath bina brackets mix nahi kar sakte
a || b ?? c;     // ❌ SyntaxError
(a || b) ?? c;   // ✅
a ?? (b || c);   // ✅

JS jaan-boojhkar ye allow nahi karta, taaki confusion na ho.

Logical assignment (ES2021)
x ??= 5;    // x null/undefined ho tabhi 5 assign
y ||= 5;    // y falsy ho tabhi 5 assign
z &&= z * 2;   // z truthy ho tabhi update
const opts = { retries: 0 };
opts.retries ??= 3;   // 0 hi rahega ✅
opts.retries ||= 3;   // 3 ban jaayega ⚠️
Ek aur farak: boolean nahi return karte

Dono original value return karte hain, true/false nahi:

"hi" || "x";   // "hi"
null ?? "x";   // "x"

"|| left side ki koi bhi falsy value, jaise 0, '', false ya NaN, par right side return karta hai, jabki ?? sirf null ya undefined par. Isliye jab 0, khaali string ya false valid values hon, tab ?? sahi hai, warna || unhe galti se default se replace kar deta hai. Dono short-circuit karte hain, aur ?? ko &&/|| ke saath bina brackets mix karna SyntaxError hai."
```



### 97. Template Literal
```js
 backticks (`) se bani string, jisme ${ } ke andar variables ya koi bhi expression seedha daal sakte ho, aur multi-line string bhi likh sakte ho. (ES6)

const name = "Asha";
const age = 25;

"Hi " + name + ", tum " + age + " saal ki ho";   // purana tareeka
`Hi ${name}, tum ${age} saal ki ho`;             // ✅ template literal
1. Interpolation: ${ } mein koi bhi expression
`2 + 3 = ${2 + 3}`;                       // "2 + 3 = 5"
`Status: ${isAdmin ? "Admin" : "User"}`;  // ternary
`Total: ₹${price * qty}`;                 // maths
`Name: ${user.name.toUpperCase()}`;       // method call
`Items: ${items.map(i => i.name).join(", ")}`;
⚠️ ${ } mein expression chahiye, statement nahi (if, for nahi chalega).

2. Multi-line strings
const msg = `Line 1
Line 2
Line 3`;
Pehle "Line 1\nLine 2" likhna padta tha.

⚠️ Indentation bhi string ka hissa ban jaati hai:

function f() {
  return `Hello
    World`;   // "Hello\n    World" ← spaces bhi aaye
}
3. Values string mein kaise badalti hain
${ } andar ki value ko string mein convert karta hai:

`${null}`;        // "null"
`${undefined}`;   // "undefined"
`${[1, 2]}`;      // "1,2"
`${{ a: 1 }}`;    // "[object Object]" 😬
`${JSON.stringify({ a: 1 })}`;   // '{"a":1}' ✅
4. Escaping
`Price: \${price}`;   // "Price: ${price}" ← interpolate nahi hua
`Ek backtick: \``;    // "Ek backtick: `"
`"quotes" aur 'single' dono bina escape ke`;
5. Nesting
const cls = `btn ${isActive ? `btn-${color}` : "btn-default"}`;
6. Tagged templates (advanced)
Template se pehle ek function ka naam likho. Wo function string ke tukde aur values alag-alag paata hai:

function highlight(strings, ...values) {
  return strings.reduce((out, str, i) =>
    out + str + (i < values.length ? `**${values[i]}**` : ""), "");
}

const name = "Asha", age = 25;
highlight`Naam ${name}, umar ${age}`;
// "Naam **Asha**, umar **25**"
strings = ["Naam ", ", umar ", ""]
values  = ["Asha", 25]
Real use: styled-components (styled.div`color: red;`), GraphQL (gql`...`), safe SQL builders, i18n.

String.raw: built-in tag
Escape sequences ko process nahi karta:

String.raw`C:\new\folder`;   // "C:\new\folder" (\n newline nahi bana)
`C:\new\folder`;             // "C:" + newline + "ew" + ...
⚠️ Security
Template literal sirf string jodta hai, kuch bhi safe/escape nahi karta:

element.innerHTML = `<p>${userInput}</p>`;            // ❌ XSS ka khatra
db.query(`SELECT * FROM users WHERE id = ${id}`);     // ❌ SQL injection


Template literals backticks se bani strings hain jisme ${} ke andar koi bhi expression interpolate kar sakte hain, aur bina \n ke multi-line strings likh sakte hain. Values string mein convert hoti hain, isliye objects '[object Object]' dikhte hain. Tagged templates mein ek function string ke parts aur values alag-alag paata hai, jo styled-components, GraphQL aur String.raw jaise use cases mein kaam aata hai.
```

### 98. What are tagged template literals, and what arguments does the tag function receive?
A tagged template literal allows a function to process a template literal before the final string is created. The tag function receives the static string portions as its first argument and the evaluated interpolation values as the remaining arguments, commonly captured using ...values.

For example, ``tag`Hello ${name}!` `` gives the tag something conceptually equivalent to `strings = ["Hello ", "!"]` and `values = [name]`. The tag can then transform, validate, escape, format, or combine those pieces to produce a final result.

Tagged templates are used in libraries such as CSS-in-JS solutions and SQL/query builders.
```js
function tag(strings, ...values) {
    console.log("strings:", strings);
    console.log("values:", values);
}

const name = "Priti";
const age = 25;

tag`Hello ${name}, you are ${age} years old.`;


const Button = styled.button`
    color: red;
    padding: 10px;
`;
```
```js

```
### 99. What is the difference between ||=, &&=, and ??=?

[↑ Back to top](#table-of-contents)
Logical assignment operators combine logical short-circuiting with assignment. ||= assigns the right-hand value when the left-hand value is falsy, &&= assigns when the left-hand value is truthy, and ??= assigns only when the left-hand value is null or undefined. The important distinction is that ||= treats values like 0, false, and "" as needing a default, while ??= preserves those valid values and only replaces missing values.

```js
// &&= practical use
// &&= is useful when you want to modify something only if it already exists / is enabled.

let user = {
    isActive: true
};

user.isActive &&= false;

console.log(user.isActive);//false


const data = {};

data.items ??= [];

data.items.push("JavaScript");

console.log(data);//{ items:["javascript"]}

const config = {
    debug: false
};

config.debug ??= true;

console.log(config.debug);//false  Because false isn't nullish.


let enabled = false;

enabled ||= true;

console.log(enabled);//true



if (isLoggedIn) {
    isLoggedIn = false;
}

// Modern:👇

isLoggedIn &&= false;


if (!name) {
    name = "Guest";
}

Modern:

name ||= "Guest";


let a = 0;
let b = "";
let c = null;
let d = false;
let e = undefined;

a ||= 10;
b ??= "Hello";
c ??= "World";
d &&= true;
e ||= 20;

console.log(a); // 10       (0 is falsy → ||= assigns)
console.log(b); // ""       ("" is not nullish → ??= keeps it)
console.log(c); // "World"  (null → ??= assigns)
console.log(d); // false    (false is falsy → &&= does not assign)
console.log(e); // 20       (undefined is falsy → ||= assigns)




Teeno "condition true ho tabhi assign karo" wale shortcuts hain. Condition ||, && aur ?? wali hi hai.

Operator	Assign kab hota hai	Matlab
a ||= b	a falsy ho	"Khaali hai toh bharo"
a &&= b	a truthy ho	"Kuch hai toh update karo"
a ??= b	a null/undefined ho	"Missing hai toh bharo"
Har ek ka example
let a = 0;
a ||= 10;   // 10 ← 0 falsy tha

let b = 0;
b ??= 10;   // 0  ← 0 null/undefined nahi tha

let c = 5;
c &&= c * 2;   // 10 ← 5 truthy tha

let d = 0;
d &&= d * 2;   // 0  ← 0 falsy tha, assign nahi hua
Ek hi value, teeno operators
x pehle	x ||= "new"	x &&= "new"	x ??= "new"
undefined	"new"	undefined	"new"
null	"new"	null	"new"
0	"new"	0	0
""	"new"	""	""
false	"new"	false	false
"old"	"old"	"new"	"old"
Asal mein kya likha hai
a ||= b;   // a || (a = b)
a &&= b;   // a && (a = b)
a ??= b;   // a ?? (a = b)

⚠️ Ye a = a || b nahi hai. Farak: condition fail ho toh assignment hota hi nahi, aur b evaluate bhi nahi hota.

let x = 5;
x ||= expensive();   // expensive() call hi nahi hua

Ye tab matter karta hai jab:

Property par setter ho (setter call nahi hota)
Object frozen ho (bekaar assignment se strict mode mein TypeError nahi aata)
'use strict';
const cfg = Object.freeze({ port: 3000 });
cfg.port ||= 8080;           // ✅ koi error nahi, assign hi nahi hua
cfg.port = cfg.port || 8080; // ❌ TypeError, assignment hua
Real use cases
??=: missing defaults bharna (0/"" safe)
function init(options) {
  options.retries ??= 3;     // retries: 0 diya ho toh 0 hi rahega
  options.timeout ??= 5000;
}
Cache / lazy initialization
const cache = {};
function getUser(id) {
  return (cache[id] ??= fetchUser(id));   // pehli baar fetch, baad mein cache
}
||=: koi bhi khaali value replace
user.displayName ||= "Guest";   // "" naam bhi Guest ban jaayega
&&=: sirf existing value ko transform karna
user.name &&= user.name.trim();      // naam hai tabhi trim
config.items &&= config.items.filter(Boolean);
Kab kya use karein
Zaroorat	Use
0, "", false valid hain, sirf missing bharna hai	??=
Koi bhi falsy value default se replace karni hai	||=
Value hai tabhi update karni hai	&&=
Interview one-liner

"Ye ES2021 ke logical assignment operators hain. a ||= b tab assign karta hai jab a falsy ho, a &&= b jab a truthy ho, aur a ??= b jab a null ya undefined ho. Ye a || (a = b) ke barabar hain, a = a || b ke nahi: condition fail hone par na assignment hota hai, na right side evaluate hoti hai. Defaults ke liye ??= zyada safe hai kyunki wo 0 aur '' ko overwrite nahi karta."
```

### 100. What's the difference between property shorthand and computed property names?

[↑ Back to top](#table-of-contents)

Property shorthand is used when the variable name and object property name are the same. For example, { name } is equivalent to { name: name }.

Computed property names allow us to dynamically determine an object's property name using an expression inside square brackets, such as { [key]: value }. The expression is evaluated at runtime and its result becomes the property key.

```js
Dono ES6 ke object literal features hain, par kaam alag hai:

Property shorthand: jab key ka naam aur variable ka naam same ho, toh ek hi baar likho
Computed property name: key ka naam kisi variable ya expression ki value se banao
Property shorthand
const name = "Asha";
const age = 25;

const user = { name: name, age: age };   // purana
const user2 = { name, age };             // ✅ shorthand
// { name: "Asha", age: 25 }
Key = variable ka naam, value = variable ki value.

Methods ka bhi shorthand hota hai:

const obj = {
  greet: function () { },   // purana
  greet2() { },             // ✅ method shorthand
};
Computed property name
const field = "role";

const user = { [field]: "admin" };   // { role: "admin" }
Key = [ ] ke andar wali value, aur value tum alag se dete ho.

Ek hi variable, dono tareeke
const role = "admin";

const a = { role };     // { role: "admin" }  ← shorthand
const b = { [role]: true };   // { admin: true } ← computed


Dono saath bhi
function handleChange(e) {
  const { name, value } = e.target;
  setForm({ ...form, [name]: value });   // computed key
}

function makeUser(id, name) {
  return { id, name, [`user_${id}`]: true };   // shorthand + computed
}
makeUser(7, "Asha");   // { id: 7, name: "Asha", user_7: true }
Destructuring mein bhi same pattern
const { name } = user;               // shorthand jaisa: key "name" → variable name
const key = "age";
const { [key]: userAge } = user;     // computed: naya naam dena zaroori


"Property shorthand mein jab variable ka naam aur key same ho, toh { name } likhte hain, jo { name: name } ke barabar hai. Computed property names mein key [ ] ke andar kisi variable ya expression ki value se banti hai, jaise { [field]: value }. Shorthand sirf typing kam karta hai aur key fixed hoti hai, jabki computed keys dynamic hoti hain aur Symbols ke liye bhi zaroori hain."
```
### 101. What are Object Shorthand & Computed Keys?
Object shorthand ES6 feature hai jisme same naam ke variable ke liye { name } likhte hain aur methods ke liye greet() {}. Computed keys mein [ ] ke andar expression likhte hain, jiski value runtime par key ban jaati hai, jaise { [field]: value }, jo dynamic keys aur Symbols ke liye use hota hai.

[↑ Back to top](#table-of-contents)

```js
Object shorthand ES6 feature hai jisme same naam ke variable ke liye { name } likhte hain aur methods ke liye greet() {}. Computed keys mein [ ] ke andar expression likhte hain, jiski value runtime par key ban jaati hai, jaise { [field]: value }, jo dynamic keys aur Symbols ke liye use hota hai.
// befor ES6
const name = "Priti";
const age = 25;

const user = {
    name: name,
    age: age
};

console.log(user);

// ES6 let us write 
const user = {
  name,
  age
}
// javascript undastand it 
{
    name: name,
    age: age
}



const name = "Priti";

const user = {
    name
};

// Conceptually JavaScript interprets it as:

const user = {
    name: name
};


// Computed Property Names
// Sometimes you don't know the property name until runtime.
const key = "name";

const user = {
    [key]: "Priti"
};

console.log(user);

{
    name: "Priti"
}
// [key ] means Evaluate key first and use its resulting value as the property name.

// Computed keys become especially useful when creating objects dynamically.

function createUser(key,value){
  return {
    [key]:value
  }
}

const user1= createUser("name","priti")
const user2= createUser("age",24)
console.log(user1)//{name:"priti"}
console.log(user2)// {age:24}


const name = "Priti";
const age = 25;

const methodName = "greet";

const user = {
    name,
    age,

    [methodName]() {
        return `Hello ${this.name}`;
    }
};

console.log(user.greet());

// Computed Keys Can Use Expressions
// The expression inside [] doesnot have to be a variable 


const prefix ='user'
const obj={
  [`${prefix}_name`]:"priti",
  [`${prefix}_age`]:24
}
console.log(obj)
// output 👇
{
    user_name: "priti",
    user_age: 24
}

// computed keys also work with method 
const action ="login"
const user ={
  [action](){
    return "user logged in"
  }
};
console.log(user.login())//user logged in


const environment = "production";

const config = {
    [`${environment}Url`]: "https://api.example.com"
};

console.log(config);



Object shorthand
Jab variable ka naam aur key same ho, toh sirf ek baar likho:

const name = "Asha", age = 25;

const user = {
  name,           // name: name
  age,            // age: age
  greet() { },    // greet: function () { }  (method shorthand)
};
Computed keys
Key ka naam [ ] ke andar kisi variable ya expression se banao:

const field = "role";
const i = 2;

const user = {
  [field]: "admin",          // role: "admin"
  [`item${i}`]: "pen",       // item2: "pen"
  [Symbol.iterator]() { },   // symbol key
};
```




## Functions & Async: HOFs, Callbacks, Promises  setTimeOut setInterval

```js
setTimeout() ek function ko kam se kam itni der baad, ek baar chalane ke liye schedule karta hai. Woh code ko rokta nahi, aage ka code turant chalta rehta hai.

const id = setTimeout(callback, delay, arg1, arg2);

setTimeout((name) => console.log("Hi", name), 1000, "Ravi"); // ~1 sec baad: Hi Ravi
delay milliseconds mein hai (1000 = 1 second), default 0
Return mein timer id milti hai, jisse cancel kar sakte ho: clearTimeout(id)
Internally kya hota hai?

setTimeout JavaScript language ka hissa nahi hai, browser ya Node deta hai. Timer JavaScript ke bahar chalta hai.

console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A, D, C, B
1. "A" print
2. setTimeout → timer browser ko diya, JS aage badha
3. Promise    → C microtask queue mein
4. "D" print  → call stack khaali
5. Event loop: pehle saare microtasks → "C"
6. Phir macrotask queue se timer callback → "B"
Call stack ──► Browser timer ──(delay poora)──► Macrotask queue
    ▲                                                │
    └────────── Event loop (stack khaali ho tab) ────┘
Delay guarantee nahi, minimum hai
setTimeout(() => console.log("timer"), 100);

const start = Date.now();
while (Date.now() - start < 2000) {} // 2 sec tak stack busy
// "timer" ~2 sec baad aayega, 100ms par nahi

Delay poora hone par callback sirf queue mein jaata hai. Stack khaali hone tak wait karta hai.

Iske alawa, 5 level se zyada nested timers mein browser kam se kam 4ms rakhta hai, aur background tabs mein timers aur dheeme ho jaate hain.

Kahan use hota hai?

1. Message kuch der baad hatana

setTimeout(() => toast.remove(), 3000);

2. Debounce: typing rukne par hi search (interview favourite)

function debounce(fn, delay) {
  let id;
  return (...args) => {
    clearTimeout(id);                          // purana timer cancel
    id = setTimeout(() => fn(...args), delay); // naya shuru
  };
}
input.addEventListener("input", debounce(() => search(input.value), 300));

3. await ke saath rukna

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
await sleep(1000);

4. Bhaari kaam ko tukdon mein baantna, taaki UI freeze na ho.

Common traps
Function turant call karna: setTimeout(save(), 1000) ❌ abhi chalega. setTimeout(save, 1000) ✅
var loop: for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0) 3 3 3 deta hai. let se 0 1 2.
this kho jaana: setTimeout(user.greet, 1000) ❌. setTimeout(() => user.greet(), 1000) ✅
try/catch bahar lagana: callback ka error nahi pakdega, kyunki callback baad mein chalta hai. try/catch callback ke andar lagao.
React mein cleanup bhoolna: useEffect se return () => clearTimeout(id) karo.




setTimeout vs setInterval

setTimeout ek baar chalta hai, setInterval baar-baar, jab tak clearInterval(id) na karo. Animation ke liye requestAnimationFrame behtar hai.

Interview one-liner

"setTimeout schedules a callback to run once after at least the given delay. The browser or Node handles the timer, then puts the callback in the macrotask queue. The event loop runs it only when the call stack is empty and the microtasks are done, so the delay is a minimum, not a guarantee."



Yes. A common real project use is an OTP "Resend in 30s" countdown. setTimeout runs only once, so to make a counter, the function schedules itself again each second.

Simple countdown
function countdown(n) {
  console.log(n);
  if (n === 0) return;                  // stop condition
  setTimeout(() => countdown(n - 1), 1000);
}

countdown(3); // 3, 2, 1, 0 (about one per second)
countdown(3) → prints 3 → schedules countdown(2)
   ~1s later → prints 2 → schedules countdown(1)
   ~1s later → prints 1 → schedules countdown(0)
   ~1s later → prints 0 → return, nothing scheduled

This doesn't fill the call stack, because each call finishes before the next one starts.

Real version: Start and Stop

Timers can run late, so counting n - 1 slowly drifts. A reliable timer saves the end time and calculates what is left:

<h1 id="time">30</h1>
<button id="start">Start</button>
<button id="stop">Stop</button>
const time = document.getElementById("time");
let timerId;

function start(seconds) {
  clearTimeout(timerId);                     // avoid two timers at once
  const endTime = Date.now() + seconds * 1000;

  function tick() {
    const msLeft = Math.max(0, endTime - Date.now());
    time.textContent = Math.ceil(msLeft / 1000);

    if (msLeft === 0) {
      time.textContent = "Time's up!";
      return;
    }
    timerId = setTimeout(tick, 250);         // check 4 times a second
  }
  tick();
}

document.getElementById("start").addEventListener("click", () => start(30));
document.getElementById("stop").addEventListener("click", () => clearTimeout(timerId));

Even if the tab is in the background and timers slow down, the next tick shows the correct time.

React version
function Resend() {
  const [left, setLeft] = useState(30);

  useEffect(() => {
    if (left === 0) return;
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);           // cleanup on re-render or unmount
  }, [left]);

  return (
    <button disabled={left > 0} onClick={() => setLeft(30)}>
      {left > 0 ? `Resend in ${left}s` : "Resend OTP"}
    </button>
  );
}

This one uses simple counting, which is fine for a short UI timer. The server must still enforce the real OTP limit.



setInterval() ek function ko har itni der baad, baar-baar chalata hai, jab tak aap clearInterval() se use band na karo.

const id = setInterval(callback, delay, arg1, arg2);

let n = 0;
const id = setInterval(() => {
  n++;
  console.log(n);                  // 1, 2, 3
  if (n === 3) clearInterval(id);  // band karo, warna chalta rahega
}, 1000);
(Upar ki pehli line sirf syntax hai.) Pehli baar callback 1 second baad chalta hai, turant nahi. Turant chahiye to pehle khud ek baar call karo.

Internally kya hota hai?
1. setInterval → timer browser ko diya, JS aage badha
2. Delay poora → callback macrotask queue mein
3. Stack khaali aur microtasks khatam → callback chala
4. Browser agla round schedule karta hai → step 2, baar-baar
setTimeout ki tarah yahan bhi delay guarantee nahi hai. Stack busy ho to callback late chalega.

Callback delay se lamba chale to?
setInterval(() => heavyWork(), 100); // heavyWork 300ms leta hai
Do callbacks ek saath nahi chalte, kyunki JavaScript single-threaded hai.
Browser chhoote hue saare rounds jama nahi karta.
Par callbacks ke beech saans lene ki jagah kam bachti hai, to page atak sakta hai.
Async kaam mein asli dikkat: setInterval await ka wait nahi karta.

// ❌ API 3 sec le, to requests ek doosre par chadh jaayengi
setInterval(async () => { await fetchData(); }, 1000);

// ✅ Pehla poora ho, tab agla
async function poll() {
  try { await fetchData(); } catch (e) { console.error(e); }
  setTimeout(poll, 1000);
}
poll();




Real example: digital clock
const clock = document.getElementById("clock");
const show = () => { clock.textContent = new Date().toLocaleTimeString(); };

show();                             // turant dikhao
const clockId = setInterval(show, 1000);

Aur use: carousel auto-slide, draft auto-save.

React ka famous trap: stale closure
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);     // ❌ count hamesha 0 → 1 par atak jaata hai
    // setCount(c => c + 1); // ✅ hamesha latest value
  }, 1000);
  return () => clearInterval(id); // cleanup zaroori
}, []);

Effect ek baar chala, to callback ne pehle render wala count (0) yaad rakha. Yeh closure ka asar hai.

Common traps
clearInterval bhoolna: callback chalta rehta hai aur uska data memory mein atka rehta hai.
Start par do baar click: do intervals chalne lagte hain. Pehle clearInterval(id) karo.
Time ginne ke liye bharosa karna: dheere-dheere fark aata hai. Date.now() use karo.
Interview one-liner

"setInterval runs a callback repeatedly with a given delay until clearInterval is called. The delay isn't guaranteed, because callbacks wait for the call stack. It doesn't wait for async work, so for polling I prefer recursive setTimeout. In React, I clear it in the effect cleanup and use a functional state update."
```

### 102. Higher-Order Functions

[↑ Back to top](#table-of-contents)
```A Higher-Order Function is a function that takes one or more functions as arguments or returns a function. Common examples in JavaScript are map, filter, and reduce. Higher-order functions are useful for abstraction, code reuse, and functional programming.```

```javascript 

Higher-Order Function (HOF) woh function hai jo in dono mein se kam se kam ek kaam kare:

Function ko argument mein le
Function return kare

Yeh isliye possible hai kyunki JavaScript mein functions first-class hain, yaani unhe baaki values ki tarah variable mein rakh sakte ho, pass kar sakte ho aur return kar sakte ho.

1. Function leta hai
function repeat(n, fn) {       // HOF
  for (let i = 0; i < n; i++) fn(i);
}
repeat(3, i => console.log(i)); // 0, 1, 2
repeat HOF hai, aur jo function andar diya, woh callback hai.

2. Function return karta hai
function multiplyBy(x) {       // HOF
  return n => n * x;           // closure: x yaad rahega
}
const double = multiplyBy(2);
const triple = multiplyBy(3);

double(5); // 10
triple(5); // 15
multiplyBy(2) → return n => n * 2 → double
double(5)     → 5 * 2 → 10


Fayda kya hai?

Common logic ek baar likho, badalne wala hissa bahar se do:

function withLog(fn) {
  return (...args) => {
    console.log("Args:", args);
    return fn(...args);
  };
}
const add = (a, b) => a + b;
const addWithLog = withLog(add);

addWithLog(2, 3); // Args: [2, 3] → 5

add ko badle bina usme logging jud gayi.

Interview favourite: map khud likho
function myMap(arr, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i++) result.push(fn(arr[i], i, arr));
  return result;
}
myMap([1, 2], n => n * 10); // [10, 20]
Common traps
Call karke pass karna: arr.map(double()) ❌, arr.map(double) ✅
HOF aur callback mein confusion: jo function leta hai woh HOF, jo diya jaata hai woh callback.
Pehla call bhoolna: multiplyBy(2) 2 ka double nahi, ek function deta hai. multiplyBy(2)(5) 10 hai.

React mein: Higher-Order Component isi idea par hai: component leta hai, naya component deta hai.

Interview one-liner

"A higher-order function takes a function as an argument, returns a function, or both. It works because functions are first-class values in JavaScript. Examples are map, filter and debounce. They let me reuse common logic and pass in only the part that changes."



function withLog(fn) {
  return (...args) => {
    console.log("Args:", args);
    return fn(...args);
  };
}
// withLog sirf bana hai, abhi chala nahi

const add = (a, b) => a + b;
// add ──► function #1

const addWithLog = withLog(add);
// 1. withLog call hua, fn = #1 (add ka reference, add chala nahi)
// 2. Naya arrow function #2 bana, jo closure mein fn ko yaad rakhta hai
// 3. #2 return hua → addWithLog ──► #2
// Abhi tak kuch print nahi hua

addWithLog(2, 3);
// 1. #2 call hua
// 2. (...args) REST: 2, 3 ko array mein jama kiya → args = [2, 3]
// 3. console.log("Args:", args)  → print: Args: [2, 3]
// 4. fn kahan hai? #2 mein nahi → closure mein mila → #1 (add)
// 5. fn(...args) SPREAD: array ko khola → add(2, 3)
// 6. a = 2, b = 3 → 2 + 3 = 5
// 7. add ne 5 diya → #2 ne wahi 5 return kiya



Do alag calls hain
const addWithLog = withLog(add); // Call 1: fn = add
addWithLog(2, 3);                // Call 2: args = [2, 3]

Call 1: withLog(add)

// fn = add
// return (...args) => { ... }
//   → function BANA aur bahar gaya
//   → andar ki lines abhi NAHI chali
//   → args abhi hai hi nahi

Yaani ab addWithLog mein yeh function rakha hai:

(...args) => {
  console.log("Args:", args);
  return fn(...args);   // fn = add, closure se yaad hai
}

Call 2: addWithLog(2, 3)

// (...args)            → 2 aur 3 array mein jama → args = [2, 3]
// console.log(...)     → print: Args: [2, 3]
// fn(...args)          → array khula → add(2, 3) → 5
// return               → 5 bahar gaya
...args kyun likha?

Kyunki withLog ko nahi pata ki fn kitne arguments lega. ...args kitne bhi arguments jama kar leta hai:


Agar (a, b) => likhte, to yeh sirf do arguments wale functions ke liye sahi chalta. args sirf ek naam hai, ...items bhi likh sakte ho.

Do return hain, dono ka kaam alag
return	Kya bahar bhejta hai	Kab chalta hai
return (...args) => {...}	Naya function	withLog(add) par
return fn(...args)	Result (5)	addWithLog(2, 3) par
Arrow function ki jagah normal function

Yeh bilkul same kaam karta hai, shayad zyada saaf dikhe:

function withLog(fn) {
  function newFunction(...args) {
    console.log("Args:", args);
    return fn(...args);
  }
  return newFunction; // () nahi lagaya, isliye chala nahi, sirf bahar diya
}

Example: withLog ek gift wrapper hai. Andar ka gift (add) wahi hai, bas upar logging ki parat chadh gayi.


To function usi waqt chal jaata, bina arguments ke, aur addWithLog mein function ki jagah uska result aata. Phir addWithLog(2, 3) error deta.

Case 1: return newFunction();
function withLog(fn) {
  function newFunction(...args) {
    console.log("Args:", args);
    return fn(...args);
  }
  return newFunction(); // ❌ () laga diya
}

const addWithLog = withLog(add);
// 1. newFunction() turant chala, koi argument nahi → args = []
// 2. print: Args: []
// 3. fn() → add() → a = undefined, b = undefined
// 4. undefined + undefined → NaN
// 5. addWithLog = NaN   (function nahi, number!)

addWithLog(2, 3);
// NaN(2, 3) → ❌ TypeError: addWithLog is not a function
Case 2: sirf newFunction();, return ke bina
  newFunction(); // ❌ chala, par kuch bahar nahi diya
}

const addWithLog = withLog(add);
// print: Args: []
// add() ka NaN kahin use nahi hua
// withLog mein return nahi → addWithLog = undefined

addWithLog(2, 3); // ❌ TypeError: addWithLog is not a function



Matlab: newFunction chala aur usne result bhi diya, par withLog ne woh result aage nahi bheja. Isliye bahar undefined mila.

function withLog(fn) {
  function newFunction(...args) {
    console.log("Args:", args);
    return fn(...args);    // yeh return sirf newFunction ka hai
  }
  newFunction();           // NaN yahan aaya, kisi ne pakda nahi → kho gaya
}                          // withLog ka apna return nahi → undefined

const addWithLog = withLog(add); // undefined
Har return sirf ek level bahar bhejta hai
add ──return NaN──► newFunction ──return NaN──► withLog ──✗ return nahi──► addWithLog
                                                                          undefined

newFunction ka return value ko withLog ke andar tak laata hai. Wahan se bahar bhejne ke liye withLog ko apna return chahiye.

Rule

JavaScript mein jis function mein return na ho, woh call hone par undefined deta hai. (Ek line wala arrow n => n * 2 alag hai, usmein return apne aap hota hai.)

example
function inner() {
  return 5;
}

function noReturn() {
  inner();          // 5 aaya aur kho gaya
}

function withReturn() {
  return inner();   // 5 aage bheja
}

console.log(noReturn());   // undefined
console.log(withReturn()); // 5


function a() { return "A"; }
function b() { a(); }
function c() { return a(); }
function d() { return a; }

console.log(a());   // ?
console.log(b());   // ?
console.log(c());   // ?
console.log(d()()); // ?


Why d()() gives “A”
You’re right that d() returns the function. But there are two pairs of (), so that returned function is called too:

d()()
// Step 1: d()  → returns a (the function, not called yet)
// Step 2: a()  → the second () calls it → "A"


Code	Result
d	The function d
d()	The function a ← your answer fits here
d()()	"A"

The same thing in two lines:

const x = d(); // x is the function a
x();           // "A"

This is the same pattern as withLog(add)(2, 3): the first () gives a function, the second one runs it.

Rule

Read from left to right. Each () means "call whatever we have so far".

c and d look similar, but differ
function c() { return a(); } // returns a's RESULT → "A"
function d() { return a; }   // returns a ITSELF   → function

So c() and d()() both end up as "A", but in d the caller decides when a runs.


 function greet(name){
return `Hello ${name}`
}
function processUser(callback) {
  callback("Priti");
}
processUser(greet);// Higher-Order Function because it accepts a function.

// Function Returning a Function
function multiplyBy(x) {
  return function (y) {
    return x * y;
  };
}
const double = multiplyBy(2);// multiplyBy is a Higher-Order Function because it returns a function.
console.log(double(5)); // 10

const numbers = [1, 2, 3];

const result = numbers.map(function (num) {
  return num * 2;
});

console.log(result);
// [2, 4, 6]




// ========== 1. Storing a function ==========
const sayA = () => "A";
// The function is created in the heap as #1
// sayA: [ #1 ] ──► #1 () => "A"
// sayA holds an ADDRESS, not the text "A"


// ========== 2. Copy the reference (no parentheses) ==========
let fn = sayA;
// The address #1 is copied into a new box
// sayA: [ #1 ] ──┐
//                ├──► #1 () => "A"
// fn:   [ #1 ] ──┘
console.log(fn === sayA);   // true → same address, same function


// ========== 3. Store the result (with parentheses) ==========
const result = sayA();
// #1 is CALLED, and its return value "A" is stored
// result: [ "A" ]   a primitive value, no address
console.log(typeof fn);     // "function"
console.log(typeof result); // "string"


// ========== 4. Copy from the copy ==========
const backup = fn;
// backup gets the address that fn holds RIGHT NOW: #1
// It is not linked to the variable fn
// sayA, fn, backup: all [ #1 ]


// ========== 5. Reassign one variable ==========
fn = () => "B";
// A NEW function #2 is created, and only fn's box changes
// sayA:   [ #1 ] ──► #1 () => "A"
// backup: [ #1 ] ──► #1
// fn:     [ #2 ] ──► #2 () => "B"
console.log(sayA());     // "A" → not affected
console.log(backup());   // "A" → still holds #1
console.log(fn());       // "B"
console.log(result);     // "A" → a stored value, never changes on its own


// ========== 6. Mutate the shared function ==========
// A function is also an object, so it can have properties
backup.label = "first";
// This changes the function #1 ITSELF, not a box
// Everyone pointing to #1 sees the change
console.log(sayA.label); // "first" → same function #1
console.log(fn.label);   // undefined → fn now points to #2


// ========== 7. The same rules with an object ==========
const user = { name: "Ravi", greet: sayA };
// user: [ #3 ] ──► #3 { name: "Ravi", greet: #1 }
// The property greet holds address #1, like a variable would

const sameUser = user;           // copies address #3
sameUser.name = "Amit";          // MUTATION of object #3
console.log(user.name);          // "Amit" → both see it

let otherUser = user;            // also #3
otherUser = { name: "Neha" };    // REASSIGNMENT → new object #4
console.log(user.name);          // "Amit" → user still #3


// ========== 8. Taking a method out of an object ==========
const greetFn = user.greet;      // copies #1, not called
user.greet = () => "Hello";      // only the property changes, to #5
console.log(greetFn());          // "A" → still #1
console.log(user.greet());       // "Hello"
```
### 103. Callback

[↑ Back to top](#table-of-contents)

```A callback is a function that is passed as an argument to another function and is called by that function at a later time or when a specific operation is completed```
```javascript 
function getUser(callback) {
  console.log("Fetching user...");

  setTimeout(() => {
    const user = {
      id: 1,
      name: "Priti"
    };

    callback(user);
  }, 2000);
}

function showUser(user) {
  console.log("User:", user.name);
}

getUser(showUser);



. Callback kya hai?
Callback ek function hai jo doosre function ko argument mein diya jaata hai, taaki woh use sahi waqt par chalaye.

button.addEventListener("click", () => console.log("Clicked")); // yeh arrow function callback hai
2. Zaroorat kyun padti hai?
A. Async kaam ka result lene ke liye. JavaScript timer ya API ke liye rukta nahi, isliye return se result nahi mil sakta:

function getData() {
  setTimeout(() => { return "data"; }, 1000); // yeh return getData ka nahi hai
}
getData(); // undefined ❌

function getData2(cb) {
  setTimeout(() => cb("data"), 1000);         // ready hone par batao
}
getData2(d => console.log(d)); // ~1 sec baad "data" ✅
B. Events ke liye. User kab click karega, pata nahi. Callback kehta hai: “jab ho, tab yeh chalana”.

C. Code dobara use karne ke liye. filter ka loop ek hi hai, condition aap dete ho:

nums.filter(n => n > 10);
nums.filter(n => n % 2 === 0);
3. Issues kya hain?
A. Callback hell: code andar ghusta jaata hai, padhna mushkil.

login(user => {
  getCart(user, cart => {
    pay(cart, receipt => {
      console.log(receipt);
    });
  });
});
B. Inversion of control: callback dene ke baad control doosre code ke paas chala jaata hai. Woh use do baar chala de, ya kabhi na chalaye, to?

thirdPartyPay(cart, () => chargeCard()); // do baar chala to do baar paise kate ❌
C. Error handling mushkil: bahar ka try/catch async callback ka error nahi pakadta.

try {
  setTimeout(() => { throw new Error("fail"); }, 0);
} catch (e) {
  // yahan kabhi nahi aayega ❌
}
Isliye Node mein har callback ka pehla argument error hota hai: (err, data) => {}. Use har level par check karna padta hai.

D. this kho jaana: setTimeout(user.greet, 1000) mein this user nahi rehta.

Solution: Promise aur async/await
try {
  const user = await login();
  const cart = await getCart(user);
  const receipt = await pay(cart);
} catch (e) {
  console.error(e); // saare errors ek jagah
}

"A callback is a function passed to another function to be called at the right time. We need callbacks for async results, events and reusable logic. Their main problems are callback hell, inversion of control and difficult error handling, which promises and async/await address."



Callback hell tab hota hai jab ek async kaam ke andar doosra, uske andar teesra callback likhna pade. Code seedha neeche jaane ke bajay daayin taraf ghusta jaata hai. Ise Pyramid of Doom bhi kehte hain.

getUser(1, (err, user) => {
  if (err) return showError(err);
  getOrders(user.id, (err, orders) => {
    if (err) return showError(err);
    getDetails(orders[0].id, (err, details) => {
      if (err) return showError(err);
      console.log(details);
    });
  });
});
Yeh banta kyun hai?

Har step ko pichhle ka result chahiye, aur woh result sirf callback ke andar milta hai:

user chahiye   → orders ke liye  → isliye getOrders, user wale callback ke andar
orders chahiye → details ke liye → isliye getDetails, orders wale callback ke andar

Bahar likhoge to result abhi aaya hi nahi hoga:

let user;
getUser(1, (err, u) => { user = u; });
getOrders(user.id, cb); // ❌ TypeError, user abhi undefined hai
Issues kya hain?
Padhna mushkil: kaunsa } kiska hai, samajh nahi aata.
Error handling baar-baar: har level par if (err). Ek bhoole to error chhup jaata hai.
Badalna mushkil: beech mein naya step jodna ho to poora andar ka code khiskana padta hai.
Variable ke naam takraate hain: har level par err pichhle err ko shadow karta hai.
Loop ya condition jodna aur uljha deta hai.

Dhyaan do: program galat nahi hota, chalta hai. Dikkat use padhne, badalne aur debug karne mein hai.

Solution

1. Promise chain: nesting hat jaati hai, ek hi catch

getUser(1)
  .then(user => getOrders(user.id))
  .then(orders => getDetails(orders[0].id))
  .then(details => console.log(details))
  .catch(showError);

2. async/await: sabse saaf

async function showDetails() {
  try {
    const user = await getUser(1);
    const orders = await getOrders(user.id);
    const details = await getDetails(orders[0].id);
    console.log(details);
  } catch (err) {
    showError(err);
  }
}

Dono mein functions ko callback lene ke bajay Promise return karna hoga.



let saved = "empty";

function load(cb) {
  setTimeout(() => cb("Amit"), 100);
}

load(n => { saved = n; });
console.log(saved);                         // ?
setTimeout(() => console.log(saved), 500);  // ?



load call hone par callback chalta nahi, sirf timer lagta hai. Aapne khud pehle sahi kaha tha ki setTimeout ka callback baad mein chalta hai, bas wahi yahan bhi lagana tha.

load(n => { saved = n; });
// Yeh line kehti hai: "100ms baad saved badal dena"
// Yeh NAHI kehti: "saved abhi badal do"

Dry run time ke saath
let saved = "empty";
// 0ms: saved = "empty"

load(n => { saved = n; });
// 0ms: timer 1 laga (100ms), load khatam
//      callback abhi NAHI chala, saved = "empty"

console.log(saved);
// 0ms: print: empty

setTimeout(() => console.log(saved), 500);
// 0ms: timer 2 laga (500ms)

// ~100ms: timer 1 → cb("Amit") → n = "Amit" → saved = "Amit"
// ~500ms: timer 2 → print: Amit
0ms ─────────────── 100ms ──────────────── 500ms
saved = "empty"     saved = "Amit"         print "Amit"
print "empty"
Rule: do round mein socho
Round 1: saara sync code upar se neeche chalao. setTimeout mile to callback ko side mein likh do, chalao mat.
Round 2: ab side wale callbacks time ke hisaab se chalao.

0ms ka timer bhi Round 2 mein hi aata hai.


"The first log prints "empty", because calling load only schedules the callback and the synchronous code continues. After about 100ms the callback sets saved to "Amit", so the log at 500ms prints "Amit"."


function fetchUser(cb) {
  setTimeout(() => cb("Ravi"), 100);
  return "done";
}

const r = fetchUser(name => console.log(name));
console.log(r);
Kya print hoga, kis order mein?
r mein "Ravi" kyun nahi hai?
Hint: return "done" pehle chalta hai ya cb("Ravi")?



Pehli baat bilkul sahi hai: return "done" pehle chalta hai, callback baad mein. Par name milta hai, bas r mein nahi, callback ke andar aur ~100ms baad.


const r = fetchUser(name => console.log(name));
// 1. cb = name => console.log(name)
// 2. setTimeout → timer browser ko diya (100ms), JS ruka nahi
// 3. return "done" → fetchUser khatam, r = "done"

console.log(r);
// 4. print: done

// ... ~100ms baad, stack khaali hai ...
// 5. timer ka arrow function chala → cb("Ravi")
// 6. name = "Ravi" → print: Ravi



fetchUser khatam ho gaya, phir cb kaise mila?

Closure ki wajah se. () => cb("Ravi") fetchUser ke andar bana tha, isliye woh cb ko yaad rakhta hai, chahe fetchUser kab ka return ho chuka ho.

return sirf fetchUser ko khatam karta hai. Jo timer lag chuka hai, use cancel nahi karta.



Isliye name se jo bhi kaam karna hai, callback ke andar karo:

fetchUser(name => {
  console.log("Hello", name); // ✅ yahan name ready hai
});
await se seedha variable mein chahiye to Promise return karo:

function fetchUser() {
  return new Promise(resolve => setTimeout(() => resolve("Ravi"), 100));
}
const name = await fetchUser(); // "Ra




let x = 1;

setTimeout(() => { x = 2; }, 0);
console.log(x);                        // ?

x = 3;
console.log(x);                        // ?

setTimeout(() => console.log(x), 100); // ?
Hint: Round 1 mein x = 2 nahi chalega. Aakhri timer tak x ko sabse baad mein kisne badla?


pehla setTimeout schedule hua. Par schedule hua callback baad mein chalta bhi hai, aur woh x = 2 kar deta hai, 100ms wale print se pehle.



let n = 0;
// n = 0

// ========== ROUND 1: SYNC CODE (runs first) ==========

setTimeout(() => { n = n + 10; }, 50);
// Timer A is scheduled for 50ms. The callback does not run yet.

setTimeout(() => console.log(n), 100);
// Timer B is scheduled for 100ms. The callback does not run yet.

setTimeout(() => { n = n * 2; }, 20);
// Timer C is scheduled for 20ms. The callback does not run yet.

n = 5;
// Sync code, so it runs immediately: n = 5

console.log(n);
// Sync code, so it prints first → 5

// ========== ROUND 2: TIMERS (run in order of delay) ==========

// ~20ms:  Timer C runs (the last one in the code, but the shortest delay)
//         n = n * 2  → 5 * 2   → n = 10     (nothing printed)

// ~50ms:  Timer A runs (the first one in the code)
//         n = n + 10 → 10 + 10 → n = 20     (nothing printed)

// ~100ms: Timer B runs (the middle one in the code, longest delay)
//         console.log(n) → prints 20
```


### 104. Callback Hell

[↑ Back to top](#table-of-contents)
```Callback Hell occurs when multiple asynchronous operations are (nested inside each other) handled through deeply nested callbacks. It makes code difficult to read, maintain, debug, and handle errors. Promises and async/await help flatten this structure and make asynchronous code easier to manage.```

```javascript
// 1 login user 
function loginUser(callback){
setTimeout(()=>{
    console.log("user Logged in")
    const user={
        id:1,
        name:"priti"
    }
    callback(user)
},1000)
}
// 2 get user details 
function getUser(user,callback){
    setTimeout(()=>{
        console.log("getting user details ")
        const userData={
            ...user,
            email:"priti@gmail.com"
        };
        callback(userData)
    },1000)
}

// 3 get orders 
function getOrders(userData,callback){
    setTimeout(()=>{
        console.log("Getting orders...");
        const orders=[
            {
                id:101,
                product:"laptop",
                price:50000,
            },
             {
        id: 102,
        product: "Phone",
        price: 30000
      },
        ]
        callback(orders)
    },1000)

}

// 4. Get payment
function getPayment(orders, callback) {
  setTimeout(() => {
    console.log("Processing payment...");

    const payment = {
      orderId: orders[0].id,
      amount: orders[0].price,
      status: "success"
    };

    callback(payment);
  }, 1000);
}


// 5. Send email
function sendEmail(payment, callback) {
  setTimeout(() => {
    console.log(
      `Email sent. Payment status: ${payment.status}`
    );

    callback();
  }, 1000);
}

loginUser((user) => {
  getUser(user, (userData) => {
    getOrders(userData, (orders) => {
      getPayment(orders, (payment) => {
        sendEmail(payment, () => {
          console.log("Done");
        });
      });
    });
  });
});
```
````Here each asynchronous operation depends on the result of the previous operation. Because each callback is nested inside the previous callback, the code becomes deeply nested and difficult to maintain. This is called callback hell.```



### 105. Promises

[↑ Back to top](#table-of-contents)
```A Promise represent future result```
A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three
states: pending, fulfilled, and rejected. resolve() fulfills the Promise, reject() rejects it, and .then(), .catch(),
and .finally() register callbacks to handle those outcomes. Every call to .then() returns a new Promise, which enables
Promise chaining
```javascript 
// let promise = new Promise(); // ❌ TypeError: Promise resolver undefined is not a function (executor is required)
let promise = new Promise((resolve,reject)=>{
    resolve("Pizza Delivered");
})
promise.then((result)=>{
    console.log(result)
})
// Promise{
//state:"pending"
// value:undefined
//}
// after resolve  
// Promise{
//state:"fulfilled"
// value:"pizza Delivered"
//}
// then() return a new promise 

```
```javascript
function loginUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = true;

      if (success) {
        resolve({
          id: 1,
          name: "Priti"
        });
      } else {
        reject("Login failed");
      }
    }, 2000);
  });
}

loginUser()
  .then((user) => {
    console.log("User:", user);
  })
  .catch((error) => {
    console.log("Error:", error);
  });




A Promise is an object that represents the future result of an async operation. You don't have the value yet, but you will get either the value or an error.

An analogy: you order food and get a token. The token isn't the food, but it promises that you'll get the food (fulfilled) or a "sorry, not available" (rejected). Until then it is pending.

The three states
             resolve(value) ──► fulfilled ──► .then()
pending ────┤
             reject(error)  ──► rejected  ──► .catch()

Once a promise is fulfilled or rejected, it never changes again


function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, name: "Ravi" });
      else reject(new Error("Invalid id"));
    }, 100);
  });
}

getUser(1)
  .then(user => console.log(user.name))     // "Ravi"
  .catch(err => console.error(err.message)) // runs only on failure
  .finally(() => console.log("Done"));      // runs either way




  Real uses
1. Call an API (fetch already returns a promise)

async function loadUsers() {
  try {
    const res = await fetch("/api/users");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Could not load users:", err.message);
    return [];
  }
}
await is a cleaner way to write .then. Check res.ok, because fetch doesn’t reject on a 404 or 500.

2. Steps that depend on each other

const user = await getUser(1);
const orders = await getOrders(user.id);
3. Independent requests at the same time

const [user, products] = await Promise.all([getUser(1), getProducts()]);
// two 1-second requests take about 1 second, not 2


Common traps
Forgetting return in a chain: the next .then gets undefined.
Forgetting await: you get a Promise object instead of the value.
Thinking it's all async: the function inside new Promise(...) runs immediately. Only the .then callbacks run later, as microtasks.




the function inside new Promise(...) (the executor) runs immediately, and the .then callback runs later as a microtask.

Why the difference?
The executor starts the work, so JavaScript calls it right away, like a normal function.
The .then callback needs the result, and it always waits until the current code finishes, even if the result is already there. This keeps the order predictable.



console.log("1");
// Sync → prints 1

const p = new Promise(resolve => {
  console.log("2");
  resolve("3");
});
// 1. A promise object is created: { state: pending, value: undefined }
// 2. The executor is called NOW → prints 2
// 3. resolve("3") → { state: fulfilled, value: "3" }
//    No .then is attached yet, so nothing is queued

p.then(v => console.log(v));
// p is already fulfilled → the callback goes into the MICROTASK queue
// It does not run yet

setTimeout(() => console.log("4"), 0);
// Timer is given to the browser → its callback goes to the MACROTASK queue

console.log("5");
// Sync → prints 5

// ----- Sync code done, call stack is empty -----
// Microtask queue: v => console.log(v) with v = "3" → prints 3
// Macrotask queue: timer callback                   → prints 4


.then(cb) checks the state:

The pending case
const p = new Promise(resolve => {
  setTimeout(() => resolve("data"), 100);
});
// Executor runs now: it only starts a timer. State: pending

p.then(v => console.log(v));
// Pending → the callback is STORED inside p

console.log("end");
// prints: end

// ~100ms: the timer runs resolve("data")
//   → state: fulfilled, value: "data"
//   → the stored callback moves to the microtask queue
//   → it runs → prints: data
A very small version of the idea
class MiniPromise {
  state = "pending";
  value = undefined;
  callbacks = [];

  constructor(executor) {
    const resolve = (value) => {
      if (this.state !== "pending") return;  // settles only once
      this.state = "fulfilled";
      this.value = value;
      this.callbacks.forEach(cb => queueMicrotask(() => cb(value)));
    };
    executor(resolve);                       // runs immediately
  }

  then(cb) {
    if (this.state === "fulfilled") queueMicrotask(() => cb(this.value));
    else this.callbacks.push(cb);            // wait for resolve
  }
}

This leaves out errors and chaining. The real .then also returns a new promise.


const p = new Promise(resolve => {
  console.log("A");
  resolve("B");
  console.log("C");
  resolve("D");
});

p.then(v => console.log(v));
console.log("E");


Hint: does resolve stop the executor like return does? And can a promise settle twice?

A C E  B D

A C E B is right, and in the right order. But D never prints. Score: 8/10

You correctly saw that resolve doesn't stop the executor (so C prints) and that .then runs after the sync code (so E comes before B).

Why does D not print?

A promise settles only once. The first resolve("B") locks it, so resolve("D") is silently ignored, with no error.

const p = new Promise(resolve => {
  console.log("A");   // prints A
  resolve("B");       // state: pending → fulfilled, value: "B" (locked)
  console.log("C");   // resolve is not return, so this runs → prints C
  resolve("D");       // already settled → ignored
});

p.then(v => console.log(v));
// p is fulfilled → ONE callback queued, with v = "B"

console.log("E");     // prints E

// Microtask: prints B

Output: A C E B

There is a second reason: one .then callback runs at most once for a promise. There is only one console.log(v), so it can print only one value.



resolve vs return
Settles the promise	Stops the executor
resolve(x)	✅	❌
return	❌	✅
return resolve(x)	✅	✅
That is why you often see return resolve(x) or return reject(err) in real code: it prevents the lines below from running by mistake.

It works the same with reject
new Promise((resolve, reject) => {
  resolve("ok");
  reject(new Error("fail")); // ignored, already fulfilled
});





Promise ke methods do tarah ke hain:

Instance methods: kisi promise par lagte hain, jaise p.then()
Static methods: Promise par khud lagte hain, jaise Promise.all()


1. Instance methods
Method	Kab chalta hai	Kya karta hai
.then(fn)	Fulfilled	Value lekar agla kaam
.catch(fn)	Rejected	Error sambhalta hai
.finally(fn)	Dono mein	Cleanup, jaise loader band
fetchUser()
  .then(user => console.log(user))
  .catch(err => console.error(err))
  .finally(() => hideLoader());

finally ko value nahi milti, aur woh value aage waise hi bhej deta hai.


2. Static methods
Is demo helper ke saath:

const wait = (ms, v, fail = false) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));
Promise.resolve(v) / Promise.reject(e): turant settled promise

Promise.resolve(5).then(v => console.log(v)); // 5
Promise.all: saare chahiye. Ek fail → poora fail

await Promise.all([wait(100, "A"), wait(200, "B")]); // ["A", "B"]
await Promise.all([wait(100, "A"), wait(50, "X", true)]); // ❌ reject: "X"
Promise.allSettled: sabka result, pass ho ya fail

await Promise.allSettled([wait(100, "A"), wait(50, "X", true)]);
// [ { status: "fulfilled", value: "A" },
//   { status: "rejected", reason: "X" } ]
Promise.race: jo pehle settle ho, pass ya fail

await Promise.race([
  fetch("/api/data"),
  wait(5000, new Error("Timeout"), true),
]); // 5 sec mein jawab nahi aaya to timeout
Promise.any: jo pehle pass ho. Sab fail → AggregateError

await Promise.any([wait(100, "X", true), wait(200, "B")]); // "B"










Setup: fake APIs
// Simulates a network request: succeeds or fails after `ms` milliseconds
function fakeApi(name, ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error(`${name} failed`));
      else resolve(`${name} data`);
    }, ms);
  });
}
1. .then(), .catch(), .finally(): one request

Definitions: then runs on success, catch runs on failure, and finally runs either way.

console.log("Loading...");

fakeApi("Profile", 100)
  .then(data => console.log("✅", data))     // success
  .catch(err => console.log("❌", err.message)) // failure
  .finally(() => console.log("Loader hidden")); // always
0ms:   prints "Loading...", the request starts
100ms: succeeds → then  → "✅ Profile data"
       catch is skipped (no error)
       finally         → "Loader hidden"
2. Promise.all(): the home page needs everything

Definition: waits for all promises to succeed and gives their results in input order. If any fails, it rejects immediately.

async function loadHomePage() {
  try {
    const [user, products, cart] = await Promise.all([
      fakeApi("User", 300),
      fakeApi("Products", 100),
      fakeApi("Cart", 200),
    ]);
    console.log("Home ready:", user, products, cart);
  } catch (err) {
    console.log("Home failed:", err.message);
  }
}
loadHomePage();
0ms:   all three requests start TOGETHER
100ms: Products succeeds → wait for the others
200ms: Cart succeeds     → wait
300ms: User succeeds     → all done
Result: ["User data", "Products data", "Cart data"]  (input order)
Total ≈ 300ms, not 100 + 200 + 300 = 600ms

If Cart failed at 200ms: all would reject at 200ms with "Cart failed", and the catch would run. User would still finish in the background, but its result would be ignored.

3. Promise.allSettled(): upload several photos

Definition: waits for every promise and always resolves with a report. Nothing is thrown away when one fails.

async function uploadPhotos() {
  const results = await Promise.allSettled([
    fakeApi("photo1.jpg", 100),
    fakeApi("photo2.jpg", 150, true), // this one fails
    fakeApi("photo3.jpg", 200),
  ]);

  results.forEach((r, i) => {
    if (r.status === "fulfilled") console.log(`✅ Photo ${i + 1} uploaded`);
    else console.log(`❌ Photo ${i + 1}: ${r.reason.message}`);
  });
}
uploadPhotos();
100ms: photo1 succeeds → recorded
150ms: photo2 fails    → recorded (does NOT stop the others)
200ms: photo3 succeeds → recorded, all done
Result:
  [ { status: "fulfilled", value: "photo1.jpg data" },
    { status: "rejected",  reason: Error("photo2.jpg failed") },
    { status: "fulfilled", value: "photo3.jpg data" } ]
Output: ✅ Photo 1, ❌ Photo 2, ✅ Photo 3

With Promise.all, one failed photo would have lost the other two results.

4. Promise.race(): a timeout for a slow request

Definition: settles with whichever promise settles first, success or failure.

function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Request timed out")), ms)
  );
}

async function loadReviews() {
  try {
    const data = await Promise.race([
      fakeApi("Reviews", 3000), // slow server
      timeout(1000),            // give up after 1 second
    ]);
    console.log(data);
  } catch (err) {
    console.log("❌", err.message);
  }
}
loadReviews();
0ms:    both start
1000ms: timeout rejects → first to settle → race rejects
        prints: ❌ Request timed out
3000ms: Reviews finishes, but it's too late and is ignored

If Reviews took only 500ms, it would settle first and its data would be printed.

5. Promise.any(): the fastest working server

Definition: resolves with the first success and ignores failures. It rejects only if all fail, with an AggregateError.

async function loadImage() {
  try {
    const image = await Promise.any([
      fakeApi("Server India", 300),
      fakeApi("Server US", 100, true), // down
      fakeApi("Server EU", 200),
    ]);
    console.log("Loaded from:", image);
  } catch (err) {
    console.log("All servers failed:", err.errors.length);
  }
}
loadImage();
100ms: US fails     → ignored, keep waiting
200ms: EU succeeds  → first SUCCESS → any resolves
       prints: Loaded from: Server EU data
300ms: India finishes, but it's ignored

race would have rejected at 100ms with the US failure. any skipped it and waited for EU.

6. Promise.resolve() and Promise.reject(): a cache

Definitions: create a promise that is already fulfilled or already rejected.

const cache = new Map();

function getProduct(id) {
  if (id <= 0) return Promise.reject(new Error("Invalid id"));
  if (cache.has(id)) return Promise.resolve(cache.get(id)); // no network call

  return fakeApi(`Product ${id}`, 200).then(data => {
    cache.set(id, data);
    return data;
  });
}

await getProduct(7); // ~200ms, from the "network"
await getProduct(7); // instant, from the cache

The caller always gets a promise, so it can use await the same way in every case
```


### 106. Promise Chain

[↑ Back to top](#table-of-contents)
```Promise chaining is the process of connecting multiple .then() handlers so that the result of one asynchronous operation is passed to the next operation in sequence.```

```javascript
loginUser((user) => {
  getUser(user, (userData) => {
    getOrders(userData, (orders) => {
      getPayment(orders, (payment) => {
        sendEmail(payment, () => {
          console.log("Done");
        });
      });
    });
  });
});
// Promise version — here each function (loginUser, getUser, ...) must RETURN a Promise instead of taking a callback
loginUser()
  .then((user) => getUser(user))
  .then((userData) => getOrders(userData))
  .then((orders) => getPayment(orders))
  .then((payment) => sendEmail(payment))
  .then(() => {
    console.log("Done");
  })
  .catch((error) => {
    console.log(error);
  });
  ```Promise chaining allows multiple asynchronous operations to be executed sequentially by returning a Promise from each .then() and passing its resolved value to the next .then().```
```
```javascript
#  Promise.all()
let p1= Promise.resolve("user");
let p2= Promise.resolve("oder");
let p3 = Promise.resolve("message");
Promise.all([p1,p2,p3]).then((result)=>{
    console.log(result) // ["user", "oder", "message"]
}).catch((err)=>{
    console.log(err)
})
//everyone must finish successfully
// if one Promise fails everything fails
// JavaScript doesn't wait for the remaining results once it knows the combined Promise must reject
const [user,post,comment]= await Promise.all([
    fetchUser(),
    fetchPost(),
    fetchComments()
])
```
instead of writting one by one 
```javascript
Promise.allSettled()
// Evene if one API fails 
// You still want all result


let p1= Promise.resolve("user");
let p2= Promise.reject("oder");// fails
let p3 = Promise.resolve("message");
Promise.allSettled([p1,p2,p3]).then((result) => console.log(result));
// 
[
{ status: "fulfilled", value: "user" },
{ status: "rejected", reason: "oder" },
{ status: "fulfilled", value: "message" }
]
// ````nothing fails you recieve the status of evry Promise```


Promise.race()//hoerver finishes FIRST wins
let p1 = new Promise((resolve) => {
setTimeout(() => resolve("A Promise"), 3000);
});
let p2= new Promise(
(resolve) => setTimeout(() => resolve("B Promise"), 1000)
);
Promise.race([p1, p2]).then((result) => console.log(result));
// outpiut- B Promise



Promise.any()// Any First success wins, ignore Failures

let pr1 = Promise.reject("Serve 1");
let pr2 = Promise.resolve("SErver2 ");
let pr3 = Promise.resolve("Server 3");
Promise.any([pr1, pr2, pr3]).then((res) => console.log(res));// "SErver2 "  (first FULFILLED promise)

// it ignored server 1 because it failed
//what if all fail?   
// Promise.any([
// Promise.reject("SA"),
// Promise.reject("AA")
// ]).catch(err => console.log(err)) 
//AggregateError: All promises were rejected

Promise.all() waits for all Promises to fulfill. If even one Promise rejects, the returned Promise rejects immediately with that rejection reason.

Promise.allSettled() waits for every Promise to settle and returns the status and result of each Promise, whether fulfilled or rejected.

Promise.race() settles as soon as the first Promise settles, whether that first Promise fulfills or rejects.

Promise.any() fulfills when the first Promise fulfills and rejects with an AggregateError only when all Promises reject.

```

Promise.resolve() creates a resolved Promise from a value or an existing Promise
```javascript
Promise.resolve("Success")
  .then((value) => console.log(value));//Success
  ```
Promise.reject() creates a rejected Promise with the provided reason."
```javascript
Promise.reject("Something went wrong")
  .catch((error) => console.log(error));



const p = new Promise((resolve, reject) => {
  reject("X");
  resolve("Y");
  console.log("1");
});

p.then(v => console.log("then", v))
 .catch(e => console.log("catch", e))
 .then(() => console.log("after"));

console.log("2");

1, 2 and catch X are right, and so is your reason: reject came first, so resolve("Y") is ignored. But the chain doesn't stop there: after prints too.


1
2
catch X
after
Why does after print?
.catch() handles the error. It also returns a new promise, and that one is fulfilled if the catch callback finishes without throwing. So the next .then runs.

It works like try/catch: the code after the catch block continues.

Dry run
const p = new Promise((resolve, reject) => {
  reject("X");        // pending → rejected, value "X" (locked)
  resolve("Y");       // ignored
  console.log("1");   // reject doesn't stop the executor → prints 1
});

p.then(v => console.log("then", v))      // p is rejected → skipped, error passes on
 .catch(e => console.log("catch", e))    // catches it → prints: catch X
                                         // returns undefined → new promise FULFILLED
 .then(() => console.log("after"));      // fulfilled → prints: after

console.log("2");     // sync → prints 2 before any callback



p rejected
   │
 .then   ── skipped ──┐   error track
                      ▼
 .catch  ── handles "X" ──┐
                          ▼   back on the success track
 .then   ── prints "after"



 To keep the error going

Throw it again inside catch:

.catch(e => {
  console.log("catch", e);
  throw e;                           // still rejected
})
.then(() => console.log("after"));   // skipped now

You then need another .catch at the end, or you get an unhandled rejection.








Promise chain matlab ek ke baad ek kai .then() lagana, jahan har step ka result agle step ko milta hai. Yeh isliye chalta hai kyunki har .then() ek naya promise return karta hai.

Promise.resolve(2)
  .then(v => v * 5)               // 10
  .then(v => v + 1)               // 11
  .then(v => console.log(v));     // print: 11
2 ──► [×5] ──10──► [+1] ──11──► [print]
Callback jo return kare, agle ko wahi milta hai



fetch("/api/users/1")
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();                     // promise return → chain wait karegi
  })
  .then(user => fetch(`/api/orders/${user.id}`))
  .then(res => res.json())
  .then(orders => console.log(orders))
  .catch(err => console.error(err.message)) // upar kahin bhi error ho, yahan aayega
  .finally(() => hideLoader());             // dono haal mein



  Common traps
1. return bhoolna (sabse common)

getUser(1)
  .then(user => { getOrders(user.id); })  // ❌ { } hai, return nahi
  .then(orders => console.log(orders));   // undefined
Fix: .then(user => getOrders(user.id))

2. Nesting karna: .then ke andar .then likhne se callback hell wapas aata hai. Promise return karo, chain seedhi rakho.

3. Ek hi promise par alag-alag .then, chain nahi hai

const p = Promise.resolve(1);
p.then(v => v + 1);
p.then(v => console.log(v)); // 1, kyunki yeh p se juda hai, pichhle .then se nahi


Promise chaining works because then returns a new promise. Whatever the callback returns becomes the input for the next step, and if it returns a promise, the chain waits for it. An error skips ahead to the nearest catch, so one catch can cover the whole chain.

Promise.resolve(1)
  .then(v => { console.log(v); return v + 1; })            // print 1, aage 2
  .then(v => { console.log(v); throw new Error("Oops"); }) // print 2, error
  .then(v => console.log("skip?", v))                      // skip
  .catch(e => { console.log(e.message); return 10; })      // print Oops, aage 10
  .then(v => console.log(v));                              // print 10
// Output: 1, 2, Oops, 10
```

### 107. Can a Promise change its state after it is fulfilled or rejected?

[↑ Back to top](#table-of-contents)
No. A Promise starts in the pending state and can transition only once to either fulfilled or rejected. Once it becomes fulfilled or rejected, it is settled and its state is immutable. Any subsequent calls to resolve() or reject() are ignored.

```js
No. Once a promise is fulfilled or rejected, it is settled, and neither its state nor its value can change again.

const p = new Promise((resolve, reject) => {
  resolve("first");            // pending → fulfilled, locked
  resolve("second");           // ignored
  reject(new Error("fail"));   // ignored
  throw new Error("oops");     // also ignored, already settled
});

p.then(v => console.log(v));   // "first"

The later calls are ignored silently, without an error.


Allowed changes
pending ──► fulfilled   ✅
pending ──► rejected    ✅
fulfilled ──► rejected  ❌
rejected ──► fulfilled  ❌
settled ──► pending     ❌
Why is it designed this way?
Reliable results: everyone who uses the promise gets the same value.
No double runs: a callback can't fire twice, which was a real risk with plain callbacks.
Late listeners work: you can attach .then much later and still get the result.
p.then(v => console.log(v)); // "first"
p.then(v => console.log(v)); // "first" again, same saved value
"But catch turns a rejection into success?"

It doesn't change the original promise. It returns a new one:

const p1 = Promise.reject("X");
const p2 = p1.catch(() => "recovered");

// p1 → still rejected with "X"
// p2 → a different promise, fulfilled with "recovered"
p1 === p2; // false
Two fine points

1. The value is locked, but an object inside it isn't frozen:

const user = { name: "Ravi" };
const p3 = Promise.resolve(user);
user.name = "Amit";
p3.then(u => console.log(u.name)); // "Amit", same object reference

2. Resolved is not always fulfilled. If you resolve with another promise, yours follows it and stays pending until that one settles:

new Promise(resolve => {
  resolve(new Promise(r => setTimeout(() => r("done"), 1000))); // pending for ~1s
  resolve("other"); // ignored, it's already locked to the first one
});

Need to try again? You can't restart a promise. Call the function again to create a new one, for example to retry a failed request.
```


### 108. What happens when you return a value, return a Promise, or throw an error inside .then()?

[↑ Back to top](#table-of-contents)
.then() always returns a new Promise. If the callback returns a normal value, the new Promise fulfills with that value, conceptually through Promise.resolve(). If the callback returns a Promise, the new Promise adopts the state of that returned Promise and waits for it to settle. If the callback throws an error, the new Promise becomes rejected with that error. This behavior allows us to build Promise chains where values flow forward and errors propagate down to .catch().
```js
.then() always returns a new promise, and what your callback does decides how that new promise settles:

Promise.resolve("Start")
    .then((value) => {
        console.log(value);

        throw new Error("Something failed");
    })
    .then((value) => {
        console.log("This will NOT execute");
    })
    .catch((error) => {
        console.log("Caught:", error.message);
    });

1. Return a value
Promise.resolve(1)
  .then(v => v + 1)
  .then(v => console.log(v)); // 2
2. Return a promise

The chain waits and passes on the result, not the promise object:

const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));

Promise.resolve(1)
  .then(v => wait(1000, v + 1)) // chain pauses for about 1 second
  .then(v => console.log(v));   // 2, not a Promise

If the returned promise rejects, the chain goes to .catch.

3. Throw an error
Promise.resolve(1)
  .then(() => { throw new Error("Oops"); })
  .then(() => console.log("skipped"))
  .catch(e => console.log(e.message)); // "Oops"

Accidental errors work the same way: undefined.name inside a .then also goes to .catch.


    Common traps

1. Returning an error is not throwing it

.then(() => new Error("fail"))          // ❌ a normal value, next .then runs
.then(() => { throw new Error("fail"); }) // ✅ goes to .catch

2. Forgetting to return the promise

.then(v => { wait(1000, v); }) // ❌ the chain doesn't wait, next gets undefined

3. Throwing inside a setTimeout: the chain can't catch it, because that callback runs later, outside the .then. Use a promise and call reject instead.

The same rules apply inside .catch(): if it returns a value, the chain is back on the success track.
```


### 109. What is the difference between sequential await and Promise.all()? When would you use each?

[↑ Back to top](#table-of-contents)
In sequential execution, each await waits for the previous asynchronous operation to complete before starting the next one. For example, await a(); await b(); means b() isn't called until a() has resolved.

With Promise.all(), the asynchronous operations are started before we await their combined result. For example, await Promise.all([a(), b()]) starts both operations without waiting for the first one to finish, so independent operations can overlap and usually complete faster.

I use sequential execution when the second operation depends on the result of the first, and Promise.all() when the operations are independent and I need all their results.
```js
const user = await getUser();
const posts = await getPosts();

const [user, posts] = await Promise.all([
    getUser(),
    getPosts()
]);

Sequential await starts each task only after the previous one finishes. Promise.all() waits for tasks that are already running at the same time.

const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));

// Sequential: about 2 seconds
const a = await wait(1000, "A");
const b = await wait(1000, "B"); // starts after A is done

// Promise.all: about 1 second
const [x, y] = await Promise.all([wait(1000, "A"), wait(1000, "B")])



When to use each?

Sequential: when a step needs the previous result, or order matters

const user = await getUser(1);
const orders = await getOrders(user.id); // needs user

Promise.all: when tasks are independent and you need all of them

const [user, products, offers] = await Promise.all([
  getUser(1), getProducts(), getOffers(),
]);

Often you need both:

const user = await getUser(1);            // first
const [orders, address] = await Promise.all([
  getOrders(user.id), getAddress(user.id), // then together
]);
Common traps

1. await inside the array makes it sequential again

await Promise.all([await getA(), await getB()]); // ❌ one by one
await Promise.all([getA(), getB()]);             // ✅

2. map with async returns promises

const users = ids.map(async id => getUser(id));            // ❌ array of promises
const users2 = await Promise.all(ids.map(id => getUser(id))); // ✅

3. One failure loses all results. To keep the successful ones, use Promise.allSettled.

4. Too many at once: 1,000 requests together can hit rate limits. Send them in smaller batches.

A fine point: Promise.all doesn't start anything. Tasks start when you call the functions. And JavaScript still runs on one thread: it's the waiting (network, timers) that overlaps, so this doesn't speed up heavy calculations.





async/await Promise par hi bana hai, bas likhne ka tareeka saaf hai. Isliye await aur .then ka order ka rule same hai. setTimeout ka callback alag queue mein jaata hai, isliye baad mein chalta hai.

Same kaam, teen tareeke
// Callback
getUser(1, (err, user) => {
  if (err) return console.error(err);
  console.log(user);
});

// Promise
getUser(1).then(user => console.log(user)).catch(console.error);

// async/await
async function show() {
  try {
    const user = await getUser(1);
    console.log(user);
  } catch (err) { console.error(err); }
}


Order kaise chalta hai?
1. Sync code  (async function ka pehle await tak ka hissa bhi)
2. Microtasks (.then callbacks, aur await ke baad wala code)
3. Macrotasks (setTimeout callbacks)
Dry run
console.log("1");
setTimeout(() => console.log("2"), 0);   // callback

async function run() {
  console.log("3");
  await null;
  console.log("4");
}
run();

Promise.resolve().then(() => console.log("5"));
console.log("6");


"1"          → print 1
setTimeout   → "2" macrotask queue mein
run()        → print 3  (await se pehle sab sync hai)
await null   → run RUKA, baaki hissa ("4") microtask queue mein
               control bahar wapas aaya
.then        → "5" microtask queue mein
"6"          → print 6
Microtasks   → 4, phir 5
Macrotask    → 2


Output: 1 3 6 4 5 2

4, 5 se pehle isliye, kyunki woh queue mein pehle gaya. await ko .then par koi priority nahi hai.

await kya rokta hai?

Sirf usi async function ko, poore JavaScript ko nahi. await ke baad ka code samjho .then ke andar hai:

await x;
console.log("4");
// lagbhag barabar:
Promise.resolve(x).then(() => console.log("4"));
Common traps
"async function poora baad mein chalta hai" galat hai. Pehle await tak turant chalta hai.
await bhoolna: const u = getUser(1) mein user nahi, Promise milta hai.
"Har callback macrotask hota hai" galat hai. map ka callback sync hai.





```


### 110. What's the difference between .catch() and try/catch with async/await, and what happens if you forget to await a Promise inside a try block?

[↑ Back to top](#table-of-contents)
.catch() handles rejected Promises in a Promise chain. With async/await, a rejected Promise can be caught using try/catch when the Promise is awaited inside the try block.

A key difference is that try/catch doesn't automatically catch an asynchronous Promise rejection just because the Promise was created inside the try block. If I forget to use await, the Promise can reject later after the try block has already completed, so the local catch won't handle that rejection.

Therefore, for an awaited asynchronous operation, I would write try { await operation(); } catch (error) { ... }, or explicitly attach .catch() to the Promise.

```js
Both handle a rejected promise. .catch() is a method attached to a promise chain. try/catch is normal JavaScript syntax, and it catches a rejection only when you await the promise inside try.

// .catch()
getUser(1)
  .then(user => console.log(user))
  .catch(err => console.error(err.message));

// try/catch
async function show() {
  try {
    const user = await getUser(1);
    console.log(user);
  } catch (err) {
    console.error(err.message);
  }
}

You can combine them to give one call a fallback:

const user = await getUser(1).catch(() => null); // null on failure
What if you forget await?

The catch block doesn't run, and you get an unhandled rejection.

const fail = () => Promise.reject(new Error("Oops"));

async function test() {
  try {
    fail();                   // ❌ no await
    console.log("success?");
  } catch (err) {
    console.log("caught");
  }
}
test();
1. fail() returns a rejected promise. Nothing is thrown
2. "success?" prints
3. try ends normally, so catch is skipped
4. Nobody handled the rejection → unhandled rejection

Browsers log Uncaught (in promise) Error: Oops. In Node, the process exits by default.

Why? A rejected promise is just an object. await is what turns the rejection into a thrown error at that line, and try/catch only sees thrown errors.

The tricky one: return vs return await
async function a() {
  try { return fail(); }            // ❌ this catch doesn't run
  catch { return "handled"; }
}

async function b() {
  try { return await fail(); }      // ✅ this catch runs
  catch { return "handled"; }
}

In a, the promise leaves the function before it's checked, so the caller has to handle the error. Inside try, use return await.

Another common trap: forEach
try {
  ids.forEach(async id => { await save(id); }); // ❌ errors are not caught here
} catch (e) {}

try {
  await Promise.all(ids.map(id => save(id)));   // ✅
} catch (e) {}

The ESLint rule no-floating-promises (from typescript-eslint) helps find missing awaits.

Interview one-liner

".catch() handles rejections in a promise chain, while try/catch handles them in async functions because await converts a rejection into a thrown error. Without await, the try block finishes normally, catch never runs, and the error becomes an unhandled rejection."
```

### 111. What actually happens with async/await?

[↑ Back to top](#table-of-contents)
async/await looks synchronous, but it does not block JavaScript's main thread. It is essentially a cleaner syntax built on top of Promises + the Event Loop + Microtask Queue.
```js
async function getData() {
    const result = await fetch("/users");

    console.log(result);
}

getData();
```
await pause async function not the entire javascript program/code 
Call async function
      ↓
Function starts executing
      ↓
fetch() returns Promise
      ↓
await sees Promise
      ↓
PAUSE async function
      ↓
async function immediately returns Promise
      ↓
JavaScript continues executing other code
      ↓
Promise settles
      ↓
continuation goes to Microtask Queue
      ↓
Event Loop picks microtask
      ↓
async function resumes
      ↓
console.log()

### 112. Is async/await synchronous or asynchronous?

[↑ Back to top](#table-of-contents)
async/await is asynchronous. An async function always returns a Promise. When execution reaches an await, the async function is suspended until the awaited Promise settles. The rest of the function is then scheduled as a microtask, while the JavaScript thread continues executing other synchronous code. Therefore, await pauses only the async function, not the entire JavaScript runtime.


### 113. async/await

[↑ Back to top](#table-of-contents)
```async/await is Promise-based syntax that makes asynchronous code easier to read. An async function always returns a Promise, and await pauses that async function until the Promise settles and gives access to its fulfilled value. Errors are commonly handled using try/catch.```

```javascript
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Priti");
    }, 2000);
  });
}

console.log("1");

getUser().then((user) => {
  console.log(user);
});

console.log("3");// 
// 1
//3
//priti
```
```javascript
// with async await 
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Priti");
    }, 2000);
  });
}
async function main() {
  console.log("1");
  const user = await getUser();
  console.log(user);
  console.log("3");
}
console.log("C");
main();
//C      ← printed first, because main() is called after this line
//1
//Priti  ← after 2 seconds
//3
```


### 114. Asynchronous JavaScript

[↑ Back to top](#table-of-contents)
```javascript is single threaded what does it mean? ```
Javascript can execute only One Piece of Code at a time .

```javascript
console.log("start");
setTimeout(() => {
console.log("Tiemer");
}, 2000);
console.log("end");
// start 
//end 
// Timer
```
There are 5 important parts
         -Call Stack
         -Web APIs (browser/node APIs)
         -Callback Queue
         -MicroTask Queue - (Microtask vs Macrotask)
         -Event Loop

## Event Loop & Concurrency Model

### 115. JavaScript is single-threaded. Then how does it handle asynchronous operations without blocking?

[↑ Back to top](#table-of-contents)
JavaScript has a single call stack, so synchronous JavaScript executes one thing at a time. Asynchronous operations are handled by the browser or Node.js runtime APIs. Once they complete, their callbacks are queued, and the Event Loop schedules them when the call stack is free. Promise microtasks are processed before the next task. That's how JavaScript achieves non-blocking asynchronous behavior despite having a single main JavaScript thread."



### 116. Call Stack

[↑ Back to top](#table-of-contents)
```The Call Stack is a LIFO data structure used by JavaScript to manage function execution. Whenever a function is called, its execution context is pushed onto the stack, and when it finishes, it is popped from the stack. JavaScript executes the function at the top of the stack```


The Call Stack is a LIFO data structure used by JavaScript to keep track of function execution. Whenever a function is called, an execution frame is pushed onto the stack. JavaScript executes the function at the top of the stack. When that function returns, its frame is popped and execution resumes from the previous frame. Because JavaScript executes synchronous code through the Call Stack, deeply nested or infinite recursion can cause a stack overflow. For asynchronous operations such as timers, promises, and I/O, their callbacks don't execute immediately on the Call Stack; they are handled through the host environment and later scheduled by the Event Loop when the Call Stack becomes available.

```javascript 
// call stack
console.log("start");
// next line
setTimeout(()=>{},2000)
//does Javascript wait for 2 sec ? No
//What happens? 
//Javascript Immidetly sends  setTimeout(()=>{},2000) to the Web APIs
// Web APIs Timer start 
// The callback is stored there 
          // The call Stack is free again  
          //Js Continue Next Line
          console.log("end")//end  

        //   Call Stack empty 

// After 2 sec  The Browser says Timer finished
//The Callback is not Directly pushed into the Call Stack ,instead it goes to Callback Queue
console.log("Timer")
// Event Loop continuously asks "Is the Call Stack empty?" If yes, it moves the callback FROM the Callback Queue INTO the Call Stack, which then executes it
// >Execute setTimeout() does NOT execute the callback after exactly 2000 ms.
// It means
// "Wait at least 2000 ms, then put the callback into the Callback Queue."
// If the Call Stack is busy,
// the callback waits longer

console.log("A");
Promise.resolve().then(() => {
console.log("B");
});
console.log("C");
//A
//C
//B
//Because Promises Does not use the Callback Queue They use Another Queue   (Microtask Queue)

//JS has Two Queue
     // 1.  Callback Queue
                 //That Holds 
                 setTimeout()
                 setInterval()
                 DOM Event
    // 2. Microtask Queue
              //That holds Promises .then()
              Promise().then()

//Microtask Queue has higher priority Always  Call Stack Empty check Microtask Queue   Execute All Microtasks then Callback Queue's

await 
     // it only Pauses one async function, While the rest of JS keep Running.
```

 # What is a Stack Frame?
 Every function call creates an execution context/frame containing information needed while that function executes.
'




# What are Web APIs / Node APIs?
The JS engine executes JavaScript, but the environment provides capabilities around it.
setTimeout() is not implemented by the core JavaScript language itself.

The host environment provides it.

In a browser, that capability comes from browser APIs.

In Node.js, it comes from Node's runtime APIs.


Web APIs / Node APIs are host-environment capabilities that extend JavaScript beyond the core language. They handle things such as timers, networking, DOM events, file-system operations, and other asynchronous work. Once the work is ready, the associated callback or promise reaction is scheduled through the runtime's queues, and the event loop coordinates its execution by the JavaScript engine.
```js
┌──────────────────────────────────────┐
│          JavaScript Engine           │
│                                      │
│  Call Stack                          │
│  Heap                                │
│  Execution of JS code                │
└──────────────────────────────────────┘
                 │
                 │ uses
                 ▼
┌──────────────────────────────────────┐
│       Host Environment APIs          │
│                                      │
│ Browser:                             │
│  setTimeout   fetch   DOM events     │
│                                      │
│ Node.js:                             │
│  fs           HTTP     timers        │
│  networking   streams  etc.          │
└──────────────────────────────────────┘
```

### 117. Are Web APIs part of the JavaScript engine?

[↑ Back to top](#table-of-contents)
No. Web APIs are not part of the JavaScript engine. The JavaScript engine, such as V8, is responsible for executing JavaScript code using components like the call stack and heap. APIs such as setTimeout, fetch, and DOM event handling are provided by the host environment, such as the browser. In Node.js, Node provides its own runtime APIs such as fs, HTTP, streams, and timers. These APIs handle asynchronous operations and, when the operation is ready, make callbacks or promise reactions eligible for execution through the event-loop mechanism.

For example, when setTimeout() is called, the timer is handled by the host environment rather than blocking the JavaScript call stack. Once the timer is ready, its callback is queued. The event loop eventually schedules that callback when the JavaScript execution context is ready.

```js
button.addEventListener("click", () => {
    console.log("Clicked");
});

addEventListener() is provided by the browser environment.


setInterval(() => {
    console.log("Hello");
}, 1000);

setTimeout()
setInterval()
fetch()
addEventListener()
localStorage
WebSocket
DOM APIs
```


### 118. Event Loop

[↑ Back to top](#table-of-contents)
```The Event Loop is the mechanism that allows JavaScript to handle asynchronous operations while JavaScript itself executes code on a single main thread. It continuously checks whether the Call Stack is empty and then moves eligible callbacks from queues to the Call Stack for execution.```

```Microtask Queue and Macrotask Queue are queues used by the JavaScript runtime to schedule asynchronous callbacks. After the Call Stack becomes empty, the Event Loop prioritizes microtasks before moving to the next macrotask.```

JavaScript executes synchronous code on the call stack. Once the current synchronous execution finishes, the runtime drains the microtask queue, which includes Promise reactions and queueMicrotask callbacks. Then it selects a task, such as a timer or event callback, executes it, and drains the microtask queue again. In browsers, rendering can occur between these steps when appropriate. This process repeats continuously, allowing JavaScript to handle asynchronous operations without blocking the main JavaScript execution thread.

setTimeout(fn, 0) schedules fn as a future task; the callback runs only after the timer is eligible, the current JavaScript execution finishes, and the relevant microtask checkpoint has been processed.

### 119. Microtask vs Macrotask (task)

[↑ Back to top](#table-of-contents)
The task or macrotask queue contains callbacks from asynchronous task sources such as timers, I/O, and user events. The microtask queue contains things such as Promise reactions and queueMicrotask() callbacks. After the current synchronous JavaScript execution finishes, the runtime performs a microtask checkpoint and processes pending microtasks before moving on to the next task. Therefore, in the common browser model, microtasks have priority over the next task. This is why a resolved Promise callback usually runs before a setTimeout(..., 0) callback."

Typical macrotask/task sources include:
setTimeout
setInterval
I/O callbacks
UI events
MessageChannel / posted messages
Node.js timers and certain I/O callbacks

Microtask Queue
│
├── Promise.then()
├── Promise.catch()
├── Promise.finally()
├── queueMicrotask()
└── MutationObserver



### 120. Why is Microtask Queue higher priority?

[↑ Back to top](#table-of-contents)
Because microtasks are designed for work that should happen as soon as the current JavaScript execution and current task complete, before the event loop moves on to another task.
```js
Promise.resolve().then(() => {
    console.log("microtask");
});

setTimeout(() => {
    console.log("macrotask");
}, 0);

microtask
macrotask
```

```js
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

JavaScript first executes all synchronous code on the call stack, so "Start" and "End" are printed first. The Promise.then() callback is placed into the microtask queue, while the setTimeout() callback is placed into the task/macrotask queue. Once the synchronous code finishes, the event loop drains the microtask queue before processing the next macrotask. Therefore "Promise" is printed before "Timeout"


### 121. Why doesn't setTimeout(fn, 0) execute immediately?

[↑ Back to top](#table-of-contents)
setTimeout(fn, 0) schedules the callback as a task after the timer becomes eligible. It cannot interrupt currently executing synchronous JavaScript. Once the current task finishes, the runtime drains pending microtasks, and only then can the timer callback execute as a subsequent task



# 
Microtask starvation occurs when the microtask queue continuously adds new microtasks, so the event loop never gets a chance to process macrotasks such as setTimeout, user events, I/O, or rendering.
The event loop essentially keeps doing:
Take a macrotask
      ↓
Execute it
      ↓
Is microtask queue empty?
      ↓
     NO
      ↓
Run microtask
      ↓
Did it create another microtask?
      ↓
     YES
      ↓
Run that microtask
      ↓
Repeat until queue is empty
      ↓
Only THEN continue


Why Can Starvation Happen?
Microtask #1
    ↓
creates Microtask #2
    ↓
creates Microtask #3
    ↓
creates Microtask #4
    ↓
creates Microtask #5
    ↓
...

The queue never becomes empty.

And because the event loop wants to fully drain the microtask queue, it cannot move forward to the next macrotask.

 Macrotask blocked
                ↓
      Rendering blocked

This is microtask starvation.

A microtask is allowed to enqueue another microtask, and that newly created microtask must also be processed before the queue is considered drained.


### 122. Can a Promise or microtask block a setTimeout(..., 0)?

[↑ Back to top](#table-of-contents)
Yes.

Promise.then(), queueMicrotask(), and other microtask-producing mechanisms are processed in the microtask checkpoint before the event loop proceeds to another macrotask/task.

If a microtask continuously schedules another microtask, the microtask queue may never become empty. As a result, the event loop cannot proceed to pending macrotasks such as setTimeout, and in browsers rendering and user-event processing can also be delayed.

sort :👇
Yes. setTimeout(fn, 0) only makes the callback eligible to run in a future task; it doesn't give it priority. The event loop processes the current task and then drains the microtask queue. If microtasks keep adding more microtasks, the queue never becomes empty, so the event loop can starve subsequent tasks and, in a browser, delay rendering and user events.

```js
Yes. The microtask queue is always emptied completely before the next task (such as a setTimeout callback) runs. If microtasks keep adding new microtasks, the timer never runs. This is called starvation.


1. Run all synchronous code (the call stack becomes empty)
2. Run ALL microtasks, including any new ones added while running
3. Run ONE task (e.g. one setTimeout callback)
4. Back to step 2

setTimeout(fn, 0) does not mean "run now". It means "put fn in the task queue after at least 0 ms", so it waits for steps 1 and 2.

Normal case: the timer is only delayed
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('sync');

// sync → promise → timeout


Blocking case: the timer never runs
setTimeout(() => console.log('timeout'), 0);

function loop() {
  Promise.resolve().then(loop);   // each microtask adds another one
}
loop();

// 'timeout' is NEVER printed, and the page freezes

The microtask queue never becomes empty, so the event loop never reaches step 3. Clicks and rendering also stop, because they wait in the same way.

Compare: with setTimeout(loop, 0) inside loop, other tasks get turns in between, so nothing freezes.

Also: long synchronous code blocks everything
setTimeout(() => console.log('timeout'), 0);
const end = Date.now() + 3000;
while (Date.now() < end) {}   // busy for 3 seconds

// 'timeout' prints after about 3 seconds, not 0 ms
Interview answer

"Yes. After the call stack is empty, the event loop runs every microtask, including new ones queued during that time, before it takes the next task like a setTimeout callback. So promises always run before setTimeout 0, and if microtasks keep scheduling more microtasks, the timer is starved and never runs. That's why setTimeout 0 means 'at least 0 ms', not 'immediately'."



Pehle 3 rules yaad rakho
Sync code sabse pehle chalta hai, line by line.
Call stack khaali hone ke baad saare microtasks (.then) chalte hain.
Phir ek task (setTimeout) chalta hai. Uske baad wapas rule 2 check hota hai.



console.log('1');
// SYNC: turant chalta hai → prints 1

setTimeout(() => console.log('2'), 0);
// Callback seedha TASK QUEUE mein chala jaata hai: [T2]
// 0 ms ka matlab "abhi" nahi hai. Matlab hai "stack aur microtasks khaali hone ke baad"

Promise.resolve()
  .then(() => {
    // Promise already resolved hai, isliye yeh callback (M3)
    // turant MICROTASK QUEUE mein jaata hai: [M3]
    console.log('3');
    setTimeout(() => console.log('4'), 0);   // yeh line M3 ke andar chalegi
  })
  .then(() => console.log('5'));
// ⚠️ IMPORTANT: M5 abhi queue mein NAHI jaata!
// Doosra .then pehle .then ke result ka wait karta hai.
// Jab tak M3 chal ke khatam nahi hota, M5 queue mein nahi aayega.

console.log('6');
// SYNC: turant chalta hai → prints 6



Step-by-step dry run
Step	Kya ho raha hai	Microtask queue	Task queue	Output
1	log('1') -------->>sync	[]	[]	1
2	setTimeout → T2 task queue mein	[]	[T2]	
3	Pehla .then → M3 microtask mein	[M3]	[T2]	
4	Doosra .then → abhi wait (M3 khatam nahi hua)	[M3]	[T2]	
5	log('6') sync	[M3]	[T2]	6
Sync code khatam, stack khaali			
6	M3 chala → prints 3	[]	[T2]	3
7	M3 ke andar setTimeout → T4 task queue ke end mein	[]	[T2, T4]	
8	M3 khatam → ab M5 microtask mein aaya	[M5]	[T2, T4]	
9	Microtask abhi bhi hai, toh M5 chala	[]	[T2, T4]	5
Microtasks khaali, ab ek task			
10	T2 chala	[]	[T4]	2
11	Microtasks check: khaali. Agla task T4	[]	[]	4
Final output
1  6  3  5  2  4


2 tricky points
5 2 se pehle kyun? Event loop tab tak task queue pe nahi jaata jab tak microtask queue poori khaali na ho jaaye. M5 naya add hua, phir bhi pehle chala.
4 sabse last kyun? Uska setTimeout baad mein (M3 ke andar) chala, isliye woh T2 ke peeche line mein laga. Queue mein jo pehle aata hai, woh pehle jaata hai (FIFO).
```

## Map, Set, WeakMap, WeakSet

```js
Set and WeakSet
Part 1: Set

A Set is a collection of unique values. Adding a value that's already there does nothing.

const s = new Set([1, 2, 2, 3, 3, 3]);
console.log(s);        // Set(3) { 1, 2, 3 }
console.log(s.size);   // 3
Why use a Set?
Keeping values unique automatically, with no if checks
Fast lookups: set.has(x) is O(1), while array.includes(x) searches the whole array, O(n)


const tags = new Set();

tags.add('js');           // add (returns the Set, so you can chain)
tags.add('react').add('js');   // 'js' again is ignored
tags.has('js');           // true
tags.delete('react');     // true (it was there and is removed)
tags.size;                // 1 (a property, not .length)
tags.clear();             // removes everything




// A Set has no indexes, so s[0] is undefined. Convert it to an array if you need positions.

const s = new Set(['a', 'b', 'c']);

for (const v of s) console.log(v);   // a, b, c (insertion order is kept)
s.forEach((v) => console.log(v));

[...s];             // ['a', 'b', 'c']
Array.from(s);      // ['a', 'b', 'c']




How does a Set decide what counts as "the same"?
const s = new Set();

s.add(1);
s.add('1');        // a different type, so both are kept
s.add(NaN);
s.add(NaN);        // NaN equals NaN here, so it's kept only once
s.add({ id: 1 });
s.add({ id: 1 });  // two different objects, so both are kept!

console.log(s.size);   // 5

Objects are compared by reference, as you learned with ===. Two objects that look the same are still two objects.





Combining sets (ES2025)
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);

a.union(b);                 // Set {1, 2, 3, 4}   in either
a.intersection(b);          // Set {2, 3}         in both
a.difference(b);            // Set {1}            in a but not b
a.symmetricDifference(b);   // Set {1, 4}         in only one
a.isSubsetOf(b);            // false

These are new and work in current browsers and Node 22+. In interviews, you're often asked to do them by hand:



const common = [...a].filter((x) => b.has(x));   // [2, 3]
Where Set is used in real code
// 1. Remove duplicates
const unique = [...new Set([1, 2, 2, 3])];   // [1, 2, 3]

// 2. Track what you've already seen
const seen = new Set();
for (const id of [5, 3, 5, 8]) {
  if (seen.has(id)) console.log('duplicate:', id);   // duplicate: 5
  seen.add(id);
}

// 3. Selected items in a UI
const selected = new Set();
selected.has(itemId) ? selected.delete(itemId) : selected.add(itemId);   // toggle



WeakSet

A WeakSet is like a Set, with three big differences:

It can only hold objects, not numbers or strings
It holds them weakly: it doesn't stop them being removed from memory
Because of that, it can't be looped over and has no size



const ws = new WeakSet();
const user = { name: 'Asha' };

ws.add(user);
ws.has(user);     // true
ws.delete(user);  // true

ws.add(1);        // ❌ TypeError: Invalid value used in weak set
It only has three methods: add, has and delete.

What does “weak” mean?
You learned with closures that the garbage collector removes objects that nothing can reach any more.

With a Set, the set itself keeps the object reachable:

let user = { name: 'Asha' };
const s = new Set([user]);

user = null;
// The object is still in memory, because s still refers to it.
// It can't be cleaned up until it's removed from the Set.
With a WeakSet, its reference doesn’t count:


let user = { name: 'Asha' };
const ws = new WeakSet([user]);

user = null;
// Nothing else refers to the object, so the garbage collector can remove it.
// It disappears from ws automatically.



Why can't you loop over a WeakSet or get its size?

The garbage collector runs whenever the engine decides. If you could loop over a WeakSet, you might get different results from one moment to the next. So JavaScript only lets you ask about an object you already have: ws.has(obj).

Where WeakSet is used in real code

Marking objects without keeping them alive. You want to remember "I've already handled this", without causing a memory leak:

const processed = new WeakSet();

function handle(element) {
  if (processed.has(element)) return;   // already done
  processed.add(element);
  // ... set it up
}
// When an element is removed from the page and nothing else uses it,
// it's cleaned up, and it drops out of `processed` too.


Other uses: tracking visited objects while copying or walking nested data (to avoid infinite loops with circular references), and marking which objects were created by a class.


Map and WeakMap follow exactly the same pattern, but store key–value pairs instead of single values.


A WeakMap holds its keys weakly, so an entry doesn't stop its key object from being garbage collected. I use it to attach metadata or cached results to objects without memory leaks. Because entries can disappear at any time, it has no size and isn't iterable."



A Set stores unique values of any type, keeps insertion order, and has O(1) lookup with has. It's commonly used to remove duplicates or track seen values. A WeakSet only stores objects, and it holds them weakly, so an object can still be garbage collected when nothing else refers to it. Because of that, a WeakSet has no size and can't be iterated. It's used to mark objects without causing memory leaks."


WeakMap isliye hai taaki kisi object ke saath extra data jod sako, bina us object ko memory mein zabardasti roke. Object ka kaam khatam, to uski entry bhi apne aap saaf ho sakti hai.

Problem: Map object ko pakad kar rakhta hai
let user = { name: "Ravi" };
const m = new Map();
m.set(user, "extra data");

user = null; // humein ab object nahi chahiye
m.size;      // 1, par Map ne use abhi bhi pakda hua hai
user ──✗
Map  ──────► { name: "Ravi" }   strong reference → memory mein atka hai

Aisi entries badhti rahein to memory leak ho jaata hai.

Solution: WeakMap
let user = { name: "Ravi" };
const wm = new WeakMap();
wm.set(user, "extra data");

user = null; // ab object garbage collect ho sakta hai
user    ──✗
WeakMap ╌╌╌► { name: "Ravi" }   weak reference → garbage collector hata sakta hai

Garbage collector woh memory saaf karta hai jahan tak koi strong reference nahi pahunchta. Yeh kab chalega, engine decide karta hai, turant hona zaroori nahi.


Loop aur size kyun nahi? Entry kabhi bhi gayab ho sakti hai, to result garbage collector ki timing par depend karta.

String key kyun nahi? "a" jaisi value kabhi bhi dobara likhi ja sakti hai, to JavaScript kabhi nahi keh sakta ki "ab iski zaroorat nahi".


Use cases

1. Cache

const cache = new WeakMap();

function process(obj) {
  if (cache.has(obj)) return cache.get(obj); // pehle se ready
  const result = Object.keys(obj).length;    // maan lo yeh bhaari kaam hai
  cache.set(obj, result);
  return result;
}

2. DOM element ka data: element page aur code dono se hat jaaye, to uska data bhi saaf ho sakta hai.

3. Private data: aaj kal iske liye class mein #private fields zyada use hote hain.

Common traps
wm.set("name", 1) TypeError deta hai.
Sirf key weak hai, value nahi: jab tak key zinda hai, value bhi memory mein rahegi.
Kahin aur reference bacha ho to object saaf nahi hoga, jaise woh kisi array mein bhi pada ho.


you can't loop over a WeakMap. It isn't iterable, and it has no forEach, keys(), values(), entries() or size.

const a = { id: 1 };
const wm = new WeakMap([[a, "hello"]]);

for (const x of wm) {}  // ❌ TypeError: wm is not iterable
[...wm];                // ❌ TypeError
wm.forEach(() => {});   // ❌ TypeError: wm.forEach is not a function
Why not?

The garbage collector can remove an entry at any time once its key is no longer used elsewhere. If loops were allowed, the same code could show 3 entries on one run and 2 on another, depending on when memory was cleaned. JavaScript avoids this by not letting you list the entries at all.


What can you do?

You can only ask about a key you already have:

wm.get(a);    // "hello"
wm.has(a);    // true
wm.set(a, 1); // update
wm.delete(a); // true
If you need a loop

Option 1: Use a Map

const m = new Map([[a, "hello"]]);
for (const [key, value] of m) console.log(key, value); // ✅

The trade-off is that Map keeps its keys in memory until you delete them.

Option 2: Loop over your own list of keys

const users = [a];
for (const u of users) console.log(wm.get(u)); // "hello"

Here you are looping over the array, not the WeakMap. The array also holds strong references, so those objects stay in memory as long as the array does.


A WeakMap can't be iterated because its entries may be garbage collected at any time, so the result would be unpredictable. You can only use get, set, has and delete with a key you already hold. If I need iteration, I use a Map."


const s = new Set([1, 2, 2, '2', NaN, NaN]);
const obj = { a: 1 };
s.add(obj);
s.add(obj);
s.add({ a: 1 });

console.log(s.size);     // line 1
console.log(s.has(2));   // line 2
console.log(s[0]);       // line 3
Give all three outputs. For line 1, go through the values one by one and decide whether each is new or a repeat.

It prints 6, true, undefined. The number 2 and the string '2' are different values, NaN is stored once, and objects are compared by reference. A Set has no indexes, so s[0] is undefined.

6
true
undefined

s.add(obj) twice adds it only once, because it's the same reference. The second object in the set comes from the separate { a: 1 }.


Line 2 ✅ true.

Line 3 ❌ It's undefined, not 1. You correctly said that a Set has no indexes. But this code never converts it to an array, so s[0] just looks for a property named 0 and doesn't find one. You'd get 1 only with [...s][0].








// ─────────────────────────────────────────────────────────────
// STEP 1: create the Set from an array
// ─────────────────────────────────────────────────────────────
const s = new Set([1, 2, 2, '2', NaN, NaN]);
// The Set takes the values one by one and asks: "Do I already have this?"
//
//   1     → no  → add    s = { 1 }                  size 1
//   2     → no  → add    s = { 1, 2 }               size 2
//   2     → YES → skip   s = { 1, 2 }               size 2
//   '2'   → no  → add    s = { 1, 2, '2' }          size 3
//           (a string and a number are different values)
//   NaN   → no  → add    s = { 1, 2, '2', NaN }     size 4
//   NaN   → YES → skip   s = { 1, 2, '2', NaN }     size 4
//           (NaN === NaN is false, but a Set treats them as the same)


// ─────────────────────────────────────────────────────────────
// STEP 2: create one object
// ─────────────────────────────────────────────────────────────
const obj = { a: 1 };
// Memory: obj → Obj1 { a: 1 }
// The Set hasn't changed yet. Size is still 4.


// ─────────────────────────────────────────────────────────────
// STEP 3: add objects (compared by REFERENCE)
// ─────────────────────────────────────────────────────────────
s.add(obj);
// Is Obj1 in the Set? No → add
// s = { 1, 2, '2', NaN, Obj1 }          size 5

s.add(obj);
// obj still points to Obj1. Is Obj1 in the Set? YES → skip
// s = { 1, 2, '2', NaN, Obj1 }          size 5

s.add({ a: 1 });
// These { } create a NEW object: Obj2 { a: 1 }
// Is Obj2 in the Set? No. It looks like Obj1, but the reference is different → add
// s = { 1, 2, '2', NaN, Obj1, Obj2 }    size 6


// ─────────────────────────────────────────────────────────────
// OUTPUT
// ─────────────────────────────────────────────────────────────
console.log(s.size);
// 1, 2, '2', NaN, Obj1, Obj2 → 6 values
// Output: 6

console.log(s.has(2));
// Is the number 2 in the Set? Yes
// Output: true

console.log(s[0]);
// A Set has no indexes. s[0] looks for a PROPERTY named "0",
// and there isn't one.
// Output: undefined

Count the { } again. There are two in the code, so there are two objects, and the Set holds both.











const k = {};
const m = new Map([[k, 1]]);
const w = new WeakMap([[k, 1]]);

console.log([...m].length); // ?
console.log(w.get(k));      // ?
console.log([...w].length); // ?
console.log(w.forEach);     // ?

const k = {};
// Memory: a new empty object is created, call it #1
// k ──► #1 {}

const m = new Map([[k, 1]]);
// Outer [ ] = list of entries
// Inner [k, 1] = ONE entry → key: #1, value: 1
// m = Map { #1 → 1 }          (1 entry, strong reference to #1)

const w = new WeakMap([[k, 1]]);
// Same single entry → key: #1, value: 1
// w = WeakMap { #1 ⇢ 1 }      (1 entry, weak reference to #1)

console.log([...m].length);
// 1. m has Symbol.iterator?  → yes, so spread works
// 2. Map gives its entries one by one → [#1, 1], then done
// 3. [...m] = [ [#1, 1] ]    → outer array has 1 item
// 4. .length                 → 1
// Output: 1

console.log(w.get(k));
// 1. k holds reference #1
// 2. Does w have key #1?     → yes
// 3. Return its value        → 1   (the value, not a count)
// Output: 1

console.log([...w].length);
// 1. w has Symbol.iterator?  → no
// 2. Spread cannot loop      → throws here
// 3. .length is never reached
// ❌ TypeError: w is not iterable
// The script STOPS here

console.log(w.forEach);
// Not reached if you run everything together.
// Run separately:
// 1. Look for forEach on w   → not found
// 2. WeakMap.prototype       → not found
// 3. Object.prototype        → not found
// 4. Chain ends at null      → undefined
// Only reading, not calling, so no error
// Output: undefined


Output if you run it all together
1
1
TypeError: w is not iterable
The fourth line never prints, because an uncaught error stops the script.

To see all four results, catch the error:

try {
  console.log([...w].length);
} catch (e) {
  console.log(e.name); // "TypeError"
}

console.log(w.forEach); // undefined, now it runs







Yes, you can store objects in a Set. The Set stores the object’s reference, not a copy. So “unique” means a unique reference, not unique contents.

const user = { id: 1 };
const s = new Set();

s.add(user);
s.add(user);      // same reference → ignored
s.add({ id: 1 }); // new object → added

s.size; // 2
user ────┐
         ├──► #1 { id: 1 }
Set[0] ──┘
Set[1] ─────► #2 { id: 1 }   same contents, different object







What follows from this?

1. has also checks the reference

s.has(user);      // true
s.has({ id: 1 }); // false, this literal is another new object

2. Changing the object shows up in the Set

user.id = 50;
[...s][0].id; // 50, same object   // a Set has no index access, so we spread it into an array first

3. The Set keeps the object in memory

let u = { id: 2 };
const s2 = new Set([u]);
u = null;
s2.size; // 1, the object is still there


Step by step
user.id = 50;
// user points to object #1, so #1 becomes { id: 50 }

[...s][0].id;
// 1. [...s]  → new array of the Set's items: [#1, #2]
// 2. [0]     → first item: #1
// 3. .id     → read id from #1: 50
user     ──┐
Set item ──┼──► #1 { id: 50 }
array[0] ──┘
The array is new, but the object inside it is the same one. That is why you see 50 and not the old 1.

What if you use an index on the Set directly?
s[0];    // undefined, no property named "0"
s[0].id; // ❌ TypeError, reading id of undefined


A Set does keep insertion order, it just doesn’t give you access by index.

Other ways to get the first item
const [first] = s;       // destructuring works on any iterable
first.id;                // 50

s.values().next().value; // also #1, without building an array
To go through every item, you don’t need an array at all:

for (const item of s) console.log(item.id); // 50, 1



A Map accepts keys of any type, both primitives and objects. Primitives match by value and type, and objects match by reference. Only WeakMap restricts its keys to objects and non-registered symbols, because it relies on garbage collection."



WeakMap mein primitive kyun nahi?

WeakMap ki entry tab hatti hai jab key wala object kahin use na ho raha ho. "name" jaisi value code mein kabhi bhi dobara likhi ja sakti hai, isliye JavaScript kabhi nahi keh sakta ki uski zaroorat khatam ho gayi.





Map bhi index use nahi karta. Map aur object dono key se value dhoondte hain. Index sirf array (aur string) mein hota hai.

Confusion isliye hai ki order aur index alag cheezein hain:

Order: loop karne par items kis kram mein milenge
Index: position number se seedha item nikaalna, jaise arr[0]

Map mein order hai, par index nahi.



const m = new Map([["bag", 1], ["pen", 2]]);

m.get("bag"); // 1 ✅ key se
m[0];         // undefined ❌ index se nahi
m.get(0);     // undefined, 0 ko key samjha, position nahi
Position se chahiye to pehle array banao:

[...m][0];          // ["bag", 1], pehli entry
[...m.keys()][0];   // "bag"
[...m.values()][0]; // 1






Trap: obj[0] index jaisa dikhta hai
const obj = { 5: "five", 0: "zero" };

obj[0]; // "zero", kyunki "0" naam ki KEY hai
obj[1]; // undefined, "1" naam ki key nahi hai

Agar yeh index hota, to obj[1] doosra item deta.



const m = new Map([[1, "one"], [0, "zero"]]);

m.get(0);
// Looks for the KEY 0 → found in the second entry → "zero"

m[0];
// Looks for a PROPERTY named "0" on the Map object, not an entry
// Not found → undefined

[...m][0];
// [...m] = [ [1, "one"], [0, "zero"] ]
// POSITION 0 → [1, "one"]


: in m[0], you are "trying to get an index", but JavaScript sees it as a normal property lookup. That is why it gives undefined and not an error.




const m = new Map([["x", 1], ["y", 2]]);
m.set("x", 5);
m[0] = "hello";

console.log(m[0]);         // ?
console.log(m.get(0));     // ?
console.log(m.size);       // ?
console.log([...m][0][1]); // ?



const m = new Map([["x", 1], ["y", 2]]);
// entries: x → 1, y → 2            size 2

m.set("x", 5);
// "x" already exists → updated, not added
// entries: x → 5, y → 2            size 2

m[0] = "hello";
// saved as a property, entries untouched
//                                  size 2

m[0];         // property "0" → "hello"
m.get(0);     // entry with key 0? no → undefined
m.size;       // counts entries only → 2
[...m][0][1]; // [["x", 5], ["y", 2]] → ["x", 5] → 5


Even with m.set(0, "hello"), the size would be 3, not 4, because m.set("x", 5) only updates an existing key.


Yes, you have the right idea. Two details to add: there are two index reads here, and the Map itself isn’t converted. The spread makes a new array and m stays a Map.

const m = new Map([["x", 5], ["y", 2]]);

[...m][0][1];
// 1. [...m]  → [ ["x", 5], ["y", 2] ]   new array of entries
// 2. [0]     → ["x", 5]                 first entry (a [key, value] pair)
// 3. [1]     → 5                        second item of that pair = value


[ ["x", 5], ["y", 2] ]
    │   │
    │   └── [0][1] → 5     value
    └────── [0][0] → "x"   key
So the first bracket picks which entry, and the second picks key (0) or value (1):



A more readable way
const [[key, value]] = m; // destructure the first entry
key;   // "x"
value; // 5

[...m.values()][0]; // 5, only the first value

If you already know the key, skip all this and use m.get("x"). Use the spread only when you need a position.



The Map itself has no index at all. The index belongs to the array made by [...m].

const m = new Map([["x", 5], ["y", 2]]);
[...m]  =  [ ["x", 5],   ["y", 2] ]
               ↑            ↑
            index 0      index 1

Each inner pair also starts at 0:

["x", 5]
  ↑   ↑
  0   1
 key value
Reading [...m][0][1]
[...m][0]     // first entry    → ["x", 5]
[...m][0][1]  // its value      → 5

[...m][1]     // second entry   → ["y", 2]
[...m][1][1]  // its value      → 2   ← this is the 2 you were thinking of

I think the mix-up came from the [1] at the end. It doesn't mean "entry 1". It means "item 1 inside the entry we already picked", which is the value.




A Map has two separate places
A Map is also an object, so it can hold normal properties. But its entries live in separate internal storage:

m
├─ Entries (set / get / has / size / loop)
│    "x" → 5
│    "y" → 2
│
└─ Object properties (m[0], m.name)
     "0" → "hello"





This is where WeakSet helps: it doesn't keep the object alive.

Common trap: removing duplicate objects
const users = [
  { id: 1, name: "Ravi" },
  { id: 1, name: "Ravi" },
  { id: 2, name: "Amit" },
];

[...new Set(users)].length; // 3 ❌ nothing was removed

Use a Map with a unique property as the key:

const unique = [...new Map(users.map(u => [u.id, u])).values()];
// [{ id: 1, name: "Ravi" }, { id: 2, name: "Amit" }] ✅

This works because id is a primitive, so both 1s are the same key. If duplicates differ, the last one is kept.


A Set can store objects, but it compares them by reference. Adding the same object twice keeps one entry, while two objects with identical contents are both stored. To remove duplicates by a property, I use a Map keyed by that property."




does a Map have a prototype?

Yes, it does. The chain is:


const o = {};
const m = new Map();

console.log("toString" in o);     // ?
console.log(m.has("toString"));   // ?


o[1] = "a"; o["1"] = "b";
m.set(1, "a"); m.set("1", "b");

console.log(Object.keys(o).length); // ?
console.log(m.size);                // ?



m ──► Map.prototype ──► Object.prototype ──► null
      (get, set, has)    (toString)


That is where m.set and m.get come from. But m.has() checks only the entries and never looks for keys on the prototype chain:

m.has("toString"); // false, no such entry
"toString" in m;   // true, found through the prototype chain

So the difference is not whether a prototype exists, but where each one looks.




why is the object's length 1?

Object keys become strings, so 1 and "1" are the same key:

o[1] = "a";   // key "1" → "a"
o["1"] = "b"; // key "1" again → overwritten with "b"

Object.keys(o); // ["1"] → length 1
o[1];           // "b"

Map doesn't convert keys, so the types keep them apart:

m.set(1, "a");   // key 1 (number)
m.set("1", "b"); // key "1" (string)
m.size;          // 2

This is the same reason obj[u1] and obj[u2] overwrote each other earlier: both became the same string.


"in checks an object's own properties and its prototype chain, so "toString" in {} is true. A Map also has a prototype, but has only checks its entries. Objects convert 1 and "1" to the same string key, while a Map keeps them separate."




a Set has a prototype chain too, just like a Map. Every Set is an object, and its methods come from Set.prototype.

s ──► Set.prototype ──► Object.prototype ──► null
      add, has, delete   toString,
      size, forEach      hasOwnProperty
const s = new Set([1, 2]);

Object.getPrototypeOf(s) === Set.prototype;                // true
Object.getPrototypeOf(Set.prototype) === Object.prototype; // true

s instanceof Set;    // true
s instanceof Object; // true



Values and methods are in different places
The values you add are not on the prototype chain. They live in the Set’s own internal storage:

s.has(1);     // true, 1 is a stored value
s.has("add"); // false, `has` checks only stored values

"add" in s;   // true, `in` checks properties and the prototype chain
1 in s;       // false, 1 is a value, not a property



A Set instance inherits methods like add and has from Set.prototype, which inherits from Object.prototype. The stored values are kept internally, so has checks the values, while in checks properties along the prototype chain.



Both are objects, so both have a prototype chain:

wm ──► WeakMap.prototype ──► Object.prototype ──► null
       get, set, has, delete   toString

ws ──► WeakSet.prototype ──► Object.prototype ──► null
       add, has, delete        toString
const wm = new WeakMap();
const ws = new WeakSet();

Object.getPrototypeOf(wm) === WeakMap.prototype; // true
Object.getPrototypeOf(ws) === WeakSet.prototype; // true

"toString" in wm; // true, from Object.prototype


They don’t inherit from Map and Set
The names suggest it, but WeakMap is not a child of Map:

wm instanceof WeakMap; // true
wm instanceof Object;  // true
wm instanceof Map;     // false ❌
ws instanceof Set;     // false ❌


Map.prototype does have forEach, but it isn't on this chain, so JavaScript never looks there.



Yes. WeakMap and WeakSet instances inherit from their own prototypes, and then from Object.prototype. They don't inherit from Map or Set, which is why methods like forEach aren't available on them



Iska matlab: forEach Map.prototype aur Set.prototype par rakha hua hai.


WeakMap aur WeakSet ki chain mein yeh dono prototypes aate hi nahi, isliye unhe forEach nahi milta.



m  ──► Map.prototype      ──► Object.prototype ──► null
       forEach ✅

wm ──► WeakMap.prototype  ──► Object.prototype ──► null
       forEach ❌             forEach ❌
Inherit na karne ka matlab: naam mein “Map” hone se WeakMap, Map ka child nahi ban jaata. Dono alag-alag classes hain.

const m = new Map();
const wm = new WeakMap();

typeof m.forEach; // "function", Map.prototype par mila
wm.forEach;       // undefined, poori chain mein nahi mila
wm.forEach(() => {}); // ❌ TypeError, undefined ko call kiya



get aur set phir kaise chalte hain?
WeakMap.prototype par uske apne get, set, has, delete hain. Naam same hain, par functions alag hain:

WeakMap.prototype.get === Map.prototype.get; // false



"forEach is defined on Map.prototype and Set.prototype. WeakMap and WeakSet have separate prototypes that don't include it, so reading it gives undefined. It was left out by design, because entries can be garbage collected at any time, which would make iteration unpredictable."











// ─────────────────────────────────────────────────────────────
// STEP 1: create an empty WeakMap
// ─────────────────────────────────────────────────────────────
const wm = new WeakMap();
// wm is an object. Its prototype chain is:
//
//   wm → WeakMap.prototype → Object.prototype → null
//        { get, set,         { toString,
//          has, delete }       hasOwnProperty, ... }


// ─────────────────────────────────────────────────────────────
// LINE 1
// ─────────────────────────────────────────────────────────────
console.log(typeof wm.get);
// Is get on wm itself?           No
// Is it on WeakMap.prototype?    YES → it's a function
// There's no () after get, so it isn't called. We only check its type.
// Output: function


// ─────────────────────────────────────────────────────────────
// LINE 2
// ─────────────────────────────────────────────────────────────
console.log(typeof wm.forEach);
// Is forEach on wm itself?       No
// Is it on WeakMap.prototype?    No (a WeakMap can't be looped over)
// Is it on Object.prototype?     No
// Reached null → wm.forEach is undefined
// Output: undefined   (no error, because we only READ it)


// ─────────────────────────────────────────────────────────────
// LINE 3
// ─────────────────────────────────────────────────────────────
console.log(typeof wm.toString);
// Is toString on wm itself?      No
// Is it on WeakMap.prototype?    No
// Is it on Object.prototype?     YES → it's a function
// Output: function


// ─────────────────────────────────────────────────────────────
// LINE 4
// ─────────────────────────────────────────────────────────────
console.log(wm instanceof Map);
// instanceof asks: "Is Map.prototype anywhere in wm's prototype chain?"
//   WeakMap.prototype → is it Map.prototype?  No
//   Object.prototype  → is it Map.prototype?  No
//   null              → stop
// Output: false











forEach Object.prototype par nahi hota. Bas yahi confusion hai. toString wahan hota hai, forEach nahi.

forEach alag-alag jagah par alag se bana hua hai:

Method	Kahan hota hai
toString, hasOwnProperty, valueOf	Object.prototype → har normal object ko milta hai
forEach	Array.prototype, Map.prototype, Set.prototype → sirf inhi ko milta hai


const user = { name: 'Asha' };

console.log(typeof user.toString);   // function   (Object.prototype se mila)
console.log(typeof user.forEach);    // undefined  (Object.prototype par hai hi nahi)

user.forEach(() => {});              // TypeError: user.forEach is not a function



Agar forEach Object.prototype par hota, toh ye normal object par bhi chalta. Isiliye object par loop karne ke liye Object.keys(user).forEach(...) likhte hain: Object.keys ek array deta hai, aur array ke paas forEach hota hai.

Array mein forEach kaise milta hai
arr → Array.prototype { forEach ✅, map, push } → Object.prototype { toString } → null
      ↑ yahin mil gaya, aage jaane ki zaroorat nahi



      wm ki chain mein Array.prototype ya Map.prototype aata hi nahi, isliye unka forEach use nahi mil sakta.

Interview answer (English mein)

"forEach isn't on Object.prototype. It's defined separately on Array.prototype, Map.prototype and Set.prototype. A WeakMap's prototype chain only has WeakMap.prototype and Object.prototype, so forEach isn't found and the result is undefined. toString is on Object.prototype, so it is found.


const obj = { a: 1 };
const arr = [1, 2];

console.log(typeof obj.map);              // line 1
console.log(typeof arr.map);              // line 2
console.log(typeof arr.hasOwnProperty);   // line 3


undefined
function
function



Array.prototype doesn't have hasOwnProperty, and Object.prototype does. The missing step is that Object.prototype is also in the array's chain, so JavaScript keeps going and finds it there:

arr  →  Array.prototype  →  Object.prototype  →  null
        hasOwnProperty?     hasOwnProperty?
        ❌ keep going        ✅ found → function

You only get undefined when the search reaches null, not when the first prototype doesn't have it.




{}	Object.prototype → null
[]	Array.prototype → Object.prototype → null
function () {}	Function.prototype → Object.prototype → null
new Map()	Map.prototype → Object.prototype → null
new WeakMap()	WeakMap.prototype → Object.prototype → null

They all end with Object.prototype, so toString and hasOwnProperty work on all of them. It only goes one way, though: arrays get methods from Object.prototype, but plain objects don't get methods from Array.prototype. That's why line 1 is undefined.

A small wording fix: map is a method on Array.prototype. "Map prototype" sounds like Map.prototype, which belongs to the Map collection.







const arr = [1, 2];

console.log(arr instanceof Array);    // line 1
console.log(arr instanceof Object);   // line 2
console.log(arr instanceof Map);      // line 3
console.log(arr.push === [].push);    // line 4

true
true
false
true


Line 3: Map.prototype isn't in the array's chain. Arrays and maps both inherit from Object.prototype, but not from each other, like two children of the same parent.
Line 4: you had the right idea. [] creates a new array, not a new prototype. Neither array has its own push, so both find the same function on Array.prototype. The same reference gives true.


An array's prototype chain is Array.prototype, then Object.prototype, so instanceof is true for both and false for Map. push lives
```


### 123. What problem does Map solve?

[↑ Back to top](#table-of-contents)

Normal JavaScript objects can store key-value pairs:
```js
const user = {
  name: "Priti",
  age: 25
};
```
But object keys have limitations.

For example:
```js
const obj = {};

const user = { name: "Priti" };

obj[user] = "Developer";

console.log(obj);//
// { '[object Object]': 'Developer' }
```
The object gets converted to a string key:

{ '[object Object]': 'Developer' }

So objects aren't designed for arbitrary object keys.

Map solve this :
```js
const map = new Map();

const user = { name: "Priti" };

// The object itself is the key.
map.set(user, "Developer");

console.log(map.get(user));//Developer



Map solves the problems you hit when a plain object is used as a dictionary, meaning a collection of key-value pairs where keys are added and removed as the program runs.

Problem 1: Object keys become strings
const obj = {};
obj[{ id: 1 }] = "Ravi";
obj[{ id: 2 }] = "Amit";
Object.keys(obj); // ["[object Object]"], one key, "Ravi" is lost ❌
Map: keys can be any type and are never converted.

const u1 = { id: 1 }, u2 = { id: 2 };
const m = new Map([[u1, "Ravi"], [u2, "Amit"]]);
m.get(u1); // "Ravi" ✅
Problem 2: Inherited keys get in the way
const obj = {};
obj["toString"]; // a function, though you never added it ❌
This matters when keys come from users, for example when counting words and someone types “constructor”.

Map: contains only what you put in.

new Map().get("toString"); // undefined ✅
Problem 3: Number keys lose their order
Object.keys({ 205: "Bag", 101: "Pen" });         // ["101", "205"] ❌
[...new Map([[205, "Bag"], [101, "Pen"]]).keys()]; // [205, 101] ✅


Problem 4: No direct size or loop
Need	Object	Map
Count	Object.keys(obj).length	m.size
Loop	Object.entries(obj) first	for (const [k, v] of m)
Remove all	Delete each key, or make a new object	m.clear()
Problem 5: Frequent adding and deleting

Map is designed for this and usually performs better with many changing keys. For small data, you won't notice a difference.

Real example: counting words safely
const count = new Map();
for (const w of ["js", "constructor", "js"]) {
  count.set(w, (count.get(w) ?? 0) + 1);
}
// Map { "js" → 2, "constructor" → 1 }

With {}, count["constructor"] would start as an inherited function, and the count would be wrong.

When is an object still better?
Fixed, known fields: { name: "Ravi", age: 30 }
Data you send as JSON


"Map solves the problems of using objects as dictionaries. Objects turn keys into strings, inherit keys from the prototype, reorder integer-like keys, and have no built-in size. Map allows any key type, has no inherited keys, keeps insertion order, and gives me size and direct iteration."
```





### 125. What does "Strong Reference" mean?

[↑ Back to top](#table-of-contents)


A strong reference is a normal reference that keeps an object alive in memory. As long as your running code can reach an object through strong references, the garbage collector can't remove it.

Almost every reference you write is strong: variables, array items, object properties, and Map and Set entries.

```js

A strong reference is a normal reference that keeps an object alive in memory. As long as your running code can reach an object through strong references, the garbage collector can't remove it.

Almost every reference you write is strong: variables, array items, object properties, and Map and Set entries.


const map = new Map();

let user = {
  name: "Priti"
};

map.set(user, "Developer");

// There are now references:

user ───────────────→ Object
                                            ↑
                                            │
Map ──────────────────┘

// now  
user=null;

// The Map still references it:👇
user = null

Map
 │
 └────────→ Object
//  Therefore the object remains rechable
// That's a strong reference.


// WeakMap changes this👇👇

const weakMap = new WeakMap();

let user = {
  name: "Priti"
};

weakMap.set(user, "Developer");

user ──────────────────→ Object
                                               ↑
                                                :
                                                :
WeakMap ──────────────→ Object
       weak reference

// Now 
user=null;

// There may be no strong reference to the object anymore.

// Therefore:

// Object
//   ↓
// Unreachable
//   ↓
// Garbage Collector
//   ↓
// Can remove it

// The WeakMap entry effectively disappears along with the key.


let user = { name: "Ravi" }; // strong reference
user = null;                 // gone → the object can be collected



More than one strong reference
let a = { name: "Ravi" };
let b = a;  // second strong reference to the same object

a = null;
b.name;     // "Ravi", still alive because of b

b = null;   // none left → can be collected
a ──✗
b ─────► { name: "Ravi" }   one strong reference is enough to keep it

Setting a = null doesn't delete the object. It only removes one reference to it.


Strong vs weak
let u1 = { id: 1 };
const m = new Map([[u1, "data"]]);
u1 = null; // object stays, the Map still holds it strongly

let u2 = { id: 2 };
const wm = new WeakMap([[u2, "data"]]);
u2 = null; // object can be collected, a weak reference doesn't count


“Reachable” is what matters
Two objects can point to each other and still be collected if nothing else reaches them:

let x = {}, y = {};
x.friend = y;
y.friend = x;
x = y = null; // both can be collected


"A strong reference is a normal reference that prevents an object from being garbage collected while it's reachable. Map and Set hold their contents strongly, while WeakMap keys and WeakSet values are held weakly, so they don't keep objects alive."


let a = { name: "A" };  // a ──► A
let b = { name: "B" };  // b ──► B
let c = { name: "C" };  // c ──► C

const list = [a];       // list[0] ──► A   strong
const wm = new WeakMap([[b, 1], [c, 2]]);
                        // wm ╌╌► B, wm ╌╌► C   weak, doesn't count
const copy = c;         // copy ──► C      strong

a = null;  // A still held by list[0]
b = null;  // B has no strong reference left
c = null;  // C still held by copy








Which objects can be garbage collected: X, Y or Z?

let x = { name: "X" };
let y = { name: "Y" };
let z = { name: "Z" };

const m = new Map([["key", x]]);
const ws = new WeakSet([y]);
const box = { item: z };

x = null;
y = null;
z = null;
box.item = null;

Hint: read the last line carefully. Also, x is a value in the Map, so does the Map hold values strongly too?

Yes. A Map holds both its keys and its values strongly. That is why X stays in memory after x = null.
Yes. A Map holds both its keys and its values strongly. That is why X stays in memory after x = null.

let x = { name: "X" };
const m = new Map([["key", x]]); // X is the VALUE here

x = null;
m.get("key").name; // "X", the Map still holds it
x ──✗
m ──► "key" → X     strong, so X stays

It works the same way when the object is the key:

let k = { id: 1 };
const m2 = new Map([[k, "data"]]); // object is the KEY
k = null;
[...m2.keys()][0].id; // 1, still there

To release X, remove the entry: m.delete("key") or m.clear().


let x = { name: "X" };  // object X bana,  x ──► X
let y = { name: "Y" };  // object Y bana,  y ──► Y
let z = { name: "Z" };  // object Z bana,  z ──► Z

const m = new Map([["key", x]]);
// key = "key" (string), value = X ka reference
// Map apni value ko STRONG pakadta hai
// X ke strong references: x, Map  → 2

const ws = new WeakSet([y]);
// WeakSet Y ko WEAK pakadta hai, isliye ginti mein nahi aata
// Y ke strong references: y       → 1

const box = { item: z };
// box.item mein Z ka reference copy hua (strong)
// Z ke strong references: z, box.item → 2

x = null;
// sirf x wala arrow hata, Map abhi bhi pakde hue hai
// X: Map            → 1 bacha → zinda ✅

y = null;
// Y ka akela strong arrow hat gaya, WeakSet count nahi hota
// Y: koi nahi       → 0 bacha → collect ho sakta hai 🗑️

z = null;
// z wala arrow hata, box.item abhi bhi pakde hue hai
// Z: box.item       → 1 bacha → abhi zinda ✅

box.item = null;
// Z ka aakhri arrow bhi hat gaya
// Z: koi nahi       → 0 bacha → collect ho sakta hai 🗑️
// Dhyaan do: box object khud zinda hai, ab woh { item: null } hai


The tricky one: WeakMap values

Only the key is weak. While the key is alive, the value stays too:

const key = {};
let val = { name: "V" };
const wm = new WeakMap([[key, val]]);

val = null;
wm.get(key).name; // "V", still there because key is alive

Once key can no longer be reached, the whole entry can go, and V can be collected if nothing else points to it.

Interview one-liner

"A Map holds both keys and values strongly, so objects stay in memory until the entry is deleted or the Map itself is unreachable. A WeakMap holds only its keys weakly, and each value is kept alive as long as its key is."


. What is the difference between Set and WeakSet?


Set is a collection of unique values and can contain both primitive values and objects. It is iterable, has a size property, and strongly references its objects.

WeakSet is designed to store objects only. It holds those objects weakly, so if an object has no other strong references, it can become eligible for garbage collection. WeakSet is not iterable and doesn't have a size property.

WeakSet is useful when we want to track objects, such as tracking which objects have already been processed, without the tracking mechanism preventing those objects from being garbage collected.

WeakSet is a special collection that stores objects only.

js

// The object identity trap 
const weakSet = new WeakSet();

weakSet.add({
  name: "Priti"
});

console.log(
  weakSet.has({
    name: "Priti"
  })
);//false 

// because {name:"priti"}  creates a new object every time 
// so these are different:
a={
  name:"priti"
}
b={
  name:"priti"
}
a==b   // false
// Therefore :
weakSet.add(a);

weakSet.has(b);  //false 
// Their contents are the same, but their references are different.

// Correct Version

const weakSet = new WeakSet();

const user = {
  name: "Priti"
};

weakSet.add(user);
// weakSet.add(10);// invalid

console.log(weakSet.has(user));

What is the difference between Map and WeakMap?

Map can use any JavaScript value as a key, including primitives and objects. It is iterable, provides a size property, and maintains strong references to its object keys. Therefore, if a key is stored in a Map, that Map can prevent the key object from being garbage collected.

WeakMap only accepts objects as keys. It does not support iteration or size, and its references to keys are weak. If an object has no other strong references, it becomes eligible for garbage collection even if it is a key in a WeakMap.

WeakMap is therefore useful for object-associated metadata, DOM node metadata, caches, and private data where we don't want the storage mechanism to keep objects alive.

const weakMap = new WeakMap();

const user = {};

weakMap.set(user, "Developer");

console.log(weakMap.has(user));
// true

console.log(weakMap.get(user));
// Developer

weakMap.delete(user);

console.log(weakMap.has(user));
// false


// MAP
const map = new Map();

map.set("name", "Priti");
map.set("age", 25);

console.log(map.get("name"));

console.log(map.has("age"));

console.log(map.size);

map.delete("age");

map.clear();

for (const [key, value] of map) {
  console.log(key, value);
}
```
# 
### 130. Which object can be garbage collected?

[↑ Back to top](#table-of-contents)
```js
const map = new Map();
const weakMap = new WeakMap();

let user = {
  name: "Priti"
};

map.set(user, "Map Data");
weakMap.set(user, "WeakMap Data");

// the Map still strongly references the object.
// The object is still reachable.
// So it cannot be garbage collected merely because the external user reference became null.

user = null;

// WeakMap's object can be GC'd.
```

## Generators & Iterators
```js
1. Iterator kya hai?

Iterator ek object hai jo values ek-ek karke deta hai. Iske paas ek next() method hota hai, jo har baar yeh return karta hai:

{ value: kuchBhi, done: false } // aur values hain
{ value: undefined, done: true } // khatam
const it = ["a", "b"][Symbol.iterator](); // array ka iterator

it.next(); // { value: "a", done: false }
it.next(); // { value: "b", done: false }
it.next(); // { value: undefined, done: true }

Example: TV remote ka "next channel" button. Ek dabao, ek channel.

2. Iterable kya hai?

Iterable woh object hai jiske paas [Symbol.iterator]() method ho, jo iterator return kare. Array, string, Map, Set iterable hain. Plain object nahi.

for...of, spread [...x], Array.from aur destructuring andar se yahi karte hain:

for (const x of ["a", "b"]) console.log(x);

// andar se lagbhag:
const it = ["a", "b"][Symbol.iterator]();
let r = it.next();
while (!r.done) {
  console.log(r.value);
  r = it.next();
}
3. Apna iterable banana (bina generator)
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      },
    };
  },
};

[...range]; // [1, 2, 3]

Kaam karta hai, par kaafi code hai. Generator yahi kaam aasaan bana deta hai.

4. Generator kya hai?

Generator function function* se banta hai. Yeh ruk sakta hai (yield par) aur baad mein wahin se chal sakta hai.

function* count() {
  console.log("start");
  yield 1;
  console.log("after 1");
  yield 2;
  return "done";
}

const gen = count();   // ❗ body abhi NAHI chali, sirf generator object mila

gen.next(); // print: start       → { value: 1, done: false }
gen.next(); // print: after 1     → { value: 2, done: false }
gen.next(); //                    → { value: "done", done: true }
gen.next(); //                    → { value: undefined, done: true }
5. Andar kaise kaam karta hai? (dry run)

Normal function call hota hai, poora chalta hai, aur uska execution context stack se hat jaata hai. Generator ka context save ho jaata hai: kaunsi line par ruka, variables ki values, sab.

count()      → generator object bana, status: suspended (shuru se pehle)
next() #1    → context stack par aaya
               "start" print
               yield 1 → value 1 bahar, context SAVE, stack se hata
next() #2    → saved context wapas stack par, yield 1 ke baad se chala
               "after 1" print
               yield 2 → 2 bahar, phir save
next() #3    → return "done" → { value: "done", done: true }
               status: closed

Example: kitaab mein bookmark. Band karo, phir wahin se padho.

6. Generator iterable bhi hai
function* range(from, to) {
  for (let i = from; i <= to; i++) yield i;
}

[...range(1, 3)];           // [1, 2, 3]
for (const n of range(1, 3)) console.log(n);

Upar wala 15 line ka range ab 3 line ka ho gaya.

7. next() se andar value bhejna

yield sirf value bahar nahi deta, andar bhi le sakta hai:

function* chat() {
  const name = yield "Naam?";
  const city = yield `Hi ${name}, shehar?`;
  return `${name} from ${city}`;
}

const g = chat();
g.next();        // { value: "Naam?", done: false }
g.next("Ravi");  // name = "Ravi" → { value: "Hi Ravi, shehar?" }
g.next("Pune");  // city = "Pune" → { value: "Ravi from Pune", done: true }

Pehle next() ki value hamesha ignore hoti hai, kyunki tab tak koi yield value lene ke liye ruka hi nahi hota.

8. Real use cases

A. Lazy (zaroorat par) values, infinite list bhi

function* idGenerator() {
  let id = 1;
  while (true) yield id++;   // infinite, par page atakta nahi
}
const ids = idGenerator();
ids.next().value; // 1
ids.next().value; // 2

while (true) isliye safe hai kyunki har yield par ruk jaata hai.

B. Bade data ko tukdon mein

function* chunks(arr, size) {
  for (let i = 0; i < arr.length; i += size) yield arr.slice(i, i + size);
}
for (const batch of chunks(bigList, 100)) sendToServer(batch);

C. Tree traversal (yield* doosre generator ko aage bhejta hai)

function* walk(node) {
  yield node.name;
  for (const child of node.children ?? []) yield* walk(child);
}
const tree = { name: "A", children: [{ name: "B" }, { name: "C", children: [{ name: "D" }] }] };
[...walk(tree)]; // ["A", "B", "C", "D"]

D. Async generator: pagination

async function* fetchPages(url) {
  let page = 1;
  while (true) {
    const res = await fetch(`${url}?page=${page++}`);
    const data = await res.json();
    if (data.length === 0) return;
    yield data;
  }
}

for await (const page of fetchPages("/api/products")) {
  render(page); // ek-ek page aata hai
}

E. Libraries: redux-saga generators par chalta hai, aur async/await ka idea bhi generators jaisa hai.

9. Kab use karein, kab nahi?
Use karo	Mat karo
Values bahut zyada ya infinite hon	Chhota array ho, map kaafi hai
Values ek-ek karke chahiye	Saara data ek saath chahiye
Custom object ko for...of lagana ho	Simple async kaam, async/await kaafi
Common traps
Ek baar hi chalta hai:
const g = range(1, 3);
[...g]; // [1, 2, 3]
[...g]; // [] khatam ho chuka
Infinite generator ko spread karna: [...idGenerator()] kabhi khatam nahi hoga, page hang.
return ki value for...of mein nahi aati: done: true aate hi loop ruk jaata hai.
Arrow function generator nahi ban sakta: *() => {} galat hai.
Callback ke andar yield nahi chalta: arr.forEach(x => yield x) SyntaxError. for...of use karo.
Function call karte hi kuch print kyun nahi hua? Body pehle next() par chalti hai.
Interview one-liner

"An iterator is an object with a next() method that returns { value, done }, and an iterable has a Symbol.iterator method that returns one, which is what for...of and spread use. A generator function, written with function*, creates an iterator that can pause at yield and resume later, keeping its state. That makes it useful for lazy or infinite sequences, custom iterables, tree traversal, and, with async generators, paginated data."






Problem 1: Normal function ek hi baar return karta hai

Normal function chalta hai, ek value return karta hai, aur khatam. Uske variables bhi chale jaate hain. Kai values deni hon to saari pehle bana kar array mein deni padti hain.

function getIds(n) {
  const result = [];
  for (let i = 1; i <= n; i++) result.push(i);
  return result;           // saare ek saath
}
getIds(1_000_000);         // 10 lakh numbers memory mein, bhale 5 hi chahiye

Isse yeh dikkatein aati thi:



Issue	Kyun
Memory zyada	Saara data ek saath memory mein
Bekaar kaam	10 lakh banaye, use 5 kiye
Infinite list impossible	getIds(Infinity) kabhi return hi nahi karega
Pehla item der se	Pehla dekhne ke liye sab banne ka wait
Beech mein state yaad nahi	Agli baar function phir shuru se chalta hai
State yaad rakhne ka purana jugaad: closure ya bahar ka variable.

let id = 0;
function nextId() { return ++id; }
Chalta hai, par har cheez ke liye alag-alag jugaad likhna padta tha.

Problem 2: Har collection par loop ka tareeka alag tha
ES6 se pehle:

for (let i = 0; i < arr.length; i++) {}   // array
for (const k in obj) {}                   // object (inherited keys bhi aa jaati thi)
str.charAt(i);                            // string
nodeList.forEach                          // purane browsers mein nahi tha
Har data type ka apna tareeka, aur apne banaye data structure (jaise tree ya linked list) par to koi standard tareeka tha hi nahi.

Iterator protocol ne ek common rule diya: jiske paas next() wala iterator hai, us par for...of, spread, Array.from aur destructuring sab chalenge.

for (const x of [1, 2]) {}           // array
for (const ch of "hi") {}            // string
for (const [k, v] of new Map()) {}   // Map
for (const n of myTree) {}           // apna tree, agar woh iterable ho
Isse lazy values bhi aayi: next() dabao tabhi agli value bane. Problem 1 ki memory aur infinite list wali dikkat yahin se hal hui.

Problem 3: Iterator khud likhna lamba tha
Pichhli baar dekha tha: chhote range ke liye [Symbol.iterator], next(), { value, done }, aur state ke variables, sab haath se. Isme galti karna aasaan tha.

Generator ne yahi kaam aasaan kiya. JavaScript khud next() aur { value, done } bana deta hai, aur function ki jagah (state) yield par save kar leta hai:

function* ids() {
  let id = 1;
  while (true) yield id++;   // infinite, par sirf maangne par
}
const gen = ids();
gen.next().value; // 1
gen.next().value; // 2
```

### 131. Generator Functions

[↑ Back to top](#table-of-contents)
A Generator Function is a special JavaScript function that can pause its execution using yield and resume later. It is declared using function* and returns a Generator object when called.
//


```javascript
// A generator is a lazy, resumable function: function* creates a Generator object, .next() starts/resumes execution, yield pauses it, and each step produces { value, done }.
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const generator = numbers();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
// { value: 1, done: false }
// { value: 2, done: false }
// { value: 3, done: false }
// { value: undefined, done: true }

function* batches(data, size) {
  for (let i = 0; i < data.length; i += size) {
    yield data.slice(i, i + size);
  }
}

const users = [
  1, 2, 3, 4, 5,
  6, 7, 8, 9, 10
];

const generator = batches(users, 3);

console.log(generator.next().value); // [1, 2, 3]
console.log(generator.next().value); // [4, 5, 6]
console.log(generator.next().value); // [7, 8, 9]
console.log(generator.next().value); // [10]
```
### 132. What is a Generator Function, and how is it different from a normal function?

[↑ Back to top](#table-of-contents)
A generator function is declared using function* and returns a Generator object when called. Unlike a normal function, calling a generator function does not immediately execute its body.

The generator starts executing when .next() is called and pauses whenever it reaches a yield. Each .next() resumes execution from where the previous yield paused and returns an object containing { value, done }.

A Generator object is both an iterator and an iterable, so it can be manually consumed using .next() or used with for...of.

```js
function* numbers() {
    yield 10;
    yield 20;
}

const gen = numbers();

console.log(gen.next());
// { value: 10, done: false }

console.log(gen.next());
// { value: 20, done: false }

console.log(gen.next());
// { value: undefined, done: true }
```
They are useful for producing values lazily, creating custom iterators, handling potentially large or infinite sequences, and controlling execution by pausing and resuming a function.



### 133. What is an async generator, and how is it different from a normal generator?

[↑ Back to top](#table-of-contents)
An async generator is declared using async function*. It combines generator semantics with asynchronous iteration. Calling it returns an async iterator, and its next() method returns a Promise that resolves to an iteration result { value, done }. Values can be produced using yield, and asynchronous operations can be handled with await. Consumers typically use for await...of to consume the values. Unlike a normal generator, which implements synchronous iteration and whose next() returns an iteration result directly, an async generator implements the async iteration protocol through Symbol.asyncIterator and returns Promises from next(). It's especially useful for paginated APIs, streams, and large datasets because values can be produced lazily rather than loading everything into memory.


```js
// Normal generator
iterator.next()

→ object

{ value: 10, done: false }


// Async generator
iterator.next()

→ Promise

Promise<{
    value: 10,
    done: false
}>
```

```js
async function* numbers() {
    yield 10;
    yield 20;
}

async function main() {
    const iterator = numbers();

    console.log(await iterator.next()); // { value: 10, done: false }
    console.log(await iterator.next()); // { value: 20, done: false }
    console.log(await iterator.next()); // { value: undefined, done: true }
}

main();
```
Async Generator

An async generator is a generator that supports asynchronous operations and produces an async iterator whose next() returns a Promise.

Async Iterator

An object implementing Symbol.asyncIterator, where next() returns a Promise resolving to { value, done }.



### 134. Iterators

[↑ Back to top](#table-of-contents)

An iterator is an object that follows the iterator protocol by providing a next() method. Each call to next() returns an object containing value and done. Iterators are used by constructs such as for...of to consume iterable data one value at a time.

An iterable is an object that implements [Symbol.iterator]() and returns an iterator. An iterator is an object with a next() method that returns an object containing value and done.
```javascript
const users = ["Priti", "Vipin", "Ram"];

const iterator = users[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
// { value: "Priti", done: false }
// { value: "Vipin", done: false }
// { value: "Ram", done: false }
// { value: undefined, done: true }

const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next().value);
console.log(iterator.next().value);
```
```js
// Map and Set are iterable
const set = new Set([10, 20, 30]);

for (const value of set) {
    console.log(value);
}
// Map
const map = new Map([
    ["name", "Priti"],
    ["age", 25]
]);

for (const entry of map) {
    console.log(entry);
}
```

```js
// {} is NOT iterable
const user={
  name:"priti:,
  age:23
}
for(const value of user){
  console.log(value)
}
// This throws:

// TypeError: user is not iterable
// Because a normal object doesn't automatically have:

// obj[Symbol.iterator]
console.log(user[Symbol.iterator]);//undefined

// But you can make it iterable
const obj={
  values:[10,20,30],
  [symbol.iterator](){
    return this.values[symbol.iterator]();
  }
}
for(const value of obj){
  console.log(value)
}//10, 20 , 30
```
Iterable tells JavaScript "how to get an iterator"; iterator tells JavaScript "how to get the next value." for...of, spread, destructuring, and generators are all built around this protocol.



### 135. What is the difference between an Iterable and an Iterator?

[↑ Back to top](#table-of-contents)
An iterable is an object that implements the [Symbol.iterator]() method. Calling this method returns an iterator.

An iterator is an object that implements a next() method. Each call to next() returns an object like { value, done }.

Arrays, strings, Maps and Sets are examples of built-in iterables. for...of, spread syntax, and destructuring consume iterables using this protocol.

### 136. What is the difference between yield and yield*?

[↑ Back to top](#table-of-contents)
yield pauses the current generator and produces a single value to the caller. yield*, on the other hand, delegates iteration to another iterable. It forwards each value from that iterable until the iterable is exhausted, after which the original generator continues.

yield* can delegate to another generator, an array, string, Set, or any other iterable.



### 137. yield & yield*

[↑ Back to top](#table-of-contents)
```js

// yield pauses a generator and produces one value; yield* pauses the current generator and delegates iteration to another iterable, forwarding its values until it is exhausted.


yield: generator ko rokta hai aur ek value bahar deta hai.
yield*: kaam doosre iterable ya generator ko saunp deta hai (delegate), aur uski har value ek-ek karke bahar deta hai.

function* colors() {
    yield "red";
    yield "green";
    yield "blue";
}

const gen = colors();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
// output
// { value: "red", done: false }

// { value: "green", done: false }

// { value: "blue", done: false }

// { value: undefined, done: true }

// yield* becomes really useful.
function* frontend() {
    yield "HTML";
    yield "CSS";
    yield "JavaScript";
}

function* backend() {
    yield "Node.js";
    yield "Express";
}

function* fullStack() {
    yield* frontend();
    yield* backend();
    yield "MongoDB";
}

console.log([...fullStack()]);

// [
//     "HTML",
//     "CSS",
//     "JavaScript",
//     "Node.js",
//     "Express",
//     "MongoDB"
// ]

// This is called delegation.

// You can compose smaller generators into a larger generator.



1. yield
function* nums() {
  yield 1;
  yield 2;
}
[...nums()]; // [1, 2]
yield ke do kaam hain:

Bahar dena: yield 1 → next() ko { value: 1, done: false } milta hai
Andar lena: const x = yield 1 → agle next(5) ki 5, x mein aati hai
function* ask() {
  const name = yield "Naam?";
  yield `Hi ${name}`;
}
const g = ask();
g.next().value;       // "Naam?"
g.next("Ravi").value; // "Hi Ravi"
2. yield*
Fark yahan dikhta hai:

function* inner() {
  yield "a";
  yield "b";
}

function* withYield() {
  yield inner();     // poora generator object ek value ki tarah
}

function* withStar() {
  yield* inner();    // inner ki har value alag-alag
}

[...withYield()]; // [ generator object ]
[...withStar()];  // ["a", "b"]
Dry run: withStar

next() #1 → withStar chala → yield* inner()
            inner chala → yield "a" → "a" seedha bahar
next() #2 → inner wahin se → yield "b" → "b" bahar
next() #3 → inner khatam → withStar aage badha → kuch nahi → done
Yaani yield* ek pipe jaisa hai: andar wale generator ki values seedhe bahar aati hain.

Kisi bhi iterable par chalta hai:

function* all() {
  yield* [1, 2];     // array
  yield* "hi";       // string → "h", "i"
  yield* new Set([3]);
}
[...all()]; // [1, 2, "h", "i", 3]
yield* ka result
Andar wala generator jo return kare, woh yield* expression ki value banta hai:

function* inner() {
  yield 1;
  return "inner done";   // yeh bahar yield nahi hota
}

function* outer() {
  const result = yield* inner();
  yield result;
}
[...outer()]; // [1, "inner done"]
Bina yield result ke "inner done" kahin nahi dikhta, kyunki return ki value for...of aur spread ignore karte hain.

Real use: nested data ko flat karna
function* flatten(arr) {
  for (const item of arr) {
    if (Array.isArray(item)) yield* flatten(item); // recursion
    else yield item;
  }
}
[...flatten([1, [2, [3, 4]], 5])]; // [1, 2, 3, 4, 5]
flatten([1, [2, [3, 4]], 5])
  1        → yield 1
  [2,[3,4]] → yield* flatten(...)
     2      → yield 2
     [3,4]  → yield* flatten(...)
        3, 4 → yield 3, yield 4
  5        → yield 5




```





### 138. What happens after the delegated iterable finishes?

[↑ Back to top](#table-of-contents)

Execution resumes immediately after the yield* expression. If the delegated iterator has a return value, the yield* expression evaluates to that return value.



### 139. Symbol (primitive data type introduced in ES6)

[↑ Back to top](#table-of-contents)

A Symbol is a unique, immutable primitive value, commonly used as a property key to avoid naming collisions and to customize JavaScript's built-in behavior.

```js
// const id = Symbol("id");
// console.log(id)

// you can optionally provied description 
const id = Symbol("user id");
console.log(id.description)
// But the description does not determine identity.

console.log(Symbol("id")!=Symbol("id")) //true   Because every call to Symbol() creates a new unique Symbol value.

// Because every call to Symbol() creates a new unique Symbol value.
const user= {
    name:"priti",
    [id]:101
}

console.log(user[id])

// now create 
user.id=999
console.log(user[id])
console.log(user.id)


// Symbol.toPrimitive👇

// It controls how an object is converted into a primitive.
const user = {
    name: "Priti",

    [Symbol.toPrimitive](hint) {
        if (hint === "string") {
            return this.name;
        }

        return 100;
    }
};

console.log(String(user));
console.log(Number(user));



Symbol ES6 mein aaya ek primitive data type hai. Har Symbol hamesha unique hota hai. Iska main kaam hai object ki aisi key banana jo kabhi kisi doosri key se na takraaye.

const a = Symbol("id");
const b = Symbol("id");

a === b;   // false, description same hai, par Symbol alag
typeof a;  // "symbol"
a.description; // "id"
"id" sirf ek label (description) hai, debugging ke liye. Uniqueness par iska koi asar nahi.

Kyun bana? Key takraane ki problem
const user = { id: 1, name: "Ravi" };

// Ek library user par apna "id" jodti hai
user.id = "lib-999";   // ❌ aapka id overwrite ho gaya
Symbol ke saath:

const libId = Symbol("id");
user[libId] = "lib-999"; // ✅ aapka user.id safe hai

user.id;     // 1
user[libId]; // "lib-999"
Symbol key “chhupi” rehti hai
const secret = Symbol("secret");
const obj = { name: "Ravi", [secret]: 123 };   // [] mein, computed key

Object.keys(obj);           // ["name"]
JSON.stringify(obj);        // '{"name":"Ravi"}'
for (const k in obj) {}     // sirf "name"

Object.getOwnPropertySymbols(obj); // [Symbol(secret)]
Reflect.ownKeys(obj);              // ["name", Symbol(secret)]
Yaani yeh private nahi hai, bas normal loops aur JSON mein nahi aati.

Symbol.for(): global Symbol
Symbol() har baar naya banata hai. Symbol.for(key) ek global registry mein dekhta hai: hai to wahi deta hai, nahi to banata hai.

Symbol.for("app") === Symbol.for("app"); // true
Symbol("app") === Symbol("app");         // false
```


## Modules & Memory

### 140. Modules

[↑ Back to top](#table-of-contents)

A module is a self-contained unit of JavaScript code that encapsulates related functionality. Modules allow us to organize applications into separate files and explicitly share functionality using mechanisms such as ES module export and import. This improves maintainability, reusability, and encapsulation.

```javascript
// utils/password.js
export function hashPassword(password) {
  // hashing logic
}

export function comparePassword(password, hash) {
  // comparison logic
}

// main.js
import {
  hashPassword,
  comparePassword
} from "../utils/password.js";

export async function register(req, res) {
  const hashedPassword = await hashPassword(req.body.password);

  // create user...
}
```



### 141. How does the JavaScript engine manage memory?

[↑ Back to top](#table-of-contents)
JavaScript uses automatic memory management. The engine allocates memory for variables, objects, and execution contexts, typically using stack and heap areas. A garbage collector periodically identifies objects that are no longer reachable from the program's roots and reclaims their memory. Memory leaks can still occur when unnecessary objects remain reachable through references such as globals, event listeners, timers, or closures."




### 142. What causes Stack Overflow?

[↑ Back to top](#table-of-contents)
Stack Overflow occurs when the Call Stack exceeds its maximum capacity. The most common cause in JavaScript is infinite or excessively deep recursion, where new function calls keep being added to the stack without enough calls returning.
```javascript
// Infinite Recursion
// Har test() call Call Stack mein ek new execution frame add karta hai.
// ecause function kabhi return nahi karta:
function test() {
  test();
}
test();

// Circular function calls
function a() {
  b();
}

function b() {
  a();
}

a();
```
Recursion with Base Condition
```javascript
function countdown(n) {
  if (n === 0) {
    return;
  }

  console.log(n);

  countdown(n - 1);
}

countdown(5);
```


### 143. Regular function vs arrow function?

[↑ Back to top](#table-of-contents)
A regular function has its own this, arguments, and prototype, and it can be used as a constructor with new. An arrow function has a shorter syntax and does not have its own this, arguments, or prototype. Its this is lexically inherited from the surrounding scope. Arrow functions are especially useful for callbacks, while regular functions are often preferred when a function needs its own dynamic this.

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
}
greet("Priti");
```

An arrow function is a shorter function syntax introduced in ES6. It does not have its own this, arguments, or prototype; instead, it inherits this from its surrounding lexical scope.

```javascript
const greet = (name) => {
  console.log(`Hello ${name}`);
};
greet("Priti");

The 3 main ways
// 1. Function declaration
function add(a, b) {
  return a + b;
}

// 2. Function expression
const add2 = function (a, b) {
  return a + b;
};

// 3. Arrow function (ES6)
const add3 = (a, b) => a + b;



Other forms
// 4. Method in an object or class
const user = {
  greet() { return 'Hi'; }
};

// 5. Async function: returns a promise
async function load() {
  return 'data';
}

// 6. Generator function: can pause at each yield
function* ids() {
  yield 1;
  yield 2;
}

// 7. Function constructor: avoid it, since it runs code from a string
const add4 = new Function('a', 'b', 'return a + b');



1. Hoisting: can you call it early?
one();    // ✅ works
two();    // ❌ ReferenceError: Cannot access 'two' before initialization
three();  // ❌ same error (if two() didn't stop the code first)

function one() {}                // declaration: fully hoisted
const two = function () {};      // expression: const, so it's in the TDZ
const three = () => {};          // arrow: const, so it's in the TDZ

Here the arrow behaves like an expression, because it is one.

2. this: who decides its value?
const user = {
  name: 'Asha',
  normal: function () { return this.name; },
  arrow: () => this?.name
};

user.normal();   // 'Asha': this is user, the object left of the dot
user.arrow();    // not 'Asha': the arrow uses the this from outside user

Declarations and expressions get this from how they're called. Arrows take it from where they're written.

3. arguments
function normal() { return arguments.length; }
normal(1, 2, 3);   // 3

const arrow = (...args) => args.length;   // an arrow has no arguments, so use ...args
arrow(1, 2, 3);    // 3
4. new: can it create objects?
function Person(name) { this.name = name; }
new Person('Asha');   // ✅ { name: 'Asha' }

const PersonArrow = (name) => { this.name = name; };
new PersonArrow('Asha');   // ❌ TypeError: PersonArrow is not a constructor

An arrow has no this of its own and no prototype, so new can't use it. That's also the answer to my last quick check: it throws a TypeError, and console.log never runs.



The three main ways are function declarations, function expressions and arrow functions. Declarations are fully hoisted. Expressions and arrows follow the rules of their variable. Arrow functions also have no this or arguments of their own, and can't be used with new. There are also methods, async functions and generator functions."
```


## BOM 


"The BOM is the set of browser APIs on the window object, separate from the page's DOM. It includes location for the URL, history for navigation, navigator for browser and device info, screen, storage, timers, dialogs and window events. In Node there's no window, so globalThis is the portable way to reach the global object."
```js
DOM: page ka content (document, elements)
BOM: browser khud (URL, history, screen, navigator)

Dono window ke andar hain:

window
 ├─ document   → DOM
 ├─ location   → BOM: abhi ka URL
 ├─ history    → BOM: back/forward
 ├─ navigator  → BOM: browser ki jaankari
 └─ screen     → BOM: screen ka size


 BOM (Browser Object Model) woh saari cheezein hain jinse JavaScript browser se baat karta hai, page ke content se nahi. Sab kuch window object ke andar hai.

window  (BOM ka root, aur global object)
 ├─ document     → DOM (page ka content)
 ├─ location     → URL
 ├─ history      → back / forward
 ├─ navigator    → browser aur device ki jaankari
 ├─ screen       → screen ka size
 ├─ localStorage / sessionStorage
 ├─ Timers       → setTimeout, setInterval
 ├─ Dialogs      → alert, confirm, prompt
 ├─ Window size  → innerWidth, scrollY ...
 └─ fetch, console ...
Dhyaan do: BOM ka koi ek official standard nahi tha. Ab inme se zyada tar cheezein HTML standard aur alag Web APIs mein define hain, par interview mein “BOM” naam hi chalta hai.

1. window
Global object. Iske andar ki cheezein bina window. ke bhi likh sakte ho:

window.alert === alert; // true

window.innerWidth;  // page ka dikhne wala hissa, pixels mein
window.innerHeight;
window.scrollY;     // kitna neeche scroll hua
window.scrollTo({ top: 0, behavior: "smooth" }); // upar jao

window.open("https://example.com"); // naya tab
var aur function declarations bhi window ki property ban jaate hain, let/const nahi.

2. location: URL
location.href;          // poora URL
location.replace("/login");
3. history: back/forward
history.back();
history.pushState({}, "", "/page2");
4. navigator: browser aur device
navigator.language;   // "en-IN"
navigator.onLine;     // internet hai ya nahi
navigator.userAgent;  // browser ka naam/version (bharosa kam karo)

navigator.clipboard.writeText("Copied!"); // clipboard
navigator.geolocation.getCurrentPosition(pos => console.log(pos.coords)); // permission maangta hai
5. screen: device ki screen
screen.width;  // poori screen, browser window nahi
screen.height;
screen.width	window.innerWidth
Kiska size	Device ki screen	Browser ka page wala hissa
6. Storage
localStorage.setItem("theme", "dark");
sessionStorage.getItem("step");
7. Timers
setTimeout(fn, 1000);
setInterval(fn, 1000);
requestAnimationFrame(draw); // animation ke liye, agle paint se pehle
8. Dialogs
alert("Saved!");                 // sirf message
confirm("Delete karein?");       // true / false
prompt("Naam?");                 // string ya null
Yeh page ko rok dete hain (blocking), isliye real apps mein custom modal use karte hain.

9. Window events
window.addEventListener("resize", () => console.log(innerWidth));
window.addEventListener("online", () => console.log("Net wapas aaya"));
window.addEventListener("beforeunload", (e) => e.preventDefault()); // "page chhodna hai?" warning


1. location: abhi ka URL
https://shop.com:8080/products?id=5#reviews
Property	Value
location.href	Poora URL
location.protocol	"https:"
location.host	"shop.com:8080"
location.hostname	"shop.com"
location.port	"8080"
location.pathname	"/products"
location.search	"?id=5"
location.hash	"#reviews"
location.origin	"https://shop.com:8080"

Methods:

location.assign("/cart");  // naye page par jao, back button kaam karega
location.href = "/cart";   // same kaam
location.replace("/login"); // jao, par history mein purana page NAHI rahega
location.reload();         // page reload
	assign / href	replace
History mein entry	✅ Judti hai	❌ Purani ki jagah
Back button	Pichhle page par	Pichhla page nahi milega
Kab	Normal navigation	Login ke baad redirect

Query padhna (URLSearchParams):

// URL: /products?id=5&sort=price
const params = new URLSearchParams(location.search);
params.get("id");   // "5", hamesha string
params.get("page"); // null
2. history: back/forward
history.back();     // browser ka back button
history.forward();  // forward button
history.go(-2);     // 2 page peeche
history.length;     // is tab mein kitni entries

Bina reload ke URL badalna: React Router jaise SPA isi par chalte hain.

history.pushState({ page: 2 }, "", "/products?page=2");    // nayi entry
history.replaceState({ page: 2 }, "", "/products?page=2"); // abhi wali badlo
history.state; // { page: 2 }

Page reload nahi hota, sirf address bar badalta hai. Content khud badalna padta hai.

Back/forward dabane par:

window.addEventListener("popstate", (e) => {
  render(e.state); // us entry ka saved state
});

popstate sirf back/forward (ya history.back()) par chalta hai. pushState call karne par nahi chalta.

Common traps
"location/history DOM hai" galat hai. Yeh BOM hain.
Doosre site ki history nahi padh sakte: privacy ki wajah se sirf length milta hai, URLs nahi.
pushState doosre origin par nahi: history.pushState({}, "", "https://other.com") SecurityError deta hai.
SPA mein refresh par 404: pushState se /products bana, refresh kiya, to server ko woh route pata hona chahiye. Server par saari routes ko index.html bhejna padta hai.
location.search string hai: ?id=5 khud split mat karo, URLSearchParams use karo.
React mein khud history.pushState ke bajay router ka navigate() ya <Link> use karo.
Interview one-liner

"location and history belong to the BOM, not the DOM. location describes the current URL and can navigate with assign, replace or reload, where replace doesn't add a history entry. history moves back and forward, and pushState and replaceState change the URL without reloading, which SPA routers rely on, together with the popstate event."




```

## DOM

### 144. DOM
What is the DOM?

DOM stands for Document Object Model. When the browser loads a page, it reads the HTML and builds a tree of objects in memory. JavaScript uses that tree to read and change the page.
```js
<body>
  <h1>Hello</h1>
  <p>Welcome</p>
</body>
document
  └── html
       ├── head
       └── body
            ├── h1 ── "Hello"
            └── p  ── "Welcome"
document.querySelector('h1').textContent = 'Namaste';   // the page changes immediately



1. HTML and the DOM aren't the same. HTML is the text you write. The DOM is the live object tree the browser builds from it. When JavaScript changes the DOM, your HTML file doesn't change.

2. The DOM isn't part of JavaScript. The browser provides it. That's why document doesn't exist in Node: ReferenceError: document is not defined.

3. Everything in the tree is a node, but not every node is an element.
Matlab: DOM tree mein har cheez node hai: tag, text, comment, sab. Par element sirf woh nodes hain jo HTML tags se bante hain, jaise <div> ya <p>.



<p id="box">Hello <b>Ravi</b><!-- note --></p>
<p>                  → element node
 ├─ "Hello "         → text node      (element nahi)
 ├─ <b>              → element node
 │   └─ "Ravi"       → text node      (element nahi)
 └─ <!-- note -->    → comment node   (element nahi)


 const p = document.getElementById("box");

p.childNodes.length; // 3 → "Hello ", <b>, comment
p.children.length;   // 1 → sirf <b>

p.firstChild;        // "Hello " text node
p.firstElementChild; // <b>
Saare nodes	Sirf elements
childNodes	children
firstChild	firstElementChild
nextSibling	nextElementSibling
parentNode	parentElement
Common trap: space aur nayi line bhi text node hai
<ul id="list">
  <li>A</li>
  <li>B</li>
</ul>
list.children.length;   // 2 → do <li>
list.childNodes.length; // 5 → space, li, space, li, space
list.firstChild;        // whitespace wala text node, <li> nahi!
Isliye aam taur par children aur firstElementChild use karna safe hai.



Prototype chain se bhi yahi dikhta hai
<p>:   HTMLParagraphElement → HTMLElement → Element → Node
text:  Text → CharacterData → Node      (beech mein Element nahi)

Isliye text node par classList ya querySelector nahi milta. Woh Element ke features hain.
```
### how is the DOM represented internally?
```js
The DOM is represented as a tree of linked node objects in memory. In browsers like Chrome, those nodes are C++ objects inside the browser engine, and JavaScript gets small wrapper objects that point to them.

The DOM standard defines only the tree and its behaviour. The memory layout is up to each browser, so the details below describe Chrome's engine, Blink, in simplified form.


1. Nodes linked by pointers
<ul><li>A</li><li>B</li></ul>
            <ul>
   firstChild │ lastChild
      ┌───────┴───────┐
      ▼               ▼
    <li> ◄─────────► <li>     nextSibling / previousSibling
      │               │
     "A"             "B"      text nodes

Roughly, each node stores:

{
  parent, firstChild, lastChild,  // links up and down
  previousSibling, nextSibling,   // links sideways
  tagName, attributes             // elements only
}

The children form a linked list, not an array. So inserting a node mostly means changing a few pointers.


2. JavaScript sees a wrapper
JavaScript (V8)               Browser engine (Blink)
el ──► wrapper object  ─────► C++ element node
       HTMLLIElement          (the real data)
const a = document.querySelector("li");
const b = document.querySelector("li");
a === b; // true, the same node gives the same wrapper
The wrapper is a normal JavaScript object, so it has a prototype chain:

li → HTMLLIElement → HTMLElement → Element → Node → EventTarget → Object



3. How is it built?
HTML bytes → characters → tokens → nodes → DOM tree
             <li>A</li>   start tag, text, end tag

The parser keeps a stack of open elements: a start tag pushes, an end tag pops, and each new node is attached to the element on top.


Why does it matter?
Touching the DOM can trigger style, layout and paint, which usually cost more than the JavaScript itself. So batch your changes.
React's virtual DOM is a tree of plain JavaScript objects. React compares the old and new trees, then updates only the real nodes that changed.
A variable that still points to a removed element keeps it in memory. This is a detached DOM node leak, and WeakMap helps avoid it when storing element data.
Interview one-liner

"The DOM is a tree of node objects linked by parent, child and sibling pointers. In browsers the real nodes live in the engine, usually as C++ objects, and JavaScript accesses them through wrapper objects. The parser builds the tree from HTML tokens, and it's combined with the CSSOM to create the render tree."



```
The DOM, or Document Object Model, is a programming interface created by the browser from an HTML document. The browser parses the HTML and represents it as a hierarchical tree of nodes. The document object is the root, HTML elements become Element nodes, and text and comments are represented as separate nodes. JavaScript can traverse this tree using relationships such as parentElement, children, and nextElementSibling, and can manipulate the nodes using APIs such as createElement, appendChild, remove, and textContent. Events also use this tree structure for propagation through capturing and bubbling.




## Definition

**DOM (Document Object Model)** is a programming interface provided by
the browser that represents an HTML document as a **tree of
objects/nodes**.

JavaScript uses the DOM to:

-   Read HTML elements
-   Change content
-   Change styles
-   Add/remove elements
-   Handle user events
-   Modify attributes

### Example

``` html
<h1 id="title">Hello</h1>
<button id="btn">Change Text</button>

<script>
  const title = document.getElementById("title");
  const btn = document.getElementById("btn");

  btn.addEventListener("click", () => {
    title.textContent = "Hello Priti!";
  });
</script>
```

### Interview Answer

> "DOM stands for Document Object Model. It is a tree-like
> representation of an HTML document created by the browser. JavaScript
> can use the DOM API to dynamically read, modify, create, and remove
> elements and handle events."

------------------------------------------------------------------------

### 147. DOM Tree

[↑ Back to top](#table-of-contents)

## Definition

The browser converts HTML into a **tree structure** called the DOM Tree.

Example:

``` html
<html>
  <body>
    <div id="app">
      <h1>Hello</h1>
      <p>Welcome</p>
    </div>
  </body>
</html>
```

Conceptually:

``` text
Document
   |
  html
   |
  body
   |
  div#app
  /     \
h1       p
|        |
Hello   Welcome
```

Every part can be represented as a node.

### Common Node Types

``` text
Document
 ├── Element Node
 ├── Text Node
 ├── Comment Node
 └── Attribute
```

### Interview Answer

> "The DOM Tree is a hierarchical object representation of an HTML
> document. Each HTML element becomes an element node, and text becomes
> a text node. JavaScript can navigate and manipulate this tree."

------------------------------------------------------------------------




### 148. What is the difference between querySelectorAll() and getElementsByClassName()?

[↑ Back to top](#table-of-contents)
querySelectorAll() accepts a CSS selector and returns a static NodeList containing all matching elements. getElementsByClassName() accepts class names and returns a live HTMLCollection. The important difference is that a static NodeList doesn't automatically reflect later DOM changes, while a live HTMLCollection does.

```js

Sabse bada fark static vs live ka hai:

querySelectorAll() ek photo jaisa hai: us waqt jo elements the, list wahi rehti hai.
getElementsByClassName() live CCTV jaisa hai: DOM badalte hi list khud update ho jaati hai.



<ul id="list">
  <li class="item">A</li>
  <li class="item">B</li>
</ul>

const photo = document.querySelectorAll(".item");
const cctv = document.getElementsByClassName("item");
// dono mein abhi 2 items

const li = document.createElement("li");
li.className = "item";
document.getElementById("list").append(li); // teesra item joda

photo.length; // 2, purani list
cctv.length;  // 3, khud update ho gayi

Dhyaan do: sirf list purani hai. Uske andar ke elements asli hain, to photo[0].textContent = "X" page par dikhega.


map chahiye to pehle array banao: [...photo].map(el => el.textContent).


Live collection ka trap
const items = document.getElementsByClassName("item"); // A, B, C

for (let i = 0; i < items.length; i++) {
  items[i].classList.remove("item");
}
i = 0 → list [A, B, C] → A ki class hati → list ab [B, C]
i = 1 → items[1] = C   → C ki class hati → list ab [B]
i = 2 → 2 < 1 false    → loop khatam

B chhoot gaya ❌

Fix: static list par loop chalao:

document.querySelectorAll(".item").forEach(el => el.classList.remove("item")); // ✅
Dot ka trap
document.getElementsByClassName(".item"); // ❌ khaali, yahan dot nahi lagta
document.querySelectorAll("item");        // ❌ <item> naam ka TAG dhoondta hai
Kaunsa use karein?

Aam taur par querySelectorAll: har CSS selector chalta hai, forEach milta hai, aur loop mein list achanak nahi badalti.


"querySelectorAll takes any CSS selector and returns a static NodeList. getElementsByClassName takes class names and returns a live HTMLCollection that updates with the DOM. I usually prefer querySelectorAll, because a live collection can skip elements if I change it while looping.



Live ka matlab: list DOM se judi rehti hai, to DOM badalte hi list bhi badal jaati hai.
Static ka matlab: list ek baar banti hai aur phir waisi hi rehti hai, chahe DOM badal jaaye.

“Collection” aur “NodeList” dono ka matlab hai DOM nodes ki array jaisi list (asli array nahi).

Ek hi element hatakar dekho
Page par do <p class="note"> hain, A aur B:

const live = document.getElementsByClassName("note");  // live
const fixed = document.querySelectorAll(".note");      // static

live[0].remove(); // A page se hat gaya

live.length;  // 1 → sirf B
fixed.length; // 2 → A aur B dono


DOM:    [B]
live:   [B]       DOM jaisa hi
fixed:  [A, B]    purani list, A page par nahi hai par list mein hai


Andar kya hota hai?
Static: browser usi waqt saare match dhoondkar unke references list mein rakh deta hai. Kaam khatam.
Live: list asal mein ek sawaal yaad rakhti hai: "class note wale elements kaunse hain?" Jab aap live.length ya live[0] padhte ho, jawab abhi ke DOM ke hisaab se milta hai.

Isliye const hone par bhi live badal sakti hai: variable wahi object pakde hue hai, bas uska content naya hai.


Trap: “har NodeList static hota hai” galat hai. childNodes bhi NodeList hai, par live hai.

Live ko static kaise banayein?
const copy = [...live]; // asli array, ab DOM ke saath nahi badlega

"A live collection always reflects the current DOM, so it updates when matching elements are added or removed. A static NodeList is a snapshot taken when the query ran. getElementsByClassName is live, and querySelectorAll is static."




const staticList =
  document.querySelectorAll(".item");

const liveCollection =
  document.getElementsByClassName("item");



. querySelector vs querySelectorAll


## Definition

Both methods use **CSS selectors** to find elements.

### `querySelector()`
querySelector(): pehla matching element, ya null
querySelectorAll(): saare matching elements ki static NodeList, ya khaali list

Returns the **first matching element**.

 js
const element = document.querySelector(".card");

console.log(element);


HTML:

 html
<div class="card">Card 1</div>
<div class="card">Card 2</div>


Output:

 text
Card 1


### `querySelectorAll()`

querySelector(): pehla matching element, ya null
querySelectorAll(): saare matching elements ki static NodeList, ya khaali list

Returns **all matching elements** as a static `NodeList`.


<p class="note">A</p>
<p class="note">B</p>
document.querySelector(".note");    // <p>A</p>, sirf pehla
document.querySelectorAll(".note"); // NodeList [A, B]



// Ek element
document.querySelector("#title").textContent = "Hello";

// Saare elements
document.querySelectorAll(".note").forEach(el => el.classList.add("active"));

// Kisi element ke andar hi dhoondna
const form = document.querySelector("form");
form.querySelectorAll("input");


Common traps

1. null par property padhna

document.querySelector(".xyz").textContent;  // ❌ TypeError
document.querySelector(".xyz")?.textContent; // ✅ undefined

2. Poori list par property lagana

document.querySelectorAll(".note").textContent = "Hi"; // ❌ error nahi, par page par kuch nahi badla

Yeh sirf NodeList object par ek property bana deta hai. Loop lagao.

3. if se khaali list check karna

if (document.querySelectorAll(".xyz")) { }        // ❌ hamesha chalega, object truthy hai
if (document.querySelectorAll(".xyz").length) { } // ✅
if (document.querySelector(".xyz")) { }           // ✅ null falsy hai

4. Galat selector: querySelector("#1a") SyntaxError deta hai, kyunki CSS id selector number se shuru nahi ho sakta.



const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  console.log(card.textContent);
});


Output:

text
Card 1
Card 2


### Difference

  Feature             querySelector    querySelectorAll
  ------------------- ---------------- -----------------------
  Returns             First element    All matching elements
  Result              Element / null   NodeList
  CSS selector        Yes              Yes
  Multiple elements   No               Yes

### Interview Answer

> "`querySelector` returns the first element matching a CSS selector,
> while `querySelectorAll` returns all matching elements as a static
> NodeList."

------------------------------------------------------------------------

###  getElementById

## Definition

`getElementById()` finds an element using its `id`.


getElementById() page par diye gaye id wala element deta hai. Na mile to null.

<h1 id="title">Hello</h1>
const el = document.getElementById("title"); // # nahi lagta
el.textContent = "Hi Ravi";

document.getElementById("xyz"); // null



Tez kyun? Browser id se element ka ek map jaisa rakhta hai, to aam taur par poora tree nahi ghoomna padta.


Common traps
1. # laga dena

document.getElementById("#title"); // null ❌
2. Element par call karna

const div = document.querySelector("div");
div.getElementById("title");  // ❌ TypeError, element par yeh method nahi hai
div.querySelector("#title");  // ✅
3. Script element se pehle chal jaana (sabse common)

<script>
  document.getElementById("title"); // null, h1 abhi bana hi nahi
</script>
<h1 id="title">Hello</h1>
Fix: <script src="app.js" defer></script> use karo, ya script ko </body> se pehle rakho.

4. Ek hi id do baar: id unique honi chahiye. Do hon to pehla element milta hai.

5. Spelling: getElementById mein “Element” singular hai aur d chhota. getElementByID likhoge to TypeError.

6. Case-sensitive: "Title" aur "title" alag hain.

React mein
React mein DOM element ke liye aam taur par useRef use hota hai. getElementById zyada tar yahan dikhta hai:

createRoot(document.getElementById("root")).render(<App />);



### Interview Answer

> "`getElementById` returns the element whose id matches the provided
> string. It is specifically designed for ID lookup and does not require
> a CSS selector."

------------------------------------------------------------------------

###  textContent vs innerHTML


textContent: element ka sirf text, HTML tags ke bina.
innerHTML: element ke andar ka poora HTML, tags ke saath.


(read)
<div id="box">Hello <b>Ravi</b></div>
const box = document.getElementById("box");

box.textContent; // "Hello Ravi"
box.innerHTML;   // "Hello <b>Ravi</b>"
Likhna (write)
box.textContent = "<b>Hi</b>"; // page par: <b>Hi</b>  (tags text ban gaye)
box.innerHTML = "<b>Hi</b>";   // page par: Hi (bold)  (tags HTML ban gaye)




Sabse zaroori: XSS ka khatra

XSS matlab koi attacker aapke page par apna JavaScript chala de.

const comment = `<img src="x" onerror="alert('hacked')">`; // user ne likha

box.innerHTML = comment;   // ❌ image fail hogi aur code chal jaayega
box.textContent = comment; // ✅ bas text dikhega

innerHTML se daala gaya <script> tag nahi chalta, par onerror jaisi cheezein chalti hain. Isliye user ka data innerHTML mein mat daalo. HTML dikhana zaroori ho to pehle DOMPurify jaisi library se saaf karo.



Common traps
Dono purane children hata dete hain: box.textContent = "Hi" ke baad <b> gayab.
innerHTML += poora content dobara banata hai, to andar ke elements ke event listeners chale jaate hain. append() ya insertAdjacentHTML() use karo.


innerText kya hai?

innerText wahi text deta hai jo screen par dikhta hai. display: none wala hissa chhod deta hai, jabki textContent use bhi deta hai. innerText ko layout check karna padta hai, isliye dheema ho sakta hai.
## `textContent`


"textContent gets or sets plain text, so tags are shown literally. innerHTML gets or sets markup and parses it as HTML, which can cause XSS with untrusted input. I use textContent by default, and innerHTML only with trusted or sanitized HTML."

Gets or sets **plain text**.

 html
<div id="box"></div>

<script>
  const box = document.getElementById("box");

  box.textContent = "<h1>Hello</h1>";
</script>


The browser displays:

text
<h1>Hello</h1>


It does not interpret the string as HTML.

## `innerHTML`

Gets or sets HTML markup.

 js
box.innerHTML = "<h1>Hello</h1>";


The browser renders:

 text
Hello

### Important Security Point

Avoid putting untrusted user input directly into `innerHTML`.

Potentially dangerous:


box.innerHTML = userInput;


Prefer:


box.textContent = userInput;


### Interview Answer

> "`textContent` works with text and treats HTML tags as plain text,
> while `innerHTML` parses a string as HTML. `textContent` is generally
> safer when inserting untrusted text."

------------------------------------------------------------------------

### createElement


## Definition

`document.createElement()` creates a new DOM element in memory.

document.createElement() JavaScript se naya HTML element banata hai. Dhyaan do: element sirf memory mein banta hai. Page par tab dikhega jab aap use DOM mein jodoge.

js
const button = document.createElement("button");

button.textContent = "Click Me";

document.body.append(button);

### Real Project Example
 js
const card = document.createElement("div");
const title = document.createElement("h2");

title.textContent = "Product";
card.append(title);

document.body.append(card);


### Interview Answer

> "`createElement` creates a new element node. The element exists in
> memory until it is inserted into the DOM using methods such as
> `append()` or `appendChild()`."

------------------------------------------------------------------------

###  append vs appendChild

Both can insert nodes into the DOM.
append vs appendChild: append text aur kai items ek saath leta hai, aur undefined return karta hai. appendChild sirf ek node leta hai aur wahi node return karta hai.

array se list
const users = ["Ravi", "Amit"];
const ul = document.createElement("ul");

users.forEach(name => {
  const li = document.createElement("li");
  li.textContent = name; // safe, XSS nahi hoga
  li.addEventListener("click", () => console.log(name));
  ul.append(li);
});

document.body.append(ul); // page par ek hi baar joda

Poori list memory mein banakar ek baar jodna accha tareeka hai. DocumentFragment bhi isi kaam aata hai, jab bahar ka <ul> jaisa wrapper na chahiye ho.


## `append()`

Can append:

-   Elements
-   Text
-   Multiple values

 js
const div = document.createElement("div");

div.append("Hello", " World");


It can also accept multiple arguments:

 js
parent.append(child1, child2, "Hello");


## `appendChild()`

Accepts **one Node**.

js
parent.appendChild(child);

It returns the appended node.

### Difference

  Feature              append        appendChild
  -------------------- ------------- ---------------
  Multiple arguments   Yes           No
  String allowed       Yes           No
  Returns              `undefined`   Appended node
  Node accepted        Yes           Yes

### Interview Answer

> "`append` is more flexible because it accepts multiple nodes and
> strings. `appendChild` accepts a single Node and returns the appended
> node."

------------------------------------------------------------------------


###  remove()



## Definition

`remove()` removes an element from its parent.


const box = document.querySelector(".box");

box.remove();


Before:

html
<div class="box">Hello</div>


After:
 html
<!-- element removed -->


### Interview Answer

> "`remove()` directly removes an element from the DOM."

remove() element ko DOM se hata deta hai, uske saare children ke saath. Koi argument nahi leta, aur undefined return karta hai.

<ul id="list">
  <li id="a">A</li>
  <li id="b">B</li>
</ul>
const a = document.getElementById("a");
a.remove(); // page par ab sirf B hai
Hata, par memory se nahi gaya

remove() sirf tree se link todta hai. Variable abhi bhi element ko pakde hue hai (strong reference):

a.textContent; // "A", object zinda hai
a.parentNode;  // null, tree mein nahi hai
a.isConnected; // false

document.getElementById("list").append(a); // wapas jod sakte ho, ab B ke baad

Aisa hata hua element jise koi variable pakde rahe, detached node kehlata hai. Bahut saare jama ho jaayein to memory leak hota hai.

remove() vs removeChild()

	el.remove()	parent.removeChild(el)
Kis par call hota hai	Element khud par	Parent par
Return	undefined	Hataya hua node
Parent chahiye?	❌	✅
Element pehle se hata ho	Kuch nahi hota	Error deta hai
remove() vs display: none
	remove()	display: none
DOM mein hai?	❌	✅
Dikhta hai?	❌	❌
Kab	Ab zaroorat nahi	Baar-baar dikhana/chhupana ho
Real example: delete button
list.addEventListener("click", e => {
  if (e.target.matches(".delete")) {
    e.target.closest("li").remove(); // button wala poora li hatao
  }
});
Common traps
Element na mile: document.querySelector(".x").remove() TypeError deta hai. ?.remove() likho.
List par call karna: querySelectorAll(".item").remove() TypeError hai. .forEach(el => el.remove()) use karo.
Live collection par loop: har remove() par list chhoti hoti hai aur items chhoot jaate hain. querySelectorAll use karo.
classList.remove("x") alag hai: woh sirf class hatata hai, element nahi.

Saare children hatane hon: list.replaceChildren().

React mein khud remove() mat karo, state badlo. Warna React ka virtual DOM aur asli DOM alag ho jaate hain.

"element.remove() detaches an element and its children from the DOM. The object stays in memory while something still references it, so it can be added back. removeChild is the older version: it's called on the parent and returns the removed node."



<ul id="list">
  <li id="a">A <b>bold</b></li>
  <li id="b">B</li>
</ul>



const list = document.getElementById("list");
const a = document.getElementById("a"); // strong reference to <li id="a">
const b = document.getElementById("b");

// ---------- 1. remove() detaches the element AND its children ----------
const result = a.remove();   // called on the element itself

console.log(result);               // undefined → remove() returns nothing
console.log(list.children.length); // 1 → only B is left
console.log(a.parentNode);         // null → no longer in the tree
console.log(a.isConnected);        // false → not on the page

// ---------- 2. The object is still in memory ----------
// Variable `a` still points to it, so it can't be garbage collected
console.log(a.textContent);        // "A bold" → <b> went along with it

// ---------- 3. It can be added back ----------
list.append(a);                    // added at the END

console.log(list.children.length); // 2
console.log(a.isConnected);        // true
// The order is now: B, A

// ---------- 4. removeChild(): the older way ----------
const removed = list.removeChild(b); // called on the PARENT, pass the child

console.log(removed === b);        // true → returns the removed node
console.log(list.children.length); // 1 → only A is left


When can it be garbage collected?
let temp = document.createElement("p");
document.body.append(temp); // held by the DOM and by temp

temp.remove(); // the DOM no longer holds it, temp still does
temp = null;   // nothing holds it → can be collected
Removing twice
b.remove();          // ✅ already detached, nothing happens
list.removeChild(b); // ❌ NotFoundError, b is not a child of list


------------------------------------------------------------------------
### setAttribute/getAttribute


## `setAttribute()`

Creates or updates an attribute.
getAttribute(name): HTML attribute ki value padhta hai. Na ho to null.
setAttribute(name, value): attribute add ya update karta hai.
<a id="link" href="/home">Home</a>
const link = document.getElementById("link");

link.getAttribute("href");            // "/home"
link.getAttribute("target");          // null, hai hi nahi

link.setAttribute("target", "_blank"); // naya add
link.setAttribute("href", "/about");   // purana update

link.hasAttribute("target");    // true
link.removeAttribute("target"); // hata diya


Attribute vs property (interview favourite)
Attribute: HTML mein likhi hui value, hamesha string
Property: DOM object ki current value, kisi bhi type ki
<input id="i" value="Ravi">
User ne input mein “Amit” type kiya:

i.getAttribute("value"); // "Ravi", shuruaati value
i.value;                 // "Amit", abhi ki value



Kab kya use karein?
Property: value, checked, disabled, id ke liye
setAttribute: aria-label ya custom attributes ke liye
dataset: data-* ke liye
Common traps

1. Boolean attribute ko "false" dena

btn.setAttribute("disabled", "false"); // ❌ phir bhi disabled
btn.disabled = false;                  // ✅
btn.removeAttribute("disabled");       // ✅

Boolean attribute ka sirf hona hi true hai, value kuch bhi ho.

2. Value string ban jaati hai

el.setAttribute("data-n", 5);
el.getAttribute("data-n"); // "5", number nahi

3. class set karne se purani classes hat jaati hain. Ek class jodni ho to classList.add() use karo.


"getAttribute reads an HTML attribute as a string, or returns null. setAttribute adds or updates one. Attributes hold what's in the markup, while properties hold the live state, so for an input, getAttribute("value") gives the initial value and input.value gives the current one."

js
const link = document.querySelector("a");

link.setAttribute("href", "https://example.com");
link.setAttribute("target", "_blank");


## `getAttribute()`

Reads an attribute.


const href = link.getAttribute("href");

console.log(href);


### Example

html
<input id="username" type="text" />

<script>
  const input = document.getElementById("username");

  input.setAttribute("placeholder", "Enter username");

  console.log(input.getAttribute("placeholder"));
</script>


### Interview Answer

> "`setAttribute` creates or updates an HTML attribute, while
> `getAttribute` reads the current value of an attribute."

------------------------------------------------------------------------

### classList


## Definition

`classList` provides an API to manage CSS classes.
classList kisi element ki CSS classes ko add, remove aur toggle karne ka aasaan tareeka hai. Baaki classes ko chhede bina ek class badal sakte ho.

<div id="box" class="card big"></div>
const box = document.getElementById("box");

box.classList.add("active");        // card big active
box.classList.remove("big");        // card active
box.classList.contains("card");     // true
box.classList.toggle("active");     // false, thi to hata di
box.classList.toggle("active");     // true, nahi thi to laga di
box.classList.replace("card", "panel"); // true, card ki jagah panel


toggle ka doosra argument
box.classList.toggle("dark", isDark); // isDark true → lagao, false → hatao

Yeh if/else mein add/remove likhne ka chhota tareeka hai.




classList vs className
	classList	className
Type	DOMTokenList (array jaisi, par array nahi)	String
Ek class jodna	add("x")	+= " x" (space yaad rakhna padta hai)
Purani classes	Bani rehti hain	= se sab hat jaati hain
box.className = "active"; // ❌ baaki saari classes gayab
Real example: dark mode
btn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  btn.textContent = isDark ? "Light mode" : "Dark mode";
});

el.style se ek-ek style badalne ke bajay class toggle karna behtar hai, kyunki styling CSS file mein rehti hai.

Common traps
Dot lagana: add(".active") error nahi deta, par class ka naam sach mein .active ho jaata hai. add("active") likho.
Space dena: add("a b") error deta hai. add("a", "b") likho.
Same class do baar add karna: duplicate nahi banta.
Jo class nahi hai use remove karna: koi error nahi aata.
Interview one-liner

"classList provides add, remove, toggle, contains and replace to change individual classes without affecting the others. className is the whole class string, so assigning to it overwrites everything. toggle returns whether the class is now present."

### `add()`


element.classList.add("active");

classList.add() element mein ek ya zyada CSS classes jodta hai. Purani classes waisi hi rehti hain.

<div id="box" class="card"></div>
const box = document.getElementById("box");

box.classList.add("active");         // "card active"
box.classList.add("big", "shadow");  // "card active big shadow", ek saath do
box.classList.add("active");         // koi badlav nahi, pehle se hai
Step by step: add("active")
1. "active" naam valid hai? (khaali ya space wala nahi) → haan
2. Kya yeh class pehle se hai?
      haan → kuch mat karo
      nahi → end mein jodo
3. class attribute update     → class="card active"
4. Browser CSS dobara check karta hai → .active ke styles lag gaye
Array se classes jodna
const classes = ["red", "bold"];

box.classList.add(...classes); // ✅ spread: add("red", "bold")
box.classList.add(classes);    // ❌ class ka naam "red,bold" ban jaata hai
Condition ke saath
if (isError) input.classList.add("error"); // sirf jodega

input.classList.toggle("error", isError);  // jodega bhi, hatayega bhi ✅
Common traps
Code	Kya hota hai
add("a b")	❌ InvalidCharacterError, space allowed nahi
add("")	❌ SyntaxError, khaali string
add(".active")	Error nahi, par class ka naam .active ban jaata hai
add(undefined)	Class ka naam "undefined" ban jaata hai

add() hamesha undefined return karta hai, isliye box.classList.add("a").add("b") TypeError dega.

add aur jagah bhi hai
new Set([1]).add(2).add(3); // Set ka add, value jodta hai

Set ka add Set khud return karta hai, isliye wahan chaining chalti hai.

Interview one-liner

"classList.add adds one or more classes without affecting existing ones, and ignores duplicates. Each class is a separate argument, so for an array I use spread. It returns undefined, so it can't be chained."


### `remove()`


element.classList.remove("active");

classList.remove() element se ek ya zyada CSS classes hatata hai. Baaki classes aur element khud waise hi rehte hain.

<div id="box" class="card active big shadow"></div>
const box = document.getElementById("box");

box.classList.remove("active");        // "card big shadow"
box.classList.remove("big", "shadow"); // "card", ek saath do
box.classList.remove("xyz");           // kuch nahi hua, error bhi nahi

Isliye remove se pehle contains check karne ki zaroorat nahi.

classList.remove() vs element.remove()

Naam same hai, kaam bilkul alag:

	box.classList.remove("active")	box.remove()
Kya hatta hai	Sirf class	Poora element
Element page par?	✅ Rehta hai	❌ Gaya
Argument	Class ka naam	Kuch nahi
Real example: active tab

Pehle sabse class hatao, phir click wale par lagao:

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active")); // sabse hatao
    tab.classList.add("active");                     // sirf is par lagao
  });
});
Pehle:         [Home*] [About] [Contact]
About click:   [Home]  [About] [Contact]    sabse hati
               [Home]  [About*] [Contact]   ek par lagi
Common traps
Dot lagana: remove(".active") chup-chaap kuch nahi karta, kyunki .active naam ki class hai hi nahi. Yeh bug dhoondna mushkil hota hai.
Space dena: remove("a b") error deta hai. remove("a", "b") likho.
Khaali remove(): saari classes nahi hatata, kuch bhi nahi karta. Sab hatane ke liye box.className = "".
Live collection par loop: getElementsByClassName("active") par loop mein remove("active") karne se items chhoot jaate hain. querySelectorAll use karo.
Interview one-liner

"classList.remove removes one or more classes and does nothing if a class isn't there. It only affects the class attribute, unlike element.remove(), which takes the whole element out of the DOM."




### `toggle()`


element.classList.toggle("active");
classList.toggle() light ke switch jaisa hai: class hai to hata deta hai, nahi hai to laga deta hai.

<div id="box" class="card"></div>
const box = document.getElementById("box");

box.classList.toggle("active"); // true  → nahi thi, lag gayi: "card active"
box.classList.toggle("active"); // false → thi, hat gayi: "card"
Return value batati hai ki class ab lagi hai ya nahi.

Andar kya hota hai?
// toggle("active") lagbhag yeh karta hai:
if (box.classList.contains("active")) {
  box.classList.remove("active"); // return false
} else {
  box.classList.add("active");    // return true
}
Doosra argument: force
box.classList.toggle("active", true);  // sirf lagayega, kabhi nahi hatayega
box.classList.toggle("active", false); // sirf hatayega, kabhi nahi lagayega
Yeh tab kaam aata hai jab class kisi condition par depend kare:

input.classList.toggle("error", input.value === ""); // khaali hai to error, warna hatao


Real example: menu kholna/band karna
menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuBtn.textContent = isOpen ? "Close" : "Menu";
  menuBtn.setAttribute("aria-expanded", isOpen); // screen reader ke liye
});
Common traps
Do classes ek saath: toggle("a", "b") dono ko toggle nahi karta. "b" force ban jaata hai, aur truthy hone se "a" hamesha lagegi.
force mein undefined: toggle("a", undefined) normal toggle ki tarah chalta hai. Pakka boolean chahiye to Boolean(value) ya !!value do.
Do listeners lag jaana: ek click par toggle do baar chalega, to lagega kuch hua hi nahi.

React mein class ko state se control karo: className={isOpen ? "menu open" : "menu"}.

Interview one-liner

"classList.toggle adds a class if it's missing and removes it if it's present, and returns whether the class is now there. With a second boolean argument, it only adds or only removes, which is handy for tying a class to a condition."



### `contains()`


element.classList.contains("active");
classList.contains() check karta hai ki element par koi class lagi hai ya nahi. Return true ya false. Kuch badalta nahi, sirf poochta hai.

<div id="box" class="card active"></div>
const box = document.getElementById("box");

box.classList.contains("active"); // true
box.classList.contains("big");    // false
box.classList.contains("act");    // false, poora naam match hona chahiye
box.classList.contains("Active"); // false, case-sensitive
className.includes() kyun nahi?
<p id="p" class="inactive"></p>
p.className.includes("active");   // true ❌ "inactive" ke andar "active" mil gaya
p.classList.contains("active");   // false ✅ poori class check karta hai
Real example
if (menu.classList.contains("open")) {
  console.log("Menu khula hai");
}

Agar check ke baad sirf add/remove hi karna hai, to toggle use karo. add aur remove se pehle bhi check ki zaroorat nahi.



node.contains() ka use: bahar click par menu band karna

document.addEventListener("click", e => {
  if (!menu.contains(e.target) && !menuBtn.contains(e.target)) {
    menu.classList.remove("open"); // click menu aur button dono ke bahar tha
  }
});

Dhyaan do: menu.contains(menu) bhi true hai.

Common traps
Spelling: contain nahi, contains. classList.contain("a") TypeError deta hai.
classList.includes() nahi hota, TypeError aayega.
Dot lagana: contains(".active") false dega.
Do classes ek saath: contains("a", "b") sirf "a" check karta hai. Dono ke liye el.matches(".a.b") use karo.
Interview one-liner

"classList.contains returns a boolean for whether an element has an exact class name. It's safer than className.includes, which can match part of another class. node.contains is a different method that checks whether one node is inside another."

### `replace()`


element.classList.replace("old", "new");


classList.replace(old, new) purani class ki jagah nayi class laga deta hai. Purani class mil gayi to true, nahi mili to false return karta hai.

<div id="box" class="card light big"></div>
const box = document.getElementById("box");

box.classList.replace("light", "dark"); // true
box.className;                          // "card dark big", usi jagah badli

box.classList.replace("xyz", "new");    // false, "xyz" thi hi nahi
box.className;                          // "card dark big", "new" NAHI judi

Yaani nayi class har haal mein chahiye to remove + add use karo.

Real example: button ka status
btn.classList.replace("loading", "success");
// Theme badalna
if (!body.classList.replace("light", "dark")) {
  body.classList.replace("dark", "light"); // light nahi thi, to dark ko badlo
}

(Yahan body matlab document.body.)


String wala fark: string immutable hai, to result save karna padta hai. classList.replace seedha element ko badalta hai.

let s = "a-b-a";
s.replace("a", "x");     // "x-b-a"
s;                       // "a-b-a", original same
Common traps
Order ulta karna: pehle purani, phir nayi.
Nayi class pehle se ho: duplicate nahi banta. "a b" par replace("a", "b") "b" deta hai.
Space ya khaali string: error aata hai.
Interview one-liner

"classList.replace swaps an existing class for a new one and returns true. If the old class isn't there, it does nothing and returns false, unlike remove followed by add, which always adds the new class."


### Interview Answer

> "`classList` provides convenient methods such as add, remove, toggle,
> contains, and replace for managing an element's CSS classes."

------------------------------------------------------------------------


```



### 157. addEventListener



## Definition

`addEventListener()` attaches an event handler to an element.


``` js

addEventListener
It tells the browser: “when this event happens on this element, run this function.”

element.addEventListener(type, callback, options);
<button id="btn">Click me</button>
const btn = document.getElementById('btn');

btn.addEventListener('click', (event) => {
  console.log('Clicked!');
});


The callback is asynchronous: it’s saved now, and runs each time the user clicks.

The event object
The browser passes an object describing what happened:

Meaning
event.target	the element that was actually clicked
event.currentTarget	the element the listener is attached to
event.preventDefault()	stops the browser’s default action, such as a form reloading the page
event.stopPropagation()	stops the event reaching parent elements
Common events
click, input (every keystroke), change, submit, keydown, scroll, DOMContentLoaded

addEventListener vs onclick
btn.onclick = () => console.log('A');
btn.onclick = () => console.log('B');   // replaces A, so only B runs

btn.addEventListener('click', () => console.log('A'));
btn.addEventListener('click', () => console.log('B'));   // both run: A, B


Options
btn.addEventListener('click', handler, { once: true });      // runs once, then removes itself
btn.addEventListener('click', handler, { capture: true });   // runs in the capturing phase
window.addEventListener('scroll', handler, { passive: true }); // promises not to block scrolling
Three common traps
1. Calling the function instead of passing it

btn.addEventListener('click', handler());   // ❌ runs immediately
btn.addEventListener('click', handler);     // ✅ runs on click

2. this in an arrow function

btn.addEventListener('click', function () { console.log(this); });   // the button
btn.addEventListener('click', () => { console.log(this); });         // NOT the button

With an arrow, use event.currentTarget instead.

3. Removing a listener needs the same function reference, as in Question 1 below.

Interview answer

"addEventListener registers a callback that runs when an event happens on an element. Unlike onclick, it allows several listeners for the same event, and it supports options like once and capture. To remove a listener, I have to pass the same function reference to removeEventListener."





onclick: ek event ke liye sirf ek handler. Naya likhoge to purana hat jaayega.
addEventListener: ek hi event par kai handlers laga sakte ho.
btn.onclick = () => console.log("A");
btn.onclick = () => console.log("B");
// Click → B            (A overwrite ho gaya)

btn2.addEventListener("click", () => console.log("A"));
btn2.addEventListener("click", () => console.log("B"));
// Click → A, B         (dono chale, jis order mein lagaye)

Overwrite kyun? onclick ek normal property hai, aur property mein ek hi value reh sakti hai. addEventListener handlers ki list mein naya jodta hai.


Kab kya use karein?
addEventListener: aam taur par yahi, khaaskar jab code bada ho ya kai files same element par kaam karein
onclick: chhota demo, ya jab jaan-boojhkar ek hi handler chahiye
HTML mein onclick="...": avoid karo, HTML aur JS mix ho jaate hain
React: onClick={fn}. Yeh React ka apna prop hai, DOM wala onclick nahi
btn.addEventListener("click", save, { once: true }); // sirf ek baar chalega


Common traps

1. Function ko turant call kar dena

btn.addEventListener("click", save());        // ❌ abhi chal gaya
btn.addEventListener("click", save);          // ✅ click par chalega
btn.addEventListener("click", () => save(5)); // ✅ argument dena ho to

2. Listener hatega nahi agar function alag hai

btn.addEventListener("click", () => save());
btn.removeEventListener("click", () => save()); // ❌ naya function, alag reference

Hatane ke liye wahi named function do: removeEventListener("click", save)


"onclick is a property, so it holds only one handler and a new assignment overwrites the old one. addEventListener supports multiple handlers and options like once and capture. I use addEventListener by default, and keep a reference to the function if I need to remove it."



Case 1: Same function do baar → ek hi baar chalega
function save() { console.log("saved"); }

btn.addEventListener("click", save);
btn.addEventListener("click", save); // ignore, pehle se laga hai

// Click → saved   (ek baar)
save likhne se naya function nahi banta. Dono baar wahi reference jaata hai:

save ──► #1
listeners: [ #1 ]     doosri baar #1 aaya → duplicate → ignore
Case 2: Code same, par do alag functions → do baar chalega
btn.addEventListener("click", () => console.log("saved"));
btn.addEventListener("click", () => console.log("saved"));

// Click → saved, saved
Har () => {} ek naya function banata hai, isliye references alag hain. Bilkul { id: 1 } === { id: 1 } ke false hone jaisa.

Case 3: Naam same, par functions alag → do baar chalega
Aapka sawaal shayad yahi tha:

function make() {
  return function save() { console.log("saved"); };
}
const a = make();
const b = make();

a.name === b.name; // true, dono ka naam "save"
a === b;           // false, reference alag

btn.addEventListener("click", a);
btn.addEventListener("click", b);
// Click → saved, saved
Browser duplicate kaise pehchanta hai?
Teen cheezein same hon to duplicate maanta hai:

Event type ("click")
Function ka reference
capture ki value
btn.addEventListener("click", save);
btn.addEventListener("click", save, true); // capture alag → dono lagenge



### Multiple Events


button.addEventListener("mouseenter", () => {
  console.log("Mouse entered");
});

button.addEventListener("mouseleave", () => {
  console.log("Mouse left");
});


### Named Handler


function handleClick() {
  console.log("Clicked");
}

button.addEventListener("click", handleClick);
```

Remove it:

``` js
button.removeEventListener("click", handleClick);
```

### Interview Answer

> "`addEventListener` registers a function to run when a specific event
> occurs. It supports multiple listeners for the same event and provides
> options such as capture, once, and passive."

------------------------------------------------------------------------


### 158. Event Object (target vs currentTarget, preventDefault)


## Definition

When an event occurs, the browser passes an **Event Object** containing
information about that event.

``` js

Event hone par browser handler ko ek event object deta hai, jisme us event ki saari jaankari hoti hai.

btn.addEventListener("click", (e) => {
  e.type;          // "click"
  e.target;        // kis element par click hua
  e.currentTarget; // listener kis par laga hai
});
1. target vs currentTarget
e.target: jahan event asal mein hua (sabse andar wala element)
e.currentTarget: jis par listener laga hai
<div id="box">
  <button id="btn">Click</button>
</div>
box.addEventListener("click", (e) => {
  console.log(e.target.id, e.currentTarget.id);
});


Button par click karne se box ka listener isliye chala, kyunki event bubble karke upar jaata hai: btn → box → body → ...

Use: ek hi listener se saare items sambhalna (event delegation):

list.addEventListener("click", (e) => {
  const li = e.target.closest("li"); // andar ke icon par click ho, tab bhi li mile
  if (li) console.log(li.textContent);
});
2. preventDefault()
Browser ka apna default kaam rokta hai:

form.addEventListener("submit", (e) => {
  e.preventDefault(); // page reload nahi hoga
  console.log("Data khud bhejo");
});



Event	Default kaam jo rukta hai
Form submit	Page reload/navigate
Link click	Link kholna
Checkbox click	Tick hona
preventDefault vs stopPropagation
	Kya rokta hai
e.preventDefault()	Browser ka default kaam, event upar jaata rahega
e.stopPropagation()	Event ka upar jaana, default kaam hota rahega
Common traps
currentTarget baad mein null ho jaata hai: setTimeout ya await ke baad chahiye to pehle variable mein save karo.
this: regular function mein this === e.currentTarget. Arrow function mein nahi.
return false addEventListener mein default nahi rokta. preventDefault() hi likho.
Submit button ke click par nahi, form ke submit par listener lagao, kyunki Enter dabane se bhi form submit hota hai.


"target is the element where the event originated, and currentTarget is the element whose listener is running. They differ when an event bubbles up from a child. preventDefault stops the browser's default action, while stopPropagation stops the event from travelling further.

```

Common properties/methods:

``` js
event.type
event.target
event.currentTarget
event.preventDefault()
event.stopPropagation()
```

### Example

``` js
button.addEventListener("click", (event) => {
  console.log(event.type);
  console.log(event.target);
});
```

### Keyboard Example

``` js
document.addEventListener("keydown", (event) => {
  console.log(event.key);
  console.log(event.code);
});
```

### Interview Answer

> "The Event Object is automatically provided by the browser to an event
> handler and contains information about what happened, where it
> happened, and methods to control event behavior."

------------------------------------------------------------------------

 ### preventDefault

## Definition

`preventDefault()` prevents the browser's **default behavior** for an
event.

### Link Example

``` html
<a href="https://google.com" id="link">Google</a>
```


``` js
link.addEventListener("click", (event) => {
  event.preventDefault();

  console.log("Navigation prevented");
});


e.preventDefault() browser ko kehta hai: “is event par apna default kaam mat karo.” Aapka baaki code normal chalta rehta hai.

Sabse common: form
form.addEventListener("submit", (e) => {
  e.preventDefault(); // page reload ruk gaya

  const data = new FormData(form);
  console.log(data.get("email")); // ab data khud API ko bhej sakte ho
});
Bina preventDefault:  submit → handler chala → page reload, JS state gayab
preventDefault ke saath: submit → handler chala → page wahin raha
Aur kahan use hota hai?
// Link ko khulne se rokna
link.addEventListener("click", (e) => {
  e.preventDefault();
  openModal();
});

// Ctrl+S par browser ka save dialog rokna
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault();
    saveDraft();
  }
});

// Drop allow karna: iske bina "drop" event nahi aata
zone.addEventListener("dragover", (e) => e.preventDefault());






Common traps

1. await ke baad call karna

form.addEventListener("submit", async (e) => {
  await validate();
  e.preventDefault(); // ❌ der ho gayi, page reload ho chuka
});

Ise pehli line mein likho.

2. passive: true listener mein preventDefault() ignore hota hai, aur console mein warning aati hai.

3. input event par typing nahi rukti: tab tak value badal chuki hoti hai. beforeinput ya keydown use karo.

React mein bhi same hai: onSubmit={(e) => { e.preventDefault(); ... }}. Wahan return false kaam nahi karta.

Interview one-liner

"preventDefault cancels the browser's default action for an event, such as reloading the page on form submit. It doesn't stop bubbling or the rest of my handler. It must be called synchronously, before any await, and only works on cancelable events."



### Interview Answer

> "`preventDefault` prevents the browser's default behavior, such as
> link navigation or form submission. It does not stop event
> propagation."



target vs currentTarget ⭐

This is a very common interview question.

## `event.target`

The **actual element where the event originated**.

## `event.currentTarget`

The element on which the **current event listener is running**.

### Example

``` html
<div id="parent">
  <button id="child">Click Me</button>
</div>
```

``` js
parent.addEventListener("click", (event) => {
  console.log("target:", event.target);
  console.log("currentTarget:", event.currentTarget);
});
```

If the button is clicked:

``` text
target         → button
currentTarget  → div#parent
```

### Easy Trick

``` text
target
   ↓
Where did the event happen?

currentTarget
   ↓
Which element's listener is running?
```

### Interview Answer ⭐

> "`event.target` refers to the original element that triggered the
> event, while `event.currentTarget` refers to the element whose event
> listener is currently executing."

------------------------------------------------------------------------

### 159. DOM Traversal

[↑ Back to top](#table-of-contents)


DOM traversal means moving from one element to another: up to parents, down to children, or sideways to siblings.

### Parent

``` js
DOM traversal

DOM traversal means moving from one element to another: up to parents, down to children, or sideways to siblings.

<div class="card">
  <h2>Phone</h2>
  <p class="price">500</p>
  <button>Buy</button>
</div>


const card = document.querySelector('.card');
const price = document.querySelector('.price');

card.firstElementChild;         // <h2>
card.firstChild;                // a text node: the line break after <div>
price.parentElement;            // <div class="card">
price.nextElementSibling;       // <button>
price.previousElementSibling;   // <h2>
card.previousElementSibling;    // the element before the card, or null


These are safer than the properties. button.parentElement.parentElement breaks as soon as someone adds a wrapper <div>. button.closest('.card') still works.

Real example: "Buy" button
button.addEventListener('click', (event) => {
  const card = event.target.closest('.card');           // up to the card
  const name = card.querySelector('h2').textContent;    // down to the title
  const price = card.querySelector('.price').textContent;
  console.log(name, price);                             // Phone 500
});

Up with closest, then down with querySelector is the most useful pattern in DOM work.


// element.parentElement;
```

### Children

``` js

### Children

element.children;

element.children ek live HTMLCollection return karta hai, jisme us element ke direct child elements hote hain. Text aur comments isme nahi aate.

<ul id="list">
  <li>A</li>
  <li>B <b>bold</b></li>
</ul>
const list = document.getElementById("list");

list.children;                // HTMLCollection [li, li]
list.children.length;         // 2
list.children[0].textContent; // "A"
<b> nahi aaya, kyunki woh list ka direct child nahi, balki <li> ke andar hai (grandchild).

Teen baatein yaad rakho
1. Property hai, method nahi: list.children() TypeError deta hai.

2. Live hai: DOM badalte hi update hota hai.

const kids = list.children;
list.append(document.createElement("li"));
kids.length; // 3
3. Asli array nahi hai:

list.children.map(...);      // ❌ TypeError
list.children.forEach(...);  // ❌ TypeError

[...list.children].map(li => li.textContent); // ✅
for (const li of list.children) { }           // ✅



Koi child na ho to?

Khaali HTMLCollection milta hai, null nahi:

const p = document.createElement("p");
p.children.length;   // 0
p.children[0];       // undefined
p.firstElementChild; // null

Isliye if (p.children) hamesha true hota hai. p.children.length check karo.

Interview one-liner

"element.children returns a live HTMLCollection of the element's direct child elements, excluding text and comment nodes. It isn't an array, so I spread it before using map or forEach. childNodes includes every type of node."
```

### First Child
"firstChild returns the first child node of any type, or null, so it's often a whitespace text node. I use it when I need text nodes, and firstElementChild when I want the first actual element."
``` js
firstChild element ka sabse pehla child node return karta hai. Woh element, text ya comment, kuch bhi ho sakta hai. Koi child na ho to null.


"firstChild returns the first child node of any type, or null, so it's often a whitespace text node. I use it when I need text nodes, and firstElementChild when I want the first actual element."
<p id="p">Hello <b>Ravi</b></p>
const p = document.getElementById("p");

p.firstChild;          // "Hello " text node
p.firstChild.nodeType; // 3, yaani text
p.firstElementChild;   // <b>, pehla element
Use kyun karte hain?

1. Pehle text ko badalna, baaki elements ko chhede bina

p.firstChild.nodeValue = "Hi ";
// <p>Hi <b>Ravi</b></p>, <b> safe hai

p.textContent = "Hi " karte to <b> hat jaata.

2. Saare children hatana (purana tareeka)

while (p.firstChild) {
  p.removeChild(p.firstChild); // null aane tak hatate raho
}
// Aaj kal: p.replaceChildren()

3. Sabse pehle naya item jodna (purana tareeka)

list.insertBefore(newLi, list.firstChild);
// Aaj kal: list.prepend(newLi)

4. DOM tree par ghoomna, jahan text nodes bhi chahiye hon.

Sabse bada trap: whitespace
<ul id="list">
  <li>A</li>
</ul>
list.firstChild;        // ❌ nayi line + space wala text node
list.firstElementChild; // ✅ <li>A</li>

Pehla element chahiye to hamesha firstElementChild use karo. Roz ke kaam mein zyada tar yahi chahiye hota hai.

element.firstElementChild;


firstElementChild element ka pehla child element return karta hai. Text, space aur comments ko chhod deta hai. Koi child element na ho to null.

<ul id="list">
  <!-- items -->
  <li>A</li>
  <li>B</li>
</ul>
const list = document.getElementById("list");

list.firstElementChild;             // <li>A</li> ✅
list.firstElementChild.textContent; // "A"
list.firstChild;                    // whitespace text node
list ke children:
  "\n  "         text     → skip
  <!-- items --> comment  → skip
  "\n  "         text     → skip
  <li>A</li>     element  → yahi return ✅
Use cases
// Pehle item ko highlight karna
list.firstElementChild?.classList.add("active");

// Pehla item hatana
list.firstElementChild?.remove();

// Carousel: pehli slide ko end mein bhejna
list.append(list.firstElementChild); // A, B → B, A (move hota hai, copy nahi)
Isi family ki properties
Property	Kya deti hai
firstElementChild	Pehla child element
lastElementChild	Aakhri child element
nextElementSibling	Agla bhai element
previousElementSibling	Pichhla bhai element
childElementCount	Kitne child elements, children.length jaisa
Common traps
null par property padhna: khaali element par el.firstElementChild.textContent TypeError deta hai. ?. lagao.
Method nahi hai: firstElementChild() TypeError dega.
Read-only hai: list.firstElementChild = newLi se kuch nahi badlega. prepend() ya replaceWith() use karo.
Sirf direct child: andar ka element chahiye to list.querySelector("b").
Sirf text ho to null: <p>Hello</p> ka firstElementChild null hai, jabki firstChild "Hello" text node hai.
Interview one-liner

"firstElementChild returns the first direct child that is an element, skipping text and comments, or null if there isn't one. I prefer it over firstChild, which often returns a whitespace text node."
```

### Last Child

``` js

lastChild: aakhri child node, koi bhi type: element, text ya comment
lastElementChild: aakhri child element, text aur comments ko chhodkar

Koi child na mile to dono null dete hain. Yeh firstChild aur firstElementChild jaise hi hain, bas end se.

<ul id="list">
  <li>A</li>
  <li>B</li>
</ul>
const list = document.getElementById("list");

list.lastChild;        // "\n" whitespace text node
list.lastElementChild; // <li>B</li> ✅
list: [ "\n  ", <li>A, "\n  ", <li>B, "\n" ]
                                 ↑      ↑
                  lastElementChild      lastChild
	lastChild	lastElementChild
Kya deta hai	Koi bhi node	Sirf element
Whitespace text aa sakta hai?	✅	❌
<p>Hello</p> par	"Hello" text node	null
Kab use karein	Text node chahiye	Aam taur par yahi
Use cases
// Aakhri item hatana (undo jaisa)
list.lastElementChild?.remove();

// Chat mein naye message tak scroll karna
chat.lastElementChild?.scrollIntoView({ behavior: "smooth" });

// Carousel: "previous" par aakhri slide ko shuru mein lana
slides.prepend(slides.lastElementChild); // A, B, C → C, A, B
Common traps
children[-1] nahi chalta: undefined deta hai. lastElementChild ya children[children.length - 1] likho.
lastChild.remove() aksar sirf whitespace hatata hai, to lagta hai kuch hua hi nahi.
lastChild.textContent whitespace de sakta hai, "B" nahi.
CSS ka :last-child elements ko hi ginta hai, yaani lastElementChild jaisa hai, lastChild jaisa nahi.
Interview one-liner

"lastChild returns the last child node of any type, which is often whitespace text. lastElementChild returns the last child that is an element. Both return null when there's no match, and I usually use lastElementChild."


element.lastElementChild;
```

### Next Sibling

```js
nextSibling: agla node (text/space bhi ho sakta hai)
nextElementSibling: agla element
previousSibling: pichhla node
previousElementSibling: pichhla element
closest(selector): khud se shuru karke upar ki taraf pehla matching element

Na mile to sab null dete hain.

Siblings: aage-peeche
<ul>
  <li>A</li>
  <li id="b">B</li>
  <li>C</li>
</ul>
const b = document.getElementById("b");

b.nextElementSibling.textContent;     // "C"
b.previousElementSibling.textContent; // "A"
b.nextSibling;                        // whitespace text node, <li> nahi
b.previousSibling;                    // whitespace text node
closest(): upar ki taraf
<div class="card" data-id="7">
  <p><button id="btn">Delete</button></p>
</div>
const btn = document.getElementById("btn");

btn.closest(".card").dataset.id; // "7"
btn.closest("button");           // btn khud, pehle khud ko check karta hai
btn.closest(".xyz");             // null
<button> .card? nahi → <p> .card? nahi → <div class="card"> haan ✅
	Disha	Argument
nextElementSibling	Aage →	Nahi, property hai
previousElementSibling	Peeche ←	Nahi, property hai
closest(".x")	Upar ↑ (khud bhi)	CSS selector, method hai
querySelector(".x")	Neeche ↓	CSS selector, method hai
Real use
// FAQ: sawaal par click karo, uske baad wala jawab khule
question.addEventListener("click", () => {
  question.nextElementSibling.classList.toggle("open");
});

// Event delegation: click kiye hue button ka poora li
list.addEventListener("click", (e) => {
  if (e.target.closest(".delete")) e.target.closest("li").remove();
});
Common traps
Pehle/aakhri item par null: ?. lagao, jaise li.nextElementSibling?.focus().
closest bhai ya bachche nahi dhoondta, sirf khud aur upar wale.
Spelling: closest, "closet" nahi.
Interview one-liner

"nextElementSibling and previousElementSibling move between elements with the same parent, while nextSibling and previousSibling may return text nodes. closest starts at the element itself and walks up to the first ancestor matching a selector. All return null if nothing matches."

element.closest(".card");
```

### Example

``` html
<div class="card">
  <h2>Product</h2>
  <button>Buy</button>
</div>
```

``` js
const button = document.querySelector("button");

console.log(button.parentElement);
console.log(button.closest(".card"));
```

### Interview Answer

> "DOM traversal means navigating between related nodes such as parents,
> children, siblings, and ancestors using DOM properties and methods."

------------------------------------------------------------------------



### 160. Event Propagation
```js
"Event propagation is how an event travels through the DOM. It has three phases: capturing from the document down to the target, the target phase, and bubbling back up. Listeners run during bubbling by default, or during capturing with capture: true. stopPropagation stops the event travelling further, while preventDefault only cancels the browser's default action."


Event propagation has 3 phases:
            1. Capturing Phase
                  ↓
            2. Target Phase
                 ↓
            3. Bubbling Phase





. Delegation
"Event delegation means attaching one listener to a parent and using event.target to find which child triggered it. It works because events bubble up the DOM. It uses less memory and also works for elements added later, for example items in a todo list."

Bina delegation: 100 items, 100 listeners, aur naye items par listener nahi hota.

Delegation ke saath: ek hi listener.

<ul id="list">
  <li data-id="1">Pen <button class="delete">X</button></li>
  <li data-id="2">Bag <button class="delete">X</button></li>
</ul>
list.addEventListener("click", (e) => {
  const btn = e.target.closest(".delete"); // delete button par click hua?
  if (!btn) return;                        // nahi → kuch mat karo

  const li = btn.closest("li");
  console.log("Delete", li.dataset.id);
  li.remove();
});
X par click → event bubble hokar list tak → closest(".delete") mila → li hata

Fayde:

Kam listeners, kam memory
Baad mein jode gaye items par bhi kaam karta hai
Common traps
Kuch events bubble nahi karte: focus, blur, mouseenter, mouseleave. Inki jagah focusin, focusout, mouseover, mouseout use karo.
Sirf e.target check karna: button ke andar icon ho to e.target icon hoga. Isliye closest() use karo.
stopPropagation ≠ preventDefault: pehla event ka safar rokta hai, doosra browser ka default kaam.



Event delegation
Event delegation means putting one listener on a parent instead of one on every child. The parent handles events from all its children.

It works because of bubbling, so let’s start there.

Step 1: Bubbling
When you click an element, the event doesn’t stop there. It travels up through its parents:

<div id="box">
  <button id="btn">Click</button>
</div>
box.addEventListener('click', () => console.log('box'));
btn.addEventListener('click', () => console.log('button'));

// Click the button:
// button
// box      ← the event bubbled up
An event has three phases:

1. Capturing:  document → html → body → div → (down to the button)
2. Target:     button
3. Bubbling:   button → div → body → html → document   ← listeners run here by default
Step 2: The problem delegation solves
document.querySelectorAll('li').forEach((li) => {
  li.addEventListener('click', () => console.log(li.textContent));
});
1,000 items means 1,000 listeners.
Items added later have no listener, so clicking them does nothing.
Step 3: The solution
<ul id="list">
  <li data-id="1">Phone</li>
  <li data-id="2">Laptop</li>
</ul>
const list = document.getElementById('list');

list.addEventListener('click', (event) => {
  const li = event.target.closest('li');   // the li that was clicked, or the one around it
  if (!li) return;                         // clicked an empty area of the list

  console.log(li.dataset.id, li.textContent);
});


### Event Bubbling/Capturing

[↑ Back to top](#table-of-contents)

Event Bubbling is the process in which an event starts from the target element and propagates upward through its parent elements.
javascript
Bubbling-
            button
            ↑
            div
            ↑
            body
            ↑
            html

<div id="parent">
  <button id="child">
    Click Me
  </button>
</div>

const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", () => {
  console.log("Parent");
});

child.addEventListener("click", () => {
  console.log("Button");
});
//Button 
//Parent
```

Event Capturing is the process in which an event propagates from the top-level ancestor down toward the target element.
```javascript
Capturing-
                html
                ↓
                body
                ↓
                div
                ↓
                button

parent.addEventListener(
  "click",
  () => {
    console.log("Parent");
  },
  true
);
//Parent
//Button



### stopPropagation() vs stopImmediatePropagation()

The difference is the other listeners on the same element:  

stopPropagation(): the event doesn't travel to other elements, but the remaining listeners on this element still run.
stopImmediatePropagation(): the event doesn't travel, and the remaining listeners on this element don't run either.
Same code, three results

<div id="box"><button id="btn">Click</button></div>

btn.addEventListener("click", (e) => {
  console.log("btn 1");
  // ← the line we change
  // e.stopPropagation()	// btn 1, btn 2
  // e.stopImmediatePropagation()//	btn 1
});
btn.addEventListener("click", () => console.log("btn 2"));
box.addEventListener("click", () => console.log("box"));



In the first listener	Output on click
Nothing	btn 1, btn 2, box
e.stopPropagation()	btn 1, btn 2
e.stopImmediatePropagation()	btn 1
                        btn 1 → btn 2 → box
stopPropagation                       ✗      blocks the parent
stopImmediatePropagation      ✗       ✗      blocks btn 2 and the parent






When would you use the immediate one?

When an early check should cancel everything after it:

btn.addEventListener("click", (e) => {
  if (!isLoggedIn) e.stopImmediatePropagation(); // later listeners won't run
});
btn.addEventListener("click", placeOrder);

This depends on the order the listeners were added, so it is easy to break. A simple if inside placeOrder is usually clearer.

Common traps
Listeners that already ran can't be undone. Only the later ones are blocked.
Neither one stops your own function. The lines after the call still run, so use return for that.



"stopPropagation stops the event from reaching other elements, but other listeners on the same element still run. stopImmediatePropagation also stops the remaining listeners on that element. Neither prevents the browser's default action."


# stopImmediatePropagation() stops the event from propagating AND prevents any remaining event listeners on the same element from executing.


button.addEventListener("click", (event) => {
  console.log("Listener 1");

  event.stopImmediatePropagation();
});

button.addEventListener("click", () => {
  console.log("Listener 2");
});
//Listener 1
// Listener 2 will not execute.

button
  │
  ├── Listener 1
  │      ↓
  │  stopImmediatePropagation()
  │      ↓
  🛑 Listener 2
  🛑 Parent




 
 Event Delegation is a technique where we attach a single event listener to a parent element instead of attaching separate listeners to each child element, and use event bubbling to determine which child triggered the event.


Event delegation is a technique where we attach a single event listener to a common parent instead of attaching separate listeners to each child. It works because events such as click bubble from the target element up through its ancestors. Inside the parent listener, we use event.target or methods like closest() to determine which child triggered the event.

It reduces the number of event listeners, which can improve memory usage and simplify event handling. Another major advantage is that it works naturally with dynamically added child elements because the parent listener already exists.
 ```javascript
//  without Event Delegation
const buttons = document.querySelectorAll("button");
//100 buttons
//100 event listeners
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log(button.textContent);
  });
});

// when nested elements are involved:
// event.target.closest(".some-selector")

// With Event Delegation 
<ul id="users">
  <li>Priti</li>
  <li>Vipin</li>
  <li>John</li>
</ul>
const users = document.getElementById("users");

users.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    console.log(event.target.textContent);
  }
});

                     ul
                      │
      ┌───────┼───────┐
      ↓              ↓              ↓
      li               li             li
      Priti           Vipin    John
      │
      │ click
      ↓
   bubbling
      ↓
      ul
      ↓
parent listener

 ```

### 164. DOMContentLoaded vs load

[↑ Back to top](#table-of-contents)
## `DOMContentLoaded`

Fires when the HTML document has been completely parsed and the DOM has
been built.

``` js
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM is ready");
});
```

It does **not** wait for all images and other external resources to
finish loading.

## `load`

Fires after the whole page and its dependent resources have loaded.

``` js
window.addEventListener("load", () => {
  console.log("Everything loaded");
});
```

### Difference

``` text
DOMContentLoaded
       ↓
HTML parsed + DOM created

load
       ↓
DOM + images + CSS + other resources loaded
```

### Interview Answer

> "`DOMContentLoaded` fires when the HTML is parsed and the DOM is
> ready. `load` waits for the entire page, including resources such as
> images, to finish loading."

------------------------------------------------------------------------


### 165. Reflow vs Repaint

[↑ Back to top](#table-of-contents)

These are important browser performance concepts.

## Reflow

**Reflow** happens when the browser must recalculate the layout/geometry
of elements.

Examples:

``` js
element.style.width = "500px";
element.style.height = "300px";
element.style.display = "none";
```

Changes such as width, height, position, font size, and display can
cause layout recalculation.

## Repaint

**Repaint** happens when the browser redraws pixels because the visual
appearance changed but layout does not necessarily change.

Example:

``` js
element.style.color = "red";
element.style.backgroundColor = "black";
```

### Simplified Flow

``` text
DOM/CSS Change
      ↓
Style Calculation
      ↓
Layout / Reflow
      ↓
Paint / Repaint
      ↓
Composite
```

### Performance Tip

Avoid repeatedly forcing layout in large loops.

Bad pattern:

``` js
for (const item of items) {
  item.style.width = item.offsetWidth + 10 + "px";
}
```

A read such as `offsetWidth` can force the browser to calculate
up-to-date layout.

### Interview Answer

> "Reflow is the recalculation of element layout and geometry. Repaint
> is the redrawing of pixels when visual styles change. Reflow is
> generally more expensive because it can affect the layout of other
> elements."

------------------------------------------------------------------------

### 166. DocumentFragment

[↑ Back to top](#table-of-contents)

## Definition

`DocumentFragment` is a lightweight DOM container used to build a group
of nodes before inserting them into the actual DOM.

### Example

``` js
const fragment = document.createDocumentFragment();

for (let i = 1; i <= 5; i++) {
  const li = document.createElement("li");

  li.textContent = `Item ${i}`;

  fragment.append(li);
}

document.querySelector("ul").append(fragment);
```

### Why Use It?

Instead of repeatedly modifying the live DOM:

``` text
Create element
    ↓
Insert into live DOM
    ↓
Create element
    ↓
Insert into live DOM
```

We can build first:

``` text
Create nodes
    ↓
DocumentFragment
    ↓
Single insertion into DOM
```

### Important Point

When a `DocumentFragment` is appended, its children are moved into the
DOM. The fragment itself does not become a visible DOM element.

### Interview Answer

> "`DocumentFragment` is an off-DOM container that allows us to build
> multiple nodes before inserting them into the live DOM. It can reduce
> repeated DOM manipulation and make bulk updates cleaner."

------------------------------------------------------------------------

### 167. Real DOM vs Virtual DOM

[↑ Back to top](#table-of-contents)

## Real DOM

The **Real DOM** is the browser's actual DOM tree representing the
webpage.

Example:

``` html
<div>
  <h1>Hello</h1>
</div>
```

The browser creates actual DOM nodes for these elements.

JavaScript can modify them:

``` js
document.querySelector("h1").textContent = "Hello World";
```


## Virtual DOM

The **Virtual DOM** is an in-memory representation of UI used by
libraries/frameworks such as React.

Example concept:

``` js
{
  type: "h1",
  props: {
    children: "Hello"
  }
}
```

When state changes, React can compare the new UI representation with the
previous one and determine what needs to be updated in the actual DOM.

### Simplified React Flow

``` text
State Change
     ↓
New UI Representation
     ↓
Compare with Previous Representation
     ↓
Determine Required Changes
     ↓
Update Real DOM
```

### Real DOM vs Virtual DOM

  -----------------------------------------------------------------------
  Feature                 Real DOM                Virtual DOM
  ----------------------- ----------------------- -----------------------
  What is it?             Browser's actual        In-memory UI
                          document tree           representation

  Lives where?            Browser                 JavaScript memory

  Directly rendered?      Yes                     No

  Used by                 Browser                 Libraries/frameworks
                                                  such as React

  Update strategy         Direct DOM operations   Framework-managed
                                                  reconciliation/update
                                                  process
  -----------------------------------------------------------------------

### Important Interview Point

Virtual DOM does **not** mean that the browser has a second real DOM.

It is a programming abstraction used by UI libraries/frameworks to help
manage UI updates.

### Interview Answer ⭐

> "The Real DOM is the actual tree maintained by the browser. A Virtual
> DOM is an in-memory representation of UI used by libraries such as
> React. When UI state changes, React determines the necessary DOM
> updates and applies them to the Real DOM."

------------------------------------------------------------------------



### 168. What is MutationObserver and why is it asynchronous?

[↑ Back to top](#table-of-contents)

MutationObserver is a browser API that asynchronously watches the DOM for mutations such as added or removed nodes, attribute changes, and text changes. When a matching mutation occurs, the browser creates MutationRecords and delivers them to the observer callback during microtask processing. Unlike deprecated MutationEvents, it allows DOM changes to be handled asynchronously and efficiently.

When a matching DOM mutation occurs, the browser creates a MutationRecord and queues it for the observer. The observer callback is then delivered during microtask processing rather than executing synchronously at the exact point of the DOM mutation.

This makes it much more efficient than the old MutationEvent approach and allows multiple DOM changes to be collected and delivered together.


### 169. What is MutationObserver?

[↑ Back to top](#table-of-contents)

MutationObserver is a browser API that lets JavaScript watch for changes made to the DOM.

For example, you can observe:

A new element being added
An element being removed
An attribute changing
Text/content changing
Changes inside an entire subtree

MutationObserver asynchronously observes changes to the DOM and executes a callback with information about those changes.

```js
const observer = new MutationObserver((mutations) => {
    console.log(mutations);
});

observer.observe(targetNode, {
    childList: true,
    attributes: true,
    characterData: true,
    subtree: true
});
```
Three important steps:

```js
Step 1 — Create observer
const observer = new MutationObserver(callback);
Step 2 — Tell it what to observe
observer.observe(element, options);
Step 3 — Stop observing when necessary
observer.disconnect();
```


### 170. What is IntersectionObserver?

[↑ Back to top](#table-of-contents)
IntersectionObserver is a browser Web API that lets JavaScript observe whether one element is intersecting with another element, most commonly:

When the element enters or leaves the viewport, the browser tells your JavaScript.
```js
<img
    class="lazy"
    data-src="large-photo.jpg"
    width="400"
    height="300"
/>

<script>
const images = document.querySelectorAll(".lazy");

const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const img = entry.target;

            img.src = img.dataset.src;

            img.onload = () => {
                img.classList.add("loaded");
            };

            observer.unobserve(img);
        });
    },
    {
        rootMargin: "200px"
    }
);

images.forEach((image) => {
    observer.observe(image);
});
</script>
```


### 171. Why use IntersectionObserver instead of a scroll event with getBoundingClientRect()?

[↑ Back to top](#table-of-contents)

IntersectionObserver is designed specifically for detecting intersection between an element and a root such as the viewport. Instead of manually handling frequent scroll events and repeatedly calculating element positions with APIs such as getBoundingClientRect(), we let the browser perform the intersection tracking and notify our callback when the relevant intersection thresholds are crossed. This generally produces cleaner and more efficient code and avoids having to build our own visibility-detection logic. It's commonly used for lazy loading, infinite scrolling, animations, and impression tracking.

Short version for a fast interview:

"IntersectionObserver lets the browser track element visibility for us, instead of manually listening to scroll and calculating positions. It's cleaner, usually more efficient, and supports thresholds, root margins, and custom scroll containers."



### 172. What is DocumentFragment, and why is it useful?

[↑ Back to top](#table-of-contents)

DocumentFragment is a lightweight DOM container that is not attached to the document. We can create and modify multiple DOM nodes inside the fragment and then append the fragment to the live DOM. When the fragment is appended, its children are moved into the target element and the fragment becomes empty. This is useful for batching DOM construction and reducing unnecessary interaction with the live DOM. For performance, we should also avoid repeatedly alternating DOM writes with layout-triggering reads because that can cause layout thrashing.

```js
<ul id="users"></ul>
const users = ["Priti", "Vipin", "Aman"];

const ul = document.querySelector("#users");

const fragment = document.createDocumentFragment();

users.forEach(user => {
    const li = document.createElement("li");

    li.textContent = user;

    fragment.appendChild(li);
});

ul.appendChild(fragment);
```


# What happens when a function returns?
Its execution frame is removed from the call stack.

# Can an object survive after its function returns?
Yes.

If something outside the function still references it.

The object survives because user references it.


### 175. Does const mean the object cannot change?
No.
This is allowed.
const prevents reassignment of the binding:
It does not make the object immutable.

## Stack, Heap, Garbage Collection

### 173. What happens when a function returns?

[↑ Back to top](#table-of-contents)
The Stack stores fixed-size primitive values and execution frames, while the Heap stores dynamic, complex reference types (objects, arrays, functions).

```javascript
let age = 30;                      // Primitives go directly on the Stack
let user = { name: "Alice" };      // Object details go to Heap; "user" reference goes to Stack

Memory 
Stack:
            age → 30
            user → Memory Address #001X
Heap:
            #001X → { name: "Alice" }
```



[↑ Back to top](#table-of-contents)
### 177. How are objects stored in memory?
 a hybrid approach: the actual object contents are stored dynamically in the Heap, while a fixed-size pointer (memory reference) to that data is stored on the Stack.

 Because objects can grow, shrink, or change shape at runtime, the JavaScript engine cannot allocate a fixed chunk of stack memory for them
```JS
let player = { score: 100 };:

 THE STACK                                                        THE HEAP
[ Fixed-size references ]                                      [ Unstructured data ]
┌───────────────────────┐               ┌────────────────────────────────┐
│ player: 0x7fff5fb...  ├──────────────►│ 0x7fff5fb... ── { score: 100 } │
└───────────────────────┘               └────────────────────────────────┘
```
Heap Allocation: The JavaScript engine finds an open block of unstructured space in the Heap and writes the key-value pair { score: 100 }.

Address Generation: The engine generates a unique memory address (e.g., 0x7fff5fbff61a) for that specific location in the heap.

Stack Push: The variable name player and its assigned memory address pointer are pushed onto the active frame of the execution Stack.

[↑ Back to top](#table-of-contents)

### 178. What is Garbage Collection?
Garbage Collection (GC) is an automated memory management process in JavaScript that frees up memory by deleting objects that are no longer needed.

Suppose you create an object:

The object lives somewhere in memory.

As long as user points to it, the object is reachable:

Now:

There is no longer a reference from your program to that object:

The garbage collector can eventually reclaim that memory.

Important

Garbage collection does not mean:

"Delete every object that isn't currently being used."

It means approximately:

Find objects reachable from GC roots. Everything else is eligible for collection.
```JS
Garbage collection (GC) is how JavaScript automatically frees memory that your program can no longer use. In languages like C, you free memory yourself. In JavaScript, the engine does it.

Every value goes through three steps:

Allocate: const user = { name: 'Asha' } takes memory
Use: you read and change it
Release: the garbage collector frees it ← this is GC


The main rule: reachability

An object stays in memory as long as it can be reached from a root. The roots are the global object, the variables of functions that are running now, and anything those lead to, including closures.

let user = { name: 'Asha' };   // reachable through user
let admin = user;              // now reachable in two ways

user = null;    // still reachable through admin → kept
admin = null;   // nothing leads to it → can be collected

Setting a variable to null doesn't delete the object. It only removes one path to it.

How it works: mark and sweep
Before:                          
root → A → B                     
       C → D    (no path from the root)

1. MARK:  start at the root and mark A, then B
2. SWEEP: C and D aren't marked, so they're removed
Why not just count references?

Older engines counted how many references each object had, and removed it at zero. That fails when objects point to each other:

function create() {
  const a = {};
  const b = {};
  a.other = b;
  b.other = a;   // a circular reference
}
create();

After create returns, each object still has one reference, so counting would never free them. Mark and sweep does, because neither can be reached from a root.


Memory leaks

GC can't remove something you're still holding by mistake. That's a memory leak:


Cause	Fix
a setInterval that's never stopped	clearInterval(id)
listeners on window or document that are no longer needed	removeEventListener
a global array or cache that only grows	limit its size, or delete old entries
a removed DOM element still held in a variable	set the variable to null
a closure holding large data	keep only the part you need

Example, common in React:

useEffect(() => {
  const id = setInterval(fetchData, 1000);
  return () => clearInterval(id);   // without this, it keeps running after the component is gone
}, []);

WeakMap and WeakSet help here, because they don't keep their objects alive.

To find leaks: in Chrome DevTools, open the Memory tab, take two heap snapshots and compare them.

Interview answer

"Garbage collection is JavaScript's automatic memory management. The engine uses mark and sweep: it starts from roots like the global object and the call stack, marks everything reachable, and frees the rest. It handles circular references correctly. Memory leaks still happen when we keep references we don't need, such as timers that are never cleared or listeners that are never removed."


function startClock(element) {
  const bigData = new Array(1000000).fill('x');
  const size = bigData.length;          // sirf number rakho, poora array nahi

  const id = setInterval(() => {        // 1. id store karo
    element.textContent = new Date().toLocaleTimeString();
    console.log(size);
  }, 1000);

  return () => clearInterval(id);       // 2. stop karne wala function return karo
}

let clock = document.querySelector('#clock');
let stop = startClock(clock);

// Jab clock ki zaroorat na ho:
stop();           // 3. interval band
clock.remove();   // 4. page se hatao
clock = null;     // 5. apne references bhi hatao
stop = null;'

kyun? clock variable khud bhi element ko hold karta hai. Isliye clearInterval ke baad bhi element tabhi free ho sakta hai jab ye reference hate.

size kyun? Callback ko sirf length chahiye thi. Ab wo poore array ko yaad nahi rakhta, toh bigData pehle hi free ho sakta hai.


function createUser() {
  let user = { name: "Alex" }; // 1. Allocated in Heap; point in Stack
  return user;
}
let activeUser = createUser(); 
// 2. "activeUser" outside the function keeps the heap object reachable.
activeUser = null; 
// 3. The link is broken. The object { name: "Alex" } is now completely unreachable.
// 4. During the next GC cycle, it will be swept from the Heap.
```


### 179. Why Does JavaScript Need Garbage Collection?

[↑ Back to top](#table-of-contents)

JavaScript constantly creates objects.

These values require memory.

Without garbage collection, memory would continuously increase:

GC automatically identifies memory that can no longer be reached and reclaims it.


### 180. Does obj = null Cause GC?

[↑ Back to top](#table-of-contents)
No, assigning null does not directly trigger garbage collection. It removes that particular reference. If no other references remain, the object becomes unreachable and eligible for collection. The engine decides when to actually perform GC.


### 176. Stack vs Heap?

[↑ Back to top](#table-of-contents)
"The stack stores function calls, with their local primitives and references, and it's cleaned up automatically when a function returns. The heap stores objects, arrays and functions, and the garbage collector frees them once they're unreachable. That's why copying a primitive copies the value, while copying an object copies only the reference. This is the usual model. The exact storage depends on the engine."



### 182. Heap + Memory Leaks

[↑ Back to top](#table-of-contents)
Garbage collection doesn't mean memory leaks are impossible.

For example:

The array keeps references to every object.

Therefore:

The garbage collector cannot remove those objects because they are still reachable.

So memory keeps increasing.

### 183. Closures Make This More Interesting

[↑ Back to top](#table-of-contents)


Consider:

What happens?

You might think:

But inner() still needs message.

So the captured environment must remain reachable.

Conceptually:

This is one reason closures are closely related to memory management.

The stack frame of outer() can disappear, while the captured lexical environment remains alive as long as the returned function can reach it.


### 184. What is the difference between Stack and Heap memory in JavaScript?

[↑ Back to top](#table-of-contents)
The stack is primarily used to manage the execution of JavaScript code, including function call frames, local execution state, and references. It follows a last-in-first-out model and is automatically cleaned up when functions return. The heap is used for dynamically allocated data such as objects, arrays, and other values whose lifetime can extend beyond a particular function call. The garbage collector manages heap memory and reclaims objects that are no longer reachable.

The stack is generally fast and has limited space, so excessive recursion can cause a stack overflow. Heap allocation is more flexible, but garbage collection introduces some memory-management overhead.



### 185. Memory Leaks

[↑ Back to top](#table-of-contents)
A memory leak is not simply “using a lot of memory.”
It is memory that is no longer logically needed but remains reachable, so the garbage collector cannot reclaim it.

If users keeps growing forever:

Even if your application no longer needs old users, they're still reachable through users.

Therefore:

That's the fundamental pattern behind almost every JavaScript memory leak.

① Accidental Globals

Bad:

In sloppy-mode JavaScript, this can create a property on the global object.

Conceptually:

Because the global object stays alive for the lifetime of the application, the reference can remain alive.


Forgotten Event Listeners

Consider:

The browser maintains the listener registration.

If the listener or its closure references other objects, those objects may remain reachable as long as the listener remains registered.

Common problem:

Later you don't need it—but forget:

Important

The removal must generally use the same function reference:

Not:

Those are two different function objects.

Closures Holding Large Data

Closures are extremely important for interviews.

Example:

The returned function closes over hugeData.

Conceptually:

As long as handler is reachable, the closure may keep hugeData reachable too.

Important nuance

Closures themselves are not memory leaks.

This is a common interview trap.

A closure causes a leak only when something unnecessarily keeps the closure—and therefore its captured objects—alive.

Detached DOM Nodes

This is especially important for browser interviews.

Suppose:

Now remove the button:

The DOM node is detached from the document.

But:

The node can still be reachable through JavaScript.

So:

Therefore the garbage collector cannot necessarily reclaim it.

Fix

Remove unnecessary references:

Timers and Intervals

Classic problem:

If the interval is no longer needed but isn't cleared:

then the timer continues running.

In React this becomes particularly important with useEffect.

For example:

Your uploaded material specifically emphasizes that cleanup is needed for resources such as intervals and event listeners

Infinite Cache Growth

This is one of the easiest leaks to accidentally create.

Looks efficient.

But imagine:

Your cache becomes:

If entries are never removed, memory can continuously grow.

Solutions

Depending on the use case:

or use:

maximum cache size
TTL expiration
LRU cache
WeakMap where appropriate


### 186. What is a memory leak in JavaScript, and how does garbage collection relate to it?

[↑ Back to top](#table-of-contents)

A memory leak occurs when an application keeps references to objects that are no longer needed, preventing the garbage collector from reclaiming their memory. JavaScript garbage collection is primarily based on reachability: objects that are reachable from GC roots, such as global references and active execution contexts, are considered live. Common causes include accidental global variables, forgotten event listeners, uncleared timers, closures retaining unnecessary data, detached DOM nodes that are still referenced, and caches that grow indefinitely. To prevent leaks, we should properly clean up event listeners and timers, avoid accidental globals, release unnecessary references, and use bounded or expiring caches.


### 187. What is the difference between Map and WeakMap, and why would you use WeakMap for caching?

[↑ Back to top](#table-of-contents)
Map and WeakMap both store key-value pairs, but their reference behavior is different. A normal Map strongly references its keys, so even if the rest of the application no longer references a key object, the Map can keep that object alive. WeakMap holds object keys weakly, so if there are no other strong references to a key, the garbage collector can reclaim that object and the corresponding entry no longer remains accessible. This makes WeakMap useful for object metadata, private data, and caches where the cached data should have the same lifetime as the object. WeakMap keys must be objects, and WeakMap is intentionally not iterable because exposing all keys would conflict with its garbage-collection semantics.`

````WeakMap does not prevent garbage collection of its object keys. If an object has no other strong references, it can be collected, making WeakMap ideal for caches and metadata that should not extend an object's lifetime.````




## Reflect & Type Conversion Internals

### 188. What is Reflect?

[↑ Back to top](#table-of-contents)
Reflect is a built-in global object in JavaScript that provides static methods for intercepting, inspecting, and manipulating object operations at runtime.


These four concepts are part of JavaScript's abstract type-conversion operations.




### 189. What is ToPrimitive?

[↑ Back to top](#table-of-contents)
  ToPrimitive is an internal JavaScript operation that converts an object into a primitive value such as a string, number, bigint, boolean, symbol, or undefined.
```JS
const obj = {
  valueOf() {
    return 10;
  }
};

console.log(obj + 5);
```


### 190. What is ToString?

[↑ Back to top](#table-of-contents)
ToString is an internal JavaScript operation that converts a value into a string.
```JS
String(123);       // "123"
String(true);      // "true"
String(null);      // "null"
String(undefined); // "undefined"
```



### 191. What is ToNumber?

[↑ Back to top](#table-of-contents)
ToNumber is an internal JavaScript operation that converts a value into a Number.
```JS
Number("123");   // 123
Number("10.5");  // 10.5
Number(true);    // 1
Number(false);   // 0
Number(null);    // 0
Number("");      // 0
Number("hello"); // NaN
```




### 192. What is Symbol.toPrimitive?

[↑ Back to top](#table-of-contents)
Symbol.toPrimitive is a special well-known symbol that allows an object to customize how it is converted to a primitive value.

```JS
const user = {
  name: "Priti",

  [Symbol.toPrimitive](hint) {
    if (hint === "string") {
      return this.name;
    }

    if (hint === "number") {
      return 100;
    }

    return "User";
  }
};

console.log(String(user)); // "Priti"
console.log(Number(user)); // 100
console.log(user + "");     // "User"
```

## Functional Programming

### 193. What is Function Composition?

[↑ Back to top](#table-of-contents)

Function composition means taking several small functions and combining them into one larger function.

Function composition is a functional programming concept where you combine two or more functions to create a new function.
In composition, the output of one function automatically becomes the input of the next function. It follows the mathematical principle of \(f(g(x))\), executing from the rightmost (innermost) function to the leftmost (outermost) function.

```JS
Function composition matlab chhote functions ko jodkar ek bada function banana, jahan ek ka output agle ka input banta hai. Jaise factory ki assembly line.

const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

// Instead of doing:
const result = square(double(addOne(2)));
console.log(result);
// we can create one function:
const composed = compose(square, double, addOne);

console.log(composed(2)); // 36




1. Function composition
The output of one function becomes the input of the next.

The problem
// One big function that does everything
function makeSlug(title) {
  return title.trim().toLowerCase().replaceAll(' ', '-');
}
If another feature needs only the trimming, you copy that code. With small functions you can reuse it, but nested calls are hard to read, because they run from the inside out:

addDashes(toLower(trim(title)));


const add1 = n => n + 1;
const double = n => n * 2;

double(add1(5)); // 12
5 ──► add1 ──6──► double ──12──►
Andar wala function (add1) pehle chalta hai.

Problem: zyada functions par padhna mushkil
exclaim(capitalize(trim(str))); // andar se bahar padhna padta hai
Iske liye compose aur pipe helper banate hain. Yeh JavaScript mein built-in nahi hain.

const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);
const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x);

pipe(add1, double)(5);    // 12 → pehle add1, phir double
compose(add1, double)(5); // 11 → pehle double, phir add1


pipe ka dry run
pipe(add1, double)(5);
// fns = [add1, double], x = 5
// reduce ki shuruaat: acc = 5
// step 1: fn = add1   → add1(5)   = 6  → acc = 6
// step 2: fn = double → double(6) = 12 → acc = 12
// return 12
Yahan pipe ek higher-order function hai, aur fns closure se yaad rehta hai.

Real example: slug banana
const trim = s => s.trim();
const lower = s => s.toLowerCase();
const dashes = s => s.replace(/\s+/g, "-");

const toSlug = pipe(trim, lower, dashes);

toSlug("  Learn JS Fast "); // "learn-js-fast"
Fayde: har function chhota hai, alag test ho sakta hai, aur dobara use ho sakta hai. Naya step jodna ho to bas list mein ek naam aur likho.

Common traps
() laga dena: pipe(add1(), double) ❌. Functions do, unke result nahi.
Ek se zyada arguments: beech ke functions ko sirf ek value milti hai. Do chahiye to currying use karo: const add = a => b => a + b, phir pipe(add(10), double).
return bhoolna: agle function ko undefined milega.
Async function: agle ko Promise milega, value nahi. Iske liye alag pipe chahiye:
const pipeAsync = (...fns) => x =>
  fns.reduce((p, fn) => p.then(fn), Promise.resolve(x));



The solution: pipe
const trim      = (s) => s.trim();
const toLower   = (s) => s.toLowerCase();
const addDashes = (s) => s.replaceAll(' ', '-');

const pipe = (...fns) => (value) =>
  fns.reduce((acc, fn) => fn(acc), value);

const makeSlug = pipe(trim, toLower, addDashes);
makeSlug('  Hello World ');   // 'hello-world'


const canFly  = (state) => ({ fly:  () => `${state.name} flies` });
const canSwim = (state) => ({ swim: () => `${state.name} swims` });

function createDuck(name) {
  const state = { name };
  return { ...canFly(state), ...canSwim(state) };   // both abilities
}

function createPenguin(name) {
  const state = { name };
  return { ...canSwim(state) };                     // only swimming
}

createDuck('Donald').fly();      // 'Donald flies'
createPenguin('Pingu').swim();   // 'Pingu swims'
```


### 194. What is pipe()?

[↑ Back to top](#table-of-contents)
pipe() is a helper that takes several functions and returns one new function that runs them left to right, passing each result to the next.

It isn't built into JavaScript. You write it yourself or get it from a library such as Ramda (Lodash has the same thing as flow).
```js


const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);

const add1 = n => n + 1;
const double = n => n * 2;

const calc = pipe(add1, double);
calc(5); // 12


5 ──► add1 ──6──► double ──12──► result


The same thing, written the long way
function pipe(...fns) {            // 1. collect the functions: [add1, double]
  return function (x) {            // 2. return a new function that waits for x
    let result = x;                // 3. start with the input
    for (const fn of fns) {
      result = fn(result);         // 4. the output becomes the next input
    }
    return result;                 // 5. return the final value
  };
}



Dry run
const calc = pipe(add1, double);
// fns = [add1, double]
// Nothing runs yet, calc is just a function

calc(5);
// result = 5
// add1(5)   → result = 6
// double(6) → result = 12
// returns 12

So there are two calls: the first one gives the functions, the second one gives the value. fns is remembered through a closure, just like fn in withLog.

Why use it?
// Without pipe: read from the inside out
format(applyTax(applyDiscount(1000)));

// With pipe: read in the order it happens
const getPrice = pipe(applyDiscount, applyTax, format);
getPrice(1000);
getPrice(2500); // reusable
Things to remember
Pass functions, not results: pipe(add1, double), not pipe(add1(), double()).
Each function gets one value, the previous result.
Order matters: pipe(add1, double)(5) is 12, but pipe(double, add1)(5) is 11.
With no functions, pipe()(5) returns 5 unchanged.

You may also see a pipe in other places: RxJS .pipe() and Node streams' readable.pipe(writable). The idea is similar, data flowing through steps, but they are different APIs.









const addOne = x => x + 1;
const double = x => x * 2;
const square = x => x * x;

const piped = pipe(
    addOne,
    double,
    square
);

console.log(piped(2)); // 36

compose(square, double, addOne)(2)

// and

pipe(addOne, double, square)(2)

// produce the same result.

// The ordering of the function arguments is what differs.


const getUser = id => ({
    id: id,
    name: "Priti"
});

const getNameLength = name => name.length;

const pipeline = pipe(
    getUser,
    getNameLength
);

console.log(pipeline(10));



Composition wahan kaam aata hai jahan data ek ke baad ek kai steps se guzarta hai


const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);
1. Form input saaf karna
const trim = s => s.trim();
const lower = s => s.toLowerCase();

const cleanEmail = pipe(trim, lower);
cleanEmail("  Ravi@Gmail.COM "); // "ravi@gmail.com"
Signup, login aur profile, teeno jagah yahi cleanEmail use hoga.

2. E-commerce: final price
const discount = pct => price => price - (price * pct) / 100;
const addTax = pct => price => price + (price * pct) / 100;
const shipping = price => (price < 500 ? price + 50 : price);

const finalPrice = pipe(discount(10), addTax(18), shipping);
finalPrice(1000); // 1000 → 900 → 1062 → 1062
Sale mein naya rule jodna ho, to bas ek function aur jod do.

3. API data ko UI ke liye taiyaar karna
const onlyActive = users => users.filter(u => u.active);
const sortByName = users => [...users].sort((a, b) => a.name.localeCompare(b.name));
const toOptions = users => users.map(u => ({ value: u.id, label: u.name }));

const prepareUsers = pipe(onlyActive, sortByName, toOptions);
const options = prepareUsers(await fetchUsers());
```


### 195. Why Use It? (composition/pipe)

[↑ Back to top](#table-of-contents)

Instead of creating monolithic, complex functions, function composition allows you to build small, reusable, single-responsibility functions and glue them together. This results in cleaner, more testable, and declarative code.

```js
// Pehle: monolithic
function toSlug(title) {
  let result = "";
  for (const ch of title.trim()) {
    if (ch === " ") {
      if (!result.endsWith("-")) result += "-";
    } else {
      result += ch.toLowerCase();
    }
  }
  return result;
}

Trim, lowercase aur dash, teeno ek saath uljhe hain. Sirf lowercase wala hissa kahin aur use nahi kar sakte.


Baad mein: composition
const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);

const trim = s => s.trim();
const lower = s => s.toLowerCase();
const dashes = s => s.replace(/\s+/g, "-");

const toSlug = pipe(trim, lower, dashes);
toSlug(" Learn JS Fast "); // "learn-js-fast"
Teeno fayde isi code mein

1. Cleaner aur declarative: pipe(trim, lower, dashes) ko seedha padh sakte ho: trim karo, lowercase karo, dash lagao.

2. Testable: galti ho to turant pata chalega kis step mein hai.

lower("ABC");   // "abc"
dashes("a  b"); // "a-b"

3. Reusable: wahi functions doosre kaam mein.

const cleanEmail = pipe(trim, lower);
Nuksaan bhi hai

Har chhoti cheez ko tod doge to ek kaam samajhne ke liye 10 functions mein ghoomna padega. Function tab todo jab hissa dobara use ho, ya uska apna saaf naam ho.
```



### 196. Pure Function Connection

[↑ Back to top](#table-of-contents)
A pure function is a function that always produces the same output for the same input and has no side effects. It doesn't modify external state, mutate its arguments, perform I/O, or depend on changing external values such as time or random numbers.

Same input
   ↓
Same output
and doesn't produce side effects

Same inputs → same output
No external variable modified
No DOM
No API
No console dependency
No random value
```js
const square = x => x * x;//this is pure 
function multiply(a, b) {
  return a * b;
}

console.log(multiply(4, 5)); // 20
console.log(multiply(4, 5)); // 20
console.log(multiply(4, 5)); // 20
// but
let total = 0;

const add = x => {
    total += x;
    return total;
};//has a side effect because it modifies external state.


let multiplier = 2;

function multiply(a) {
  return a * multiplier;
}
multiply(5); // 10
multiplier = 10;

multiply(5); // 50
Same argument:

5

but different output:

10
50


// Arrays and Mutation
function addItem(arr, item) {
  arr.push(item);

  return arr;
}//this is impure.  because arr.push(item);  mutates the original array.



// Pure version

// Create a new array:
function addItem(arr, item) {
  return [...arr, item];
}

const numbers = [1, 2, 3];

const result = addItem(numbers, 4);

console.log(result);  // [1, 2, 3, 4]
console.log(numbers); // [1, 2, 3]


const user = {
  name: "Priti",
  age: 25
};

function updateAge(user) {
  user.age = 30;
  return user;
}

const result = updateAge(user);

console.log(result);
console.log(user);
// The function mutates the object:  user.age = 30;

// external object
//       ↓
//    modified

// The function has a side effect.


// PURE Version 
function updateAge(user) {
  return {
    ...user,
    age: 30
  };
}

const user = {
  name: "Priti",
  age: 25
};

const result = updateAge(user);

console.log(result);
// { name: "Priti", age: 30 }

console.log(user);
// { name: "Priti", age: 25 }

// Now the original object remains unchanged.



Pure function woh hai jo:

Same input par hamesha same output de
Bahar kuch na badle (koi side effect nahi)

Composition se connection: pipe mein ek ka output agle ka input banta hai. Yeh chain tabhi bharosemand hai jab har function sirf apne input par depend kare. Pure functions pakke LEGO blocks hain, kahin bhi jodo, behaviour same rahega.


// ✅ Pure
const add = (a, b) => a + b;

// ❌ Impure: bahar ki value par depend
let tax = 10;
const addTax = price => price + tax; // tax badla to result badla

// ❌ Impure: input ko badal diya
const addItem = (cart, item) => { cart.push(item); return cart; };

// ✅ Pure version
const addItemPure = (cart, item) => [...cart, item];


Yeh bhi impure hain: Math.random(), Date.now(), API call, console.log, DOM badalna.

Impure function chain ko kaise todta hai?


const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);
const first = arr => arr[0];

const sortBad = arr => arr.sort((a, b) => a - b);       // original badal deta hai
const sortGood = arr => [...arr].sort((a, b) => a - b); // copy par kaam

const nums = [3, 1, 2];

pipe(sortGood, first)(nums); // 1, nums abhi bhi [3, 1, 2] ✅
pipe(sortBad, first)(nums);  // 1, par nums ab [1, 2, 3] ❌
```


### 197. What is a Pure Function?

[↑ Back to top](#table-of-contents)
"A pure function is a function that always produces the same output for the same input and has no side effects. It doesn't modify external state or depend on external mutable data. Because of this, pure functions are predictable, reusable, and easy to test."

```JS
function add(a, b) {
  return a + b;
}
console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5

// Impure function 
let count = 0;

function increment() {
  count++;
  return count;
}

Pure Function

A pure function follows two rules:

Same input → same output, every time
No side effects: it doesn't change anything outside itself
function add(a, b) {
  return a + b;      // uses only its inputs, changes nothing outside
}

add(2, 3);   // 5
add(2, 3);   // 5, always
Breaking rule 1: the output can change
let tax = 10;
const addTax = (price) => price + tax;   // ❌ depends on an outside variable

addTax(100);   // 110
tax = 20;
addTax(100);   // 120: same input, different output!

Fix: pass everything in as a parameter.

const addTax = (price, tax) => price + tax;   // ✅ pure

Math.random() and Date.now() also make a function impure, because their result changes between calls.

Breaking rule 2: side effects
let total = 0;

function addToTotal(n) {
  total += n;        // ❌ changes an outside variable
  return total;
}

Common side effects:

changing an outside variable
changing an object or array that was passed in
updating the DOM
calling an API or writing to localStorage
console.log (yes, this counts too!)
The interview trap: changing the input
// ❌ Impure: push changes the caller's array
function addItem(cart, item) {
  cart.push(item);
  return cart;
}

// ✅ Pure: returns a new array, and the original is untouched
function addItemPure(cart, item) {
  return [...cart, item];
}

This is the reference idea you already know: cart points to the same array in the heap as the caller's variable.



Write a pure function updateQuantity(cart, id, qty) that returns a new cart with only the matching item's quantity changed:

const cart = [
  { id: 1, name: 'Pen',  qty: 1 },
  { id: 2, name: 'Book', qty: 1 },
];

const newCart = updateQuantity(cart, 2, 5);

newCart[1].qty;   // 5
cart[1].qty;      // 1: the original must not change

Hint: use map, and spread for the item that matches.


const updateQuantity = (cart, id, qty) =>
  cart.map((item) => (item.id === id ? { ...item, qty } : item));
// map → new array, spread → new object for the matching item only






Currying

Currying turns a function that takes many arguments into a chain of functions that take one argument each.


// Normal
const add = (a, b) => a + b;
add(2, 3);          // 5

// Curried
function curriedAdd(a) {
  return function (b) {
    return a + b;
  };
}
curriedAdd(2)(3);   // 5


The same function with arrows: const curriedAdd = (a) => (b) => a + b;



So currying works because of closures.

Why do we need it?

You can fix one value now and reuse the function later:

const applyTax = (rate) => (price) => price + (price * rate) / 100;

const addGST  = applyTax(18);   // rate = 18 is remembered
const addFood = applyTax(5);    // rate = 5 is remembered

addGST(100);    // 118
addGST(200);    // 236
addFood(100);   // 105

[100, 200].map(addGST);   // [118, 236]

You don't repeat 18 each time, and the one-argument function fits straight into map or pipe.


"Currying transforms a function with multiple arguments into a chain of functions that each take one argument. It works because of closures: each inner function remembers the earlier arguments. I use it to create reusable, preconfigured functions, such as applyTax(18)



const multiply = (a) => {
  return function (b) {
    return a * b;
  };
};

// Short version
const multiply = (a) => (b) => a * b;

const double = multiply(2);
// a = 2, returns the inner function
// double = function (b) { return a * b }, and it remembers a = 2

double(5);
// b = 5, a = 2 from the closure → 10

multiply(4)(5);
// multiply(4) returns the inner function (a = 4)
// (5) calls it immediately: b = 5 → 20


```


### 198. What is Immutability?

[↑ Back to top](#table-of-contents)
Immutability means that once a value or data is created, we do not directly modify the original data. Instead, we create a new value or object with the required changes.


```JS

// Immutabillity
const user = {
  name: "Priti",
  age: 25
};

const updatedUser = {
  ...user,
  age: 26
};

console.log(user);
console.log(updatedUser);
//Muttablity
const user = {
  name: "Priti"
};

user.name = "Vipin"; //Because const prevents reassignment of the variable, not mutation of the object
// Immutability means not modifying existing data directly. Instead, when we need to make a change, we create a new object or array containing the updated data.

Immutable means cannot be changed after it is created. Instead of changing the old value, you create a new one.

1. Primitives are always immutable
let name = 'vipin';
name.toUpperCase();    // returns a NEW string 'VIPIN'
console.log(name);     // 'vipin': the original is unchanged

name = 'asha';         // this is reassignment: the variable points to a new value


2. Objects and arrays are mutable
const user = { name: 'Vinay' };
user.name = 'Asha';          // ✅ allowed: the object changes
user = { name: 'Ravi' };     // ❌ TypeError: Assignment to constant variable

The common trap: const does not make an object immutable.


3. Object.freeze() is shallow
const user = Object.freeze({
  name: 'Vinay',
  address: { city: 'Delhi' },
});

user.name = 'Asha';            // ignored (TypeError in strict mode)
user.address.city = 'Mumbai';  // ⚠️ works! the nested object is not frozen

To protect every level, you must freeze the nested objects too (a deep freeze).

4. How to update immutably


// Object
const updated = { ...user, name: 'Asha' };

// Nested object: copy every level you change
const moved = { ...user, address: { ...user.address, city: 'Mumbai' } };

// Array
const added   = [...arr, 4];
const removed = arr.filter((x) => x !== 2);
const changed = arr.map((x) => (x === 2 ? 20 : x));


Why do we need it?
No surprise bugs: when two variables share an object, one can't break the other
Easy change detection: old !== new shows that something changed
History / undo: the old versions still exist
```

### 199. First-Class Function in JavaScript

[↑ Back to top](#table-of-contents)
In JavaScript, functions are first-class citizens, which means a function can be treated like any other value.

So a function can be:

Stored in a variable
Passed as an argument
Returned from another function
Stored inside an object or array

JavaScript treats functions as first-class citizens, meaning functions can be assigned to variables, passed as arguments, returned from other functions, and stored in objects or arrays, just like other values."
```js

"First-class function ka matlab: JavaScript mein functions ko baaki values (number, string) ki tarah treat kiya jaata hai. Jo kaam 5 ke saath kar sakte ho, wahi function ke saath bhi."


// 1. Variable mein rakhna
const greet = name => `Hi ${name}`;

// 2. Argument mein dena
["Ravi", "Amit"].map(greet); // ["Hi Ravi", "Hi Amit"]

// 3. Return karna
const multiplyBy = x => n => n * x;
multiplyBy(2)(5); // 10

// 4. Object ya array mein rakhna
const actions = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
};
actions["add"](5, 3); // 8



Aisa kyun? Kyunki function andar se ek object hai, jise call kiya ja sakta hai. Isliye uski properties bhi hoti hain:

greet.name;             // "greet"
greet.length;           // 1, parameters ki ginti
typeof greet;           // "function"
greet instanceof Object; // true


Connection: functions first-class hain, isliye higher-order functions ban sakte hain.


First-class functions  → function ko pass/return kar sakte ho
   └─► Higher-order functions (map, withLog)
         └─► Callbacks, currying, composition (pipe)



Real use: if/else ki jagah object
const handlers = {
  create: data => console.log("Created", data),
  remove: data => console.log("Removed", data),
};

function handle(type, data) {
  handlers[type]?.(data); // type na mile to kuch nahi hota
}
handle("create", "Pen"); // Created Pen
Common traps
greet vs greet(): pehla function khud hai, doosra uska result. Value ki tarah dena ho to () mat lagao.
Reference copy hota hai: const g = greet se naya function nahi banta, g === greet true hai.
Galat term: kisi ek function ko "first-class" kehne se behtar hai kaho "JavaScript has first-class functions".


const age = 25;                        // number
const greet = name => `Hi ${name}`;    // function

greet("Ravi"); // "Hi Ravi", variable ke naam se call karo
age   ──► 25
greet ──► #1  (name) => `Hi ${na



// 1. Function expression
const add = function (a, b) { return a + b; };

// 2. Arrow function
const sub = (a, b) => a - b;

// 3. Pehle se bane function ko doosre variable mein
function mul(a, b) { return a * b; }
const times = mul; // () nahi lagaya

times(2, 3);   // 6
times === mul; // true, wahi function, copy nahi


() ka fark
const a = mul;       // function khud
const b = mul(2, 3); // result: 6

a(4, 5); // 20 ✅
b(4, 5); // ❌ TypeError: b is not a function


hello(); // "hello" ✅
function hello() { console.log("hello"); }

bye();   // ❌ ReferenceError
const bye = () => console.log("bye");
var bye = () => {} hota to TypeError aata, kyunki tab bye undefined hota.

Variable badalne se function nahi badalta
let f = mul;
f = sub;     // f ab sub ko point karta hai
mul(2, 3);   // 6, mul waisa hi hai
Real use: condition se function chunna

const calculate = isMember ? memberPrice : normalPrice;
calculate(1000);
```

### 200. Function Stored in a Variable

[↑ Back to top](#table-of-contents)
A function can be assigned to a variable.
```JS
const greet = function () {
  console.log("Hello");
};

greet();
// or 
const greet = () => {
  console.log("Hello");
};
```


### 201. Function Passed as an Argument

[↑ Back to top](#table-of-contents)
A function can be passed to another function.
```JS
function greet() {
  console.log("Hello");
}

function execute(fn) {
  fn();
}

execute(greet);
```




### 202. Function Returned from Another Function

[↑ Back to top](#table-of-contents)
A function can also return another function.
 ```JS
function outer() {
  return function inner() {
    console.log("Hello");
  };
}

const result = outer();

result();
 ```


### 203. Function Stored in an Array

[↑ Back to top](#table-of-contents)
Functions can be stored inside arrays
 ```JS
const operations = [
  () => console.log("Add"),
  () => console.log("Delete"),
  () => console.log("Update")
];
operations[0]();
operations[1]();
 ```

### 204. Function Stored in an Object

[↑ Back to top](#table-of-contents)
 ```JS
const user = {
  name: "Priti",
  greet() {
    console.log(`Hello ${this.name}`);
  }
};
user.greet();
 ```




### 205. Implement an Event Emitter

[↑ Back to top](#table-of-contents)
An EventEmitter is a design pattern (and a built-in module in Node.js) that allows objects to communicate with each other by emitting named events and registering listener functions to handle them




## Browser Storage

```js

Browser storage lets a website save data on the user's own device, so the data is still there after a page reload, or even after the browser is closed.

Why do we need it?

JavaScript variables live in memory, so a reload wipes them out:

let theme = "dark"; // gone after a reload

Storage solves this for things like:

Theme or language preferences
A shopping cart for a guest user
A half-filled form draft
Cached data, so the app loads faster or works offline


 ## localStorage vs sessionStorage



Both are browser-provided Web Storage APIs that let JavaScript persist string key-value data. The biggest difference is lifetime and scope.


Limits vary by browser, and the browser may clear storage when the device is low on space.

1. localStorage
Definition: key-value storage that persists across reloads and browser restarts, shared by all tabs of the same site.

localStorage.setItem("theme", "dark");  // save
localStorage.getItem("theme");          // "dark"
localStorage.getItem("missing");        // null, key doesn't exist
localStorage.removeItem("theme");       // delete one key
localStorage.clear();                   // delete everything for this site


2. sessionStorage

Definition: the same API, but the data belongs to one tab and is cleared when that tab closes. It survives a reload.

sessionStorage.setItem("step", "2"); // e.g. the current step of a checkout

A new tab gets its own empty sessionStorage. (Duplicating a tab copies it once, then they're separate.)

3. Cookies

Definition: small pieces of data that the browser sends to the server with matching requests. Mostly used for login sessions.

document.cookie = "lang=en; max-age=86400; path=/"; // expires in 1 day

Login cookies are best set by the server with HttpOnly; Secure; SameSite, so JavaScript can't read them.

4. IndexedDB

Definition: a database in the browser for large or structured data, such as offline messages or files. It's async, so it doesn't block the page. Most people use a small library like idb to make it easier.

How it works
Storage is separated by origin: protocol + domain + port. https://shop.com can't read data from https://other.com, or even from http://shop.com.
localStorage and sessionStorage store only strings.
Their calls are synchronous, so a read or write blocks the page until it finishes.


Common traps and fixes
Trap 1: objects become "[object Object]"

localStorage.setItem("user", { name: "Ravi" });
localStorage.getItem("user"); // "[object Object]" ❌
Fix: convert with JSON.

localStorage.setItem("user", JSON.stringify({ name: "Ravi" }));
const user = JSON.parse(localStorage.getItem("user")); // { name: "Ravi" } ✅
Trap 2: numbers and booleans come back as strings

localStorage.setItem("count", 5);
localStorage.getItem("count") + 1;   // "51" ❌
Number(localStorage.getItem("count")) + 1; // 6 ✅

localStorage.setItem("isDark", false);
if (localStorage.getItem("isDark")) {} // "false" is truthy → runs ❌
Fix: use Number(), or store with JSON.stringify and read with JSON.parse.

Trap 3: broken or missing data crashes JSON.parse

JSON.parse("abc"); // ❌ SyntaxError
Fix: a safe helper.

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback; // broken data or storage blocked
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("Could not save:", e.name); // e.g. QuotaExceededError
  }
}

save("cart", [{ id: 1, qty: 2 }]);
load("cart", []); // [{ id: 1, qty: 2 }]
This also covers the next two traps.

Trap 4: storage is full or blocked. Saving too much throws a QuotaExceededError. Some browsers or privacy settings block storage entirely. Fix: the try/catch above, and don’t store large data here.

Trap 5: storing secrets (the most serious)

localStorage.setItem("token", jwt); // ❌ any injected script can read it
An XSS attack can steal everything in localStorage. Fix: never store passwords or card details. For login, prefer an HttpOnly cookie set by the server, and prevent XSS (for example, use textContent, not innerHTML, for user data).

Trap 6: localStorage is not defined in SSR (Next.js)
On the server there is no window. Fix: read it only in the browser, for example inside useEffect.

useEffect(() => {
  setTheme(localStorage.getItem("theme") ?? "light");
}, []);
Trap 7: other tabs don’t update
Fix: the storage event runs in the other tabs of the same site when localStorage changes.

window.addEventListener("storage", (e) => {
  if (e.key === "theme") applyTheme(e.newValue);
});
Trap 8: data gets old. A new app version may expect a different shape. Fix: add a version or expiry.

save("products", { v: 2, savedAt: Date.now(), data: products });
// on read: ignore it if v !== 2 or it's older than 1 hour




JSON.stringify(): JavaScript value (object, array) ko JSON string mein badalta hai
JSON.parse(): JSON string ko wapas JavaScript value mein badalta hai
JSON (JavaScript Object Notation) data likhne ka ek text format hai. Text hone ki wajah se use storage mein rakh sakte ho ya network par bhej sakte ho.

const user = { name: "Ravi", age: 25 };

const text = JSON.stringify(user);
text;          // '{"name":"Ravi","age":25}'
typeof text;   // "string"

const back = JSON.parse(text);
back.name;     // "Ravi"
back === user; // false, naya object hai
Object ──stringify──► String ──(save / bhejo)──► String ──parse──► Naya object


// localStorage sirf string rakhta hai
localStorage.setItem("user", JSON.stringify(user));

// API ko data bhejna
fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(user),
});
// res.json() andar se response ko parse karta hai


stringify kaise kaam karta hai?

Har property dekhta hai aur JSON rule ke hisaab se likhta hai. Keys hamesha double quotes mein aati hain.



JSON.stringify({ a: 1, b: undefined, c: () => {}, d: NaN });
// '{"a":1,"d":null}'

JSON.stringify([undefined, () => {}]);
// '[null,null]'
Sundar format: teesra argument space deta hai

JSON.stringify(user, null, 2);
// {
//   "name": "Ravi",
//   "age": 25
// }
parse kaise kaam karta hai?
String ko JSON rules ke hisaab se padhta hai aur naye objects, arrays banata hai. Rule toota to SyntaxError.

JSON.parse('{"a":1}');    // { a: 1 } ✅
JSON.parse("{'a':1}");    // ❌ single quotes allowed nahi
JSON.parse('{a:1}');      // ❌ key par quotes zaroori
JSON.parse('{"a":1,}');   // ❌ aakhri comma allowed nahi
JSON.parse("5");          // 5, number
JSON.parse("null");       // null



Common traps

1. parse crash ho sakta hai

try {
  const data = JSON.parse(text);
} catch {
  // galat ya khaali text
}

JSON.parse(undefined) bhi SyntaxError deta hai, par JSON.parse(null) null deta hai.

2. Date string ban jaati hai

const o = JSON.parse(JSON.stringify({ d: new Date() }));
typeof o.d;          // "string"
new Date(o.d);       // wapas Date banao

3. Deep copy ke liye isse use karna

const copy = JSON.parse(JSON.stringify(obj)); // functions, undefined, Date, Map kho jaate hain
const copy2 = structuredClone(obj);           // ✅ behtar

structuredClone bhi functions copy nahi karta, par Date, Map, Set sambhal leta hai.

4. Circular reference

const a = {};
a.self = a;
JSON.stringify(a); // ❌ TypeError

5. Bade numbers: JSON.parse("12345678901234567890") precision kho deta hai, aur BigInt par stringify TypeError deta hai.

"JSON.stringify converts a JavaScript value into a JSON string, and JSON.parse turns a JSON string back into new JavaScript values. They're used for storage and APIs. stringify drops functions and undefined and turns dates into strings, and parse throws on invalid JSON, so I wrap it in try/catch."




// deep copy with json stringify parse
Kyunki beech mein data text ban jaata hai, aur text mein reference (address) hota hi nahi. parse us text se har object aur array naya banata hai, to purane objects se koi rishta nahi bachta.

const copy = JSON.parse(JSON.stringify(original));
Step by step
const original = { name: "Ravi", address: { city: "Delhi" } };
original ──► #1 { name: "Ravi", address: #2 }
                                         └──► #2 { city: "Delhi" }



Step 1: JSON.stringify(original)

#1 padha → name: "Ravi" likha
address: #2 → address likhne ke bajay #2 ke ANDAR gaya
#2 padha → city: "Delhi" likha

Result: '{"name":"Ravi","address":{"city":"Delhi"}}'

Ab yeh sirf text hai, jaise kaagaz par likha. #1, #2 jaise address kahin nahi hain.



Step 2: JSON.parse(text)

"{"  mila → naya object #3 banao
"name":"Ravi" → #3.name = "Ravi"
"address":{ mila → ek aur NAYA object #4 banao
"city":"Delhi" → #4.city = "Delhi"
#4 ko #3.address mein rakho
copy ──► #3 { name: "Ravi", address: #4 }
                                     └──► #4 { city: "Delhi" }


Check
copy.address.city = "Pune";
original.address.city;              // "Delhi" ✅ original safe

copy === original;                  // false
copy.address === original.address;  // false, har level naya


Spread se fark
const shallow = { ...original };
shallow.address === original.address; // true ❌ andar wala shared



Par yeh poori copy nahi hai

Text mein jo likha hi nahi ja sakta, woh copy mein aata hi nahi:

const data = {
  date: new Date(),
  fn: () => "hi",
  u: undefined,
  map: new Map([[1, "a"]]),
};
JSON.parse(JSON.stringify(data));
// { date: "2026-...Z", map: {} }   fn aur u gayab, date string ban gayi

Circular object (a.self = a) par error aata hai, kyunki woh text mein khatam hi nahi hoga.

Behtar tareeka: structuredClone(obj). Yeh bhi naye objects banata hai, par Date, Map, Set aur circular references sambhal leta hai. Functions yeh bhi copy nahi karta.



"It works because stringify turns the whole object tree into plain text, which has no references, and parse builds brand new objects at every level from that text. So nothing is shared. But anything JSON can't represent is lost or changed, so I prefer structuredClone."










structuredClone() ek built-in function hai jo value ki deep copy banata hai. JSON ki tarah text nahi banata: seedha object tree par chalta hai aur har cheez ki nayi copy banata hai.

const original = {
  name: "Ravi",
  joined: new Date(0),
  tags: new Set(["js"]),
  address: { city: "Delhi" },
};

const copy = structuredClone(original);

copy.address === original.address; // false, nested bhi naya
copy.joined instanceof Date;       // true, Date hi raha
copy.tags.has("js");               // true, Set hi raha
Andar kaise kaam karta hai?

Yeh structured clone algorithm use karta hai, jo browser postMessage aur IndexedDB ke liye bhi use karta hai. Simplified:

clone(value):
  1. Primitive (number, string...)? → waise hi wapas do
  2. Is object ko pehle copy kar chuke? → wahi copy wapas do   (yaad wala Map)
  3. Type dekho → usi type ka NAYA object banao
     Date → new Date, Map → new Map, Array → new Array ...
  4. Yaad wale Map mein likho: original → copy
  5. Andar ki har value par clone() dobara chalao
Dry run: circular object
const a = { name: "A" };
a.self = a;          // a apne aap ko point karta hai
clone(#1):
  #1 pehle dekha? nahi
  naya object #9 banao, yaad rakho: #1 → #9
  name: "A" → primitive → #9.name = "A"
  self: #1 → clone(#1)
      #1 pehle dekha? HAAN → #9 do
  #9.self = #9
const b = structuredClone(a);
b.self === b; // true ✅, copy bhi khud ko point karti hai
b === a;      // false

JSON yahan TypeError deta, kyunki text kabhi khatam nahi hota. Yahi yaad rakhne wala Map structuredClone ko circular references sambhalne deta hai.


Traps

1. Function ho to error

structuredClone({ greet() {} }); // ❌ DataCloneError

Object ke andar ek bhi method ho to poora clone fail hota hai, isliye try/catch lagao ya pehle method hata do.

2. Class ka type kho jaata hai

class User { constructor(n) { this.n = n; } hi() { return this.n; } }

const u2 = structuredClone(new User("Ravi"));
u2 instanceof User; // false, ab plain object
u2.hi;              // undefined

Sirf apni properties copy hoti hain, prototype nahi.

3. Getter ki value copy hoti hai, getter nahi. Isi tarah property descriptors bhi kho jaate hain.

4. Purane environment: Node 17+ aur modern browsers mein hai. Purane mein ReferenceError.



"structuredClone deep-copies a value using the structured clone algorithm. It walks the object graph, creates a new object of the same type at every level, and keeps a map of visited objects, so it handles Date, Map, Set and circular references. It throws on functions and DOM nodes, and class instances lose their prototype."
```

### 208. What does "same-origin" mean?

[↑ Back to top](#table-of-contents)
```js
Two URLs have the same origin only if all three parts match: protocol, domain (host) and port.

https://shop.com:443/products?id=5
└─┬─┘   └──┬──┘ └┬┘ └──────┬──────┘
protocol  domain port  path + query (ignored)

https uses port 443 by default, so https://shop.com and https://shop.com:443 are the same origin.


window.location.origin; // e.g. "https://shop.com"
Why does it matter? The same-origin policy
Browsers use the origin as a security boundary. A page can freely read data that belongs to its own origin, but not another origin’s.

Without it: you’re logged in to your bank in one tab and open evil.com in another. evil.com could load your bank’s pages with your cookies and read your balance. The same-origin policy stops it from reading the response.
```
An origin is roughly:

protocol + hostname + port

For example:

https://example.com:443

If two pages have the same origin, they can access the same localStorage.

For example:

Tab 1:
https://example.com/page1

Tab 2:
https://example.com/page2

Both have the same origin.

Therefore:
```js
localStorage.setItem("theme", "dark");
```
in Tab 1 can be read from Tab 2:

```js
localStorage.getItem("theme");
```
But sessionStorage is different

Each tab gets its own session storage.

Tab A
example.com
sessionStorage
     ↓
theme = dark


Tab B
example.com
sessionStorage
     ↓
theme = light

Same origin doesn't mean same sessionStorage.

window.localStorage
window.sessionStorage
localStorage.setItem("name", "Priti");

is conceptually:

window.localStorage.setItem("name", "Priti");

The browser then manages the actual persistence.

```js
localStorage.setItem("name", "Priti");

const name = localStorage.getItem("name");

console.log(name);
console.log(typeof name);

localStorage.removeItem("name");

console.log(localStorage.getItem("name"));//null

localStorage.clear();
```

```js
const settings = {
    theme: "dark",
    fontSize: 18,
    language: "en"
};

localStorage.setItem(
    "settings",
    JSON.stringify(settings)
);

const storedSettings = JSON.parse(
    localStorage.getItem("settings")
);

console.log(storedSettings);
```


Storage Events
```js
window.addEventListener("storage", (event) => {
    console.log("Key:", event.key);
    console.log("Old value:", event.oldValue);
    console.log("New value:", event.newValue);
});
```

```js
// Store data
sessionStorage.setItem("username", "Priti");

// Get data
const username = sessionStorage.getItem("username");

console.log(username);
sessionStorage.removeItem("username");

console.log(sessionStorage.getItem("username"));

const user = {
    name: "Priti",
    age: 25
};

sessionStorage.setItem("user", JSON.stringify(user));

const storedUser = JSON.parse(
    sessionStorage.getItem("user")
);

console.log(storedUser);
console.log(storedUser.name);

```

### 209. Cookies in JavaScript


A cookie is a small piece of data stored by the browser and associated with a website/domain. Unlike localStorage, cookies can be automatically attached to matching HTTP requests to the server.
```js

Cookie = Browser storage + HTTP request metadata + security rules

Cookies in JavaScript
Cookie ek chhota sa data hai (key=value, lagbhag 4 KB tak) jo browser store karta hai, aur har request ke saath server ko automatically bhejta hai.

Kyun chahiye?
HTTP stateless hai: server ko yaad nahi rehta ki pichhli request kisne bheji thi. Cookie browser ke paas “pehchaan” rakhti hai.

Use cases:

Login session: sessionId=abc123
Preferences: theme=dark, lang=hi
Tracking / analytics
Kaise kaam karta hai
1. User login karta hai
   Browser ──── POST /login ────► Server

2. Server response mein cookie set karta hai
   Browser ◄─── Set-Cookie: sessionId=abc123; HttpOnly; Secure
                (browser isko save kar leta hai)

3. Agli har request ke saath browser khud bhejta hai
   Browser ──── GET /profile
                Cookie: sessionId=abc123 ────► Server: "Haan, yeh Vinay hai"


JavaScript mein cookie set aur read karna
// SET: ek baar mein ek cookie
document.cookie = 'theme=dark';
document.cookie = 'lang=hi; max-age=3600; path=/';   // 1 ghante tak

// READ: saari cookies ek hi string mein milti hain
console.log(document.cookie);   // "theme=dark; lang=hi"

// DELETE: koi delete method nahi hai, expiry past mein set karo
document.cookie = 'theme=; max-age=0; path=/';




Read karne ka helper
function getCookie(name) {
  const pairs = document.cookie.split('; ');        // ["theme=dark", "lang=hi"]
  for (const pair of pairs) {
    const [key, value] = pair.split('=');            // ["theme", "dark"]
    if (key === name) return decodeURIComponent(value);
  }
  return null;                                       // nahi mili
}

getCookie('theme');   // 'dark'



Important attributes
Attribute	Kya karta hai
expires=<date> / max-age=<sec>	Kab tak rahegi. Nahi diya toh session cookie: browser band hone par hat jaati hai
path=/	Kin URLs par bheji jaayegi
domain=example.com	Kin domains/subdomains par bheji jaayegi
Secure	Sirf HTTPS par bheji jaayegi
HttpOnly	JS se read nahi ho sakti (sirf server set karta hai). XSS se bachav
SameSite=Strict / Lax / None	Doosri site se request aane par bheji jaaye ya nahi. CSRF se bachav



Common traps ⚠️

1. document.cookie = saari cookies overwrite nahi karta

document.cookie = 'a=1';
document.cookie = 'b=2';
document.cookie;   // "a=1; b=2": dono hain, sirf ek add/update hui

Yeh normal variable jaisa dikhta hai, par hai ek special setter.

2. Read karne par object nahi, ek string milti hai
document.cookie.theme → undefined. Upar wala jaisa parse karna padta hai.

3. Delete tabhi hogi jab path (aur domain) same ho

document.cookie = 'token=x; path=/admin';
document.cookie = 'token=; max-age=0';          // ❌ delete nahi hui (path alag hai)
document.cookie = 'token=; max-age=0; path=/admin';   // ✅

4. HttpOnly cookie JS mein dikhti hi nahi
Server ne HttpOnly set kiya hai toh document.cookie mein woh nahi aayegi. Yeh bug nahi, security feature hai.

5. Special characters ko encode karo
;, ,, aur space value ko tod dete hain.

document.cookie = 'name=' + encodeURIComponent('Vinay Kumar; dev');

6. SameSite=None ke saath Secure zaroori hai
Nahi diya toh browser cookie reject kar deta hai.

7. Har request ke saath jaati hai
Badi cookies = har request slow. Bada data cookie mein mat rakho.

8. Security: token ko JS-readable cookie ya localStorage mein rakhna
XSS attack se chori ho sakta hai. Auth token ke liye HttpOnly; Secure; SameSite cookie best hai.


"A cookie is a small key-value string that the browser stores and automatically sends with every request to the matching domain, which is how servers remember users over stateless HTTP. I can read and set it with document.cookie, but it returns one string, and assigning adds or updates only one cookie. For auth I prefer cookies set by the server with HttpOnly, Secure and SameSite, so JavaScript can't read them and they're protected against XSS and CSRF."

## How Cookies Work Internally


There are two major ways cookies get created.

A. Server creates cookie

Server response:

HTTP/1.1 200 OK
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax

The browser's cookie storage receives:

Domain: example.com
Name: sessionId
Value: abc123
HttpOnly: true
Secure: true
SameSite: Lax

Then, when a matching request is made:

GET /dashboard
Cookie: sessionId=abc123

The browser handles this automatically.

B. JavaScript creates cookie

JavaScript can use:

document.cookie = "theme=dark";

The browser stores it.

Then:

console.log(document.cookie);

might produce:

theme=dark

But JavaScript cannot see HttpOnly cookies.


HttpOnly
Set-Cookie: sessionId=abc123; HttpOnly

Then:

console.log(document.cookie);

will not show:

sessionId=abc123

Why?

Because the browser prevents JavaScript from reading an HttpOnly cookie.

This is useful against cookie theft through many XSS scenarios.

Secure
Set-Cookie: sessionId=abc123; Secure

The browser sends it only over HTTPS.

Conceptually:

https://example.com
       ↓
   Cookie ✅

http://example.com
       ↓
   Cookie ❌
SameSite

Controls when cookies are included in cross-site requests.

Common values:

SameSite=Strict
SameSite=Lax
SameSite=None

// Create cookie
document.cookie = "username=priti";
document.cookie = "theme=dark";
document.cookie =
  "theme=dark; Max-Age=3600; Secure; SameSite=Lax";

  // You can also use Path:

document.cookie =
  "adminMode=true; Path=/admin; Max-Age=3600";

// Now the browser associates that cookie with /admin paths.

// Read cookies
console.log(document.cookie);



// Deleting a Cookie
document.cookie = "theme=dark; Max-Age=3600";

// To delete it: browser romoves it 

document.cookie = "theme=; Max-Age=0";

document.cookie =
  "theme=; expires=Thu, 01 Jan 1970 00:00:00 GMT";
```


### 211. Cookies vs localStorage — what's the difference

[↑ Back to top](#table-of-contents)
Cookies and localStorage are both browser-side storage mechanisms, but they serve different purposes. Cookies are primarily designed to participate in HTTP communication and can be automatically sent with matching requests to the server. localStorage is client-side storage that JavaScript must explicitly read and send to the server. Cookies also support security and lifecycle attributes such as HttpOnly, Secure, SameSite, Expires, and Max-Age, while localStorage does not provide equivalent cookie attributes.


Suppose your frontend is:

https://app.example.com

and API:

https://api.example.com

For cookie-based authentication, requests may need credentials enabled depending on whether the request is same-origin or cross-origin.

For cross-origin fetch:

fetch("https://api.example.com/profile", {
  credentials: "include"
});

Then the server must also be configured appropriately for credentialed CORS.

This connects cookies directly with:


### 212. What is IndexedDB?

[↑ Back to top](#table-of-contents)
IndexedDB is a browser-provided asynchronous, transactional, NoSQL database. It lets a web application store large amounts of structured data locally, including objects, arrays, and Blob/binary data.
```js
IndexedDB

IndexedDB browser ke andar ek database hai. Isme aap bahut saara structured data store kar sakte ho (objects, arrays, files, images), aur woh page refresh ya browser band hone ke baad bhi rehta hai.

Simple: localStorage ek chhoti diary hai, aur IndexedDB ek poori almaari hai jisme sections aur index hain.


Kahan use hota hai? (real world)
Offline apps (PWA): internet nahi hai, phir bhi app chalta hai. Jaise Google Docs offline, Notion
Chat apps: WhatsApp Web purane messages locally rakhta hai
Bada API data cache karna: product list, maps data
Files / images: upload se pehle draft, offline photos
Form drafts: user ka adhoora kaam save karna
Main concepts
Database: "ShopDB"  (version 1)
  └── Object Store: "products"   (SQL table jaisa)
        ├── key: 1 → { id: 1, name: 'Pen',  price: 10 }
        ├── key: 2 → { id: 2, name: 'Book', price: 200 }
        └── Index: "by_price"    (price se fast search)


Step 1: Database open karna
// open(naam, version): async hai, turant result nahi deta
const request = indexedDB.open('ShopDB', 1);

// SIRF tab chalta hai jab DB pehli baar bana ho ya version badha ho
// Structure (stores, indexes) sirf yahin bana sakte ho
request.onupgradeneeded = (event) => {
  const db = event.target.result;
  const store = db.createObjectStore('products', { keyPath: 'id' });
  store.createIndex('by_price', 'price');   // price se search ke liye
};

request.onsuccess = (event) => {
  const db = event.target.result;   // ✅ DB ready
  addProduct(db);
};

request.onerror = () => console.log('Error:', request.error);
Step 2: Data add karna (write)
function addProduct(db) {
  // 1. Transaction: kaunsa store, aur readonly ya readwrite
  const tx = db.transaction('products', 'readwrite');
  const store = tx.objectStore('products');

  // 2. Object directly store hota hai, JSON.stringify ki zaroorat nahi
  store.put({ id: 1, name: 'Pen', price: 10 });    // put = add ya update
  store.put({ id: 2, name: 'Book', price: 200 });

  // 3. Sab save hone ke baad
  tx.oncomplete = () => {
    console.log('Saved');
    readProduct(db);
  };
}
Step 3: Data read karna
function readProduct(db) {
  const store = db.transaction('products', 'readonly').objectStore('products');

  const req = store.get(2);   // key se ek item
  req.onsuccess = () => console.log(req.result);
  // { id: 2, name: 'Book', price: 200 }

  // Index se search: price 200 wala
  store.index('by_price').get(200).onsuccess = (e) =>
    console.log(e.target.result.name);   // 'Book'
}


Common traps ⚠️

1. Result turant return nahi hota

const result = store.get(1);
console.log(result.name);   // ❌ undefined: yeh request hai, data nahi
// ✅ data result.onsuccess ke andar milega

2. Store sirf onupgradeneeded mein ban sakta hai
Naya store chahiye toh version badhao: open('ShopDB', 2).

3. Transaction apne aap band ho jaata hai
Agar transaction ke beech mein fetch ya setTimeout ka wait kiya, toh transaction tab tak commit ho chuka hoga, aur aapko TransactionInactiveError milega. Pehle data laao, phir transaction kholo.

4. Same origin only
a.com ka data b.com nahi padh sakta.

5. Data hamesha safe nahi hai
Storage kam hone par browser data hata sakta hai, aur private mode mein tab band hote hi data chala jaata hai. Zaroori data server par bhi rakho.

6. Sensitive data mat rakho
Same site par chalne wala koi bhi JS (XSS) isko padh sakta hai.

Interview answer

"IndexedDB is an asynchronous, transactional NoSQL database built into the browser. It stores large amounts of structured data, including objects and files, organised in object stores with keys and indexes. Unlike localStorage, it's async, so it doesn't block the main thread, and it can store much more than strings. I'd use it for offline-first apps, caching large API responses, or saving drafts and files, usually through a wrapper like Dexie or idb for a promise-based API."
```

Browser
│
├── localStorage
│     └── simple key → value
│
├── sessionStorage
│     └── temporary key → value
│
├── Cookies
│     └── small data sent with HTTP requests
│
└── IndexedDB
      └── Full client-side database
          ├── Objects
          ├── Arrays
          ├── Blobs
          ├── Indexes
          └── Transactions

It is particularly useful for:

Offline-first applications
PWAs
Caching API responses
Storing large datasets
Storing files/images/blobs
Applications that need data persistence without a server connection





### 213. Why is IndexedDB asynchronous?

```js

IndexedDB async kyun hai?
Reason 1: Disk slow hai

IndexedDB ka data hard disk / SSD par save hota hai. Disk se padhna ya likhna memory (RAM) se bahut slow hota hai, khaas kar jab data bada ho (MBs, images, 5,000 notes).

Reason 2: JavaScript single-threaded hai

Browser mein ek hi main thread hai, aur wahi:

aapka JS chalata hai
button click handle karta hai
screen paint karta hai

Agar IndexedDB sync hota:

// ❌ Agar sync hota (sirf example, aisa nahi hota)
const notes = db.getAllSync();   // 2 second disk se padh raha hai
// Yeh 2 second: button kaam nahi karega, scroll nahi hoga, page freeze 🥶

Kyunki woh async hai:

// ✅ Asli IndexedDB
const req = store.getAll();          // kaam background mein shuru, turant aage badho
req.onsuccess = () => {
  console.log(req.result);           // data ready hone par yahan aayega
};
console.log('UI abhi bhi chal raha hai');   // pehle yeh print hoga

Simple example: restaurant mein waiter order leke kitchen ko de deta hai, aur doosre customers ka order leta rehta hai (async). Woh kitchen ke saamne khade hokar khaana banne ka wait nahi karta (sync).


Reason 3: localStorage wali galti dobara nahi

localStorage sync hai, aur isi wajah se bada data padhne par page slow ho jaata hai. Isliye naye browser APIs (IndexedDB, fetch, Cache API) async banaye gaye.


"IndexedDB is asynchronous because it reads and writes to disk, which is slow, and JavaScript runs on a single main thread. If it were synchronous, large reads would freeze the UI. So operations return a request immediately, and the result arrives later in an onsuccess event. That's the opposite of localStorage, which is synchronous and can block the page."


Suppose you had:

const users = indexedDB.getAllUsers();

If the browser had to synchronously read a huge database from disk:

JS
 ↓
Read database
 ↓
Disk/storage
 ↓
Wait...
 ↓
Return data

That could block the main thread.

JavaScript in the browser needs to keep the UI responsive.

So IndexedDB uses an asynchronous request model:



const request = indexedDB.open("MyDB", 1);

request.onupgradeneeded = function (event) {
    const db = event.target.result;

    db.createObjectStore("users", {
        keyPath: "id"//The id property inside each object becomes the key.   101 → { id: 101, name: "Priti" }
        //  autoIncrement: true// Now IndexedDB can generate keys.
    });
};

request.onsuccess = function (event) {
    const db = event.target.result;

    const transaction = db.transaction("users", "readwrite");

    const store = transaction.objectStore("users");

    store.add({
        id: 1,
        name: "Priti",
        role: "Developer"
    });

    transaction.oncomplete = function () {
        console.log("User saved");
    };
};

request.onerror = function () {
    console.log("Database error");
};
```

```js
const request = indexedDB.open("AppDB", 1);

request.onupgradeneeded = function (event) {
    const db = event.target.result;

    const store = db.createObjectStore("users", {
        keyPath: "id"
    });

    store.createIndex(
        "emailIndex",
        "email",
        { unique: true }
    );
};

request.onsuccess = function (event) {
    const db = event.target.result;

    // WRITE
    const writeTransaction =
        db.transaction("users", "readwrite");

    const store =
        writeTransaction.objectStore("users");

    store.put({
        id: 1,
        name: "Priti",
        email: "priti@example.com"
    });

    writeTransaction.oncomplete = function () {

        // READ
        const readTransaction =
            db.transaction("users", "readonly");

        const userStore =
            readTransaction.objectStore("users");

        const emailIndex =
            userStore.index("emailIndex");

        const request =
            emailIndex.get("priti@example.com");

        request.onsuccess = function () {
            console.log(request.result);
        };
    };
};





// Deleting data

// Delete one record:

const transaction =
    db.transaction("users", "readwrite");

const store =
    transaction.objectStore("users");

store.delete(1);

// Clear all records:

store.clear();

// Delete the entire database:

indexedDB.deleteDatabase("MyDB");
```

add()

Adds a new record.

store.add({
    id: 1,
    name: "Priti"
});

If key 1 already exists:

ERROR
put()

Adds or replaces a record.

store.put({
    id: 1,
    name: "Priti"
});

If 1 doesn't exist:
Create

If 1 exists:

Update





## Networking, CORS, Workers

### 215. Fetch API


fetch() is the modern browser API for making HTTP requests. It returns a Promise, and the returned Response contains a ReadableStream body that you explicitly consume with .json(), .text(), .blob(), etc.

fetch("https://api.example.com/users");

fetch() does not immediately give you the data.
```js
Fetch API

fetch() browser ka built-in function hai jo server se data laata hai ya bhejta hai (HTTP request), aur page reload nahi hota.


Kahan use hota hai?
API se data laana: products list, user profile, weather
Form data server par bhejna: login, signup, comment post
Search suggestions: user type kare, results aayein
File upload
React apps mein: useEffect ke andar data load karna
Basic: GET request
fetch('https://api.example.com/users/1')     // 1. request bheji, turant ek Promise mila
  .then((response) => response.json())       // 2. body ko JSON mein badlo (yeh bhi async hai)
  .then((data) => console.log(data.name))    // 3. asli data yahan milta hai
  .catch((error) => console.log('Error:', error));   // network fail hua toh
Same code, async/await ke saath (zyada readable)
async function getUser() {
  try {
    const response = await fetch('https://api.example.com/users/1');
    const data = await response.json();
    console.log(data.name);
  } catch (error) {
    console.log('Error:', error);
  }
}
Kaise kaam karta hai: step by step
fetch(url)
   │
   ├─► Request background mein jaati hai (async, UI freeze nahi hota)
   │
   ├─► Server se pehle sirf HEADERS aate hain
   │     → Promise resolve hota hai: "response" object
   │        (status: 200, ok: true, headers...)
   │        ⚠️ Body abhi tak nahi padhi gayi!
   │
   └─► response.json() → body poori padhi aur parse hui
         → doosra Promise resolve: asli data

Isliye do baar await / .then lagta hai: pehla response ke liye, doosra body ke liye.




fetch("/api/users")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  });

  // or 
  async function getUsers() {
  const response = await fetch("/api/users");

  const data = await response.json();

  console.log(data);
}

response mein kya hai	Matlab
response.status	200, 404, 500…
response.ok	true agar status 200–299 hai
response.json()	Body → JS object (Promise)
response.text()	Body → string (Promise)
response.blob()	Body → file / image (Promise)



POST request: data bhejna
async function createUser() {
  const response = await fetch('https://api.example.com/users', {
    method: 'POST',                                    // default GET hota hai
    headers: { 'Content-Type': 'application/json' },   // server ko batao: JSON bhej rahe hain
    body: JSON.stringify({ name: 'Vinay', age: 25 }),  // object ko string banana zaroori hai
  });

  const data = await response.json();
  console.log(data);
}
Common traps ⚠️
1. 404 / 500 par catch NAHI chalta (sabse common!)
try {
  const res = await fetch('/wrong-url');   // server ne 404 bheja
  const data = await res.json();           // ❌ yahan error aa sakti hai, ya galat data
} catch (e) {
  // 404 par yahan NAHI aayega!
}
fetch sirf network failure par reject karta hai (internet band, DNS fail, CORS block). 404 aur 500 ke liye bhi server ne jawab diya hai, isliye Promise resolve hota hai.

✅ Fix: khud response.ok check karo.

const res = await fetch('/users/1');
if (!res.ok) {
  throw new Error(`HTTP error: ${res.status}`);   // ab catch mein jaayega
}
const data = await res.json();




2. .json() bhi await karna padta hai
const res = await fetch(url);
const data = res.json();     // ❌ data ek Promise hai, object nahi
console.log(data.name);      // undefined
3. body mein object seedha nahi jaata
body: { name: 'Vinay' }                   // ❌ "[object Object]" chala jaayega
body: JSON.stringify({ name: 'Vinay' })   // ✅
4. Body sirf ek baar padh sakte ho
await res.json();
await res.text();   // ❌ TypeError: body already used
5. Default timeout nahi hai: AbortController use karo
const controller = new AbortController();
setTimeout(() => controller.abort(), 5000);   // 5 sec baad cancel

fetch(url, { signal: controller.signal });

React mein jab component unmount ho jaaye tab purani request cancel karne ke liye bhi yahi use hota hai.

6. CORS error

Doosre domain ki API, agar server allow na kare (Access-Control-Allow-Origin header), toh browser response block kar deta hai. Yeh server side par fix hota hai, frontend se nahi.

7. Cookies doosre domain par apne aap nahi jaati
fetch(url, { credentials: 'include' });   // cross-origin par cookies bhejne ke liye
Order: kab kya print hota hai
console.log('1');
fetch('/users/1').then(() => console.log('3'));
console.log('2');

// 1, 2, 3: fetch async hai, uska .then baad mein chalta hai
Interview answer

"fetch is the browser's promise-based API for making HTTP requests. It resolves with a Response object once the headers arrive, and then I call response.json(), which is also async, to read the body. A key trap is that fetch only rejects on network failures, not on HTTP errors like 404 or 500, so I always check response.ok. For POST, I set the method, the Content-Type header and a JSON-stringified body, and I use AbortController for timeouts or cancelling requests."


// The Response object
// A Response contains information such as:

response.status
response.ok
response.statusText
response.headers
response.body

// Example:

const response = await fetch("/api/users");

console.log(response.status);
console.log(response.ok);
console.log(response.headers);
console.log(response.body);

const data = await response.json();
// Plain text
const text = await response.text();
// Binary/file data
const blob = await response.blob();


// Fetched with headers 
const response = await fetch("/api/users", {
  method: "GET",

  headers: {
    "Authorization": "Bearer token123",
    "Content-Type": "application/json"
  }
});

// Axios also provides conveniences such as interceptors and automatic JSON handling.

// But Fetch is a native Web API and doesn't require an additional library.
  ```



### 216. What is the difference between fetch() rejecting and receiving an HTTP error such as 404?

[↑ Back to top](#table-of-contents)
fetch() returns a Promise that resolves to a Response once the browser receives a response from the server. HTTP status codes like 404 or 500 normally do not cause the Promise to reject. Instead, the Promise resolves with a Response where response.ok is false. The Promise rejects for failures such as network errors or an aborted request. Therefore, in production code I explicitly check response.ok or response.status before processing the response body.

```js
fetch() ka reject hona vs 404 aana
Iska matlab hai: “Server tak baat pahunchi ya nahi?”

Simple example: phone call 📞
Situation	Kya hua	fetch mein
Call lagi hi nahi: network nahi, number galat	Koi jawab mila hi nahi	Reject → catch chalega
Call lagi, saamne wale ne kaha “yeh banda yahan nahi hai”	Jawab mila, bas jawab “nahi” hai	Resolve → status: 404
404 bhi ek jawab hai. Server ne sun liya aur bola “yeh cheez mere paas nahi hai”. fetch ka kaam sirf jawab laana hai, woh judge nahi karta ki jawab achha hai ya bura.

Case 1: Reject (koi response nahi aaya)
Yeh tab hota hai jab:

Internet band hai
Domain galat hai (DNS fail): https://galat-site-xyz.com
Server bilkul band hai / connection nahi bana
CORS ne block kiya
AbortController se cancel kiya
try {
  const res = await fetch('https://galat-site-xyz.com/data');
  // ⛔ yeh line kabhi nahi chalegi
} catch (e) {
  console.log('Catch chala:', e.message);   // "Failed to fetch"
}
// res milta hi nahi, kyunki koi response aaya hi nahi
Case 2: HTTP error (response aaya, par error status ke saath)
try {
  const res = await fetch('/api/user/999');   // server: "404 Not Found"
  console.log(res.ok);       // false
  console.log(res.status);   // 404
  // ✅ yeh sab chalta hai, kyunki response aaya hai
} catch (e) {
  // ⛔ 404 par yahan nahi aayega
}


async function getUser(id) {
  try {
    const res = await fetch(`/api/user/${id}`);
    // Yahan pahunche = server ne jawab diya

    if (!res.ok) {
      // Jawab aaya, par error status (404, 500...)
      throw new Error(`Server error: ${res.status}`);   // khud catch mein bhejo
    }

    return await res.json();                // sab theek: data lo
  } catch (error) {
    // Dono yahan aayenge:
    // 1. network fail (fetch ne reject kiya)
    // 2. 404/500 (humne throw kiya)
    console.log(error.message);
  }
}


fetch sirf tab reject karta hai jab response aaya hi nahi. Response aaya toh resolve hoga, chahe status 404 ho ya 500. Isliye res.ok khud check karo.

Note: axios library alag hai: woh 404/500 par reject karti hai. Interview mein yeh comparison bhi poocha jaata hai.


"fetch rejects only when no HTTP response is received at all, for example a network failure, DNS error, CORS block or an aborted request. An HTTP error like 404 or 500 is still a valid response from the server, so the promise resolves with response.ok set to false. That's why I check response.ok and throw manually, so both kinds of errors end up in the catch block."




Axios
Axios ek library hai (browser mein built-in nahi hai) jo HTTP requests bhejti hai, fetch jaisa hi kaam karti hai, par kam code aur zyada features ke saath.

npm install axios
import axios from 'axios';
Kahan use hota hai?
React / Vue / Node.js projects mein API calls ke liye, khaas kar jab:

har request mein auth token lagana ho
ek jagah saare errors handle karne hon
timeout chahiye ho
base URL baar baar likhna na pade
GET request: fetch vs axios
// FETCH: 2 steps + khud error check
const res = await fetch('/api/users/1');
if (!res.ok) throw new Error(res.status);
const user = await res.json();

// AXIOS: 1 step, JSON automatic, error automatic
const res = await axios.get('/api/users/1');
const user = res.data;   // ✅ data already parsed hai



POST request
// FETCH
await fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Vinay' }),        // khud string banao
});

// AXIOS
await axios.post('/api/users', { name: 'Vinay' });   // object seedha, header automatic
Response object
const res = await axios.get('/api/users/1');

res.data      // { id: 1, name: 'Vinay' }: server ka body (already JSON)
res.status    // 200
res.headers   // response headers
res.config    // request ki settings
Error handling: sabse bada difference
Axios 2xx ke alawa har status par REJECT karta hai (404, 500, 401…). Isliye res.ok check karne ki zaroorat nahi.

try {
  const res = await axios.get('/api/user/999');   // server: 404
  console.log(res.data);                          // ⛔ nahi chalega
} catch (error) {
  if (error.response) {
    // Case 1: server ne jawab diya, par error status ke saath
    console.log(error.response.status);   // 404
    console.log(error.response.data);     // server ka error message
  } else if (error.request) {
    // Case 2: request gayi, par koi jawab nahi aaya (network / timeout)
    console.log('No response from server');
  } else {
    // Case 3: request banate waqt hi galti hui
    console.log(error.message);
  }
}



Axios ke extra features
1. Instance: base URL aur settings ek baar
const api = axios.create({
  baseURL: 'https://api.myshop.com',
  timeout: 5000,                          // 5 sec mein jawab nahi → reject
  headers: { 'X-App': 'shop' },
});

api.get('/products');   // https://api.myshop.com/products
api.get('/users/1');    // base URL baar baar nahi likhna



2. Interceptors: har request/response se pehle code chalana
// REQUEST interceptor: har request mein token lagao
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;   // ⚠️ return karna zaroori hai, warna request nahi jaayegi
});

// RESPONSE interceptor: saare 401 ek jagah handle karo
api.interceptors.response.use(
  (response) => response,                  // success: aage bhejo
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/login';     // session expire → login page
    }
    return Promise.reject(error);          // error aage bhi bhejo
  }
);
Real use: 50 API calls hain, toh 50 jagah token lagane ki jagah ek interceptor kaafi hai.

3. Query params
axios.get('/products', { params: { page: 2, sort: 'price' } });
// → /products?page=2&sort=price  (automatic encode)
4. Cancel request
const controller = new AbortController();
axios.get('/search', { signal: controller.signal });
controller.abort();   // request cancel



Common traps ⚠️
res nahi, res.data: res.name → undefined, res.data.name ✅
Network error par error.response undefined hota hai. error.response.status likha toh khud crash hoga. Use error.response?.status
Interceptor mein return config bhool jaana: request kabhi nahi jaayegi
Body ko khud JSON.stringify karna: zaroori nahi, axios khud karta hai
Chhote project mein axios add karna: sirf 2–3 simple calls hain toh fetch kaafi hai
Interview answer

"Axios is a promise-based HTTP library. Compared to fetch, it parses JSON automatically into response.data, sends objects as JSON without stringify, and rejects on any non-2xx status, so I don't need to check response.ok. It also has built-in timeouts, base URLs with axios.create, and interceptors, which I use to attach auth tokens to every request and handle 401 errors in one place. Fetch is built in and has no extra bundle size, so for simple cases fetch is enough."
```



### 217. What is CORS?

[↑ Back to top](#table-of-contents)
CORS = Cross-Origin Resource Sharing.

It is a browser security mechanism that controls whether JavaScript running on one origin can access resources from another origin.

CORS, or Cross-Origin Resource Sharing, is a browser security mechanism that allows a server to specify which cross-origin requests can be accessed by frontend JavaScript. By default, the browser follows the Same-Origin Policy and restricts JavaScript from reading cross-origin responses.

For a simple cross-origin request, the browser can send the actual request with an Origin header. The server responds with Access-Control-Allow-Origin, and the browser checks whether the requesting origin is allowed.

For non-simple requests, such as requests using certain methods or custom headers, the browser first sends an OPTIONS preflight request. The preflight includes headers such as Origin, Access-Control-Request-Method, and Access-Control-Request-Headers. The server responds with headers such as Access-Control-Allow-Origin, Access-Control-Allow-Methods, and Access-Control-Allow-Headers. If the CORS policy permits the request, the browser sends the actual request.

An important point is that CORS is enforced by browsers, not by the HTTP server itself. That's why an API can work in Postman or curl but fail when called from browser JavaScript.

An origin consists of:

protocol + host + port

For example:

http://localhost:3000

and

http://localhost:5000

are different origins because the ports differ.

Similarly:

http://example.com
https://example.com

are different origins because the protocols differ.
And:

https://example.com
https://api.example.com

are different origins because the hosts differ.



### 218. Why does CORS exist?

[↑ Back to top](#table-of-contents)

Imagine you're logged into:

https://bank.com

Your browser has your bank cookies.

Now you visit a malicious website:

https://evil.com

Its JavaScript tries:

fetch("https://bank.com/account");

Without browser security restrictions, evil.com could potentially read sensitive data returned by your bank.

So browsers enforce the Same-Origin Policy (SOP).

```js
const cors = require("cors");
app.use(cors({
    origin: "http://localhost:3000"
}));


// YOU CAN ALLOW  MULTIPLE KNOWN ORIGIN
const allowedOrigins = [
    "http://localhost:3000",
    "https://myapp.com"
];

app.use(cors({
    origin: function (origin, callback) {

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}));


app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));


// Access-Control-Allow-Origin

// Server says which origin is allowed:

// Access-Control-Allow-Origin: http://localhost:3000

// Can also be:

// Access-Control-Allow-Origin: *

// Access-Control-Allow-Methods


// Access-Control-Allow-Methods: GET, POST, PUT, DELETE
// Access-Control-Allow-Headers

// Access-Control-Allow-Headers: Content-Type, Authorization

// Access-Control-Allow-Credentials

// Used when cross-origin requests involve credentials such as cookies.

// Access-Control-Allow-Credentials: true



// CORS + COOKIE
// For cross-origin credentialed requests:
fetch("https://api.example.com/profile", {
    credentials: "include"
});

// The server needs appropriate CORS configuration.

// For example:

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));
```


### 219. Explain Web Workers

[↑ Back to top](#table-of-contents)
Web Workers are a browser API that executes JavaScript in a separate thread and communicates with the main thread through messages, allowing CPU-intensive work to happen without blocking UI responsiveness.




### 220. What is a Web Worker, and how is it different from the JavaScript event loop?

[↑ Back to top](#table-of-contents)
A Web Worker allows JavaScript to execute in a separate browser thread, independently of the main UI thread. It is useful for CPU-intensive tasks such as parsing large data, image processing, encryption, or complex calculations because those tasks can otherwise block the main thread and make the UI unresponsive.

Workers cannot directly access the DOM or window. The main thread and worker communicate through postMessage() and message events. Data is generally transferred using the structured clone algorithm, with transferable objects available when ownership transfer is preferable.

The JavaScript event loop, on the other hand, coordinates asynchronous callbacks and tasks within an execution environment. It doesn't automatically move CPU-heavy JavaScript to another thread. A Web Worker provides the separate execution context/thread that can perform that work without blocking the main UI thread.



### 221. Does JavaScript become multithreaded?

[↑ Back to top](#table-of-contents)
JavaScript execution in the browser is traditionally single-threaded per execution context, but browsers provide Web Workers that allow JavaScript code to run in separate worker threads. These contexts don't normally share ordinary JavaScript objects and communicate through messages.


```js
const worker = new Worker("worker.js");// This tells the browser: "Create a worker thread and execute worker.js there.

// Then communication happens using:
worker.postMessage(data);
worker.postMessage("Hello Worker");
// self.postMessage(data);

// The worker listens using:
self.onmessage = (event) => {
    console.log(event.data);// Communication is message-based.
};

// The worker does not share the same normal JavaScript execution environment with the main thread.
// Web Worker has its own global scope

// Inside a worker:

console.log(self);// 


// window is not available like it is on the page.

// Workers also don't have normal DOM access:    document.querySelector(...)   ❌ Not available.



// document.body.innerHTML = "Hello" ;  ❌ Not available.

// The DOM belongs to the page/main-thread environment.

Main Thread
│
├── window
├── document
├── DOM
└── UI


Worker Thread
│
├── JavaScript
├── self
├── fetch()
├── timers
└── computation



// main.js
const worker = new Worker("worker.js");

worker.postMessage(10); //postMessage() sends a message, not a live reference to your variable.

worker.onmessage = (event) => {
    console.log("Result from worker:", event.data);
};


// worker.js
self.onmessage = (event) => {
    const number = event.data;

    const result = number * 2;

    self.postMessage(result);
};

// Worker doesn't make the calculation itself faster
// Worker makes the MAIN THREAD available
// The goal is primarily responsiveness, not automatically faster computation.

worker.onerror = (error) => {
    console.error("Worker error:", error);
};

worker.terminate();//This immediately stops the worker from the main thread side.
self.close()//Worker can also terminate itself:


```


### 222. What is a Service Worker, and how does its lifecycle work?

[↑ Back to top](#table-of-contents)
A Service Worker is a browser-managed JavaScript worker that acts as a programmable network proxy between a web application and the network. It can intercept requests, serve cached responses, provide offline functionality, and support features such as push notifications and background processing.

Its lifecycle primarily consists of installation, activation, and fetch handling. During install, we commonly pre-cache application resources. During activate, we can clean up old caches and take control of clients. Once active and controlling a page, the Service Worker can intercept requests through the fetch event and decide whether to respond from cache or fetch from the network.

Unlike normal page JavaScript, it doesn't directly manipulate the DOM and runs in a worker context.


It allows web applications to implement custom caching and offline strategies, making applications faster and more resilient to network failures. It's also one of the core technologies behind Progressive Web Apps.

"Service Workers require a secure context, normally HTTPS, with localhost being allowed for development.

Service Workers can explicitly interact with the Cache Storage API:

caches.open(...)
caches.match(...)
cache.put(...)
cache.delete(...)




### 223. What exactly is a Service Worker?

[↑ Back to top](#table-of-contents)

the Service Worker sits between the browser/page and network requests.

Request
   ↓
Should I:
   ├── return cached response?
   ├── fetch from network?
   ├── return fallback?
   └── do something else?


   A Service Worker is JavaScript, but it does not run like your normal page JavaScript.

For example:

console.log(window);

Inside a Service Worker, you don't have normal DOM globals like:

window
document

Instead, you typically work with:

self

and browser APIs such as:

caches
fetch
clients



The three lifecycle events you should immediately remember are:
```js
install → activate → fetch
install

Used for initial setup.

Usually:

self.addEventListener("install", event => {
    // Pre-cache important files
});
activate

Used for cleanup/upgrading.

For example:

self.addEventListener("activate", event => {
    // Delete old caches
});
fetch

Used to intercept network requests.

self.addEventListener("fetch", event => {
    // Decide how to respond
});
```

register a Service Worker
```js
// main.js
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
        .then(registration => {
            console.log("Service Worker registered");
        })
        .catch(error => {
            console.error("Registration failed", error);
        });
}


// then create  
// sw.js
self.addEventListener("install", event => {
    console.log("Service Worker installed");
});

self.addEventListener("activate", event => {
    console.log("Service Worker activated");
});

self.addEventListener("fetch", event => {
    console.log("Request:", event.request.url);
});


// Registration is done from the page:

// navigator.serviceWorker.register("/sw.js");

// But the Service Worker itself runs separately from the page's normal JS execution context
```

"If the resource is cached, use cache. Otherwise go to network."

```js
const CACHE_NAME = "app-v1";

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll([
                    "/",
                    "/index.html",
                    "/style.css",
                    "/app.js"
                ]);
            })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
            .then(cachedResponse => {

                if (cachedResponse) {
                    return cachedResponse;
                }

                return fetch(event.request);
            })
    );
});

```

### 224. What is AbortController?

[↑ Back to top](#table-of-contents)
AbortController is a Web API that lets you cancel certain asynchronous browser operations.
For fetch(), the pattern is:
```js
const controller = new AbortController();

fetch(url, {
    signal: controller.signal
});

// Cancel the request
controller.abort();
```


AbortController doesn't directly cancel fetch().
You give the fetch request the controller's signal, and then calling abort() tells that signal to become aborted.

### 225. How does it work internally? (AbortController)

[↑ Back to top](#table-of-contents)
```js
// Create controller
const controller= new AbortController();

// The browser creates something like :
controller={
  signal:AbortSignal,
  abort:function(){
    // tell signal to abort 
  }
}




// step 2  pass the signal to fetch
// The fetch request is listening to that signal.
fetch("/users",{
  signal:controller.signal
})


// step 3 Abort 
controller.abort();
// the signal becomes aborted /




// YOU CAN CHECK 
console.log(controller.signal.aborted);
// false

controller.abort();

console.log(controller.signal.aborted);
// true


// step 4  fetch rejects
// If the fetch is still in progress, aborting it causes the fetch promise to reject.

// AbortError


try {
  const response await fetch("users",{
    signal:controller.signal,
  })
}catch(err){
  console.log(err)
}



// example 
const controller = new AbortController();

fetch("https://jsonplaceholder.typicode.com/users", {
    signal: controller.signal
})
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        if (error.name === "AbortError") {
            console.log("Request cancelled");
        } else {
            console.log("Network error:", error);
        }
    });

// Cancel request
controller.abort();
```


```js
useEffect(() => {
    fetch("/api/users")
        .then(res => res.json())
        .then(data => {
            setUsers(data);
        });
}, []);

Potential problem:

Component mounted
      ↓
fetch starts
      ↓
Component unmounts
      ↓
request still running
      ↓
response arrives
      ↓
.then()
      ↓
setUsers()

// You don't want an old request continuing to affect your component logic.

// The better pattern is:

useEffect(() => {
    const controller = new AbortController();

    fetch("/api/users", {
        signal: controller.signal
    })
        .then(res => res.json())
        .then(data => {
            setUsers(data);
        })
        .catch(error => {
            if (error.name === "AbortError") {
                console.log("Fetch cancelled");
            } else {
                console.error(error);
            }
        });

    return () => {
        controller.abort();
    };
}, []);


// This uses the exact effect cleanup idea from your prep material: React runs cleanup when the component unmounts, and cleanup is also used before a changed effect is replaced.



useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/users/${userId}`, {
        signal: controller.signal
    })
        .then(res => res.json())
        .then(data => {
            setUser(data);
        })
        .catch(error => {
            console.log(error.name);
        });

    return () => {
        controller.abort();
    };
}, [userId]);
```



### 226. How do you cancel a fetch request in JavaScript?

[↑ Back to top](#table-of-contents)

We can cancel an in-flight fetch() request using the browser's AbortController API. We create an AbortController, pass its signal to the fetch options, and call controller.abort() when we want to cancel the request. The fetch promise then rejects, typically with an AbortError, which we can handle separately from genuine network or server errors. In React, this is commonly used inside useEffect, where the controller is created inside the effect and controller.abort() is called from the cleanup function when the component unmounts or the effect needs to be replaced


```js
useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
        try {
            const response = await fetch("/api/users", {
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const data = await response.json();

            setUsers(data);
        } catch (error) {
            if (error.name === "AbortError") {
                // Expected when cleanup cancels the request
                return;
            }

            console.error("Failed to fetch users:", error);
        }
    }

    loadUsers();

    return () => {
        controller.abort();
    };
}, []);
```

# "What does it mean that functions are first-class citizens in JavaScript?

JavaScript treats functions as first-class values. This means functions can be assigned to variables, passed as arguments, returned from other functions, and stored in objects or arrays. Because of this, JavaScript can implement callbacks and Higher-Order Functions. Methods like map, filter, and reduce rely heavily on this behavior. First-class functions, together with closures and lexical scope, are also fundamental to Functional Programming in JavaScript.


## First-Class Functions (revisited)

### 227. What does it mean that functions are first-class citizens in JavaScript?

[↑ Back to top](#table-of-contents)

functions are values, we can:

Store them in variables
Pass them as arguments
Return them from other functions
Store them inside arrays/objects
Assign them to properties

These capabilities are what we mean when we say:

JavaScript has first-class functions.


### 229. How Does It Work Internally?

[↑ Back to top](#table-of-contents)

```js
function greet() {
    console.log("Hello");
}

const fn = greet;

```

```js
// Step 1 — Function object is created
// When JavaScript evaluates:

function greet() {
    console.log("Hello");
}

a function object is created.
// The variable greet contains a reference to that function object.


// Step 2 — Assignment copies the reference
const fn = greet;

// This does not create another function.

greet ──────┐
                      ↓
       Function Object
                      ↑
fn ─────────┘


console.log(greet === fn);// true
// Both variables refer to the same function object.
```

### 230. First-Class Function vs Calling a Function

[↑ Back to top](#table-of-contents)


```js
Passing the function
function greet() {
    console.log("Hello");
}

const fn = greet;// Here we are passing the function itself.


// Calling the function
const fn = greet();
// Now we are executing the function.

// If greet() doesn't return anything: 
console.log(fn)// undefined

greet     // function value
greet()   // function execution/result




function greet() {
    console.log("Hello!");
}

const sayHello = greet;

sayHello();//Hello

// greet and sayHello point to the same function.

console.log(greet === sayHello);//true


// A function can be assigned to another variable just like a number or string.

// Passing Functions as Arguments
function add(a, b) {
    return a + b;
}

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(10, 5, add));




function outer() {
    return function inner() {
        console.log("Hello");
    };
}

const result = outer();

console.log(typeof result);//funcction

result();//Hello   result ───────→ inner Function Object'''


// fn    → function itself
// fn()  → result of executing function
function greet() {
    return "Hello";
}

function execute(fn) {
    console.log(fn);
}

execute(greet);// passes the function  means: execute recieves function

// but 
execute(greet())// executes the function first  means:   greet() --> Hello--> execute("hello")



// SO 
function excute(fn){
  fn()
}


// REQUIRES
execute(greet)

// NOT 
execute(greet())
// First-Class Function

// A language feature/property:

// Functions can be treated as values.

// Higher-Order Function

// A function that:

// Accepts a function as an argument OR returns a function.



// Function inside arraya 
// because functions are values :
const opetrations=[
function (a,b){
  return a+b;
},
function (a,b){
  return a-b
},
function (a,b){
  return a*b
},
]

conssole.log(operations[0](10,5)) //15
conssole.log(operations[1](10,5))// 5
conssole.log(operations[2](10,5))// 50



// FUNCTION INSIDE OBJECTS 
const calculator={
  add:function(a,b){
    return a+b
  },
  subtract:function(a,b){
    return a-b
  }
}

console.log(calculator.add(10,20))


// Anonymous Function 
// Because functions are values , they don't necessarily need a name
const greet= function(){
  console.log("hello")
}
// this is anonymos function expression 
// YOU can also pass one directly 
setTimeout(function(){
  console.log("hello")
},1000)

// The function is created and passed as a value 


// Arrow function 
const add = (a,b)=>{
return a+b
}
const add =(a,b)=>a+b

// Can be passed around 
function execute(fn){
  return fn(10,20)
}
console.log(execute(add))//30  

const x= add() //executing the function and storing its result?
const x= add; // storing  the function
```
JavaScript is a multi-paradigm language that supports functional programming because functions are first-class values and JavaScript provides features such as closures, higher-order functions, map/filter/reduce, and function composition.





## Array Methods
```js
An array is an ordered list of values. Each value has a numbered position called an index, starting at 0.

const fruits = ['apple', 'banana', 'mango'];

fruits[0];        // 'apple'
fruits.length;    // 3
fruits[3];        // undefined (no error)
fruits.at(-1);    // 'mango' (the last item)
Why do we need arrays?

When you have many things of the same kind, such as 100 products. An object is for one thing with named details. An array is for a list of things, kept in order.

Where are they used in real projects?
API results: a list of products, users or orders
A shopping cart, search results, notifications
React: showing a list with items.map(...)
The most common real shape is an array of objects:

const products = [
  { id: 1, name: 'Phone', price: 500 },
  { id: 2, name: 'Laptop', price: 900 }
];
Arrays are objects
typeof [1, 2] is "object". To check for an array, use Array.isArray(value).

Because arrays are objects, everything you learned about references applies to them too:

const a = [1, 2];
const b = a;     // same array
b.push(3);
console.log(a);  // [1, 2, 3]


Arrays get methods like push and map from Array.prototype, through the prototype chain.



"An array is an ordered list of values, accessed by index. In JavaScript it's a special kind of object, so typeof gives object and we use Array.isArray to check. Arrays are stored by reference, and their methods come from Array.prototype
```

### 231. Array Methods


### 232. map, filter, reduce

[↑ Back to top](#table-of-contents)

### 233. map()

[↑ Back to top](#table-of-contents)
 map() is an array method used to transform each element of an array and return a new array of the transformed
values. Internally, JavaScript creates a new array, iterates over the original array once, calls the provided callback
for every element (passing the current value, index, and original array), stores the callback's return value in the new
array, and finally returns that new array. The original array is never modified.
```javascript

let arr = [2, 30, 4, 50];
const result=arr.map((val,index,arr)=>{
    return val*2
})
console.log(result)
```

### 234. map() — Transform Every Element

[↑ Back to top](#table-of-contents)
Definition

map():

visits every element
calls your callback
stores each returned value
returns a new array
result has the same length as the original array

```js
Array.prototype.myMap = function(callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this));
    }

    return result;
};

// usage
const numbers = [1, 2, 3];

const result = numbers.map(x => x * 2);
```




### 235. What is the difference between map(), filter(), and reduce()?

[↑ Back to top](#table-of-contents)

map() is used when I want to transform every element of an array. It returns a new array with the same number of elements.

filter() is used when I want to select elements based on a condition. It returns a new array containing only the elements for which the callback returns a truthy value.

reduce() is used when I want to accumulate or combine array elements into a single result. The result can be a number, string, object, array, or another data structure.

All three methods accept callback functions, so they are examples of higher-order functions. They don't mutate the original array by themselves.


```js
// reduce () can build objects 

const users=[
  {id:1,name:"A"},
  {id:2,name:"B"},
  {id:3,,name:"C"}
]

//Convert it into 
{
  1:"A",
  2:"B",
  3:"C"
}


// SOLUTION :
const result = users.reduce((acc,user)=>{
acc[user.id]= user.name
return acc;
},{})
console.log(result)
```

```js
All three loop over an array without changing it. The difference is what they give back:

map transforms every item and returns a new array of the same length
filter keeps the items that pass a test and returns a new array of the same length or shorter
reduce combines all items into one result of any type

const nums = [1, 2, 3, 4];

nums.map(n => n * 2);               // [2, 4, 6, 8]
nums.filter(n => n % 2 === 0);      // [2, 4]
nums.reduce((sum, n) => sum + n, 0); // 10


const nums = [10, 1, 5, 100, 25];

const a = [...nums].sort();
const b = [...nums].sort((x, y) => x - y);

console.log(a);      // line 1
console.log(b);      // line 2
console.log(nums);   // line 3

[1, 10, 100, 25, 5]
[1, 5, 10, 25, 100]
[10, 1, 5, 100, 25]


Line 1: why the order looks wrong

Without a compare function, sort turns every item into a string and compares them character by character, like words in a dictionary:

"1"   "10"   "100"   "25"   "5"
 ↑      ↑      ↑       ↑      ↑
 1      1      1       2      5    ← first characters compared

Everything starting with 1 comes first. "25" comes before "5" because 2 < 5. The size of the number doesn't matter.

Line 3: the original array is unchanged

[...nums] makes a copy first, so each sort changes only its copy. nums keeps its original order: [10, 1, 5, 100, 25]. Without the spread, sort would have changed nums itself.


It can also build an object, for example to count items:

["a", "b", "a"].reduce((acc, x) => {
  acc[x] = (acc[x] ?? 0) + 1;
  return acc;
}, {});   // { a: 2, b: 1 }
Using them together
const cart = [
  { name: "Pen", price: 10, inStock: true },
  { name: "Bag", price: 500, inStock: false },
  { name: "Book", price: 100, inStock: true },
];

cart
  .filter(item => item.inStock)          // Pen, Book
  .map(item => item.price)               // [10, 100]
  .reduce((sum, p) => sum + p, 0);       // 110
Common traps
Forgetting return inside { }: nums.map(n => { n * 2 }) gives [undefined, undefined, undefined, undefined].
No starting value in reduce: the first item becomes the accumulator, and an empty array throws a TypeError. Always pass one.
Nested objects are shared: map and filter return a new array, but the objects inside are the same references. Changing item.price in the callback changes the original, so return { ...item, price: 20 } instead.
Using map only to loop: if you don't need the new array, use forEach or for...of.



"map transforms each element and returns a new array of the same length. filter returns a new array with only the elements that pass a condition. reduce combines the elements into a single value using an accumulator. None of them mutates the original array."






sort() array ko usi jagah (in place) sort karta hai, yaani original array badal jaata hai, aur wahi array return hota hai. Order kaise decide hoga, yeh comparator par depend karta hai.

1. Comparator ke bina
Default mein sort() har item ko string maankar compare karta hai, character by character (UTF-16 code ke hisaab se).

["banana", "apple", "cherry"].sort(); // ["apple", "banana", "cherry"] ✅
[10, 2, 1, 25].sort();                // [1, 10, 2, 25] ❌
10, 2 se pehle kyun aaya?

"10" vs "2"
 ↓       ↓
"1"  <  "2"   → pehla character hi chhota hai, isliye "10" pehle
Capital letters bhi small letters se pehle aate hain:

["b", "A", "a", "B"].sort(); // ["A", "B", "a", "b"]

2. Comparator ke saath

Aap ek function dete ho jo do items, a aur b, leta hai aur ek number return karta hai:


[10, 2, 1, 25].sort((a, b) => a - b); // [1, 2, 10, 25]  ascending
[10, 2, 1, 25].sort((a, b) => b - a); // [25, 10, 2, 1]  descending
a - b kaise kaam karta hai?

// a = 10, b = 2  →  10 - 2 = 8   → positive → 2 pehle
// a = 1,  b = 25 →  1 - 25 = -24 → negative → 1 pehle
Kaunsa pair kab compare hoga, yeh engine decide karta hai. Aap sirf batate ho ki do items mein se pehle kaun aayega.


3. Objects aur strings
const users = [
  { name: "Ravi", age: 30 },
  { name: "Amit", age: 22 },
];

users.sort((a, b) => a.age - b.age);              // age se: Amit, Ravi
users.sort((a, b) => a.name.localeCompare(b.name)); // name se: Amit, Ravi

Strings par a - b mat lagao, kyunki "Ravi" - "Amit" ka result NaN hota hai. Unke liye localeCompare use karo.

Common traps
Original array badal jaata hai. React state mein copy ko sort karo:
const sorted = [...arr].sort((a, b) => a - b);
const sorted2 = arr.toSorted((a, b) => a - b); // ES2023, naya array deta hai
Boolean return karna galat hai. (a, b) => a > b sirf true/false (1/0) deta hai, negative kabhi nahi, isliye sorting bharosemand nahi rehti.
undefined hamesha end mein jaata hai, aur comparator uske liye call hi nahi hota.

By default, sort() converts elements to strings and compares them by UTF-16 code units, so 10 comes before 2. For numbers, I pass a comparator like (a, b) => a - b: negative puts a first, positive puts b first, and zero keeps their order. It mutates the original array, so I use a copy or toSorted() when I need immutability."



[...products] creates a new array, but there's a catch. Predict the output:

const products = [
  { name: 'Phone', price: 500 },
  { name: 'Case', price: 20 }
];

const copy = [...products];

copy.push({ name: 'Laptop', price: 900 });
copy[0].price = 999;

console.log(products.length);     // line 1
console.log(products[0].price);   // line 2
console.log(copy === products);   // line 3
console.log(copy[0] === products[0]);   // line 4

Hint: the spread creates a new outer array. What about the objects inside it: are they copied, or does the new array hold the same references?


Line 1: push on the copy doesn’t change the original
You said that copy === products is false, which means they’re two different arrays. So adding an item to copy can’t change products.length.

What a shallow copy shares and doesn’t share
products → [ ref#1, ref#2 ]                 2 items
copy     → [ ref#1, ref#2, ref#3 ]          3 items, a new outer array

products → [ ref#1, ref#2 ]                 2 items
copy     → [ ref#1, ref#2, ref#3 ]          3 items, a new outer array

ref#1 → { name: 'Phone', price: 999 }   ← shared by both arrays
ref#2 → { name: 'Case',  price: 20 }    ← shared by both arrays
ref#3 → { name: 'Laptop', price: 900 }  ← only in copy


Rule: a shallow copy creates one new level, the outer array. Everything inside it is still shared.

Interview answer

"The spread operator makes a shallow copy. The outer array is new, so pushing to the copy doesn't affect the original. But the objects inside are the same references, so changing a property through the copy changes the original too


What the spread operator copies

You said the spread "creates a top-level copy, but nested objects are stored by reference". That's exactly right. The question is what the top level is.

For an array, the top level is the list itself: which items are in it, and how many there are. The spread creates a new list. That new list contains the same object references.


// ─────────────────────────────────────────────────────────────
// LINE 1: create the original array
// ─────────────────────────────────────────────────────────────
const products = [
  { name: 'Phone', price: 500 },   // creates Obj1
  { name: 'Case', price: 20 }      // creates Obj2
];
// Memory:
//   Obj1 = { name: 'Phone', price: 500 }
//   Obj2 = { name: 'Case',  price: 20 }
//   List A = [ Obj1, Obj2 ]          ← products points here
//
//   products → List A (length 2)


// ─────────────────────────────────────────────────────────────
// LINE 2: shallow copy with the spread operator
// ─────────────────────────────────────────────────────────────
const copy = [...products];
// The spread goes through List A and puts each item into a NEW list.
// The items are object REFERENCES, so the references are copied, not the objects.
//
// Memory:
//   List A = [ Obj1, Obj2 ]          ← products
//   List B = [ Obj1, Obj2 ]          ← copy (a NEW list, the SAME objects)
//
//   Lists in memory: 2    Objects in memory: 2 (not 4!)


// ─────────────────────────────────────────────────────────────
// LINE 3: push a new object into copy
// ─────────────────────────────────────────────────────────────
copy.push({ name: 'Laptop', price: 900 });   // creates Obj3
// push changes the LIST that copy points to, which is List B.
// List A is a different list, so it is NOT touched.
//
// Memory:
//   Obj3 = { name: 'Laptop', price: 900 }
//   List A = [ Obj1, Obj2 ]          ← products: still length 2
//   List B = [ Obj1, Obj2, Obj3 ]    ← copy: now length 3


// ─────────────────────────────────────────────────────────────
// LINE 4: change a property of the first object
// ─────────────────────────────────────────────────────────────
copy[0].price = 999;
// Step 1: copy[0]      → List B, index 0 → Obj1
// Step 2: .price = 999 → changes Obj1 itself
// This changes an OBJECT, not a list.
// List A's index 0 is ALSO Obj1, so products sees the change too.
//
// Memory:
//   Obj1 = { name: 'Phone', price: 999 }   ← changed, shared by both lists
//   Obj2 = { name: 'Case',  price: 20 }
//   Obj3 = { name: 'Laptop', price: 900 }
//   List A = [ Obj1, Obj2 ]
//   List B = [ Obj1, Obj2, Obj3 ]


// ─────────────────────────────────────────────────────────────
// OUTPUT
// ─────────────────────────────────────────────────────────────

console.log(products.length);
// products → List A → [ Obj1, Obj2 ] → 2 items
// Output: 2

console.log(products[0].price);
// products → List A → index 0 → Obj1 → price
// Obj1.price was changed to 999 on line 4
// Output: 999

console.log(copy === products);
// copy → List B, products → List A
// Is List B the same list as List A? No, they're two different lists.
// Output: false

console.log(copy[0] === products[0]);
// copy[0]     → List B, index 0 → Obj1
// products[0] → List A, index 0 → Obj1
// Is Obj1 the same object as Obj1? Yes.
// Output: true


Change only the marked line so that products[0].price stays 500:

const products = [
  { name: 'Phone', price: 500 },
  { name: 'Case', price: 20 }
];

const copy = [...products];   // ← change this line
copy[0].price = 999;

console.log(products[0].price);   // should print 500

Give two answers: one using structuredClone, and one using map with the spread operator.

Hint for map: return a new object for each item. Remember to wrap it in ( ), as you learned with arrow functions.


const copy = products.map((item) => item);

// copy     → List B: [ Obj1, Obj2 ]   new list
// products → List A: [ Obj1, Obj2 ]   SAME objects

copy[0].price = 999;
console.log(products[0].price);   // 999 ❌
map gives you whatever the callback returns. Return the same object, and the new list holds the same object.

The fix: return a new object
Copy each object with the spread operator:

const copy = products.map((item) => ({ ...item }));

{ ...item } creates a new object with the same properties.
The ( ) around it are needed. Without them, { } is read as a function body, so the arrow function returns undefined. (You learned this with implicit returns.)

Now copy[0].price = 999 changes NewObj1 only, and products[0].price stays 500 ✅.

The second answer: structuredClone
const copy = structuredClone(products);

This copies every level, however deeply nested. For a two-level array like this one, both answers work.


const users = [
  { name: "Ravi", age: 30 },
  { name: "Amit", age: 22 },
];

const updated = users.map(user => ({ ...user, age: user.age + 1 }));
map creates a new array, and { ...user } creates a new object for each item. You need both if you want to change items without touching the originals.


Why map alone is not enough
map gives you a new array, but if you return the same object, both arrays point to it:

const wrong = users.map(user => {
  user.age = user.age + 1;   // changes the original object
  return user;               // returns the same reference
});

wrong === users;        // false (new array)
wrong[0] === users[0];  // true  (same object)


How { ...user, age: user.age + 1 } works
{ } creates a new empty object.
...user copies in all its properties: name: "Ravi", age: 30.
age: user.age + 1 overwrites age with 31.
Order matters, because the last value wins:

{ ...user, age: 31 }  // age is 31 ✅
{ age: 31, ...user }  // age is 30 ❌ the old value overwrites it


Updating only one item (common in React)
setUsers(prev =>
  prev.map(user =>
    user.id === 2 ? { ...user, age: 23 } : user
  )
);

Only the matching item gets a new object. The others keep their old references, which is fine because they didn't change. It also lets components wrapped in React.memo skip re-rendering for those items.

Common traps
Missing parentheses: user => { ...user } is a SyntaxError, because { is read as a function body. Write user => ({ ...user }).
Spread is shallow: nested objects are still shared, so copy each level you change:
{ ...user, address: { ...user.address, city: "Pune" } }
Primitives don't need it: for numbers or strings, nums.map(n => n * 2) is enough.



function removeDuplicates(arr) {
  return arr.filter((item, i) => arr.indexOf(item) === i);
}


indexOf returns the first position of a value. For each item, I check whether its own index equals that first position. If it does, it's the first occurrence, so I keep it. Otherwise it's a repeat, so filter drops it."

Performance follow-up: interviewers often ask about this. indexOf searches the array on every step, so this solution is O(n²). That's slow for large arrays, which is why the Set solution is preferred.

indexOf() searches an array or string from left to right and returns the index of the first match. If nothing matches, it returns -1.

array.indexOf(searchItem, startIndex) // startIndex is optional, default 0

const fruits = ["apple", "banana", "mango", "banana"];
fruits.indexOf("banana"); // 


It stops at the first match, so the second "banana" at index 3 is never checked.

Example 2: Not found
fruits.indexOf("grape"); // -1
It checks every item, finds no match and returns -1.

Example 3: With a start index
fruits.indexOf("banana", 2); // 3
The search starts at index 2, so it skips the first "banana". The returned index still counts from the start of the array.

Example 4: It uses ===
[1, 2, 3].indexOf("2"); // -1, because 2 === "2" is false


Example 5: Objects
const user = { id: 1 };
const list = [user];

list.indexOf({ id: 1 }); // -1, a different object in memory
list.indexOf(user);      // 0, the same reference


To search by a property, use findIndex:

list.findIndex(u => u.id === 1); // 0
Example 6: Strings
"hello".indexOf("l");   // 2
"hello".indexOf("llo"); // 2, where the match starts
"hello".indexOf("H");   // -1, case-sensitive
Example 7: Removing duplicates 
const nums = [1, 2, 1, 3];
nums.filter((n, i) => nums.indexOf(n) === i); // [1, 2, 3]
Common traps
Index 0 is falsy:
if (fruits.indexOf("apple")) { }        // ❌ doesn't run, index is 0
if (fruits.indexOf("apple") !== -1) { } // ✅
if (fruits.includes("apple")) { }       // ✅ cleaner for yes/no
It can't find NaN: [NaN].indexOf(NaN) is -1, because NaN === NaN is false. [NaN].includes(NaN) is true.
Interview one-liner

"indexOf searches from left to right using strict equality and returns the first matching index, or -1 if there is none. Objects match by reference, so I use findIndex to search by a property and includes when I only need true or false."




Fix 1: Why does it return -1?
The index belongs to the array, and the array is ordered. indexOf only asks whether each item is === to the one you passed. For objects, === compares references, not contents.

const user = { id: 1 };
const list = [user];

list.indexOf({ id: 1 }); // -1


Every { } literal creates a new object in memory, so the contents match but the references don’t:

user    ──┐
          ├──► { id: 1 }   (object A)
list[0] ──┘

{ id: 1 } ───► { id: 1 }   (object B, new)

A === B  →  false  →  -1



Fix 2: Why does it return 0?
list.indexOf(user); // 0
user is a variable holding the reference to object A, and list[0] holds the same reference. So list[0] === user is true, and the match is at index 0.

The 0 is only its position. If the object were second in the array, you would get 1:

[{ id: 5 }, user].indexOf(user); // 1
A computed key is something different. It uses [ ] to create a property name:

const key = "name";
const obj = { [key]: "Ravi" }; // { name: "Ravi" }




const user = { id: 1 };
const list = [user];

list.indexOf({ id: 1 }); 


No, there is no dynamic key here. [user] is an array literal: it creates an array with one item, the value stored in user. The brackets look the same as in a computed key, but they are in a different place.

Step by step

Step 1: const user = { id: 1 };
An object is created in memory (call it object A). user stores a reference to it, not the object itself.

user ──► { id: 1 }   (object A)

Step 2: const list = [user];

[ ] creates a new array.
JavaScript reads the variable user and gets the reference to object A.
That reference is copied into index 0.
user ─────────────────┐
                      ├──► { id: 1 }   (object A)
list ──► [ 0: ref ] ──┘

The object is not copied, so there is still only one object. The name "user" isn't stored in the array either, only the reference:

console.log(list);             // [ { id: 1 } ]
console.log(list[0] === user); // true

user.id = 50;
console.log(list[0].id);       // 50, same object

(Ignore that id change for the next step.)

Step 3: list.indexOf({ id: 1 });

The { id: 1 } in the parentheses creates a brand-new object (object B).
indexOf checks index 0: list[0] === object B.
These are different references, so the result is false.
No items are left, so it returns -1


What do the brackets mean?

Their position decides it:

Code	Where [ ] is	Meaning
[user]	On its own, as a value	Creates an array
{ [key]: 1 }	Inside { }, before a :	Computed key
list[0]	Right after a variable	Accesses an item or property
const [x] = list	Left of = in a declaration	Destructuring


const key = "name";

const arr = [key];             // ["name"]           array, key's value is an item
const obj = { [key]: "Ravi" }; // { name: "Ravi" }   object, key's value is a property name

[user] is an array literal containing the reference held by user, so list[0] and user point to the same object. indexOf({ id: 1 }) returns -1 because that literal creates a new object with a different reference."




slice

slice copies a part of an array into a new array. It doesn't change the original.

start: the index to begin at (included)
end: the index to stop before (not included)

arr.slice(start, end)
slice() array ya string ka ek hissa copy karke naya array/string deta hai. Original nahi badalta.


const arr = ["a", "b", "c", "d", "e"];
arr.slice(1, 4); // ["b", "c", "d"]


index:   0    1    2    3    4
        "a"  "b"  "c"  "d"  "e"
              ↑              ↑
            start=1        end=4 (yahan ruk jao, "e" nahi aayega)


Trick: positive indexes mein kitne items milenge = end - start, yahan 4 - 1 = 3.


Negative index ka formula: length + index. Yahan -2 yaani 5 - 2 = 3, isliye index 3 se start.

String par bhi chalta hai
"JavaScript".slice(0, 4); // "Java"
"JavaScript".slice(-6);   // "Script"


const nums = [10, 20, 30, 40, 50];
//  index:     0   1   2   3   4

nums.slice(1, 3);   // [20, 30]          index 1 and 2 (stops before 3)
nums.slice(2);      // [30, 40, 50]      no end, so it goes to the end
nums.slice();       // [10, 20, 30, 40, 50]  a full (shallow) copy
nums.slice(-2);     // [40, 50]          negative counts from the end
nums.slice(1, -1);  // [20, 30, 40]      from index 1, stopping before the last item
nums.slice(3, 1);   // []                start is after end, so it's empty

console.log(nums);  // [10, 20, 30, 40, 50]  unchanged



Where it's used in real code
Pagination: items.slice(0, 10) for the first page
The last few items: messages.slice(-5)
A copy before using a mutating method: arr.slice().sort()
Strings have slice too: 'JavaScript'.slice(0, 4) → 'Java'


"slice returns a shallow copy of part of an array, from the start index up to but not including the end index. It doesn't change the original. splice does change the original: its second argument is how many items to remove, and it returns the removed items."

slice(start, end) returns a shallow copy of part of an array, including start but excluding end. It doesn't mutate the original and supports negative indexes. splice mutates the array by removing or inserting items."



splice() array mein items ko delete, insert ya replace karta hai. Yeh original array ko badal deta hai aur delete kiye hue items ka array return karta hai.




arr.splice(start, deleteCount, ...newItems)
start: kis index se kaam shuru karna hai
deleteCount: kitne items delete karne hain
newItems: usi jagah kya daalna hai (optional)
1. Delete
const arr = ["a", "b", "c", "d"];
const removed = arr.splice(1, 2);

removed; // ["b", "c"]
arr;     // ["a", "d"]
Pehle:  a  [b  c]  d     → index 1 se 2 items hatao
Baad:   a  d             → "d" index 3 se index 1 par aa gaya
2. Insert (deleteCount = 0)
const arr = ["a", "d"];
arr.splice(1, 0, "b", "c"); // [] return, kuch delete nahi hua
arr;                        // ["a", "b", "c", "d"]
Naye items index 1 se pehle aate hain, aur "d" aage khisak jaata hai.

3. Replace
const arr = ["a", "b", "c"];
arr.splice(1, 1, "X"); // ["b"]
arr;                   // ["a", "X", "c"]
Delete aur insert ki ginti barabar hona zaroori nahi hai.



Common traps
Return value ko naya array samajhna:
const result = [1, 2, 3].splice(0, 1); // [1], yaani deleted item, bacha hua array nahi
indexOf ka -1 seedha de dena:
const a = [1, 2, 3];
a.splice(a.indexOf(99), 1); // splice(-1, 1) → 3 delete ho gaya! ❌

Pehle index !== -1 check karo.

Loop mein aage jaate hue delete karna: items khisakne se agla item skip ho jaata hai. filter use karo ya peeche se loop chalao.
React state par lagana: mutation hoti hai. Iske badle filter, ya ES2023 ka toSpliced() use karo:
const next = arr.toSpliced(1, 1); // naya array, original safe
Interview one-liner

"splice(start, deleteCount, ...items) removes, inserts or replaces elements in place and returns an array of the removed elements. It mutates the original, so for React state I use filter, slice with spread, or toSpliced.




findIndex() array mein pehle aise item ka index deta hai jo aapki condition pass kare. Koi match na mile to -1 deta hai. Original array nahi badalta.

arr.findIndex((item, index, array) => condition)
Basic example
const nums = [5, 12, 8, 130];
nums.findIndex(n => n > 10); // 1


130 bhi condition pass karta hai, par wahan tak search pahunchti hi nahi.

Objects ke saath (sabse zyada use)
const users = [
  { id: 1, name: "Ravi" },
  { id: 2, name: "Amit" },
];

users.findIndex(u => u.id === 2);  // 1
users.findIndex(u => u.id === 99); // -1
users.indexOf({ id: 2, name: "Amit" }); // -1, naya object, alag reference

findIndex yahan kaam karta hai kyunki hum object ka reference nahi, uski property compare kar rahe hain.



Practical use: item update karna
const i = users.findIndex(u => u.id === 2);

if (i !== -1) {
  const updated = users.with(i, { ...users[i], name: "Sumit" }); // ES2023, naya array
}


Common traps
-1 check na karna: users.splice(-1, 1) aakhri item delete kar dega.
if (i) likhna: index 0 falsy hai aur -1 truthy, yaani dono cases ulte ho jaate hain. i !== -1 likho.
{ } mein return bhoolna: findIndex(u => { u.id === 2 }) hamesha -1 dega.
Value seedha dena: nums.findIndex(12) TypeError deta hai, kyunki function chahiye.
Interview one-liner

"findIndex returns the index of the first element that satisfies a callback, or -1 if none does. I use indexOf for a known primitive value, findIndex for a condition or object property, and find when I need the element itself.



find() aapko item khud deta hai, aur includes() sirf batata hai ki value hai ya nahi (true/false). Dono original array nahi badalte.

1. find()
Isme function dete ho. Jo pehla item condition pass kare, wahi milta hai. Na mile to undefined.

const users = [
  { id: 1, name: "Ravi" },
  { id: 2, name: "Amit" },
];

users.find(u => u.id === 2);  // { id: 2, name: "Amit" }
users.find(u => u.id === 99); // undefined
Dry run (id === 2):

// index 0: 1 === 2 → false, aage badho
// index 1: 2 === 2 → true, yeh object return karo aur ruk jao
2. includes()
Isme value dete ho, function nahi.

const fruits = ["apple", "mango"];

fruits.includes("mango");    // true
fruits.includes("grape");    // false
fruits.includes("apple", 1); // false, search index 1 se shuru hui
String par bhi chalta hai:

"JavaScript".includes("Script"); // true
"JavaScript".includes("script"); // false, case-sensitive


Common traps
find copy nahi deta, same reference deta hai:
const u = users.find(u => u.id === 1);
u.name = "Sumit";
users[0].name; // "Sumit", original bhi badla
undefined par property padhna:
users.find(u => u.id === 99).name;  // ❌ TypeError
users.find(u => u.id === 99)?.name; // ✅ undefined
includes mein naya object dena:
users.includes({ id: 2, name: "Amit" }); // false, alag reference
users.some(u => u.id === 2);             // true ✅

Condition ke saath true/false chahiye to some use karo.

find mein falsy item: [0, 5].find(n => n < 3) 0 deta hai. Item mila hai, par if (result) fail ho jaayega.

Bonus: [NaN].includes(NaN) true hai, jabki [NaN].indexOf(NaN) -1 hai.

Interview one-liner

"find takes a callback and returns the first matching element, or undefined. includes takes a value and returns a boolean. Objects in includes match by reference, so to check by a property I use some.



Main ise lastIndexOf() maan raha hoon. Yeh array ya string mein value ka aakhri match dhoondta hai aur uska index deta hai. Na mile to -1.

arr.lastIndexOf(value, fromIndex) // fromIndex optional hai
Basic example
const arr = ["a", "b", "c", "b", "d"];

arr.indexOf("b");     // 1, left se pehla match
arr.lastIndexOf("b"); // 3, right se pehla match
arr.lastIndexOf("z"); // -1

Dry run (lastIndexOf("b")):

// index 4: "d" === "b" → false, peeche jao
// index 3: "b" === "b" → true, 3 return karo aur ruk jao

Search right se left hoti hai, par index hamesha shuru se hi gina jaata hai. Isliye answer 3 hai.

fromIndex ke saath
arr.lastIndexOf("b", 2); // 1

Search index 2 se shuru hokar peeche jaati hai (2 → 1 → 0), isliye index 3 wala "b" check hi nahi hota.

String par use
const file = "photo.final.png";
const dot = file.lastIndexOf("."); // 11

file.slice(dot + 1); // "png"

indexOf(".") yahan 5 deta, aur extension galat nikalta ("final.png").


Common traps
=== use hota hai: [1, 2].lastIndexOf("2") -1 hai. Objects sirf same reference par match hote hain, aur NaN kabhi nahi milta.
Function dena: lastIndexOf(n => n > 10) -1 dega, kyunki woh function ko hi value samajhkar dhoondta hai. Condition ke liye findLastIndex use karo.
Interview one-liner

"lastIndexOf searches from right to left using strict equality and returns the index of the last occurrence, or -1. The index is still counted from the start. For a condition, I use findLastIndex."

Trick: agar arr.indexOf(x) === arr.lastIndexOf(x) aur result -1 nahi hai, to x array mein sirf ek baar hai.


some() aur every() dono array par condition check karke true/false dete hain:

some: kya kam se kam ek item condition pass karta hai? (OR || jaisa)
every: kya saare items condition pass karte hain? (AND && jaisa)
const nums = [2, 5, 8];

nums.some(n => n > 6);  // true,  8 pass hua
nums.every(n => n > 6); // false, 2 fail hua
nums.every(n => n > 0); // true,  sab pass
Dono jaldi ruk jaate hain (short-circuit)
// nums.some(n => n > 4)
// 2 > 4 → false, aage badho
// 5 > 4 → true  → STOP, return true (8 check nahi hua)

// nums.every(n => n > 4)
// 2 > 4 → false → STOP, return false (5 aur 8 check nahi hue)


Empty array par every true kyun?
every ek fail hone wala item dhoondta hai. Empty array mein koi item hi nahi, to koi fail bhi nahi hua, isliye true. Ise vacuous truth kehte hain.

[].some(n => n > 0);  // false
[].every(n => n > 0); // true
Real use
const cart = [
  { name: "Pen", inStock: true },
  { name: "Bag", inStock: false },
];

cart.some(i => !i.inStock); // true,  koi item out of stock hai
cart.every(i => i.inStock); // false, sab available nahi hain
Dono ek doosre ke ulte bhi likhe ja sakte hain:

arr.every(fn) === !arr.some(x => !fn(x)); // hamesha true


"Sab pass hain" ka matlab hai "koi bhi fail nahi hai".

Common traps
{ } mein return bhoolna: callback undefined deta hai, to some hamesha false dega, aur every bhi false (non-empty array par).
Validation mein empty array: items.every(isValid) khaali list par bhi true hai. Zaroorat ho to items.length > 0 && lagao.
filter(...).length > 0 likhna: kaam karta hai, par poora array ghoomta hai. some pehle match par ruk jaata hai.
Interview one-liner

"some returns true if at least one element passes the test, and every returns true only if all do. Both short-circuit. On an empty array, some returns false and every returns true


flat(): nested array ko khol kar kam level wala naya array deta hai.
flatMap(): pehle map karta hai, phir result ko 1 level flat karta hai.
Dono original array nahi badalte.

1. flat(depth)
depth batata hai kitne level kholne hain. Default 1 hai.

const arr = [1, [2, [3, [4]]]];

arr.flat();         // [1, 2, [3, [4]]]
arr.flat(2);        // [1, 2, 3, [4]]
arr.flat(Infinity); // [1, 2, 3, 4], saare level
Har level par bracket ki ek parat hat-ti hai.

2. flatMap(fn)
const lines = ["hello world", "good morning"];

lines.map(s => s.split(" "));
// [["hello", "world"], ["good", "morning"]]   nested

lines.flatMap(s => s.split(" "));
// ["hello", "world", "good", "morning"]       flat
Dry run:

// "hello world"  → ["hello", "world"]  → dono items result mein
// "good morning" → ["good", "morning"] → dono items result mein
Yaani arr.flatMap(fn) ka result arr.map(fn).flat() jaisa hi hai.

Real use
Nested data nikaalna:

const users = [
  { name: "Ravi", skills: ["JS", "React"] },
  { name: "Amit", skills: ["Node"] },
];
users.flatMap(u => u.skills); // ["JS", "React", "Node"]
Filter aur map ek saath: [] return karo to item hat jaata hai.

[1, 2, 3, 4].flatMap(n => (n % 2 === 0 ? [n * 10] : [])); // [20, 40]


Common traps
flatMap sirf 1 level kholta hai: [1, 2].flatMap(n => [[n]]) [[1], [2]] deta hai.
flat() sab kuch nahi kholta: poora kholne ke liye flat(Infinity) likho.
String nahi khulti: ["ab", ["cd"]].flat() ["ab", "cd"] hai, letters alag nahi hote.
Khaali slots hat jaate hain: [1, , 3].flat() [1, 3] hai. null aur undefined rehte hain.



"flat returns a new array with nested arrays flattened to a given depth, which is 1 by default. flatMap maps each element and flattens the result by one level, so it's useful when a callback returns an array."




"map returns a new array of transformed values, while forEach returns undefined and is meant for side effects. I use map when I need the result, and forEach when I only need to do something with each item. Neither supports break.

Kab kaunsa?
// Sirf kaam karna hai → forEach
users.forEach(u => console.log(u.name));

// Naya data chahiye → map
const names = users.map(u => u.name);
React mein map hi kyun? JSX ko elements ka array chahiye. forEach undefined deta hai, to screen par kuch nahi dikhega.

{users.map(u => <li key={u.id}>{u.name}</li>)}     // ✅
{users.forEach(u => <li key={u.id}>{u.name}</li>)} // ❌ kuch render nahi hoga

Common traps
forEach mein return loop nahi rokta, sirf us item ka callback khatam karta hai (continue jaisa):
[1, 2, 3].forEach(n => {
  if (n === 2) return;
  console.log(n); // 1, 3
});

Beech mein rokna ho to for...of ke saath break use karo.

forEach await ka intezaar nahi karta:
ids.forEach(async id => { await save(id); });
console.log("done"); // saves poore hone se pehle print

for (const id of ids) await save(id);           // ✅ ek ke baad ek
await Promise.all(ids.map(id => save(id)));     // ✅ ek saath
"map original ko kabhi nahi badalta" adhoora sach hai: map khud nahi badalta, par callback mein user.age = 5 likhoge to original object badlega. forEach par bhi yahi baat lagu hai.

Speed: fark aam taur par itna chhota hota hai ki uske basis par choose mat karo. Dekho ki naya array chahiye ya nahi.








1. arr.entries()
const fruits = ["apple", "mango"];

for (const [i, fruit] of fruits.entries()) {
  console.log(i, fruit);
}
// 0 "apple"
// 1 "mango"

[i, fruit] array destructuring hai, jo har pair ko do variables mein kholta hai. Fayda yeh hai ki index bhi milta hai, aur forEach ke ulat break aur await bhi chalte hain.

Iterator ka matlab: values ek-ek karke, maangne par milti hain.

const it = fruits.entries();

it.next(); // { value: [0, "apple"], done: false }
it.next(); // { value: [1, "mango"], done: false }
it.next(); // { value: undefined, done: true }

Poora array chahiye to spread karo:

[...fruits.entries()]; // [[0, "apple"], [1, "mango"]]
2. Object.entries(obj)
const user = { name: "Ravi", age: 30 };

Object.keys(user);    // ["name", "age"]
Object.values(user);  // ["Ravi", 30]
Object.entries(user); // [["name", "Ravi"], ["age", 30]]

Object.fromEntries iska ulta hai, pairs se object banata hai. Dono milakar object ko transform kar sakte ho:

const prices = { pen: 10, bag: 500 };

const doubled = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 2])
);
// { pen: 20, bag: 1000 }
Common traps
Object par seedha for...of: for (const x of user) TypeError deta hai, kyunki plain object iterable nahi hai. Object.entries(user) use karo.
user.entries() likhna: plain object par yeh method nahi hota, isliye TypeError. Object.entries(user) sahi hai.
Iterator ek hi baar chalta hai: ek baar poora ghoomne ke baad [...it] [] dega.
Object ki keys string hoti hain: Object.entries({ 1: "a" }) [["1", "a"]] deta hai, jabki arr.entries() mein index number hota hai.
Inherited properties nahi aati: Object.entries sirf object ki apni enumerable string keys deta hai.
Interview one-liner

"array.entries() returns an iterator of [index, value] pairs, which is handy in for...of when I need the index. Object.entries(obj) returns an actual array of an object's own enumerable [key, value] pairs, and Object.fromEntries reverses it."




1. split(separator, limit)
"I love JS".split(" ");   // ["I", "love", "JS"]
"hello".split("");        // ["h", "e", "l", "l", "o"]
"a,b,c".split(",", 2);    // ["a", "b"], sirf pehle 2
2. join(separator)
const w = ["I", "love", "JS"];

w.join(" "); // "I love JS"
w.join("");  // "IloveJS"
w.join();    // "I,love,JS"

Separator sirf items ke beech mein lagta hai, shuru ya end mein nahi.

Use cases

1. String reverse karna (interview favourite)

"hello".split("").reverse().join(""); // "olleh"
// "hello" → ["h","e","l","l","o"] → ["o","l","l","e","h"] → "olleh"

2. Palindrome check

const isPalindrome = s => s === s.split("").reverse().join("");
isPalindrome("madam"); // true

3. URL slug banana

"Learn JavaScript Fast".toLowerCase().split(" ").join("-");
// "learn-javascript-fast"

4. Har word ka pehla letter capital

"hello world"
  .split(" ")
  .map(w => w.charAt(0).toUpperCase() + w.slice(1))
  .join(" "); // "Hello World"

5. User ka comma-separated input saaf karna

"js, react , node".split(",").map(s => s.trim()); // ["js", "react", "node"]

6. React mein class names jodna

["btn", isActive && "active"].filter(Boolean).join(" "); // "btn active" ya "btn"
Common traps
Extra space se empty string aati hai: "a  b".split(" ") ["a", "", "b"] deta hai. split(/\s+/) use karo.
Empty string: "".split(",") [""] hai (length 1), [] nahi. Par "".split("") [] hai.
null aur undefined join mein khaali ban jaate hain: [1, null, 2].join("-") "1--2" hai.
Emoji toot jaate hain: "😀".split("") do tukde deta hai. [..."😀"] use karo.
Numbers string ban jaate hain: "1,2".split(",") ["1", "2"] hai. Numbers ke liye .map(Number) lagao.
Interview one-liner

"split breaks a string into an array using a separator, and join combines array elements into a string. Neither mutates the original. A common pattern is split, transform the array, then join, for example to reverse a string."


Array.from()

Array.from() creates a new array from something that is like an array but isn't one.


Array.from(source, mapFn)
source: what to convert
mapFn (optional): changes each item while it’s being added, like map

// 1. String → array of characters
Array.from('hello');            // ['h', 'e', 'l', 'l', 'o']

// 2. Set → array (removes duplicates)
const unique = Array.from(new Set([1, 2, 2, 3]));   // [1, 2, 3]

// 3. Map → array of [key, value] pairs
Array.from(new Map([['a', 1], ['b', 2]]));   // [['a', 1], ['b', 2]]

// 4. Array-like object → array
Array.from({ length: 3, 0: 'x', 1: 'y', 2: 'z' });   // ['x', 'y', 'z']

// 5. Only a length → empty slots become undefined
Array.from({ length: 3 });      // [undefined, undefined, undefined]


The second argument: mapFn
Array.from([1, 2, 3], (n) => n * 10);          // [10, 20, 30]
Array.from({ length: 5 }, (_, i) => i + 1);    // [1, 2, 3, 4, 5]

The callback gets (value, index), the same as map. With { length: 5 }, every value is undefined, so we skip it with _ and only use the index.

Dry run: Array.from({ length: 3 }, (_, i) => i * 2)


Where it's used in real code

1. DOM elements

const buttons = document.querySelectorAll('button');   // a NodeList, not an array
Array.from(buttons).filter((btn) => !btn.disabled);    // now array methods work

2. Making a range of numbers

const pages = Array.from({ length: 10 }, (_, i) => i + 1);   // [1, 2, ..., 10]

3. Building a grid

const grid = Array.from({ length: 3 }, () => Array(3).fill(0));
// [[0, 0, 0], [0, 0, 0], [0, 0, 0]], three separate rows

4. arguments in a normal function

function sum() {
  return Array.from(arguments).reduce((a, n) => a + n, 0);
}
sum(1, 2, 3);   // 6
Array.from vs the spread operator


[...{ length: 3 }];          // ❌ TypeError
Array.from({ length: 3 });   // ✅ [undefined, undefined, undefined]
Two common traps
1. It’s a shallow copy.

const original = [{ n: 1 }];
const copy = Array.from(original);
copy[0].n = 99;
console.log(original[0].n);   // 99: the object is shared
You learned this with the spread operator, and it’s the same here.


2. The fill trap with nested arrays.

const bad = Array(3).fill([]);               // ONE array, used 3 times
bad[0].push('x');
console.log(bad);   // [['x'], ['x'], ['x']] ❌

const good = Array.from({ length: 3 }, () => []);   // a NEW array every time
good[0].push('x');
console.log(good);  // [['x'], [], []] ✅

fill puts the same reference in every slot. mapFn runs once per slot, so each call to () => [] creates a new array. It's the same rule as before: count how many times the code that creates the value runs.

Interview answer

"Array.from creates a new array from any iterable or array-like object, such as a string, a Set, a NodeList or { length: n }. Its optional second argument maps each item as it's added, so it's handy for making ranges like Array.from({ length: 5 }, (_, i) => i). Unlike the spread operator, it also works with array-like objects that aren't iterable. It makes a shallow copy.









Array.isArray([1, 2]); // ✅ static
[1, 2].map(n => n);    // ✅ instance method, Array.prototype se aata hai
[1, 2].isArray();      // ❌ TypeError
1. Array.isArray(x): kya yeh array hai?
Array.isArray([]);            // true
Array.isArray("hi");          // false
Array.isArray({ length: 2 }); // false
Zaroorat kyun? typeof [] "object" deta hai, to typeof se array aur object mein fark pata nahi chalta.

2. Array.from(x, mapFn): kisi cheez se array banao
Do tarah ki cheezein leta hai:

Iterable: jis par for...of chale (string, Set, Map)
Array-like: jisme length aur indexes hon (arguments, { length: 3 })
Array.from("hi");              // ["h", "i"]
Array.from(new Set([1, 1, 2])); // [1, 2], duplicates hat gaye
Array.from([1, 2], n => n * 2); // [2, 4], saath mein map bhi
Array.from({ length: 3 }, (_, i) => i) ka dry run:

// { length: 3 } → "3 items hain", par index 0, 1, 2 par kuch nahi
// _ = value (undefined), kaam ki nahi, isliye naam _
// i = 0 → 0
// i = 1 → 1
// i = 2 → 2
// Result: [0, 1, 2]
1 se 5 chahiye to: Array.from({ length: 5 }, (_, i) => i + 1).

Spread se fark: [...x] sirf iterable par chalta hai, isliye [...{ length: 3 }] TypeError deta hai.

3. Array.of(...items): arguments se array
Array.of(7);       // [7]
Array.of(1, 2, 3); // [1, 2, 3]

new Array(7);       // 7 khaali slots, length 7
new Array(1, 2, 3); // [1, 2, 3]
new Array ek akele number ko length samajhta hai. Array.of use hamesha item maanta hai. Roz ke code mein [7] hi likhte hain.

Khaali slots ka trap: map unhe skip karta hai.

new Array(3).map((_, i) => i);         // 3 khaali slots hi rahenge ❌
new Array(3).fill(0).map((_, i) => i); // [0, 1, 2] ✅
4. Array.fromAsync(x): async data se array
Yeh Promise return karta hai, isliye await lagta hai. Naya method hai, purane environments mein nahi milega.

async function* getPages() {
  yield "page1";
  yield "page2";
}

await Array.fromAsync(getPages()); // ["page1", "page2"]
Promises ke array par:

const ps = [Promise.resolve(1), Promise.resolve(2)];

Array.from(ps);             // [Promise, Promise], wait nahi karta
await Array.fromAsync(ps);  // [1, 2], ek-ek karke wait
await Promise.all(ps);      // [1, 2], sab ka ek saath wait
Promises pehle se array mein hain to aam taur par Promise.all behtar hai. fromAsync async iterables ke liye hai.

Interview one-liner
“Static methods are called on Array itself. isArray checks for an array, from builds one from iterable or array-like data, of builds one from its arguments, and fromAsync does what from does for async data and returns a promise.”
```

### 236. Can map() / filter() Mutate Objects?

[↑ Back to top](#table-of-contents)
Yes, indirectly. map() and filter() never change the original array themselves, but the objects inside are shared by reference. If your callback changes an object, the original changes too.
```js

Yes, indirectly. map() and filter() never change the original array themselves, but the objects inside are shared by reference. If your callback changes an object, the original changes too.

const users = [{ name: "Ravi", age: 30 }];
const result = users.map(user=>{
  user.age++; // your code mutates the object
  return user;
})
console.log(users)




const result = users.map(u => {
  u.age = 31;   // your code mutates the object
  return u;
});

users[0].age;           // 31, the original changed ❌
result === users;       // false, new array
result[0] === users[0]; // true, same object


users[0]  ──┐
            ├──► { name: "Ravi", age: 31 }
result[0] ──┘


filter() shares objects too

filter doesn't copy the items it keeps, so changing one later also affects the original:

const users = [{ name: "Ravi", age: 30 }, { name: "Amit", age: 15 }];
const adults = users.filter(u => u.age >= 18);

adults[0].name = "Sumit";
users[0].name; // "Sumit" ❌


A typo can also mutate inside the callback:

users.filter(u => u.age = 18); // = instead of ===, sets every age to 18 and keeps everyone

The fix
// One level
users.map(u => ({ ...u, age: 31 }));

// Nested: spread each level you change
users.map(u => ({ ...u, address: { ...u.address, city: "Pune" } }));


Why does it matter in React?

React compares references. If you mutate an object and return the same reference, a React.memo component sees the same prop and may skip the re-render, leaving old data on screen.

Interview one-liner

"map and filter don't mutate the original array, but they make no copies of the objects inside. If the callback mutates an object, the original is affected. To stay immutable, I return a new object with spread, and spread nested levels too."


// The Orignal objects have changed ,
// because array contains references to objects 
// map() creates a new array, but the objects can still be the same references.
// map() never mutates anything
```
### 237. filter()
filter() iterates through every element of an array and calls the callback function with the current value, index, and
original array. If the callback returns a truthy value, the original element is added to a new array. If it returns a falsy
value, the element is skipped. After processing all elements, filter() returns the new filtered array without modifying
the original array.

```javascript
let users=[
    {name:"priti",age:24},
    {name:"vipin",age:14},
    {name:"Preeti",age:50},
]
const result = users.filter((user)=>{
    return user.age>=18
})
console.log(result)
```
### 238. filter() — Select Elements

[↑ Back to top](#table-of-contents)

filter() answers:

"Which elements should I keep?"

The callback must return something truthy/falsy.
Unlike map(), the output can have a different length.

```js
Array.prototype.myFilter = function(callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }

    return result;
};


[1, 2, 3].filter(() => "hello");

// "hello" is truthy, so all elements survive.

const users = [
    { name: "A", age: 17 },
    { name: "B", age: 25 },
    { name: "C", age: 30 },
    { name: "D", age: 15 }
];

// We want names of users who are adults.
const adultNames= users.filter(user=>user.age>=18).map(user=>user.name)

console.log(adultNames)// ["b","c"]
```

### 239. reduce() — Fold Everything Into a Result

[↑ Back to top](#table-of-contents)
combine all these elements into one result?
It can be:

number
string
object
array
Map
Set
etc.

what happen if we don't provied acc initial value ? 
JavaScript uses the first array element as the initial accumulator.
```js
Array.prototype.myReduce = function(callback, initialValue) {

    let accumulator = initialValue;

    for (let i = 0; i < this.length; i++) {
        accumulator = callback(
            accumulator,
            this[i],
            i,
            this
        );
    }

    return accumulator;
};


const numbers = [1, 2, 3, 4];

const sum = numbers.reduce(
    (accumulator, current) => accumulator + current,
    0
);

console.log(sum);
```
### 240. reduce()

[↑ Back to top](#table-of-contents)
Unlike map() or filter(), reduce() returns ONE final value.
It could be:
✅Number 
✅String 
✅Object 
✅Array 
✅Map 
Anything
reduce() iterates over an array and combines all elements into a single accumulated result. It starts with an initial
accumulator value, calls the callback for each element, updates the accumulator with the callback's return value,
and finally returns the accumulated result. Unlike map() or filter(), reduce() produces one final value instead of a
new array.

```javascript
const arr = [1,2,3,5,6,7,8,9,10]
let sum = arr.reduce((accumulator, current) => {
return accumulator + current;
}, 0);
```



### 241. slice()

[↑ Back to top](#table-of-contents)
slice(start, end) creates and returns a new array containing elements from the start index up to, but not including,
the end index. It does not modify the original array. Internally, it copies references or values into a new array. 


### 242. splice()

[↑ Back to top](#table-of-contents)
splice(start, deleteCount, ...items) modifies the original array. It can remove, insert, or replace elements. Internally,
JavaScript removes the specified elements, shifts the remaining elements as needed, inserts any new items, and
returns an array of the removed elements


### 243. find()

[↑ Back to top](#table-of-contents)
find() iterates over an array and calls the callback function for each element. As soon as the callback returns a
truthy value, find() immediately returns that original element and stops iterating. If no element satisfies the
condition, it returns undefined. Unlike filter(), it does not create a new array and only returns the first matching
element.

It checks every element until it finds the first match.
If callback returns true 
✅
Return that element immediately.
Stop the loop.
If callback returns false 
❌
Continue searching.
If no element matches
Return undefined

```javascript
let users=[
    {name:"priti",age:24},
    {name:"vipin",age:14},
    {name:"Preeti",age:50},
]
const result= users.find((user)=>{
    return user.name=="vipin"
})
console.log(result)
```

### 244. lastIndexOf()

[↑ Back to top](#table-of-contents)
lastIndexOf() searches an array or string from the end and returns the index of the last occurrence of the specified value. If the value is not found, it returns -1
```javascript
let sentence = ["JS", "React", "Node", "React", "MongoDB"];
console.log(sentence.lastIndexOf("React"));//3

```



### 245. indexOf()

[↑ Back to top](#table-of-contents)
indexOf() is an Array/String method that searches for a specified value and returns the index of its first occurrence. If the value is not found, it returns -1

indexOf() searches for an exact value.
findIndex() lets you define a condition.

Left → Right
First matching index using a callback

```javascript
let sentence = ["JS", "React", "Node", "React", "MongoDB"];
console.log(sentence.lastIndexOf("React"));//3


let usersList=[
    { id: 1, name: "Priti" },
    { id: 2, name: "Vipin" },
]

const find_user= usersList.indexOf({id:2,name:"vipin"})
console.log(find_user)//-1 Won't work because objects are compared by reference
```


### 246. findIndex()

[↑ Back to top](#table-of-contents)
findIndex() iterates through the array and executes the callback for each element. As soon as the callback returns
true, it immediately returns that element's index and stops iterating. If no element satisfies the condition, it returns -1.
Unlike indexOf(), it searches using a callback condition instead of exact value comparison.

```javascript 

let usersList=[
    { id: 1, name: "Priti" },
    { id: 2, name: "Vipin" },
]

const find_user= usersList.findIndex((user)=>{
    return user.id==2
})
console.log(find_user)//Vipin
```


### 247. some()

[↑ Back to top](#table-of-contents)
 At least one condition satisfies the conditon ,return true otherwise false

```javascript 
const arr = [10,20,30,40];
const result = arr.some((num)=>num>25)//true
console.log(result);
```


### 248. every()

[↑ Back to top](#table-of-contents)

It Check if All Matches return ture Oterwise false

```javascript 
const  users1 = [{ role: "USER" }, { role: "ADMIN" }, { role: "USER" }];
const users1 = [{ verified: true }, { verified: true }, { verified: true }]
const result = users1.every((user)=>user.verified)//true
console.log(result);

```
### 249. What's the difference between find, findIndex, some, and every?

[↑ Back to top](#table-of-contents)

find() returns the first element that satisfies the predicate, or undefined if no element matches.

findIndex() returns the index of the first matching element, or -1 if no element matches.

some() checks whether at least one element satisfies the predicate and returns a boolean.

every() checks whether all elements satisfy the predicate and returns a boolean.

find, findIndex, some, and every can short-circuit, meaning they stop iterating as soon as the final answer is known.

```js
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers
    .filter(x => x % 2 === 0)
    .map(x => x * x)
    .reduce((sum, x) => sum + x, 0);

console.log(result);


const arr = [1, , 3];
console.log(arr.length);

const result = arr.map(x => x * 2);

console.log(result);//[2, empty, 6]

// Output:3

// There is a "hole" at index 1.

// Array iteration methods such as map() generally skip holes rather than treating them as an explicit undefined element.
```

### 250. sort()

[↑ Back to top](#table-of-contents)

```javascript 
const number = [1,2,10,5];
number.sort();
console.log(number)//[1,10,2,5]
// Why ? because Javascript Does not sort numbers by default it Convert everything into String first

// Javascript internally convert Them to String 
// "1"
//"10"
//"2"
//"5"

// using compare function 
// [30,10,20]
number.sort((a,b)=>a-b)//
//30-10=  20  positive  swap them [10,30]
//return 10 30
//now compare  30-20=10 positive  swap them [20 30]
// return [10,20,30]
// If
// Negative
// Keep order


const  fruits = ["banana", "apple", "mango"];
fruits.sort()// apple, banana,mango
// String are already sorted Alphabetically

const users=[
    { name: "Priti", age: 24 },
{ name: "Rahul", age: 18 },
{ name: "Aman", age: 30 },
]

users.sort((a,b)=>a.age-b.age)

```


### 251. includes()

[↑ Back to top](#table-of-contents)
includes() checks whether an array or string contains a specified value. It iterates through the elements and returns
true as soon as it finds a match; otherwise it returns false. Unlike indexOf(), it returns a boolean instead of an index. 

```javascript
const  fruits = ["apple", "banana", "orange"];
console.log(fruits.includes("banana"))//true

const users = [{ id: 1 }, { id: 2 }];
console.log(users.includes({ id: 1 })); // object are compare by refrence not value  false
```


### 252. flat()

[↑ Back to top](#table-of-contents)
flat() creates a new array by removing nested array levels. By default, it flattens one level (depth = 1). You can pass
a depth such as flat(2) or flat(Infinity) to flatten deeper nested arrays. It does not modify the original array.

```javascript
const  strings = ["Hello World", ["JavaScript is Awesome"]];
const flatArr= strings.flat();

console.log(flatArr)//[ 'Hello World', 'JavaScript is Awesome' ]

const users = [
  {
    name: "Priti",
    skills: ["JavaScript", "React"]
  },
  [
    {
    name: "Vipin",
    skills: ["Node.js", "MongoDB"]
  }
  ]
];

const flatUsers= users.flat()

console.log(flatUsers)
```

### 253. flatMap()

[↑ Back to top](#table-of-contents)
flatMap() combines the behavior of map() and flat(1). It applies a callback to every element, expects the callback to
return an array or value, and then automatically flattens the result by one level. It returns a new array and does not
modify the original array.

```javascript
// flatMap() is a combination of map() and one-level flat(). It transforms each element and then flattens the resulting array by one level.


const users = [
  {
    name: "Priti",
    skills: ["JavaScript", "React"]
  },
  {
    name: "Vipin",
    skills: ["Node.js", "MongoDB"]
  }
];
const skills = users.map((user) => user.skills);

console.log(skills);//
 [
   ["JavaScript", "React"],
   ["Node.js", "MongoDB"]
 ]

// but we want 
[
  "JavaScript",
  "React",
  "Node.js",
  "MongoDB"
]
// With flatMap()
const skills = users.flatMap((user) => user.skills);
console.log(skills);
```
### 254. What is the difference between map(), flat(), and flatMap()?

[↑ Back to top](#table-of-contents)
map() transforms every element and returns an array with the same number of elements. flat() removes nested array levels up to the specified depth and returns a new array. flatMap() combines mapping with flattening by one level, so it is useful when each input element can produce zero, one, or multiple output elements. Conceptually, arr.flatMap(fn) is equivalent to arr.map(fn).flat(1).


```js
Map ek key-value collection hai. Object jaisa hi, par iski key kisi bhi type ki ho sakti hai: number, object, function, kuch bhi.

const m = new Map([["name", "Ram"], ["age", 30]]); // pairs se banao


const users = ["Priti", "Vipin"];

const a = users.flatMap(name => [name, name.length]);

const b = users.map(name => [name, name.length]).flat();

console.log(a);
console.log(b);

// [
//     "Priti",
//     5,
//     "Vipin",
//     5
// ]

Object key ko string bana deta hai (Symbol ko chhodkar), Map nahi:

const u1 = { id: 1 };
const u2 = { id: 2 };

const obj = {};
obj[u1] = "Ravi";
obj[u2] = "Amit";  // dono ki key "[object Object]" bani
obj[u1];           // "Amit" ❌ overwrite ho gaya

const m = new Map();
m.set(u1, "Ravi");
m.set(u2, "Amit");
m.get(u1);         // "Ravi" ✅

A Map is a key-value collection that allows keys of any type, keeps insertion order, has a size property and is directly iterable. I use it for dynamic keys or frequent additions and deletions, and a plain object for fixed, structured data.

Use case: ginti karna
const count = new Map();
for (const ch of "hello") {
  count.set(ch, (count.get(ch) ?? 0) + 1);
}
count.get("l"); // 2



Kyunki object ki key sirf string ya Symbol ho sakti hai. u1 aur u2 objects hain, to JavaScript dono ko string mein badalta hai, aur dono ki string same nikalti hai:

String(u1); // "[object Object]"
String(u2); // "[object Object]"
id alag hai, par default toString() object ke andar ka data nahi dekhta.

Step by step
1. obj[u1] = "Ravi"

u1 → "[object Object]"
obj = { "[object Object]": "Ravi" }
2. obj[u2] = "Amit"

u2 → "[object Object]"   ← yeh key pehle se hai!
obj = { "[object Object]": "Amit" }   "Ravi" ki jagah "Amit"
3. obj[u1]

u1 → "[object Object]" → "Amit"
Yaani JavaScript ke liye aapka code asal mein yeh tha:

obj["[object Object]"] = "Ravi";
obj["[object Object]"] = "Amit"; // same key, isliye overwrite
Bilkul waise hi jaise obj.name = "Ravi" ke baad obj.name = "Amit".

Check karo:

Object.keys(obj); // ["[object Object]"], do nahi, ek hi key
Map mein kyun nahi hua?
Map key ko string nahi banata, object ka reference hi key rehta hai. u1 aur u2 memory mein alag objects hain, isliye do alag entries banti hain:

Map
 ├─ #1 (u1) → "Ravi"
 └─ #2 (u2) → "Amit"
Object hi use karna ho to?
Unique property ko key banao:

obj[u1.id] = "Ravi"; // key "1"
obj[u2.id] = "Amit"; // key "2"
obj[u1.id];          // "Ravi" ✅


"Object keys can only be strings or symbols, so using an object as a key converts it to "[object Object]". Two different objects therefore become the same key and the second overwrites the first. Map compares object keys by reference, so they stay separate."
```
### 255. Objects Are Not Flattened

[↑ Back to top](#table-of-contents)
flat only flattens nested arrays. Objects are kept as they are, by reference, even with Infinity, and arrays inside them aren't touched. To pull arrays out of objects I use flatMap, and to flatten a nested object I write a recursive function
flat() only knows about arrays
```js

flat() sirf arrays ko kholta hai. Array ke andar object mile to use waisa hi chhod deta hai, chahe flat(Infinity) likho.

flat only flattens nested arrays. Objects are kept as they are, by reference, even with Infinity, and arrays inside them aren't touched. To pull arrays out of objects I use flatMap, and to flatten a nested object I write a recursive function


const arr = [1, [2, { a: 3 }], [[{ b: [4, 5] }]]];

arr.flat(Infinity);
// [1, 2, { a: 3 }, { b: [4, 5] }]
// It doesn't somehow flatten object properties.

// flattening doesn't perform a deep clone.
const obj = {
    name: "Priti"
};

const arr = [[obj]];

const result = arr.flat(2);

result[0].name = "Vipin";

console.log(obj.name);//Vipin
// Because flat() creates a new array, but object references inside it are still references to the same object.



const users = [
    {
        name: "Priti",
        tags: ["JS", "React"]
    },
    {
        name: "Rahul",
        tags: ["Node", "MongoDB"]
    }
];
// You want all tags in one array
const tags = users.flatMap(user => user.tags);

console.log(tags);//[ "JS",  "React",  "Node",  "MongoDB"]


// Without flatMap():

const tags = users
    .map(user => user.tags)
    .flat();



    const sentences = [
    "hello world",
    "javascript is awesome"
];

// Convert every sentence into its individual words:
const words = sentences.flatMap(sentence => sentence.split(" "));

console.log(words);
[
    "hello",
    "world",
    "javascript",
    "is",
    "awesome"
]


Dhyaan do: b ke andar ka [4, 5] bhi nahi khula, kyunki flat() object ke andar jaata hi nahi.

Kyun?
flat() har item par poochta hai: “kya yeh array hai?”

1           → array nahi → result mein daalo
[2, {...}]  → array hai  → kholo
{ a: 3 }    → array nahi → waisa hi daalo
Object ko kholne ka koi ek sahi matlab bhi nahi hai: keys chahiye, values ya dono? Isliye yeh aapko khud batana padta hai.

Object ke andar ka data chahiye to?
1. Andar ka array nikaalna: flatMap

const users = [{ skills: ["JS", "React"] }, { skills: ["Node"] }];

users.flat();                 // same do objects, kuch nahi khula
users.flatMap(u => u.skills); // ["JS", "React", "Node"] ✅
2. Sirf values: Object.values

Object.values({ a: 1, b: [2, 3] }).flat(); // [1, 2, 3]
3. Nested object ko flat karna (interview favourite)

function flattenObject(obj, prefix = "", result = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;

    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      flattenObject(value, path, result); // object hai → andar jao
    } else {
      result[path] = value;               // warna seedha rakho
    }
  }
  return result;
}

flattenObject({ name: "Ravi", address: { city: "Pune", geo: { lat: 18 } } });
// { name: "Ravi", "address.city": "Pune", "address.geo.lat": 18 }


Yeh simple objects ke liye hai. Date ya khaali {} jaisi values result se gayab ho jaayengi.

Common traps
Objects copy nahi hote: flat() ke naye array mein bhi wahi references hain, to arr.flat()[0].x = 5 original object ko badal dega.
Array-like bhi nahi khulta: [{ 0: "a", length: 1 }].flat() mein object waisa hi rehta hai.
```

### 256. What is the difference between map() and forEach()?

[↑ Back to top](#table-of-contents)

forEach() is primarily used when I want to execute a function for every element, especially when I'm performing side effects. It returns undefined, so it isn't intended for chaining.

map() is used when I want to transform every element of an array. It returns a new array containing the callback's return values, so it can be chained with other array methods.

For example, if I want to log every value, I'd use forEach(). If I want to double every number and get a new array, I'd use map().

I avoid using map() only for side effects because that doesn't use its return-value semantics correctly."

```js
const users = [
    { name: "Priti", age: 22 },
    { name: "Rahul", age: 17 },
    { name: "Aman", age: 25 },
    { name: "Neha", age: 16 }
];

let names=[]
users.forEach(user=>{
names.push(user.name)
})
```


### 257. Array.from()

[↑ Back to top](#table-of-contents)
Array.from(iterable, mapFunction)

imagine you have something that looks like an array but isn't actually an array.

Array.from() creates a new array from an iterable (like a string, Set, or Map) or an array-like object (such as { length:n }). It can also take an optional mapping function that transforms each element while creating the new array. It
returns a new array without modifying the original source.

```javascript
"Hello".map(s=>s)//  TypeError "Hello".map is not a function

const string = "Hello"
console.log(typeof string) //string
const newStr = Array.from(string);
console.log(newStr)//[ 'H', 'e', 'l', 'l', 'o' ]]
console.log(typeof newStr) //object

const number = Array.from({length:5});
console.log(number)// [ undefined, undefined, undefined, undefined, undefined ]]

const  numbers = Array.from({length:10},(_,i)=>i+1) 
console.log(numbers)//Array.from() also accepts a mapping function, just like map()
[
  1, 2, 3, 4,  5,
  6, 7, 8, 9, 10
]

// Set to array 
const set = new Set([10, 20, 30]);

const result = Array.from(set);

console.log(result);

// NodeList to Array 
const elements = document.querySelectorAll("div");

const arr = Array.from(elements);

console.log(arr);


// Array.from() also accepts a mapping function, just like map()
const result = Array.from([1, 2, 3], (num) => {
  return num * 2;
});

console.log(result);

// Similar to 
Array.from([1, 2, 3]).map((num) => num * 2);
```



### 258. Array.isArray()

[↑ Back to top](#table-of-contents)
Array.isArray() is a static method used to check whether a value is actually an Array. It returns true for arrays and false for other values.

```javascript
const arr= [1,2,3];
console.log(typeof arr==="Array")// false

// solution 
console.log(Array.isArray(arr))//true
console.log(Array.isArray({})) //false
console.log(Array.isArray("Hello"));//false
console.log(Array.isArray(100));//false
console.log(Array.isArray(true));//false

```



Partial application means pre-filling some arguments of a function now, producing a new function that needs fewer arguments later
```js
function add(a, b, c) {
  return a + b + c;
}

const add10 = partial(add, 10);

add10(20, 30); // 60
// Here 10 is fixed in advance. The new function only needs b and c.

```
## Partial Application, Currying, Debounce, Throttle, Memoization

### 259. How Partial Application Works Internally

[↑ Back to top](#table-of-contents)

JavaScript doesn't have a special partial keyword.

We usually implement partial application using:

Higher-order functions
Closures
Function.prototype.apply() / call()
Argument collection using ...args

```js
function partial(fn, ...fixedArgs) {
  return function (...remainingArgs) {
    return fn(...fixedArgs, ...remainingArgs);
  };
}

function add(a, b, c) {
  return a + b + c;
}

const add10 = partial(add, 10);

console.log(add10(20, 30));
```

```js
function createUser(role, country, name, age) {
  return {
    role,
    country,
    name,
    age
  };
}

function partial(fn, ...fixedArgs) {
  return function (...remainingArgs) {
    return fn(...fixedArgs, ...remainingArgs);
  };
}

const createIndianUser = partial(
  createUser,
  "developer",
  "India"
);

console.log(
  createIndianUser("Priti", 25)
);
```
### 260. What is the difference between partial application and currying?

[↑ Back to top](#table-of-contents)

Partial application is the technique of pre-filling some arguments of a function and returning a new function that requires the remaining arguments.

Currying, on the other hand, transforms a function that takes multiple arguments into a sequence of functions, where each function generally accepts one argument.

For example, if we have add(a, b, c), partial application could produce add10 = partial(add, 10), so add10(20, 30) works.

With currying, the function would be transformed into something like add(10)(20)(30).

So the key difference is: partial application fixes arguments, while currying transforms the function's calling structure.





### 261. Currying

[↑ Back to top](#table-of-contents)

Currying is a technique of transforming a function that takes multiple arguments into a sequence of functions, where each function takes one argument.


### 262. What is currying in JavaScript, and how would you implement it?

[↑ Back to top](#table-of-contents)

Currying is a functional programming technique where a function that accepts multiple arguments is transformed into a sequence of functions, with each function accepting one argument and returning another function until all required arguments have been collected.

For example, add(a, b, c) can be transformed into add(a)(b)(c).

In JavaScript, currying is commonly implemented using closures because each returned function needs to remember the arguments passed during previous calls.

```javascript
// Normal function
function add(a, b, c) {
  return a + b + c;
}

add(10, 20, 30);

// Currying 
function add(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

add(10)(20)(30);
//60
Currying allows us to provide arguments gradually and create reusable, specialized functions.
```

Suppose we have:
```javascript
function multiply(a, b) {
  return a * b;
}

```
We frequently want to multiply something by 10.

Without currying:
```javascript
multiply(10, 5);
multiply(10, 8);
multiply(10, 20);
```
with Currying

```javascript
function multiply(a) {
  return function (b) {
    return a * b;
  };
}
const multiplyBy10 = multiply(10);
multiplyBy10(5);  // 50
multiplyBy10(8);  // 80
multiplyBy10(20); // 200



multiply(10)
     ↓
returns function
     ↓
multiplyBy10
     ↓
multiplyBy10(5)
     ↓
50
```
Real Use Of Currying
```javascript
// Instead of repeatedly writing:
fetch("/api/users", {
  headers: {
    Authorization: "Bearer TOKEN"
  }
});

fetch("/api/orders", {
  headers: {
    Authorization: "Bearer TOKEN"
  }
});
// We can create a reusable curried function:
function createApiRequest(token){
    return function(url){
        return fetch(url,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
    }
}

const apiRequest = createApiRequest("MY_TOKEN");

apiRequest("/api/users");
apiRequest("/api/orders");
apiRequest("/api/products");
```


### 263. Debouncing

[↑ Back to top](#table-of-contents)
Debounce = "Keep resetting the timer; execute only when the calls stop.

Both are performance optimization techniques used when an event fires many times, such as:
input
scroll
resize
mousemove
keyup
```Debouncing ensures that a function executes only after a specified amount of time has passed since the last event.```

🧠 Remember   - Debounce = "Wait until the user stops."

```js
User types:   H → He → Hel → Hell → Hello
              ↓    ↓     ↓      ↓      ↓
Timer:        reset reset reset  reset  wait 500ms
                                             ↓
                                         API call
```
So instead of making 5 API calls, we make 1 API call for "Hello".

Debounce is built mainly using:

Closures
setTimeout()
clearTimeout()
Function arguments
this handling
```js
// Step 1 — Closure stores the timer
let timer;

// timer belongs to the outer debounce() function.

// But the returned function can still access it.
// The timer variable survives after debounce() has finished because the returned function closes over it.

// Step 2 — Every call cancels the previous timer
clearTimeout(timer);

// Suppose:

// Call 1 → timer A
// Call 2 → cancel A → timer B
// Call 3 → cancel B → timer C
// Call 4 → cancel C → timer D

// Only the last timer survives.

// Step 3 — Start a new timer
timer = setTimeout(() => {
    fn.apply(this, args);
}, delay);

// The function doesn't execute immediately.

// It says:
// "Wait delay milliseconds. If nobody calls me again, execute."

// Step 4 — Why closure is essential

// Imagine:

const search = debounce(function (value) {
    console.log(value);
}, 500);

// Then:

search("r");
search("re");
search("rea");
search("reac");
search("react");

// All calls share the same timer.
```
### 264. What is debounce and how would you implement it?

[↑ Back to top](#table-of-contents)
Debouncing is a technique used to ensure a function executes only after a certain period of inactivity. Every time the debounced function is called, we clear the previous timer and create a new one. The timer is stored in a closure, so all calls to the same debounced function share that timer. It's commonly used for search inputs, autocomplete, validation, and resize events. The key difference from throttling is that debounce waits until activity stops, whereas throttle limits execution to a fixed frequency
```js

const debouncedSearch = debounce(search, 500);

input.addEventListener("input", (event) => {
    debouncedSearch(event.target.value);
});


function debounce(fn, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}
```
```javascript
function debounce(fn, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}

function searchAPI(query) {
    console.log("Calling API for:", query);
}

const debouncedSearch = debounce(searchAPI, 500);

const input = document.querySelector("#search");

input.addEventListener("input", function (event) {
    debouncedSearch(event.target.value);
});
```
The function returns a new function that closes over a timer variable. Every time the returned function is called, it clears the previous timeout and creates a new one. Therefore, the original function executes only when there has been no invocation for the specified delay.


### 265. Throttling

[↑ Back to top](#table-of-contents)
Throttle guarantees that a function executes at most once during every N milliseconds, even if the function is called hundreds of times.

We build it using:

Closures
Date.now()
timers such as setTimeout
function invocation using fn()
sometimes this and arguments

 ```javascript
function handleScroll() {
  console.log("Scroll event");
}

function throttle(callback, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      callback(...args);
    }
  };
}
const handleScrollThrottled = throttle(handleScroll, 1000);
  ```

  ```js
  // this + arguments
  function throttle(fn, delay) {
    let lastTime = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastTime >= delay) {
            lastTime = now;
            fn.apply(this, args);
        }
    };
}
const user = {
    name: "Priti",

    handleMove(x, y) {
        console.log(this.name, x, y);
    }
};

user.handleMove = throttle(user.handleMove, 1000);

user.handleMove(100, 200);

// Why do we use:
// fn.apply(this, args);

// instead of:
// fn();

// Because we want to preserve the original call context.
obj.method();

// normally gives:

this === obj

// But if we lose that context inside our wrapper, this may no longer refer to obj.
  ```

Throttle

Throttle ensures a function executes at most once within a specified time interval, even if it is invoked repeatedly.

Debounce

Debounce delays function execution until a specified amount of time has passed since the last invocation.

Memoization

Memoization caches function results based on inputs so repeated calls can avoid recomputation.



### 266. Implement debounce and explain how leading and trailing execution works

[↑ Back to top](#table-of-contents)
Debouncing ensures that a function executes only after calls to it have stopped for a specified amount of time. Internally, I keep a timer in a closure. Every invocation clears the previous timer and creates a new setTimeout. This gives us trailing-edge debounce because the function executes only after the final call has been followed by the delay. For leading-edge debounce, I execute immediately when there is no active timer, then suppress calls until the timer expires. The leading option is useful when I want immediate responsiveness, while trailing is useful when I care about the final value, such as search input.

```js
function debounce(fn, delay, options = {}) {
    let timer;

    const {
        leading = false,
        trailing = true
    } = options;

    return function (...args) {
        const callNow = leading && !timer;

        clearTimeout(timer);

        timer = setTimeout(() => {
            timer = null;

            if (trailing && !callNow) {
                fn.apply(this, args);
            }
        }, delay);

        if (callNow) {
            fn.apply(this, args);
        }
    };
}

// Trailing mode
const search = debounce(
    (query) => {
        console.log("Search:", query);
    },
    500,
    {
        leading: false,
        trailing: true
    }
);

search("j");
search("ja");
search("jav");

// Result:

// 500ms after final call:
// Search: jav


// Leading mode
const save = debounce(
    () => {
        console.log("Saving...");
    },
    1000,
    {
        leading: true,
        trailing: false
    }
);

save();
save();
save();

// Result:

// Immediately:
// Saving...

// The next calls during the 1-second window are ignored.
```



### 267. Memoization

[↑ Back to top](#table-of-contents)

Memoization is an optimization technique where we cache the result of a function based on its input arguments. When the function is called again with the same arguments, we return the cached result instead of recalculating it.

It is most effective for pure and expensive functions because the same inputs should always produce the same output. In JavaScript, memoization is commonly implemented using a closure to keep a cache private and persistent between function calls.

```javascript
function square(n) {
  console.log("Calculating...");
  return n * n;
}
square(5);
square(5);
square(5);
// Calculating...
// Calculating...
// Calculating...
// Same calculation 3 times ho rahi hai.
function memoize(fn) {
    const cache = new Map();

    return function (...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            return cache.get(key);
        }

        const result = fn(...args);

        cache.set(key, result);

        return result;
    };
}

function square(n) {
  return n * n;
}
const memoizedSquare = memoize(square);
console.log(memoizedSquare(5));
console.log(memoizedSquare(5));
console.log(memoizedSquare(10));
console.log(memoizedSquare(5));
```


### 268. Memoize with WeakMap

[↑ Back to top](#table-of-contents)

If a function receives an object as an argument, you can use that object itself as the cache key in a WeakMap. When that object is no longer referenced anywhere else, JavaScript can garbage-collect it along with the cached entry.

```js
// Suppose our function receives an object:
function calculateUser(user) {
    console.log("Calculating...");

    return user.age * 2;
}

//  you might want 

const user={
  name:"priti",
  age:24
}
//  as the cache key.

// A Map can do that:
const cache = new Map();

cache.set(user, 50);


// The problem is:

Map
 ↓
object key
 ↓
cache keeps reference to object
 ↓
object cannot be garbage collected

// So if you create thousands of temporary objects, the Map can keep those objects alive.


// WeakMap solves this
const cache = new WeakMap();

cache.set(user, 50);

  WeakMap
           │
           │ weak reference
           ↓
        user object
           │
           ↓
        cached result

// If the object is no longer referenced anywhere else:
let user = {
    name: "Priti",
    age: 25
};

const cache = new WeakMap();

cache.set(user, 50);

user = null;

// Then the object becomes eligible for garbage collection.

user variable
     ↓
    null

WeakMap
  - - -→ old object

// Object can be GC'd
// WeakMap does not prevent its object keys from being garbage-collected.
// WeakMap keys must be objects or non-registered symbols.
const cache = new WeakMap();

const obj = {};

cache.set(obj, 100);

// This doesn't:

cache.set("hello", 100);  // Nor:   

cache.set(10, 100);  // Nor:

cache.set(true, 100);  // Nor:

// Because WeakMap needs an object identity that can become unreachable.

```

```js
// Memoizing an Object Argument
const cache= new WeakMap();
function expensiveCalculation(obj){
  if(cache.has(obj)){
    console.log("Returning cached result")
    return cache.get(obj)
  }
  console.log("Calculatiing...");
  const result = obj.a+obj.b;
  cache.set(obj,result)
  return result;
}

const data={
  a:10,
  b:20
}
console.log(expensiveCalculation(data))//
//Calculatiing..
//30
console.log(expensiveCalculation(data))//
//Returning cached result
//30
```

```js
// create a reusable memoization function.
function memoizeWeak(fn){
  const cache= new WeakMap();
  return function (obj){
    if(cache.has(obj)){
      return cache.get(obj);
    }
    const result = fn(obj);
    cache.set(obj,result);
    return result;
  }
}


// use it 
function calculate(obj) {
    console.log("Expensive calculation...");

    return obj.price * obj.quantity;
}

const memoizedCalculate = memoizeWeak(calculate);

const product = {
    price: 100,
    quantity: 5
};

console.log(memoizedCalculate(product));
// Expensive calculation...
// 500

console.log(memoizedCalculate(product));
// 500

console.log(memoizedCalculate(product));
// 500

// Only the first call performs the calculation 
// WeakMap Is NOT Iterable
// WeakMap intentionally does'nt provied itreation 
const cache = new WeakMap();

cache.set({}, 100);
cache.set({}, 200);

console.log(cache.size);//undefined
```

### 269. Why would you use WeakMap instead of Map when memoizing functions that accept objects as arguments?

[↑ Back to top](#table-of-contents)

When memoizing a function that accepts objects, WeakMap allows us to use the object itself as the cache key. Unlike Map, WeakMap does not keep a strong reference to its object keys. Therefore, when an object is no longer referenced elsewhere in the application, it can be garbage-collected along with its cached entry. This helps prevent the cache from unnecessarily retaining objects and causing memory growth.
```js
const cache = new WeakMap();

function memoizedFunction(obj) {
    if (cache.has(obj)) {
        return cache.get(obj);
    }

    const result = expensiveFunction(obj);

    cache.set(obj, result);

    return result;
}
```

### 270. WeakMap Does NOT Automatically Make Every Memoization Safe

[↑ Back to top](#table-of-contents)
```js
function memoizeWeak(fn) {
    const cache = new WeakMap();

    return (obj) => {
        if (cache.has(obj)) {
            return cache.get(obj);
        }

        const result = fn(obj);

        cache.set(obj, result);

        return result;
    };
}
// this assumes  : 
// input->object
// if someone does
memoizedFunction(10)
// you will get an error because primitive value can not  be WeakMap keys
```
valid version 
```js
function memoizeWeak(fn){
  const cache= new WeakMap();
  return function(obj){
    if((typeof obj !=="object" || obj===null) && typeof obj !=="function"){
      throw new TypeError("WeakMap key must be  an object ")
    }
    if(cache.has(obj)){
      return cache.get(obj);
    }
    const result = fn(obj);
    cache.set(obj,result);
    return result ;
  }
}

```


### 271. Implement a once() function in JavaScript

[↑ Back to top](#table-of-contents)

Execute only one time
once is a higher-order function that accepts a function and returns a wrapper function. The wrapper creates a closure over called and result. On the first invocation, called is false, so the original function executes and its return value is stored in result. Then called becomes true. On subsequent invocations, the original function isn't executed; the cached result is returned. I use a separate boolean flag instead of checking result, because the original function may legitimately return falsy values such as 0, false, null, or undefined. apply preserves the caller's this and forwards the arguments.

```js

function once(fn){
  let called= false;
  let result ;
  return function(...args){
    if(!called){
      // result= fn(...args);
      rersult= fn.apply(this,args)
      called=true
    }
    return result
  }
}

// If your once() implementation doesn't preserve this, you can lose the object's context.

const user = {
    name: "Priti",

    greet(city) {
        return `Hello ${this.name} from ${city}`;
    }
};

user.greetOnce = once(user.greet);

console.log(user.greetOnce("Indore"));
console.log(user.greetOnce("Delhi"));

// Call → Execute
// Call → Ignore
// Call → Ignore
// Call → Ignore
```

# Explain the V8 JavaScript engine pipeline."

V8 is a JavaScript engine used by Chrome and Node.js. When JavaScript source code is executed, V8 first parses the source and builds an AST representing its structure. It then uses Ignition, V8's bytecode interpreter, to execute the code and collect runtime feedback. Frequently executed or "hot" code can become a candidate for optimization. TurboFan, V8's optimizing compiler, uses runtime feedback and assumptions about the code to generate optimized machine code. If those assumptions later become invalid, for example because the runtime behavior changes, V8 can deoptimize the optimized code and fall back to a safer execution path. This combination of interpretation, profiling, JIT optimization, and deoptimization allows JavaScript to remain dynamic while achieving high performance.


## V8, JIT, Performance

### 272. Explain the V8 JavaScript engine pipeline

[↑ Back to top](#table-of-contents)

V8 is Google's JavaScript engine used primarily by Chrome and Node.js.

It takes JavaScript source code and ultimately turns it into instructions that the CPU can execute.

For example:

The CPU cannot directly execute the JavaScript source:

V8 has to process it through several stages.

High-level pipeline
Modern JavaScript engines are adaptive.

They watch how your code behaves at runtime and optimize code that appears to be hot.

Step 1 — JavaScript Source Code

You write:

This is just source text.

V8 first needs to understand its syntax and structure.

Step 2 — Parser

The parser reads the JavaScript source and checks its syntax.

For example:

The parser understands:

If the syntax is invalid:

V8 cannot continue normally because the source cannot be parsed as valid JavaScript.

Step 3 — AST

AST means:

Abstract Syntax Tree

The parser converts source code into a tree representing the structure of the program.

For:

Conceptually:

The AST is much easier for the engine to reason about than raw source text.

Important interview point

Don't say:

"The AST is executed."

That's not the correct mental model.

The AST is an intermediate representation used during the compilation pipeline. V8 then generates executable representations such as bytecode.


Step 4 — Ignition

This is one of the most important V8 concepts.

Ignition is V8's bytecode interpreter.

It takes the parsed program and generates/executes bytecode.

Instead of immediately generating highly optimized machine code for everything, V8 can start execution using bytecode.

Conceptually:

Why?

Because JavaScript is dynamic.

Consider:

At compile time, V8 may not know whether:

or:

will happen.

JavaScript allows both.



### 274. Why not compile everything directly to machine code?

[↑ Back to top](#table-of-contents)
JavaScript is highly dynamic, so many useful optimization decisions depend on actual runtime behavior. V8 can first execute code and gather type and shape feedback, then optimize hot code based on what it observes. Optimizing everything upfront would also waste compilation effort on code that may never execute or execute only once.


JIT compilation runtime par frequently executed JavaScript code ko analyze karke optimized machine code mein compile karta hai, taaki hot code faster execute ho sake.



### 275. What is JIT compilation in JavaScript, and how does it improve performance?

[↑ Back to top](#table-of-contents)
JIT stands for Just-In-Time compilation. Modern JavaScript engines initially execute JavaScript using an intermediate representation such as bytecode, while profiling the code at runtime. When the engine identifies frequently executed or "hot" code, it can use an optimizing compiler to generate optimized native machine code for that code path.

The optimizer can use runtime information, such as observed value types, to make speculative assumptions. For example, if a function repeatedly receives numbers, the engine may optimize the numeric path. If those assumptions later become invalid, the engine can deoptimize and fall back to a more general execution path.

This allows JavaScript to retain its dynamic nature while achieving much better performance for frequently executed code.


### 276. What is performance profiling in JavaScript?

[↑ Back to top](#table-of-contents)
Performance profiling is the process of measuring a JavaScript application's CPU, execution, rendering, and memory behavior to identify bottlenecks. In Chrome DevTools, I can use the Performance tab to inspect timelines, flame charts, and call trees to find expensive functions or long tasks. For memory issues, I can use heap snapshots and allocation profiling. I can also use the Performance API, such as performance.mark() and performance.measure(), to create custom application-level metrics. The important workflow is to measure a baseline, identify the bottleneck, optimize that specific area, and profile again to verify the improvement.



### 277. How would you identify and fix a performance problem in a JavaScript application?

[↑ Back to top](#table-of-contents)
First, I reproduce the performance problem consistently and measure it instead of guessing. I would open Chrome DevTools Performance, record the problematic interaction, and inspect the timeline and flame chart to identify long-running JavaScript functions or expensive rendering work. I would then use the Call Tree to find which functions consume the most execution time.

If the problem appears to be memory-related, I would use the Memory tab and take heap snapshots or use allocation profiling to identify objects that are being unnecessarily retained or repeatedly allocated.

For application-specific measurements, I can use performance.mark() and performance.measure() to measure individual operations such as data processing or rendering preparation.

After identifying the bottleneck, I would optimize that specific area—for example by reducing unnecessary computation, avoiding repeated work, memoizing expensive calculations, batching operations, virtualizing large lists, or moving suitable CPU-heavy work off the main thread. Finally, I would profile again to verify that the optimization actually improved performance.


## Errors & Exception Handling

### 278. What is the difference between TypeError, ReferenceError and SyntaxError?

[↑ Back to top](#table-of-contents)

A TypeError occurs when a value exists but an operation is not valid for that value or its type. For example, trying to access a property on null or calling a non-function.

A ReferenceError occurs when JavaScript cannot resolve an identifier, such as accessing a variable that has not been declared.

A SyntaxError occurs when JavaScript cannot parse the source code because the syntax is invalid, such as a missing bracket or malformed declaration.

The key difference is that SyntaxError is related to parsing, ReferenceError is related to identifier resolution, and TypeError is related to performing an invalid operation on a value.


JavaScript's built-in error types classify different failure conditions: SyntaxError indicates invalid syntax, ReferenceError indicates an unresolved identifier, TypeError indicates an invalid operation on a value, RangeError indicates an out-of-range value, URIError indicates invalid URI encoding/decoding, and Error is the general base error type.


### 279. What is try / catch / finally?

[↑ Back to top](#table-of-contents)
JavaScript uses it for exception handling.
try contains risky code, catch handles or propagates the error, and finally performs cleanup before control leaves the construct—even when try/catch returns or rethrows; however, a return or throw in finally can override the previous control flow.

No error occurred, so catch is skipped.
But finally still executes.

throw  Creates an exception:
try  Defines code where an exception may occur:
catch Handles an exception:
finally Runs cleanup:


```js
class AuthenticationError extends Error {
  constructor(message) {
    super(message);

    this.name = "AuthenticationError";
    this.statusCode = 401;
  }
}

function login(password) {
  if (password !== "secret") {
    throw new AuthenticationError("Invalid password");
  }

  return "Login successful";
}

try {
  console.log(login("wrong"));

} catch (error) {

  if (error instanceof AuthenticationError) {
    console.log(error.statusCode);
    console.log(error.message);
  }

} finally {

  console.log("Cleanup");
}
```



### 280. What is the error object?

```js
Error object ek JavaScript object hai jo batata hai ki kya galat hua, kis type ki galti hai, aur kahan hui. Jab bhi koi error aata hai, JS ek error object banakar throw karta hai, aur aap use catch mein pakad sakte ho.

const err = new Error('Something went wrong');

console.log(err.name);      // 'Error'               → error ka type
console.log(err.message);   // 'Something went wrong' → kya galat hua
console.log(err.stack);     // 'Error: Something went wrong\n    at file.js:1:13 ...'
                            //                        → kahan hua (file, line, function chain)


3 main properties
Property	Kya batati hai	Example
name	Error ka type	'TypeError'
message	Kya galat hua	"Cannot read properties of undefined (reading 'name')"
stack	Kis line par aur kaunse function calls se hua	Debugging ke liye (standard nahi hai, par har browser deta hai)
cause (ES2022)	Kis doosre error ki wajah se hua	new Error('Save failed', { cause: err })
Built-in error types
Type	Kab aata hai	Example
ReferenceError	Variable exist nahi karta / TDZ	console.log(x) (x declare nahi kiya)
TypeError	Galat type par operation	undefined.name, 5(), const reassign
SyntaxError	Code ka grammar galat (parse time)	JSON.parse('{bad}'), let let = 1
RangeError	Value allowed range se bahar	new Array(-1), infinite recursion
URIError	Galat URI encoding	decodeURIComponent('%')
AggregateError	Kai errors ek saath	Promise.any jab saare reject hon

Ye sab Error se inherit karte hain:


const e = new TypeError('bad type');
e instanceof TypeError;   // true
e instanceof Error;       // true: prototype chain
throw, try, catch, finally
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');   // function yahin ruk jaata hai
  }
  return a / b;
}

try {
  divide(10, 0);
  console.log('A');                  // ⛔ nahi chalega
} catch (error) {
  console.log(error.name);           // 'Error'
  console.log(error.message);        // 'Cannot divide by zero'
} finally {
  console.log('Always runs');        // error aaye ya na aaye, hamesha chalega
}
Custom error class
Apne error types bana sakte ho, taaki alag errors alag tareeke se handle ho sakein:

class ValidationError extends Error {
  constructor(message, field) {
    super(message);                  // Error ka constructor: message set karta hai
    this.name = 'ValidationError';   // default 'Error' hota, isliye badla
    this.field = field;              // extra info
  }
}

try {
  throw new ValidationError('Email is required', 'email');
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(`${err.field}: ${err.message}`);   // 'email: Email is required'
  } else {
    throw err;   // jo samajh nahi aaya, use aage bhej do
  }
}
Yeh inheritance ka sahi use hai (composition wale lesson mein class ValidationError extends Error ka example yahi tha).

Common traps ⚠️
1. String throw karna
throw 'Something broke';   // ❌ chalega, par name, message, stack nahi milega
throw new Error('Something broke');   // ✅
catch (e) mein e.message → undefined.

2. try/catch async callback ka error nahi pakadta
try {
  setTimeout(() => {
    throw new Error('late');   // ❌ catch nahi chalega, uncaught error
  }, 0);
} catch (e) {
  console.log('caught');
}
Kyun? Jab callback chalta hai tab tak try block khatam ho chuka hota hai (call stack khaali). Error ko callback ke andar pakdo, ya Promise + await use karo.

3. Promise mein await bhool jaana
try {
  fetchData();         // ❌ await nahi lagaya, rejection catch nahi hoga
} catch (e) {}

try {
  await fetchData();   // ✅
} catch (e) {}
Bina catch ke rejection → “Uncaught (in promise)” / unhandledrejection event.

4. JSON.stringify(error) → '{}'
message aur stack non-enumerable properties hain, isliye stringify unhe skip karta hai. Logging ke liye { message: err.message, stack: err.stack } manually banao.

5. Error ko chup-chaap nigal jaana
catch (e) {}   // ❌ bug chhup jaata hai, kam se kam log karo ya aage throw karo
Interview answer
“An Error object represents a runtime problem. It has a name for the type, a message describing what went wrong, and a stack showing where it happened. JavaScript has built-in types like TypeError, ReferenceError, SyntaxError and RangeError, all inheriting from Error. I throw errors with throw new Error(), handle them with try/catch/finally, and create custom errors by extending Error. I always throw Error objects instead of strings, so the stack trace is kept.”
```

[↑ Back to top](#table-of-contents)

### 281. Does finally always execute in JavaScript? What happens if try contains a return?

[↑ Back to top](#table-of-contents)

Normally, yes. The finally block executes when control leaves the try/catch, including when there is a return or a thrown exception. If try has a return, JavaScript preserves the return result while executing finally, and then completes the return afterward. If finally itself has a return, however, it overrides the previous return or thrown exception.
what is finally actually usefull for ?
close files
release locks
close connections
remove temporary resources
cleanup subscriptions
reset temporary state

### 282. Custom Error Classes in JavaScript

[↑ Back to top](#table-of-contents)
A custom error class is a normal JavaScript class that extends the built-in Error class, allowing you to create meaningful error types and attach structured information to them.
```js
class ValidationError extends Error {
  constructor(msg) {
    super(msg);//super() calls the parent class constructor.
    this.name = "ValidationError";
        this.field = field;
    this.statusCode = 400;
  }
}
// This lets us distinguish errors using instanceof, rather than checking strings like error.message.

const error = new ValidationError("Invalid email");

console.log(error instanceof ValidationError); // true
console.log(error instanceof Error);           // true
console.log(error instanceof Object);          // true
console.log(error.message);
console.log(error.name);
console.log(error.stack);

// So ValidationError inherits from Error.
ValidationError.prototype
        ↓
Error.prototype
        ↓
Object.prototype
        ↓
null
```

```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);

    this.name = "ValidationError";
    this.field = field;
    this.statusCode = 400;
  }
}

class NotFoundError extends Error {
  constructor(message) {
    super(message);

    this.name = "NotFoundError";
    this.statusCode = 404;
  }
}

try {
  throw new ValidationError("Invalid email", "email");

} catch (error) {

  if (error instanceof ValidationError) {
    console.log("Return 400");
  }

  if (error instanceof NotFoundError) {
    console.log("Return 404");
  }
}
```
### 283. Why would you create a custom Error class instead of just using new Error()?

[↑ Back to top](#table-of-contents)
Custom Error classes allow us to create specific error types that inherit from the built-in Error class. This gives us normal Error behavior such as message and stack, while also allowing us to distinguish errors using instanceof. We can additionally attach structured properties such as statusCode, field, or an error code. This makes error handling more reliable and maintainable, especially in backend applications where different errors need different responses.

Custom errors give errors a type, not just a message.



### 284. How do you handle errors with async/await, and what happens when an awaited Promise rejects?

[↑ Back to top](#table-of-contents)
In Promise-based code, handle rejections with .catch(). With async/await, an awaited rejection can be handled using try/catch; if it isn't handled, the async function returns a rejected Promise, and if that rejection has no handler, it becomes an unhandled rejection.

With async/await, I normally use try/catch around the awaited operation. If the Promise passed to await rejects, the rejection is propagated as an exception at the await expression, so control moves to the nearest matching catch block. If the rejection isn't handled inside the function, the async function itself returns a rejected Promise, which must be handled by its caller using another await inside try/catch or .catch(). If nobody handles the rejection, it can become an unhandled Promise rejection.
```js
async function getUser() {
  const response = await fetch("/api/user");

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}

async function main() {
  try {

    const user = await getUser();

    console.log(user);

  } catch (error) {

    console.error("Failed:", error.message);
  }
}

main();
```


### 285. Explain Custom Error Classes

[↑ Back to top](#table-of-contents)
"Custom Error Classes are classes that extend JavaScript's built-in Error class. We call super(message) to initialize the parent Error, and we can set a custom name and add fields such as statusCode, field, or an error code. The major advantage is that we can use instanceof to reliably distinguish different error types and handle them differently. They're especially useful for centralized error handling in Node.js and Express applications."
```js
// Custom Errors + async/await
class DatabaseError extends Error {
  constructor(message) {
    super(message);

    this.name = "DatabaseError";
    this.statusCode = 500;
  }
}

async function getUser() {
  try {
    // Imagine database operation
    throw new Error("MongoDB connection failed");

  } catch (error) {

    throw new DatabaseError(
      "Unable to fetch user"
    );
  }
}
async function main() {
  try {
    await getUser();

  } catch (error) {

    if (error instanceof DatabaseError) {
      console.log("Database problem");
    }
  }
}

main();
```


```js
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = 400;
  }
}

class AuthenticationError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuthenticationError";
    this.statusCode = 401;
  }
}

class AuthorizationError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuthorizationError";
    this.statusCode = 403;
  }
}

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
    this.statusCode = 404;
  }
}

function errorHandler(error) {

  if (error instanceof ValidationError) {
    return {
      status: 400,
      message: error.message
    };
  }

  if (error instanceof AuthenticationError) {
    return {
      status: 401,
      message: error.message
    };
  }

  if (error instanceof AuthorizationError) {
    return {
      status: 403,
      message: error.message
    };
  }

  if (error instanceof NotFoundError) {
    return {
      status: 404,
      message: error.message
    };
  }

  return {
    status: 500,
    message: "Internal Server Error"
  };
}
```

```js
// 1. Create Custom Error Class
class ValidationError extends Error {
  constructor(message) {
    super(message);

    this.name = "ValidationError";
  }
}


// 2. Create a function that uses Custom Error
function validateUser(name, age) {

  if (!name) {
    throw new ValidationError("Name is required");
  }

  if (age < 18) {
    throw new ValidationError("Age must be 18 or above");
  }

  return "User is valid";
}


// 3. Call the function
try {

  const result = validateUser("Priti", 15);

  console.log(result);

} catch (error) {

  // 4. Check whether it is our Custom Error
  if (error instanceof ValidationError) {

    console.log("Custom Error:", error.name);
    console.log("Message:", error.message);

  } else {

    console.log("Unknown Error:", error.message);
  }
}
```

### 286. What's the difference between window.onerror and window.onunhandledrejection?

[↑ Back to top](#table-of-contents)
onerror handles uncaught exceptions; onunhandledrejection handles unhandled Promise rejections.

window.onerror is used to handle uncaught JavaScript exceptions, primarily synchronous errors. window.onunhandledrejection is used to detect Promise rejections for which no rejection handler has been attached. They represent two different error paths in JavaScript. In production applications, both can be used as a last-resort error-monitoring layer to report unexpected failures to systems such as Sentry or Datadog.

```js
window.onerror = function (
  message,
  source,
  line,
  column,
  error
) {
  console.log("Message:", message);
  console.log("Source:", source);
  console.log("Line:", line);
  console.log("Column:", column);
  console.log("Error:", error);
};



window.onunhandledrejection = function (event) {
  console.log("Promise failed");
  console.log("Reason:", event.reason);
};

Promise.reject(
  new Error("API request failed")
);

// Synchronous error
setTimeout(() => {
  throw new Error("Timer error");
}, 1000);

```

```js
// ========================================
// GLOBAL ERROR HANDLING
// ========================================


// 1. Handle uncaught synchronous errors
window.onerror = function (
  message,
  source,
  line,
  column,
  error
) {
  console.error("❌ Global Error");

  console.error("Message:", message);
  console.error("Source:", source);
  console.error("Line:", line);
  console.error("Column:", column);
  console.error("Stack:", error?.stack);
};


// 2. Handle unhandled Promise rejections
window.onunhandledrejection = function (event) {
  console.error("❌ Unhandled Promise Rejection");

  console.error("Reason:", event.reason);
  console.error("Stack:", event.reason?.stack);
};


// ========================================
// TEST 1: Synchronous Error
// ========================================

function testSyncError() {
  throw new Error("Something went wrong!");
}

testSyncError();


// ========================================
// TEST 2: Unhandled Promise Rejection
// ========================================

function testAsyncError() {
  return Promise.reject(
    new Error("API request failed!")
  );
}

testAsyncError();
```


### 287. Why would you catch an error only to re-throw it?

[↑ Back to top](#table-of-contents)
Catch when you can add value; otherwise let the error propagate.

We catch and re-throw an error when we need to add context, perform logging, cleanup, transform the error into a more meaningful application-specific error, or attach additional information. We should preserve the original error using cause when creating a new error. If the current layer cannot meaningfully handle the error, it should let the error propagate rather than swallowing it.
```js
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }

  return a / b;
}

function calculate() {
  try {
    return divide(10, 0);

  } catch (error) {

    console.log("Logging error:", error.message);

    // Re-throw the same error 
    throw error;
  }
}

try {
  calculate();

} catch (error) {

  console.log("Final handler:", error.message);
}
```
```js
async function getUser() {
  try {

    return await database.getUser();

  } catch (error) {

// Create new error with cause
    throw new Error("Failed to load user", {
      cause: error
    });
  }
}
try {

  const user = await getUser();

} catch (error) {

  console.error(error.message);

  console.error(
    "Original:",
    error.cause
  );
}
```

### 288. What is Error Propagation?

[↑ Back to top](#table-of-contents)
Error propagation means:

When an error happens in one function and that function doesn't handle it, the error moves upward to the caller until some catch block handles it.

Errors Can Propagate Upward
```js
/** @format */

async function database() {
  throw new Error("Database failed");
}

async function service() {
  await database();
}

async function controller() {
  await service();
}

async function main() {
  try {
    await controller();
  } catch (error) {
    console.log("Handled:", error.message);
  }
}

main();

```
### 289. finally vs return Interaction

[↑ Back to top](#table-of-contents)
If try returns a value and finally also returns a value, finally wins.
```js
function test() {
  try {
    return "Try";
  } finally {
    console.log("Finally executed");
  }
}

console.log(test());
// Output
// Finally executed
// Try
```
Why?

finally executes before the function actually returns.

But because finally does not have a return, the original try return value is preserved.

  ```js
  // finally overrides try 
  function test() {
  try {
    return "Try";
  } finally {
    return "Finally";
  }
}

console.log(test());//finaly

// try
//  ↓
// return "Try"
//  ↓
// finally executes
//  ↓
// return "Finally"
//  ↓
// "Finally" wins
```
```js
function test() {
  try {
    console.log("Try");
    return 10;
  } catch (error) {
    return 20;
  } finally {
    console.log("Finally");
    return 30;
  }
}

console.log("Result:", test());
// Try
// Finally
// Result: 30

// try executes
//  ↓
// console.log("Try")
//  ↓
// return 10
//  ↓
// finally MUST execute
//  ↓
// console.log("Finally")
//  ↓
// return 30
//  ↓
// 30 becomes final return value
```

```js
function test() {
  const obj = {
    value: 10
  };

  try {
    return obj;
  } finally {
    obj.value = 20;
  }
}

console.log(test());

// Output:

// {
//   value: 20
// }

// Why?

// Because the return value is a reference to the object
```

finally always gets a chance to execute before a try/catch return, throw, or normal completion finishes. If finally itself performs a return, that return overrides the previous completion.








## TypeScript

### 290. TypeScript (overview)


### 291. What are type and interface?

[↑ Back to top](#table-of-contents)

Both are TypeScript features used to describe types.

```js
interface User{
  name:string,
  age:number
}

type User={
  name:string,
  age:number
}

// Both allow
const user:User={
  name:"priti",
  age:23
}

// TypeScript types do NOT exist at runtime.
// TypeScript uses User while checking your code.

// But after TypeScript compiles to JavaScript:

const user = {
  name: "Priti",
  age: 25,
  email:string
};

// The interface disappeared.
// same for type

// type and interface are compile-time constructs, not runtime JavaScript constructs.

if (user instanceof User) {
}

// because User doesn't exist as a JavaScript constructor at runtime.


// if we do 
const user:User={
  name:"priti"
}

// Typescript complains because : age is required



// we want an admin 
interface Admin extends User{
  permission:string[];
}

const admin:Admin={
  name:"priti",
  email:"priti@gmail.com",
  permisssion:["delete","edit"]
}

// The same thing with type 
// you can also use intersection 

type User={
  name:string,
  email:string
}

type Admin= User &{
  permission:string[]
}

// means: User+ permission



// A type can represent things that an interface cannot directly represent.

// Union
type ID= string | number;

let id:ID;
id="abc"//valid
id=12// this also valid

// YOU CAN NOT WRITE 
interface ID extends string | number{} // invalid 


// Primitive Aliases
type UserId= string;
type Age= number;
type isActive=boolean;



// Tuple
type Coordinates = [number,number];
const location:Coordinates= [22.7,78.4]

// Function Type 
type Add= (a:number,b:number)=>number;

const add:Add=(a,b)=>a+b



// But an interface describes object-like structures rather than simply aliasing a primitive.


// Interfaces support declaration merging
interface User {
  name: string;
}

interface User {
  age: number;
}

// Typescript effectively combines them  👇
interface User{
  name:string,
  age:number
}


// BUT Type doesn't merge
type Use={
  name:string,
}
type User={
  age:number
}
// causes an error because the identifier User cannot be redeclared like that.


interface User {
  name: string;
  age: number;
}

// or:

type User = {
  name: string;
  age: number;
};

// Both allow:

const user: User = {
  name: "Priti",
  age: 25
};


interface User {
  name: string;
  email: string;
}

// We want an Admin.

interface Admin extends User {
  permissions: string[];
}

// Now:

const admin: Admin = {
  name: "Priti",
  email: "priti@example.com",
  permissions: ["delete", "edit"]
};


type User = {
  name: string;
  email: string;
};

type Admin = User & {
  permissions: string[];
};

So:

type Admin = User & {
  permissions: string[];
};

// means:

// User
// +
// permissions
// Important interview distinction


// Both can achieve extension-like behavior.

// 6. The BIG advantage of type

// A type can represent things that an interface cannot directly represent.

// Union
type ID = string | number;

// Now:

let id: ID;

id = "abc"; // ✅
id = 123;   // ✅

// This means:

// ID
//  ↓
// string OR number

// You cannot write:

interface ID extends string | number {}

// That's not what interfaces are designed for.

// Primitive aliases

// You can do:

type UserId = string;
type Age = number;
type IsActive = boolean;

// But an interface describes object-like structures rather than simply aliasing a primitive.


interface User {
  name: string;
  age: number;
}

// So:

const user: User = {
  name: "Priti",
  age: 25
};

// works.

// But type doesn't merge

// This:

type User = {
  name: string;
};

type User = {
  age: number;
};

// causes an error because the identifier User cannot be redeclared like that.

// . Why is declaration merging useful?
interface Request{
  user?:User;
}
// Another part of your application can augment it:
interface Request{
  requestId:string
}

// Typescript can merge them 


// extends vs & 

interface User{
  name:string
}
interface Admin extends User{
  role:string
}

// Type 
type User={
  name:string
}
type Admin = User&{
  role:string
}

// Both produce something like 
{
  name: string;
  role: string;
}

// But don't assume extends and & are identical in every edge case.


type Status = "loading" | "success" | "error";

function handleStatus(status: Status) {
  if (status === "loading") {
    // ...
  }
}

type ID = string | number;
type Handler = (event: Event) => void;
```


### 292. What is the difference between type and interface in TypeScript, and when would you use each?

[↑ Back to top](#table-of-contents)
interface and type can both describe object shapes, but they have different capabilities. I generally prefer interface when defining object-oriented or extendable object shapes because interfaces support extends and declaration merging. I use type when I need more flexibility, such as union types, intersection types, primitive aliases, tuples, or function types. Both are compile-time TypeScript constructs and are erased when the code is compiled to JavaScript. So for a normal object model I would usually choose interface, while for unions or more complex type composition I would choose type


I prefer interface for extensible object contracts and type when I need unions, intersections, tuples, primitives, or other complex type composition.


### 293. What are generics in TypeScript, and why would you use them instead of any?

[↑ Back to top](#table-of-contents)
Generics allow us to write reusable and type-safe code that works with different types. Instead of fixing a function to one specific type or using any, we introduce a type parameter such as T. TypeScript can then infer or receive the actual type when the function is used.

For example, function identity<T>(arg: T): T accepts any type but preserves the relationship between the argument and return value. If we pass a string, TypeScript knows the return value is a string; if we pass a number, it knows the return value is a number.

Generics can also have constraints, such as <T extends object> or <K extends keyof T>, which restrict what types are allowed while maintaining type safety. They're commonly used in reusable utilities, API wrappers, collections, and React hooks.

At runtime, the generic type parameter doesn't exist because TypeScript erases type information when compiling to JavaScript.


### 294. What are Generics?

[↑ Back to top](#table-of-contents)
Generics = type parameters.
They let you write code once and make it work safely with many different types.

Without generics, you might lose information:
```js
function identity(arg: any): any {
  return arg;
}
```

Problem: any turns off useful type checking.

With Genrics:
```js
function identity<T>(arg: T): T {
  return arg;
}

// T means : i don't know the type yet . The Caller will provide it 
const result1 = identity<string>("Priti");
const result2 = identity<number>(100);
const result3 = identity<boolean>(true);

// After TypeScript compilation, conceptually:

function identity(arg) {
  return arg;
}

const result = identity("hello");

// The  < T> disappears


// Generic Array Function
function getFirst<T>(items:T[]):T{
  return items[0]
}

// now
const firstNumber = getFirst([10,20,30]);
const firstName=getFirst(["priti","vipin"])


// sometimes you don't want to accept every possible  types

function printName<T>(value:T){
  console.log(value.name)
}

// TypeScript complains
// because T could be :👇👇 
// number
// string
// boolean
// array 
// Nothing guarantee that T has a name 
// So we add a constraint


function printName<T extends {name:string}>(value:T):string{
  return value.name
}

const user={
  name:"priti",
  age:24
}

printName(user)// priti

<T extends object> 
// T must be an object like type 
function process<T extends object>(value:T):T{
  return value;
}

process({name:"priti"})// 
process([1,2,3])//
// object means non-primitive, not necessarily a plain {} object.
// Arrays and functions are also objects in this sense.

// BUT 
process(10)//this won't work
process("hello")//this won't work
process(true)//this won't work

<T, K extends keyof T>

function getProperty<T, K extends keyof T>(
  obj:T,
  key:K
){
  return obj[key]
}

const user={
  name:"priti",
  age:23
}
// typescript sees
// T={name:string,age:number}
// // then
// keyof T becomes: "name"| "age"

getProperty(user,"name");
getProperty(user,"age");
// bUT
getProperty(user,"email")// invalid because email isnt key of user


function getLength<T extends {length:number}>(value:T):number{
  return value.length;
}
getLength("priti")//
getLength([1,2,3])
// because both have length

// Multiple Generic Parameters

function pair<T, U>(first:T,second:U){
  return [first,second]
}
const result = pair("priti",23)

// Genric interface 

interface ApiResponse<T>{
  data:T;
  success:boolean
}

const response:ApiResponse<User>={
  data:{
    name:"priti",
    age:23
  },
  success:true
}

// or 
const response:ApiResponse<string>={
  data:"hello",
  success:true
}



// Genric Api Wrapper 
interface ApiResponse<T>{
  data:T;
  message:string,
  success:boolean;
}

async function fetchData<T>(url:string):Promise<ApiResponse<T>>{
  const response= await fetch(url);
  return response.json()
}

interface User{
  id:number;
  name:string
}

const response =await  fetchData<User>("/api/users")



// Genric React Hook
function useFetch<T>(url:string){}
const {data}= useFetch<User>("/api/users")


// Default Genric Types
<T= string> // this provides a default type

interface Box<T=string>{
  value:T;
}
// if no type is supplied
const box:Box={
  value:"Hello"
}

// Tou can override it 
const numberBox:Box<number>={
  value:100
}

// T extends object does NOT mean "plain JavaScript objec

function process<T extends object>(value: T) {
  return value;
}

allows:

process({ name: "Priti" }); // ✅
process([1, 2, 3]);         // ✅
process(() => {});          // ✅
// because arrays and functions are also non-primitive objects from TypeScript's perspective.

// If you specifically need a particular shape, constrain that shape:

function process<T extends { name: string }>(value: T) {
  return value.name;
}

function identity<T>(value: T) {
  if (T === string) {
    // ❌
  }
}

// You can't do this.

// T is not a runtime JavaScript value.

// If you need runtime checking, JavaScript mechanisms are required:

function process(value: unknown) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}
// unknown is safer than any because you must narrow it before using it.

// T is a placeholder for a type that will be determined later."
function getProperty<T, K extends keyof T>(
  obj: T,
  key: K
): T[K] {
  return obj[key];
}

const product={
  title:"Laptop",
  price:5000,
  inStock:true
}
getProperty(product,"title")// string
getProperty(product,"price")// number
getProperty(product,"inStock")// boolean


// Constraint
<T extends object>
// Restricts T.

// Property constraint
<T extends { name: string }>

// Key constraint
<K extends keyof T>

// K must be a valid key of T.
// indexed access
// T[K] // gets the type of property K
```


Generics do not create runtime type information. They help TypeScript perform compile-time type checking while preserving relationships between input and output types.



### 295. What is the difference between Union and Intersection types in TypeScript?

[↑ Back to top](#table-of-contents)
Union types use | and represent an OR relationship. A value of a union type can be one of several possible types, such as string | number. Because TypeScript doesn't know which member of the union it has at a particular point, we often need type narrowing using typeof, in, instanceof, or discriminated unions.

Intersection types use & and represent an AND relationship. The resulting value must satisfy all the combined types. For example, Admin & User requires all properties from both Admin and User.

Both are primarily compile-time TypeScript constructs and are erased when TypeScript is compiled to JavaScript.


### 296. TypeScript Union (|) & Intersection (&) Types

[↑ Back to top](#table-of-contents)
Union means the value must be valid as at least one type.

Intersection means the value must satisfy all combined types.

Union ( | )        → OR
Intersection ( & ) → AND

```js
let id:string | number;
// means : id can be  string or number 

id="user_101";
id=101;


let value:string | number="hello";

// After type script compilation 
let value = "hello";

// The information  string | number is removed  so js doesn't have a runtime unionType object

value.toUpperCase()

// Union Requires Type Narrowing
// suppose 
function printValue(value:string | number){
console.log(value)//fine
}

// BUT
function printValue(value:string | number){
  console.log(value.toUpperCase())//error because value could be string  could be number toUpperCase() exist on string ,but not number
}

// So we narrow the type
function printValue(value:string | number){
  if(typeof value==="string"){
    console.log(value.toUpperCase())
  }else{
    console.log(value.toFixed(2))
  }
}



function formatId(id: string | number): string {
    if (typeof id === "string") {
        return `ID: ${id.toUpperCase()}`;
    }

    return `ID: ${id.toFixed(0)}`;
}

console.log(formatId("abc")); // ID: ABC
console.log(formatId(123));   // ID: 123


// Common narrowing techniques:

typeof
instanceof
in
equality checks
custom type guards
discriminated unions


// intersection Types &
type Admin={
  name:string;
  permission:string[]
};
type User={
  name:string;
  email:string;
}

type AdminUser= Admin & User;//AdminUser must satisfy both 

const user:AdminUser={
  name:"priti",
  email:"priti@gmail.com",
  permisssion:["read","write"]
}


type A = {
    name: string;
};

type B = {
    age: number;
};

// Union:

type Union = A | B; // An object must have either name or age 

type Intersection = A & B;

type Person = A | B
const person:Person={
  name:"priti"
}

// And
const person:Person={
age:23
}

type User = {
    id: number;
    name: string;
};

type Employee = {
    department: string;
    salary: number;
};

type EmployeeUser = User & Employee;


const employee:EmployeeUser={
  id:101,
  name:"priti",
  department:"Engineering",
  salary:5000
}



type Success={
  status:"success";
  data:string;
};
type ErrorResponse={
  status:"error";
  message:string;
}
type ApiResponse= Success | ErrorResponse

function handleResponse(response:ApiResponse){
  if(response.status==="success"){
    console.log(response.data)
  }else{
    console.log(response.message)
  }
}


// You can still narrow using:

if ("data" in response) {
    console.log(response.data);
}


type Response =
    | {
        status: "success";
        data: string;
      }
    | {
        status: "error";
        message: string;
      };
```

```js
// Type Narrowing Cheat Sheet

// When you have 
string | number 

// you can narrow using: typeof
typeof
if(typeof value=="string"){}

instanceof
if(value instanceof Date){}

in 
if("email" in user){}

Equality
if(value==="success"){
  // value is success
}

// Custom type quard
function isString(value:unknown):value is stirng{
  return typeof value ==="string"
}


// React 
type ButtonProps=
| {
  type:"link";
  href:string;
}
| {
  type:"button";
  onClick:()=>void;
};

function Button(props:ButtonProps){
  if(props.type==="link"){
    return <a href={props.href} >Click</a>
  }
  return <button onClick={props.onClick}>click</button>

  type: "link" | "button"
}


// | asks "which type could this be?", while & asks "what requirements must this satisfy?"
```
### 297. What is a Type Guard in TypeScript, and what is the difference between built-in and user-defined Type Guards?

[↑ Back to top](#table-of-contents)

A Type Guard is a runtime check that allows TypeScript to narrow a value from a broader type, such as a union, into a more specific type. Type Guards are based on JavaScript runtime mechanisms like typeof, instanceof, and in.

TypeScript also supports user-defined Type Guards using a type predicate such as value is User. The function returns a boolean at runtime, but the predicate tells the TypeScript compiler that when the function returns true, the value should be treated as that specific type.
```js
type User = {
    name: string;
};

function isUser(value: unknown): value is User {
    return (
        typeof value === "object" &&
        value !== null &&
        "name" in value
    );
}

function process(value: unknown) {

    if (isUser(value)) {
        console.log(value.name);
    }
}
```

### 298. What is a Type Guard?

[↑ Back to top](#table-of-contents)

A Type Guard is a runtime check that TypeScript uses to narrow a variable from a broader type into a more specific type.

```js
// Suppose TypeScript says a variable can be two different types:
//
function print(value:string | number){
  //value could be string 
  // oor
  // value could be number 
}

// If you try:

function print(value: string | number) {
    console.log(value.toUpperCase());
}

// TypeScript complains because:

// string → has toUpperCase()
// number → does NOT have toUpperCase()

// So we need to narrow the type.

// That's where a Type Guard comes in.


function print(value: string | number) {

    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }

}


let value: string | number = "hello";
// After TypeScript is compiled to JavaScript, the type annotation disappears:

// So Type Guards use actual JavaScript runtime information.
typeof value ==="string";

// typeof is a real javascript operator


// Built-in Type Guards
typeof
instanceof
in
Equality checks
Truthiness checks



// User-Defined Type Guard

type User={
  id:number;
  name:string;
}

type Admin={
  id:number;
  name:string;
  permission:string[];
}

// we can create our own type guard
function isUser(value:User | Admin):value is User{
  return !("permission" in value);
}

function print(value:User | Admin){
  if(isUser(value)){
    console.log(value.name);
  }else{
    console.log(value.permission)
  }
}

value is User 
// This is called a type  predicate.

// What does value is User mean ?


function isUser(value: unknown): value is User {
    return "name" in value;
}

// doesn't mean the function literally returns a User.

// The actual JavaScript return value is:

// true
// or
// false

// value is User  : tells the typescript compiller 
// If this function returns true, treat value as a User in this branch.

if (isUser(value)) {
    // TypeScript knows:
    // value is User
}


// Discriminated Unions
type SuccessResponse={
  data:string[];
}

type ErrorResponse={
  error:string;
}

type Response = SuccessResponse | ErrorResponse;


// create a guard
function isSuccessResponse(response:Response):response is SuccessResponse{
return "data" in response;
}

// use it 

function handleResponse(response:Response){
  if(isSuccessResponse(response)){
    //response-> SuccessResponse
    console.log(response.data);
  }else{
    //response -> ErrorResponse
    console.log(response.error);
  }
}

// Without a guard:

response.data

// is unsafe because ErrorResponse doesn't have data.


// typeof cannot distinguish arbitrary object shapes

type User = {
    name: string;
};

type Product = {
    price: number;
};

function print(value: User | Product) {

    if (typeof value === "object") {
        console.log(value);
    }

}

User | Product

// It still can't determine whether it's:

// User

// or:

// Product

// because both are JavaScript objects.

// Use in instead:


function print(value: User | Product) {

    if ("name" in value) {

        // value → User
        console.log(value.name);

    } else {

        // value → Product
        console.log(value.price);

    }
}

// typeof distinguishes primitive categories, but it does not distinguish object shapes.

// Safe check is 
function isUser(value: unknown): value is User {

    return (
        typeof value === "object" &&
        value !== null &&
        "name" in value
    );
}

// asserts value is User

// An assertion function doesn't normally return true/false.

// Instead, it throws if the condition isn't satisfied.

type user={
  name:string;
}

function assertIsUser(value:unknown): asserts  value is User{
  if(
    typeof value !=="object" ||
    value ===null || 
    !("name" in value)
  ){
    throw new Error("Not a USer")
  }
}

function process(value: unknown) {

    assertIsUser(value);

    // TypeScript knows:
    // value → User

    console.log(value.name);
}

// Type predicate
function isUser(value: unknown): value is User  //true / false

function assertIsUser(
    value: unknown
): asserts value is User

// does:👇
// valid → continue
// invalid → throw



```


### 299. What are TypeScript Utility Types (Partial, Pick, Omit, Record, ReturnType, Awaited)?
Utility Types are built-in TypeScript type transformations that allow us to derive new types from existing types without manually rewriting them. They work primarily at compile time and don't add runtime behavior to JavaScript.

Partial<T> makes all properties optional, which is useful for update objects.

Required<T> makes all properties required.

Readonly<T> prevents reassignment of properties through TypeScript's type system.

Pick<T, K> creates a type containing only selected properties, while Omit<T, K> creates a type excluding selected properties.

Record<K, V> creates an object type where keys have type K and values have type V.

ReturnType<F> extracts a function's return type, and Parameters<F> extracts its parameter types as a tuple.

Awaited<T> unwraps Promise-like types. A common pattern is Awaited<ReturnType<typeof fetchData>> to obtain the resolved value returned by an async function."



### 300. What are Utility Types?

[↑ Back to top](#table-of-contents)
[↑ Back to top](#table-of-contents)
Utility Types are built-in TypeScript helpers that let you transform existing types into new types.

TypeScript Utility Types operate at compile time. They transform or derive types for static type checking, and generally have no runtime JavaScript behavior.


```js
// Instead of writing:

type User = {
  name: string;
  age: number;
  email: string;
};

// and manually creating many variations:

type PartialUser = {
  name?: string;
  age?: number;
  email?: string;
};

// typescript gives us 
type partialUser= Partial<User>

Partial<T>
Required<T>
Readonly<T>
Pick<T, K>
Omit<T, K>
Record<K, V>
ReturnType<F>
Parameters<F>
Awaited<T>


Partial<T>  // Makes every property optional
type User = {
  name: string;
  age: number;
  email: string;
};

type PartialUser = Partial<User>;

// Equivalent to :
type PartialUser = {
  name?: string;
  age?: number;
  email?: string;
};

// useful for update function
function updateUser(id:string,update:Partial<User>){
  //update only provided properties
}

updateUser("123",{
  name:"priti"
})
updateUser("123",{
  age:23
})

// You don't need to provide all properties


Required<T>  // The opposite of Partial
//It makes every property required

type User = {
  name?: string;
  age?: number;
};

type CompleteUser = Required<User>;

// Equivalent to :👇
type CompleteUser={
  name:string;
  age:number;
}

const user:ComleterUser={
  name:"priti",
  age:23
}
// BUT 
const user:CompleteUser={
  name:"priti"
}// this is invalid because age is required 



Readonly<T> // Makes properties readonly
type User = {
  name: string;
  age: number;
};

type ReadonlyUser = Readonly<User>;

const user: ReadonlyUser = {
  name: "Priti",
  age: 25
};
// this is allowed 👇👇 
console.log(user.name)
// BUT
user.name="vipin"// typescript gives error


// Readonly does not make the object deeply immutable.

type User = {
  name: string;
  skills: string[];
};

const user: Readonly<User> = {
  name: "Priti",
  skills: ["JS"]
};

// this is forbidden
user.name="vipin"

// But this can still be allowed👇👇 
user.skills.push("React")

// Because the property reference is readonly , not necessarily the nested object.



Pick<T, K> // select only specific propertes.


type User ={
  id:number;
  name:string;
  email:string;
  password:string;
}

type PublicUser= Pick<User, "id" | "name" | "email" >


type PublicUser={
  id:number;
  name:string;
  email:string;
}

// password is excluded


Omit<T , K> // opposite of Pick 
// Give me everything except these properties.

type User ={
  id:number;
  name:string;
  email:string;
  password:string;
}

const  SafeUser= Omit<User, "password">;

type SafeUser={
    id:number;
  name:string;
  email:string;
}

// Pick vs Omit 
// pick keeps specificed  properties
// omit removes specified properties


Record<K, V> // Record creates an object type whose keys have  a specific type and whose values have another type.


type UserRoles = Record<string, string>;

const role:UserRole={
  priti:"admin";
  vipin:"user";
  amit:"editor"
}

type Role = "admin" | "user" | "editor";

type Permissions = Record<Role, boolean>;

const permissions: Permissions = {
  admin: true,
  user: true,
  editor: false
};//This is extremely useful for dictionaries/maps/configuration objects.


ReturnType<F> //Extracts the return type of a function

function getUser(){
  return {
    id:1,
    name:"priti"
  }
}

type User = ReturnType<typeof getUser>

// Typescript infers
type User={
  id:number;
  name:string;
}

// why typeof ? ReturnType expects a function type,

Parameters<F> //Extracts the function's parameter types as a tuple

function createUser(
  name:string,
  age:number,
  isAdmin:boolean
){}

type Params= Parameters<typeof createUser>;

type Params = [
  name: string,
  age: number,
  isAdmin: boolean
];// Parameters returns a tuple, not an object.

// use it like 
const args: Parameters<typeof createUser> = [
  "Priti",
  25,
  true
];

Awaited<T> // Awaited<T> unwraps Promise-like types.

type A = Awaited<Promise<string>>;

string

type B = Awaited<Promise<number>>;

// Result:

number

// Nested Promise:

type C = Awaited<Promise<Promise<string>>>;

// Result:

string

async function getUser() {
  return {
    id: 1,
    name: "Priti"
  };
}

type User = Awaited<ReturnType<typeof getUser>>;
```


### 301. What are Conditional Types in TypeScript, and what is distributive behavior?

[↑ Back to top](#table-of-contents)
Conditional Types allow TypeScript to choose one type or another based on whether a type satisfies a constraint. Their syntax is T extends U ? X : Y, which is similar to a ternary operator but operates at the type level rather than runtime.

When the checked type is a naked generic type parameter and receives a union, the conditional type becomes distributive. For example, T extends U ? X : Y applied to A | B is evaluated separately for A and B, and the results are combined into a union.

This behavior is used by built-in utility types such as Exclude, Extract, and NonNullable.

If we don't want distribution, we can wrap the type parameter, commonly as [T] extends [U], which causes TypeScript to evaluate the union as a whole.


```js
// condition ? valueIfTrue : valueIfFalse

// Typescript 
T extends U ? X: Y



// Does type T satisfy/extend type U?"

// If yes → return X.

// If no → return Y.

type IsString<T>= T extends string ? true: false;

type A = IsString<string>//true

type B = IsString<number>//false

// There is essentially no runtime code generated for the conditional type.

// here extends does not mean class inheritance

// it asks whether T is assignable to U 

type Test<T> = T extends string ? "Yes" : "No";

type A= Test<"hello">// Yes



// let's build a type that check wether something is an array 

type IsArray<T> = T extends any[] ? "Arrary" : "Not Array";

type A = IsArray<string[]>// Array;
type A = IsArray<number>// Not Array;
type A = IsArray<[string,number]>// Array ;



type MyExclude<T, U> = T extends U ? never: T;

type Role = "admin" | "user"  | "guest";
type Result =  MyExclude<Role, "guest">// 



// MyExclude<"admin" | "user" | "guest", "guest">

// ↓

// MyExclude<"admin", "guest">
// |
// MyExclude<"user", "guest">
// |
// MyExclude<"guest", "guest">



type Test<T > = T extends string ? "String" : "Other" ;

type Result = Test<string | number>//
//"String" | "Other"


// BUT 
type Test<T> = [T] extends [string] ? "String" :"Other";

type Result = Test<string | number>
//Other  
//Because we wrapped T in a tuple:


// Distributive
T extends U ? X: Y;

//Non- Distributive
[T] extends [U] ? X:Y



type Message<T> = T extends {message:string} ? T["message"]: never;

type A Message<
{message:"Hello"} |
{message:"world"} |
{error:number}
>;

```

### 302. What are mapped types in TypeScript, and how are they different from JavaScript's map()?

[↑ Back to top](#table-of-contents)

Mapped types are a TypeScript type-system feature that allows us to create a new type by iterating over the keys of an existing type and transforming their properties.

```js
type NewType<T> = {
  [K in keyof T]: SomeTransformation;
};
```
keyof T gets the keys of the type, K in keyof T iterates over those keys, and T[K] accesses the corresponding property's type.

Mapped types can also modify property modifiers using readonly, -readonly, ?, and -?.

They are evaluated at compile time and do not exist in the generated JavaScript.
For example, Partial<T> is conceptually implemented as:
```js
type Partial<T> = {
  [K in keyof T]?: T[K];
};
```

This is different from JavaScript's Array.prototype.map(), which operates on actual runtime array values. Mapped types operate on TypeScript types at compile time



### 303. TypeScript Mapped Types

[↑ Back to top](#table-of-contents)
A Mapped Type takes an existing type and transforms each property according to a rule.

```js
type NewType<T> = {
  [K in keyof T]: NewType;
};
```

```js
type User={
  name:string;
  age:number;
}
type UserOptional= {
  [K in  keyof User]?: User[K]
}
// Result 
type UserOptional = {
  name?: string;
  age?: number;
};


// keyof 
type User={
  name:string;
  age:number;
  email:string;
}

// keyof User produces a union of the property names:

type Keys=  keyof User;

// type Keys= "name" | "age" | "email"

// because mapped types iterate over these keys.

//K in keyof User👇
//K = "name"
// K = "age"

//T[K]
//User["name"] // string
//User["age"]// gives number

// type UserOptional = {
//   name?: string;
//   age?: number;
// };/ is erased when TypeScript compiles to JavaScript.

// There is no runtime equivalent like:

for (const key of User) {
   ...
}

// because User is a type, not a runtime object.



type User = {
  name: string;
  age: number;
  email: string;
};

type UserFlags = {
  [K in keyof User]: boolean;
};

// The result is:

type UserFlags = {
  name: boolean;
  age: boolean;
  email: boolean;
};
// usage👇 
const flags: UserFlags = {
  name: true,
  age: false,
  email: true
};



type User = {
  id: number;
  name: string;
  email: string;
};

type UpdateUser = {
  [K in keyof User]?: User[K];
};

// Result:

type UpdateUser = {
  id?: number;
  name?: string;
  email?: string;
};

const update:UpdateUser={
  name:"priti"
}// valid 


function updateUser(id:number,updates:UpdateUser){
  //update only supplied fields
}

// you could call
updateUser(10,{
  name:"priti"
})
// or
updateUser(10, {
  email: "new@email.com"
});
// or
updateUser(10, {
  name: "Priti",
  email: "new@email.com"
});


// The ? modifier

// Mapped types allow you to manipulate property modifiers.

// Add optional
type Optional<T> = {
  [K in keyof T]?: T[K];
};



// Remove optional

// Use:   -->  -?
type User = {
  name?: string;
  age?: number;
};

type RequiredUser = {
  [K in keyof User]-?: User[K];
};
// Result 
type RequiredUser={
  name:string;
  age:number;
}



// Add readonly
type ReadonlyUser<T> = {
  +readonly [K in keyof T]: T[K];
};

// The + is optional.

// This is equivalent to:👇

type ReadonlyUser<T> = {
  readonly [K in keyof T]: T[K];
};

// Remove readonly 
// use-->  -readonly

type User = {
  readonly id: number;
  readonly name: string;
};

type MutableUser = {
  -readonly [K in keyof User]: User[K];
};

const user:MutableUser={
  id:1,
  name:"priti",
}
user.name="vipin"
```


### 304. What are Template Literal Types in TypeScript, and how do they work with union types?

[↑ Back to top](#table-of-contents)
Template Literal Types allow TypeScript to construct string literal types using template-string syntax at the type level. They are similar in syntax to JavaScript template literals, but they operate during type checking rather than runtime execution.


### 305. Template Literal (TS)

[↑ Back to top](#table-of-contents)

```js
type EventName = `on${string}`;

// EventName can be any string that starts with "on"

let event:EventName;

event= "onClick" //
event= "onMouseMove"
event="onSomething"


// javascript template literal creats a VALUE at Runtime typeScript templete literal creares a TYPE at complie time


type Method= "get" | "post";
type Resource= "user" | "post";

type APIEndpoint= `${Method}/${Resource}`

// typescript effectivly genrates:
"get/user"
"get/post"
"post/user"
"post/post"

const endpoint:APIEndpoint="get/user"// 


// Capitalize<T> is a built-in TypeScript utility type.

// It capitalizes the first character of a string literal type.

type A= Capitalize<"user">;
//User

type Methods= `get${Capitalize<"user" | "post">}`;

//"getUser" | "getPost"

const resource = "user";

const method = `get${resource[0].toUpperCase()}${resource.slice(1)}`;

console.log(method);


type Result = Uppercase<"hello">;

type Result = Lowercase<"HELLO">;
type Result = Uncapitalize<"Hello">;

type Event = "click" | "change" | "submit";
type EventHandler = `on${Capitalize<Event>}`;

```




### 306. enum vs const enum vs Union Types

[↑ Back to top](#table-of-contents)
enum exists at runtime. const enum is usually erased and inlined. Union types exist only at compile time.

### 307. What's the difference between enum, const enum, and union types in TypeScript?

[↑ Back to top](#table-of-contents)

A regular enum generates a JavaScript object at runtime, so it has runtime overhead but can be useful when I need an actual runtime value or namespace.

A const enum is designed to be erased at compile time, with its members generally inlined into the generated JavaScript, so it avoids the runtime enum object and can reduce generated code.

A union type such as "up" | "down" exists only at compile time. It is completely erased from JavaScript and therefore has no runtime overhead.

In modern TypeScript, I generally prefer literal union types when I only need type safety because they are simpler, tree-shakeable, and work well with modern module tooling. I would use a regular enum when I specifically need a runtime object, and use const enum carefully because some toolchains and configurations have compatibility limitations.


```js
enum Direction {
  Up,
  Down,
  Left,
  Right
}
// const enum
const enum Direction {
  Up,
  Down,
  Left,
  Right
}
// Union type
type Direction = "up" | "down" | "left" | "right";

// They look similar conceptually, but their runtime behavior is very different.

// TypeScript complies this roughly into 
var Direction;

(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));

console.log(Direction.Up);

// So at runtime

Direction.up // 0
Direction.down//1


enum Direction {
  Up,
  Down,
  Left,
  Right
}

function move(direction: Direction) {
  console.log(direction);
}

move(Direction.Up);//0

Direction.Up

// is a real runtime value.

// Conceptually:

Direction = {
  Up: 0,
  Down: 1,
  Left: 2,
  Right: 3
};



// String Enums

// You can also use strings:

enum Direction {
  Up = "up",
  Down = "down",
  Left = "left",
  Right = "right"
}

console.log(Direction.Up);//up


// The runtime object still exists.

// So:

// Direction.Up

// is available in JavaScript.

// This is useful when you genuinely need a runtime namespace/object of constants.


// const enum

const enum Direction {
  Up,
  Down,
  Left,
  Right
}

console.log(Direction.Up);
// becomes:👇

console.log(0);

// There is no need to create the Direction JavaScript object.

// TypeScript can replace Direction.Up with its actual value during compilation.


enum Status {
  Loading,
  Success,
  Error
}

console.log(Status.Success);


const enum Status {
  Loading,
  Success,
  Error
}

console.log(Status.Success);
// becomes 
console.log(1)



enum Role {
  Admin = "admin",
  User = "user"
}

// Exists:

TypeScript compile time ✅
JavaScript runtime      ✅



const enum Role {
  Admin = "admin",
  User = "user"
}

TypeScript compile time ✅
JavaScript runtime      ❌




enum Direction {
  Up = "up",
  Down = "down",
  Left = "left",
  Right = "right"
}

console.log(Object.values(Direction));//["up", "down", "left", "right"]
//works because Direction is a javascript object 

// ["up", "down", "left", "right"]



// If you need to iterate over the values at runtime, a plain union type alone isn't enough.

// You could instead explicitly create a runtime array:


const directions = ["up", "down", "left", "right"] as const;

type Direction = typeof directions[number];

console.log(directions);

// Now you get both:

// Runtime values
//        +
// Compile-time union



enum Status {
  Loading,
  Success,
  Error
}

console.log(Status.Success);//1 
console.log(Status[1]);// Success

// Numeric enums generate reverse mappings.

// Conceptually:

Status = {
  Loading: 0,
  Success: 1,
  Error: 2,

  0: "Loading",
  1: "Success",
  2: "Error"
};

Object.keys(Status);


// Use regular enum when you genuinely need a runtime object 

enum Permission {
  Read = "read",
  Write = "write",
  Delete = "delete"
}

function hasPermission(permission: Permission) {
  return Object.values(Permission).includes(permission);
}
```

regular enum
→ runtime object
→ runtime lookup
→ extra emitted JS

const enum
→ compile-time replacement
→ no enum object
→ less emitted JS






### 308. What is the difference between any, unknown, and never in TypeScript?

[↑ Back to top](#table-of-contents)

any disables TypeScript's type checking for a value, so I can access properties and call methods without narrowing, but it sacrifices type safety.

unknown is the type-safe alternative to any. It can hold any value, but I cannot use that value until I narrow or validate its type.

never represents values that can never occur. It is commonly used for functions that never return, such as functions that always throw, and for exhaustive checks in discriminated unions.

So my mental model is: any means trust me, unknown means prove it, and never means impossible.


```js
function process(value: unknown) {
    if (
        typeof value === "object" &&
        value !== null &&
        "name" in value
    ) {
        console.log(value.name);
    }
}



function print(value: unknown) {
    if (typeof value === "string") {
        console.log(value.length);
    }
}

function handle(value: unknown) {
    if (value instanceof Date) {
        console.log(value.getTime());
    }
}


function handle(value: unknown) {
    if (
        typeof value === "object" &&
        value !== null &&
        "name" in value
    ) {
        console.log(value.name);
    }
}

// custom type guard
type User = {
    name: string;
    age: number;
};

function isUser(value: unknown): value is User {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    return (
        "name" in value &&
        "age" in value
    );
}
function printUser(value: unknown) {
    if (isUser(value)) {
        console.log(value.name);
        console.log(value.age);
    }
}

```

