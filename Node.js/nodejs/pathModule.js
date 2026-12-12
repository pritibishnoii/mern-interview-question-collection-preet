/** @format */

const path = require("path");
const fs = require("node:fs")
// console.log(path)

// console.log(__dirname);
// console.log(__filename)

const filePath =
  "C:\Users\priti\Documents\projects\MERN_Interview-Questions-Collection\Node.Js\nodejs\pathModule.js";

console.log(path.basename(filePath));
console.log(path.basename(filePath,".js"));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));
// console.log(path.join(""));



// const finalPath = path.join(
//   "C:\Users\priti\Documents\projects",
//   "MERN_Interview-Questions-Collection\Node.Js",
//   "nodejs"
// );
// console.log(finalPath);
// console.log(path.parse(finalPath))

// console.log(path.resolve("Desktop","NodeJs","app.js"))



// const filePaths = path.join(__dirname,"data","info.txt")
// fs.writeFileSync(filePaths,"hello from node js path modules ");
// const data= fs.readFileSync(filePaths,"utf8");
// console.log(data)



const os = require("os")
console.log(os.type())
console.log(os.platform())
console.log(os.arch())
console.log(os.hostname())
// console.log(os.cpus())
console.log(os.release())
console.log(os.uptime())

// console.log(os.userInfo())