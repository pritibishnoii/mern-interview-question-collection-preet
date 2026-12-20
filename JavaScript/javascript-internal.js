// Tumhara code (text)
//    │
//    ▼
// ① JS Engine milta hai (V8 / SpiderMonkey)
//    │
//    ▼
// ② PARSING        → tokens → AST → SyntaxError check
//    │
//    ▼
// ③ COMPILATION    → bytecode (+ JIT optimization)
//    │
//    ▼
// ④ GLOBAL EXECUTION CONTEXT banta hai
//    ├── Creation phase   → memory setup  (hoisting, TDZ yahin se)
//    └── Execution phase  → line by line run
//           │
//           ▼
// ⑤ Function call → naya Function Execution Context → CALL STACK par push
//    ├── Creation phase   (params, var, let, this, outer ref = lexical scope)
//    └── Execution phase  (scope chain se variable lookup)
//           │
//           ▼
// ⑥ Function return → stack se pop → closures bach jaate hain → Garbage Collection

// Ab ek-ek step deeply dekhte hain.

// ① JS Engine aur Runtime

// JS code khud nahi chalta. Use chalata hai JS Engine:

// Chrome / Node.js → V8
// Firefox → SpiderMonkey
// Safari → JavaScriptCore

// Engine ek runtime environment ke andar rehta hai:

// Browser extra cheezein deta hai: window, document, setTimeout, fetch
// Node.js extra cheezein deta hai: fs, process, require

// ⚠️ setTimeout JS language ka part nahi hai. Wo browser/Node ka diya hua feature hai. JS engine mein sirf language ke rules, call stack aur memory heap hote hain.


// Engine ke 2 main parts:

// ┌─────────────────────────────────┐
// │   MEMORY HEAP                   │  ← objects, functions, Lexical Environments yahan rehte hain
// ├─────────────────────────────────┤
// │   CALL STACK                    │  ← Execution Contexts yahan stack hote hain
// └─────────────────────────────────┘




// ② Parsing (sabse pehla step) 📖
// Engine sabse pehle poori file ko text ki tarah padhta hai.

// 2a. Tokenizing
// Code ko chhote tukdon (tokens) mein toda jaata hai:

// let age = 25;
// // → [let] [age] [=] [25] [;]
// 2b. AST (Abstract Syntax Tree) banana
// Tokens se ek tree banta hai jo engine samajhta hai:

// VariableDeclaration (kind: let)
//  └── VariableDeclarator
//       ├── id: age
//       └── init: 25


// 2c. Grammar check (early errors)
// Agar koi rule toota, toh SyntaxError, aur poori script reject ho jaati hai. Ek bhi line nahi chalti:

console.log("hello");   // ye bhi print nahi hoga!
let x = 1;
let x = 2;              // SyntaxError: Identifier 'x' has already been declared


// 💡 Important: isi parsing ke time JS ko pata chal jaata hai ki kaun sa function kis ke andar likha hai. Yahi nesting aage chalke lexical scope banti hai. Scope code likhte waqt hi fix ho jaata hai, run hote waqt nahi.



// ③ Compilation ⚙️
// “JS interpreted language hai” poora sach nahi hai. Modern engines JIT (Just-In-Time) compilation karte hain:

// AST ──► Interpreter (V8: Ignition) ──► Bytecode ──► run hona shuru
//                                             │
//                     jo code baar-baar chalta hai ("hot code")
//                                             ▼
//                      Optimizing compiler (V8: TurboFan) ──► fast machine code


// Interview ke liye itna kaafi hai: "JS JIT-compiled hai. Pehle parse hota hai, phir bytecode banta hai, aur hot code ko optimize karke machine code banaya jaata hai."



// ④ Global Execution Context (GEC) 🌍

// Ab code run hona shuru hota hai. Sabse pehle engine ek Global Execution Context banata hai aur use Call Stack par daalta hai.

// Execution Context kya hai?

// Ye ek "environment" hai jisme code chalta hai. Har EC ke paas hota hai:

// Execution Context
// ├── Lexical Environment     → let / const / class  (block-aware)
// ├── Variable Environment    → var + function declarations
// └── this binding

// Aur har Lexical Environment ke 2 parts hain:

// Lexical Environment
// ├── Environment Record  → is scope ke variables
// └── Outer reference     → parent scope ka pointer   (null for global)

// Har Execution Context 2 phases mein chalta hai 👇


// ④-A. Creation Phase (memory phase) 🧠

// Abhi tak ek bhi line execute nahi hui. Engine sirf scan karta hai aur memory taiyaar karta hai.

// Global creation phase mein ye hota hai:

// Global object banta hai (browser mein window, Node mein global)
// this = global object (browser mein this === window)
// Outer reference = null (global ke upar koi scope nahi)
// Saare declarations scan karke memory mein entry banti hai:



// Declaration	Memory mein value
// var x	undefined
// let x / const x	uninitialized ⛔
// function f(){}	poora function
// class C{}	uninitialized ⛔


// 👉 Yahi HOISTING hai

// Hoisting = creation phase mein declarations ke liye pehle se memory ban jaana. Code upar move nahi hota, bas memory pehle ban jaati hai.

// 👉 Yahi se TDZ shuru hota hai

// let/const memory mein hain (hoisted hain), lekin uninitialized hain. Jab tak unki declaration line execute nahi hoti, wo Temporal Dead Zone mein rehte hain. Wahan access karoge toh ReferenceError aayega.

// Global level ka ek hidden detail
var a = 1;
let b = 2;

console.log(window.a);   // 1         ← var global object ki property ban jaata hai
console.log(window.b);   // undefined ← let alag "script scope" mein rehta hai



// ④-B. Execution Phase ▶️

// Ab code line by line chalta hai:

// var x = 10; → memory mein undefined ko 10 se replace
// let y = 20; → y initialize hua, TDZ khatam
// function f(){} wali line → skip (creation phase mein already ho chuka)
// f() call → naya Function Execution Context banta hai (step ⑤)


// 🔑 var, let, const (ab inko poori picture mein dekho)
// /       / 	var	            let	            const
// Scope	Function	Block {}	Block {}
// Hoisted? 	✅	       ✅	✅
// Creation phase value	undefined	uninitialized (TDZ)	uninitialized (TDZ)
// Declaration se pehle access	undefined	ReferenceError	ReferenceError
// Re-declare	✅	❌	❌
// Re-assign	✅	✅	❌
// Global mein window property banta hai?	✅	❌	❌
// Declare karte waqt value zaroori?	❌	❌	✅

// const binding ko lock karta hai, value ko nahi. const obj = {} ke baad obj.a = 1 chalega, lekin obj = {} nahi chalega.


// Block scope internally: jab engine kisi { } block mein ghusta hai jisme let/const hain, toh wo us block ke liye naya chhota Lexical Environment banata hai. var us block environment ko skip karke seedha function ke environment mein chala jaata hai. Isi wajah se var block ko ignore karta hai.




// ⑤ Function call: naya Execution Context 📞

// Jab bhi koi function call hota hai:

// Naya Function Execution Context (FEC) banta hai
// Wo Call Stack par push hota hai
// Uska bhi creation phase chalta hai, phir execution phase
// Function ke creation phase mein extra cheezein
// Parameters memory mein (jo argument nahi diya wo undefined)
// arguments object (sirf normal functions mein, arrow mein nahi)
// this set hota hai: kaise call hua uske basis par
// Function ke andar ke var → undefined, let/const → TDZ, inner functions → poore
// Outer reference = function.[[Environment]] ⭐ (ye agla section hai)


// Call Stack ko live dekho
function first() {
  second();
  console.log("first done");
}
function second() {
  console.log("second done");
}
first();


// Step 1        Step 2         Step 3          Step 4        Step 5
// ┌───────┐    ┌────────┐    ┌────────┐     ┌────────┐    ┌───────┐
// │              │    │                │    │ second       │     │        │    │       │
// │              │    │ first          │    │ first        │     │ first  │    │       │
// │ GEC       │    │ GEC        │    │ GEC    │     │ GEC    │    │ GEC   │
// └───────┘    └────────┘    └────────┘     └────────┘    └───────┘
//  start      first() call  second() call  second pop    first pop


//  LIFO (Last In, First Out). Jo last mein aaya, wo pehle niklega.

// Stack bahut bhar gaya (jaise infinite recursion) toh: RangeError: Maximum call stack size exceeded (stack overflow).



// ⑥ Lexical Scope: [[Environment]] ka secret 🎂
// Jab koi function create hota hai (call nahi, create), JS uske andar ek hidden property set karta hai:

// function.[[Environment]] = jis scope mein function LIKHA gaya, uska Lexical Environment
// Aur jab wo function call hota hai:

// naya LexEnv.outer = function.[[Environment]]    ← caller ka scope NAHI

// Yahi lexical scope hai: scope is baat se decide hota hai ki function kahan likha gaya, na ki kahan call hua.
let x= "global";
function printx(){console.log(x);}// global me likha gaya 

function test(){
    let x= "local";
    printx();
}

test()// "global"

// printX LexEnv ──outer──► Global { x: "global" }
                        //  (test ka scope chain mein hai hi nahi)


// ⑦ Scope Chain: variable dhoondhne ka process 🔍
// Jab code kisi variable ko use karta hai, engine dhoondhta hai:

// 1. Current scope ka Environment Record mein?   → mila? STOP ✅
// 2. Nahi → outer reference follow karo → parent mein? → mila? STOP ✅
// 3. Nahi → aur upar → ... → Global
// 4. Global mein bhi nahi → outer = null → ReferenceError: x is not defined ❌



let a=1;
function outer(){
    let b=2;
    function inner(){
        let c=3;
        console.log(a+b+c);// 6
    }
    inner();
}
outer();

// ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
// │ inner { c }  ````````````│ ──► │ outer { b }  │ ──► │ Global { a } │ ──► null
// └──────────────┘     └──────────────┘     └──────────────┘


// ⚠️ Chain sirf andar se bahar jaati hai. Parent kabhi child ke variables nahi dekh sakta.


// ⑧ Shadowing 👥
// Agar inner scope mein same naam ka variable hai, toh scope chain wahin ruk jaati hai aur outer wala chhup jaata hai:

let name = "outer";
function f() {
  let name = "inner";
  console.log(name);   // "inner" (outer chhup gaya)
}
// Illegal shadowing:

let a = 1;
{ var a = 2; }   // ❌ SyntaxError: var bahar nikal ke let a se takraya



// Classic trap (hoisting + shadowing ek saath):

var x = "global";
function show() {
  console.log(x);          // undefined 😲
  if (false) { var x = "vipin"; }
}
show();

// show ke creation phase mein var x hoist hua (if ignore), toh ek local x = undefined bana jo global x ko shadow kar deta hai.


// ⑨ Function return aur Closure 🎒
// Normal case
// Function khatam hua → uska EC stack se pop → uska Lexical Environment ab kisi ke kaam ka nahi → Garbage Collector use memory se hata deta hai.

// Closure case
function createCounter() {
  let count = 0;
  return function () {
    return ++count;
  };
}

const counter = createCounter();   // createCounter khatam, stack se pop
counter();   // 1
counter();   // 2

// Call Stack: (createCounter gone ✅)

// Heap:
// counter ──[[Environment]]──► { count: 2 }   ← abhi bhi zinda hai!



// Returned function ka [[Environment]] abhi bhi createCounter ke Lexical Environment ko point kar raha hai. GC sirf unreferenced cheezein hatata hai, toh ye environment bach jaata hai.


// Closure = function + uska lexical environment. Isse function apne outer variables ko, outer function ke khatam hone ke baad bhi use kar paata hai.


// Closure variable yaad rakhta hai, value nahi
// for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));   // 3 3 3
// for (let i = 0; i < 3; i++) setTimeout(() => console.log(i));   // 0 1 2
// var → poore loop mein ek hi i, teeno closures wahi share karte hain
// let → har iteration ka naya Lexical Environment, toh har closure ka apna i

// Execution Context stack par rehta hai aur jaldi chala jaata hai. Lexical Environment heap par rehta hai aur tab tak zinda rehta hai jab tak koi use reference kare. Closure isi difference ki wajah se possible hai.



//  Full walkthrough: sab kuch ek example mein
var greeting = "Hi";
let user = "Vinay";

function makeGreeter(prefix) {
  var count = 0;
  return function greet() {
    count++;
    return `${prefix} ${user} #${count}`;
  };
}

const g = makeGreeter(greeting);
console.log(g());
console.log(g());


// ① Parsing: grammar sahi hai ✅. Nesting note hui: greet → makeGreeter ke andar → global ke andar.


// ② GEC creation phase:

// Global Record:
//   greeting    → undefined
//   user        → <uninitialized>  (TDZ)
//   makeGreeter → function  ([[Environment]] = Global)
//   g           → <uninitialized>  (TDZ)
// this = window,  outer = null


// ③ GEC execution phase:

// greeting = "Hi"
// user = "Vinay"            (TDZ khatam)
// makeGreeter(...) call ↓


// ④ makeGreeter("Hi"): FEC push

// Creation:
//   prefix → "Hi"
//   count  → undefined
//   outer  → Global   (makeGreeter.[[Environment]])
// Execution:
//   count = 0
//   greet function bana → greet.[[Environment]] = makeGreeter ka LexEnv
//   return greet



// ⑤ makeGreeter pop, lekin uska LexEnv { prefix, count } heap par bacha, kyunki greet use point kar raha hai. 🎒

// ⑥ g = greet (TDZ khatam)

// ⑦ g() call, pehli baar:


// greet LexEnv { } ──► makeGreeter LexEnv { prefix:"Hi", count:0 } ──► Global { user:"Vinay" }

// count  → greet mein? ❌ → makeGreeter mein ✅ → count = 1
// prefix → makeGreeter mein ✅
// user   → greet ❌ → makeGreeter ❌ → Global ✅
// → "Hi Vinay #1"

// ⑧ g() dobara → same count variable → "Hi Vinay #2"

// Is ek example mein ye sab aa gaya: parsing → GEC → creation phase → hoisting → TDZ → execution → call stack → FEC → lexical scope → scope chain → closure → variable reference. ✅


// ⑩ Aage kya aata hai (async)

// Call stack ek time par ek hi kaam karta hai (JS single-threaded hai). setTimeout, fetch, Promises jaise kaam browser ko de diye jaate hain, aur unke callbacks baad mein Event Loop ke through stack par aate hain (microtasks pehle, macrotasks baad mein). Ye agla bada topic hai.


// JS code kaise execute hota hai?" answer

// "Sabse pehle engine code ko parse karta hai: tokens, phir AST, aur SyntaxError check. Phir code bytecode mein compile hota hai, aur JIT hot code ko optimize karta hai. Execution ke liye pehle Global Execution Context banta hai aur call stack par jaata hai. Har execution context ke do phases hote hain. Creation phase mein var ko undefined milta hai, function declarations ko poora function, aur let/const uninitialized rehte hain. Isi ko hoisting kehte hain, aur isi se TDZ banta hai. Execution phase mein code line by line chalta hai. Har function call ek naya execution context call stack par push karta hai, jiska outer reference us scope ki taraf hota hai jahan function likha gaya tha. Yahi lexical scope hai, aur variable lookup scope chain ke through hota hai. Function return hone par uska context pop ho jaata hai, lekin agar koi inner function uske environment ko reference kar raha hai toh wo environment heap par bacha rehta hai. Yahi closure hai."












// What is type coercion?
// Type coercion is the automatic conversion of a value from one data type to another during an operation.

// JavaScript supports two forms of type conversion:
// Implicit conversion (coercion)	Explicit conversion
// Automatically performed by JavaScript	Intentionally performed by the developer
// "10 + ""20"""	"Number(""20"")"
// "Result: ""1020"""	Result: 20
// There are three major categories of type conversion:
// - String conversion
// - Numeric conversion
// - Boolean conversion
// 2. Important rules of type coercion
// Rule 1: Addition operator (+)
// For primitive operands, if either operand is a string, JavaScript converts the other operand into a string and performs concatenation.

// Otherwise, it generally performs numeric addition.
10 + "20"       // "1020"
"10" + 20       // "1020"
10 + 20         // 30
"10" + true     // "10true"
10 + true       // 11
10 + false      // 10
10 + null       // 10
10 + undefined  // NaN


// Remember that + serves two purposes: numerical addition and string concatenation. BigInt and Symbol have additional restrictions.
// Rule 2: Arithmetic operators (-, *, /, %, **)
// These operators require numeric operands. JavaScript attempts to convert non-numeric primitive values into numeric values.
"20" - 10      // 10
"5" * "2"      // 10
"20" / 2       // 10
"10" % 3       // 1
"2" ** 3       // 8
"hello" - 5    // NaN
true * 5       // 5
false * 5      // 0


// If a string cannot be converted into a number, the result is generally NaN (Not a Number).
// Rule 3: Numeric conversion
// When JavaScript converts primitive values into the Number type, it follows these rules:
// Original value	Numeric conversion
"""123"""	123
"""hello"""	NaN
""""""	0
"""   """	0
true	1
false	0
null	0
undefined	NaN
Number("123");      // 123
Number("");         // 0
Number(true);       // 1
Number(null);       // 0
Number(undefined);  // NaN

null + 5;           // 5
undefined + 5;      // NaN


// Important interview fact: NaN itself belongs to the number data type.
typeof NaN; // "number"


// Rule 4: Boolean conversion (truthy and falsy)
// When JavaScript evaluates a value in a Boolean context, such as an if condition, it converts the value into true or false.




// falsy values       truthy values 
// false -------->>>>>> true
//0 ----------->>>>>  1
//-0 -------------->.>>> -10
//0n ----->>>>>>>>>" 0"
//""------------>>>  "fALSE"
//null ------>>>>> " "
//undefined ->>>>>>> [];
//NaN-->>>>>>>>>>>>  {};



// All ordinary values other than falsy values are truthy. There is also a legacy browser-specific exception, document.all.

Boolean(0);        // false
Boolean("0");      // true
Boolean("");       // false
Boolean("false");  // true
Boolean([]);       // true
Boolean({});       // true


let username = "";

if (username) {
    console.log("Welcome");
} else {
    console.log("Username is required");
}

// Output: Username is required
// An empty string is falsy, so the else block executes.


// Rule 5: Loose equality (==)
// The loose equality operator allows type coercion according to specific comparison rules.

5 == "5"           // true
1 == true          // true
0 == false         // true
0 == ""            // true
null == undefined  // true
null == 0          // false
NaN == NaN         // false

// 5 == "5"  string to number 
// 5==5 true 

// However, loose equality does not always convert everything into numbers. For example, null and undefined have special comparison rules.

Rule 6: Strict equality (===)
Strict equality does not perform type coercion.
5 === "5"           // false
5 === 5             // true
1 === true          // false
0 === false         // false
null === undefined  // false

// As a professional developer, generally prefer === over == to avoid unexpected implicit conversions.


// Rule 7: Relational operators (>, <, >=, <=)
// If both primitive operands are strings, JavaScript compares them lexicographically (using UTF-16 code unit order).

// Otherwise, it generally performs a numeric comparison.


"10" > 5       // true
"10" > "5"     // false
"apple" < "banana" // true
true > false   // true



// Why is "10" > "5" false?

// Because both operands are strings. JavaScript compares the first characters, "1" and "5", rather than their numerical values.




// Rule 8: Operator precedence and associativity
// JavaScript applies coercion to individual operations according to their grouping, not to the entire expression simultaneously.
1 + 2 + "3"      // "33"   The + operator follows left-to-right associativity.
// 1 + 2 + "3"
// Step 1: Both operands are numbers, so JavaScript performs addition.
// 1 + 2 = 3

// Step 2: The expression becomes:
// 3 + "3"



// Step 3: One operand is a string, so JavaScript converts the number into a string and performs concatenation.
// "3" + "3" = "33"

// 1 + 2 + "3"
// 3 + "3"
// String(3) + "3"
// "3" + "3"
// "33"


"1" + 2 + 3      // "123"
// Step 1: The first operand is a string, so JavaScript converts 2 into "2".
"1" + String(2)
"1" + "2"
"12"
// Step 2: The expression becomes:
"12" + 3
// Step 3: Again, one operand is a string.
"12" + String(3)
"12" + "3"
"123"
// Behind the scenes:
// "1" + 2 + 3
// "1" + "2" + 3
// "12" + 3
// "12" + "3"
// "123"
// Result: "123"

"5" + 2 * 3      // "56"
("5" + 2) * 3    // 156
// Here, operator precedence comes into play.

// Multiplication (*) has higher precedence than addition (+).
// Step 1: JavaScript groups the expression as:
"5"+(2*3)

// Step 2: Perform multiplication.
2 * 3 = 6

// Step 3: The expression becomes:
"5" + 6

// Step 4: Convert the number into a string and concatenate.
"5" + String(6)
"5" + "6"
"56"
// Behind the scenes:
"5" + 2 * 3
"5" + (2 * 3)
"5" + 6
"5" + "6"
"56"

// Multiplication has higher precedence than addition, and parentheses can change the grouping.



4. ("5" + 2) * 3 → 156
// Parentheses force the addition to happen before multiplication.
("5" + 2) * 3
// Step 1: Evaluate the expression inside the parentheses.
"5" + 2
// Step 2: String concatenation happens.
"5" + "2"
"52"
// Step 3: The expression becomes:
"52" * 3
// Step 4: The multiplication operator requires numeric operands, so JavaScript automatically converts "52" into the number 52.
Number("52") * 3
52 * 3
156
// Behind the scenes:
("5" + 2) * 3
("5" + "2") * 3
"52" * 3
52 * 3
156
Result: 156 (number)

// “Type coercion is a mechanism in JavaScript that automatically converts values from one data type to another based on the operator and execution context.
console.log(5 + true + "2");
console.log("10" - true + 5);
console.log(null == undefined);
console.log(null === undefined);


1. console.log(5 + true + "2");
Output: "62" (string)
// Step-by-step execution
// Step 1: Evaluate 5 + true.
5 + true
5 + Number(true)
5 + 1
6
// Since neither operand is a string, JavaScript performs numeric addition.

// Step 2: Evaluate 6 + "2".
6 + "2"
String(6) + "2"
"6" + "2"
"62"
// Behind the scenes
5 + true + "2"
5 + 1 + "2"
6 + "2"
"6" + "2"
"62"
// 2. console.log("10" - true + 5);
// Output: 14 (number)
// Step-by-step execution
// Step 1: Evaluate "10" - true.

// The subtraction operator (-) performs numeric conversion.
"10" - true
Number("10") - Number(true)
10 - 1
9
// Step 2: Evaluate 9 + 5.
9 + 5
14
// Both operands are numbers, so normal addition happens.
// Behind the scenes
"10" - true + 5
10 - 1 + 5
9 + 5
14
3. console.log(null == undefined);
Output: true (boolean)

// The == operator performs loose equality comparison.

// JavaScript follows a special rule in its Abstract Equality Comparison algorithm.
// Step-by-step execution
// Step 1: Identify the operand types.
typeof null       // "object" (historical JavaScript quirk)
typeof undefined  // "undefined"
// Internally, JavaScript recognizes null and undefined as distinct primitive types.

// Step 2: Apply the special equality rule.

// If one operand is null and the other is undefined, return true.
null == undefined  // true
undefined == null  // true
// Behind the scenes (simplified pseudocode)
if (
    (a === null && b === undefined) ||
    (a === undefined && b === null)
) {
    return true;
}
// Important: No numeric conversion happens in this comparison.
Number(null)       // 0
Number(undefined)  // NaN
// JavaScript directly applies the special equality rule.
4. console.log(null === undefined);
Output: false (boolean)

// The === operator performs strict equality comparison without type coercion.
// Step-by-step execution
// Step 1: Check the internal data types.
null       // Null type
undefined  // Undefined type
Step 2: Compare their types.
Null === Undefined  // Different internal types
// Since the types differ, JavaScript immediately returns false.
// Behind the scenes (simplified pseudocode)
if (internalType(a) !== internalType(b)) {
    return false;
}
// Final output
console.log(5 + true + "2");       // "62"
console.log("10" - true + 5);      // 14
console.log(null == undefined);    // true
console.log(null === undefined);   // false
// Type coercion cheat sheet
// Value	Number()	String()	Boolean()
true	1	"""true"""	true
false	0	"""false"""	false
null	0	"""null"""	false
undefined	NaN	"""undefined"""	false
""""""	0	""""""	false
"""5"""	5	"""5"""	true
"""0"""	0	"""0"""	true
"""false"""	NaN	"""false"""	true
NaN	NaN	"""NaN"""	false


// Common interview traps
console.log(true + true);          // 2
console.log(true + false);         // 1
console.log("5" + true);           // "5true"
console.log("5" - true);           // 4
console.log(null + 1);             // 1
console.log(undefined + 1);        // NaN
console.log(null == 0);            // false Ab confusion ye hai ki Number(null) toh 0 hota hai, fir null == 0 false kyu hai?
console.log(null == false);        // false
console.log(undefined == false);   // false
console.log(null == undefined);    // true
console.log(null === undefined);   // false



console.log(null == 0);            // false Ab confusion ye hai ki Number(null) toh 0 hota hai, fir null == 0 false kyu hai?

// Step 1. JavaScript dono operands ke internal types check karta hai
null  // Null type
0     // Number type

// Dono ke types different hain.
// Step 2. JavaScript loose equality (==) ke rules apply karta hai
// JavaScript mein null ke liye special comparison rules hain.

null == null       // true
null == undefined  // true
null == 0          // false
null == false      // false
null == ""         // false
// null == 0 ke case mein JavaScript null ko number mein convert nahi karta.
Step 3. Return false
null == 0
// No applicable conversion rule
false

Lekin null + 0 mein kya hoga?
null + 0
Number(null) + 0
0 + 0
0
// Yahan arithmetic operation hai, isliye numeric conversion hota hai.



console.log(null == 0);   // false
console.log(null > 0);    // false
console.log(null < 0);    // false
console.log(null >= 0);   // true
console.log(null <= 0);   // true


null >= 0
Number(null) >= 0
0 >= 0
true
// Relational operators (>, <, >=, <=) yahan numeric conversion karte hain.

// Yaad rakho: == aur >= internally alag-alag algorithms use karte hain. JavaScript a >= b ko a > b || a == b ki tarah evaluate nahi karta.

// Remember that addition and subtraction have the same precedence and left-to-right associativity.












// Rule 9: Object-to-primitive conversion
// When an operation requires a primitive value, JavaScript may convert objects and arrays into primitive values first, using mechanisms such as Symbol.toPrimitive, valueOf() and toString().


// object literal create a scope?

// No, an object literal does not create a scope. Its { } looks like a block, but here it's just syntax for building a value.


// Proof 1: properties are not variables

const userr={
  name:"vipin",
  greet(){
    // console.log(name) // Refrence error name is not defined 
    console.log(user.name)
    // console.log(this.name)
  }
}
userr.greet()
// name: "vipin" creates a property on the object, not a variable.Scope lookup goes greet → global and never passes through user. That's why you need this.name or user.name.
// (In a browser, plain name finds window.name, usually "". In Node it throws a ReferenceError.)


// name: "vipin" object ke andar ek property create karta hai, variable nahi.

// Jab JavaScript name ko search karta hai, toh woh scope chain follow karta hai:

// greet() → Global Scope

// JavaScript user object ke andar search nahi karta, kyunki object apna lexical scope create nahi karta.

// Isliye object ki property access karne ke liye this.name ya user.name likhna padta hai.

// const user = {
//   name: "vipin",
//   greet() {
//     console.log(name); // Scope chain mein search karega
//     console.log(this.name); // vipin
//     console.log(user.name); // vipin
//   },
// };

// user.greet();

// Proof 2: one property can't see another
const numbers = {
  a: 10,
  b: a + 2, // ReferenceError: a is not defined
};

// If the object had its own scope (lexical scope), a would be found.

// Why this matters for arrow functions

// An arrow function takes this from the surrounding scope. The object isn't a scope, so the arrow skips past it:


const user = {
  name: "Asha",
  regular() { return this.name; },     // this = user (from the call)
  arrow: () => this?.name,             // this = whatever it is OUTSIDE the object
};
user.regular();   // "Asha"
user.arrow();     // not "Asha"


// Which { } creates a scope?
// Code	Creates a scope?
// function f() { }	✅ Function scope
// if () { }, for () { }, plain { }	✅ Block scope (for let/const/class)
// A method inside an object: greet() { }	✅ The method does, the object doesn't
// class A { }	✅ Yes, but its fields and methods are still accessed through this
// const obj = { }	❌ No

// No. An object literal is an expression that creates a value, not a scope. Its properties aren't variables, so methods must use this or the object's name to reach them. That's also why an arrow function used as an object method doesn't get the object as this."



// . this directly inside an object literal
const obj = {
  name: "Asha",
  copy: this?.name,                        // ❌ outer this, not obj
  get upper() { return this.name.toUpperCase(); }, // ✅ a getter is a function
};
obj.upper;   // "ASHA"

// The object has no scope and doesn't set this. Only a call sets it, and reading a getter is a call.



//  Classes lose this too
class Button {
  label = "Save";
  normal() { return this?.label; }
  arrow = () => this.label;      // class field
}
const { normal, arrow } = new Button();
normal();   // undefined (this is lost)
arrow();    // "Save"


// Why does the arrow work here but not in an object literal? Class fields run during construction, where this is the new instance. The trade-off is that every instance gets its own copy of the function.


// . In static methods, this is the class
class A { static who() { return this === A; } }
A.who();   // true
// 5. Inheritance: still the object before the dot
const parent = { hi() { return this.name; } };
const child = Object.create(parent);
child.name = "Ravi";
child.hi();   // "Ravi", even though hi lives on parent
// 6. A constructor that returns an object
function User() { this.name = "Asha"; return { name: "Raj" }; }
new User().name;   // "Raj"

// A returned object replaces this. A returned primitive is ignored.



// The regular function don't say this automatically, right? It basically said when it call, right?

// Yes, exactly. A regular function has no fixed this when you write it. JavaScript sets it each time the function is called, based on how you call it.

// 'use strict';
function show() { return this?.name; }   // no this value yet

const a = { name: "Asha", show };
const b = { name: "Ravi", show };

a.show();                    // "Asha"     this = a
b.show();                    // "Ravi"     this = b
show();                      // undefined  this = undefined
show.call({ name: "Raj" });  // "Raj"      this = the object you passed

// It's the same function each time, but every call gives it a different this.

// One small detail: setting this is automatic, in the sense that JavaScript does it on every call without you writing anything. What isn't automatic is which object it gets. That comes from the call.


// When is this decided?
// Regular function	On every call
// Arrow function	It has no this of its own, so it uses the one from the scope where it was created
// bind	Fixed once, when you call bind


// "A regular function's this isn't fixed when it's defined. It's set each time the function is called, based on the call-site."

// This also gives you a hint for the later question: the inner regular function gets a new this when it's called, so you need a way to keep the this from later. Which two tools from the table could do that?


















// Nested callbacks also affect the order of output:

setTimeout(() => {
  console.log('1');
  setTimeout(() => console.log('2'), 0);
}, 0);

setTimeout(() => console.log('3'), 0);

console.log('4');

// What is the output order, and why?

// Hint: write down the task queue as a list. The timer for 2 joins it only when the first callback runs. Is 3 already waiting by then?



// Output: 4 → 1 → 3 → 2

// Iska poora khel queue ki line mein hai: jo timer pehle line mein laga, wo pehle chalega.

// 2 rules yaad rakho
// Pehle saara sync code khatam hota hai, uske baad hi koi timer callback chalta hai.
// Andar wala setTimeout tab tak exist hi nahi karta, jab tak bahar wala callback chal nahi jaata.
// Step by step

// Callbacks ko naam dete hain: cb1 (1 print karta hai), cb2 (2 wala, cb1 ke andar), cb3 (3 wala).

// Step 1: sync code chalta hai

// pehla setTimeout  → cb1 register hua (andar ka code abhi NAHI chala)
// dusra setTimeout  → cb3 register hua
// console.log('4')  → print: 4

// Queue: [ cb1, cb3 ]        ← cb2 ka abhi koi naam-o-nishaan nahi

// Step 2: stack khali, event loop ne cb1 uthaya

// console.log('1')            → print: 1
// setTimeout(cb2, 0) chala    → cb2 AB register hua, line ke END mein

// Queue: [ cb3, cb2 ]        ← cb3 pehle se khada tha

// Step 3: cb3 chala → print: 3 → Queue: [ cb2 ]

// Step 4: cb2 chala → print: 2 → Queue: [ ]

// Hint ka jawab: haan, jab 2 ka timer bana, tab 3 pehle se wait kar raha tha. Isliye 3 pehle aaya.

// "0 ms hai toh 2 turant kyun nahi chala?"

// 0 ka matlab "abhi chalao" nahi hai. Matlab hai: "kam se kam 0 ms baad, jab tumhari baari aaye". Line todne ki permission nahi milti.




Twist: andar Promise hota toh?
setTimeout(() => {
  console.log('1');
  Promise.resolve().then(() => console.log('2'));
}, 0);
setTimeout(() => console.log('3'), 0);
console.log('4');
// 4 1 2 3

// Ab 2 pehle aaya, kyunki Promise callback microtask hai. Har macrotask ke baad microtask queue poori khali hoti hai, tabhi agla timer chalta hai. (Browsers aur Node 11+ mein.)

// Output 4 1 3 2 hai. Sync code pehle chalta hai, toh 4. Tab tak 1 aur 3 ke timers register ho chuke hote hain. 2 ka timer tabhi banta hai jab pehla callback chalta hai, isliye wo queue mein 3 ke peeche lagta hai."








// JavaScript error types
// An error is an object with a name (the type), a message (what went wrong) and a stack (where it happened).

// The 3 you must know
// Error	Meaning	When it’s found	Earlier lines print?
// SyntaxError	The code is written illegally	Parsing	❌ No
// ReferenceError	The variable can’t be accessed	Running	✅ Yes
// TypeError	The value is used the wrong way	Running	✅ Yes
// SyntaxError
let a = 1; let a = 2;   // Identifier 'a' has already been declared
const b;                // Missing initializer in const declaration
if (true {              // missing bracket
// ReferenceError
console.log(x);              // x is not defined (doesn't exist)
console.log(y); let y = 1;   // Cannot access 'y' before initialization (TDZ)
// TypeError
const c = 1; c = 2;     // Assignment to constant variable
null.name;              // Cannot read properties of null (reading 'name')
let n = 5; n();         // n is not a function''








({}).name;      // undefined
[1, 2][10];     // undefined
"abc" * 2;      // NaN
typeof nope;    // "undefined"

// Step-by-step execution
// Step 1. JavaScript ek empty object create karta hai.
const obj={};

// Step 2. JavaScript object ke andar name property search karta hai.
obj.name;


// Step 3. Agar property object mein nahi milti hai, toh JavaScript prototype chain mein search karta hai.

obj                  // name nahi mila
Object.prototype     // name nahi mila
null                 // Prototype chain end


// Step 4. Property kahin bhi nahi mili, isliye undefined return hota hai
({}).name; // undefined

// Note: Parentheses () JavaScript ko batate hain ki {} ko object literal ki tarah treat karna hai.





// 2. [1, 2][10]; → undefined
console.log([1, 2][10]); // undefined

// Step-by-step execution
// Step 1. JavaScript array create karta hai.

const arr = [1, 2];
// Step 2. Array ki indexing dekho.
// Index	Value
// 0	1
// 1	2
// 2	undefined
// 3	undefined
// ...	...
// 10	undefined

// Step 3. JavaScript index 10 ko property key "10" mein convert karta hai.
arr[10]
arr["10"]

// Step 4. Property array aur uski prototype chain mein nahi milti, isliye undefined return hota h
arr[10]//undefined

// Important: JavaScript mein out-of-bounds array access karne par normally error nahi aata.

console.log(arr.length); // 2
console.log(arr[100]);   // undefined
console.log(arr[-1]);    // undefined



// 3. "abc" * 2; → NaN
console.log("abc"*2)//NaN
// Step-by-step execution
// Step 1. JavaScript multiplication operator (*) ko evaluate karta hai.

"abc" * 2

// Step 2. Multiplication ke liye JavaScript numeric conversion karta hai.
Number("abc") * Number(2)


// Step 3. "abc" valid numeric string nahi hai, isliye conversion ka result NaN hota hai.

Number("abc") // NaN
Number(2)     // 2


// Step 4. Multiplication perform hota hai.
NaN * 2
NaN


// Behind the scenes
"abc" * 2
Number("abc") * 2
NaN * 2
NaN



// Interesting interview fact
console.log(typeof NaN); // "number"
console.log(NaN == NaN); // false
console.log(NaN === NaN); // false
console.log(Number.isNaN(NaN)); // true


// NaN ka full form Not a Number hai, lekin JavaScript mein ye number data type ki ek special value hai.



// 4. typeof nope; → "undefined"

console.log(typeof nope); // "undefined"

// Assume karo ki nope variable kahin bhi declare nahi hua hai.

// Step-by-step execution
// Step 1. JavaScript nope variable ko current scope mein search karta hai.

// Step 2. Agar current scope mein nahi milta, toh outer scopes mein search karta hai.


// Current Scope
//      ↓
// Outer Scope
//      ↓
// Global Scope
//      ↓
// Variable not found


// Step 3. Normally undeclared variable access karne par ReferenceError aata hai.
console.log(nope); // ReferenceError: nope is not defined

// Step 4. Lekin typeof operator ke paas ek special rule hai. Agar identifier undeclared hai, toh ye "undefined" string return karta hai.
console.log(typeof nope); // "undefined"




// interview trap — Temporal Dead Zone (TDZ)
console.log(typeof a); // "undefined"
var a = 10;




// Behind the scenes, simplified:
var a;
console.log(typeof a); // "undefined"
a = 10;

// Lekin let aur const ke saath:
console.log(typeof b); // ReferenceError
let b = 10;


// Kyuki b declared hai, lekin abhi initialize nahi hua hai. Ye Temporal Dead Zone mein hai.


console.log(typeof undefined);   // "undefined"
console.log(typeof "undefined"); // "string"
console.log(typeof NaN);         // "number"

// - undefined → Ek primitive value hai.
// - "undefined" → Ek string hai.
// - NaN → Ek special numeric value hai.
// - ReferenceError → JavaScript runtime error hai.



// A SyntaxError is found while parsing, so no line runs at all. You've missed this twice, here and in B7.
// Every function call creates a new execution context, even when it's the same function.















1. Set

English: A Set is a collection of unique values. Adding a duplicate has no effect.

Hinglish: Set unique values ka collection hai. Same value dobara daaloge to kuch nahi hoga.

const s = new Set([1, 2, 2]);
s.size; // 2

Real use: array se duplicates hatana: [...new Set(arr)]

2. Map

English: A Map is a collection of key-value pairs where a key can be of any type.

Hinglish: Map key-value pairs ka collection hai, jisme key kisi bhi type ki ho sakti hai: string, number, object.

const m = new Map([["u1", "Ravi"]]);
m.get("u1"); // "Ravi"

Real use: id se user jaldi dhoondna, ya items ki ginti karna

3. WeakSet

English: A WeakSet is a collection of unique objects held weakly, so it doesn't stop them from being garbage collected.

Hinglish: WeakSet sirf objects rakhta hai, aur unhe memory mein zabardasti nahi rokta. Object kahin aur use nahi ho raha, to woh saaf ho sakta hai.

const seen = new WeakSet();
const user = { id: 1 };
seen.add(user);
seen.has(user); // true

Real use: yaad rakhna ki yeh object pehle process ho chuka hai ya nahi

4. WeakMap

English: A WeakMap stores key-value pairs whose keys are objects held weakly. Once a key is no longer used elsewhere, its entry can be garbage collected.

Hinglish: WeakMap mein key object hoti hai aur value kuch bhi. Key wala object kahin aur use nahi ho raha, to uski entry bhi memory se hat sakti hai.

const cache = new WeakMap();
const obj = { id: 1 };
cache.set(obj, "result");
cache.get(obj); // "result"

Real use: object ke saath cache ya extra data jodna, bina memory leak ke