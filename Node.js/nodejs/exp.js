const  lodash= require("lodash");

// console.log(lodash)
const arr=[1,2,3,4,5,6,7,8,9,10];

const chunkedArr= lodash.chunk(arr,3)
console.log(chunkedArr)

const obj ={a:1,b:2,c:{d:3,e:4}}
// const cloneObj= obj
// obj.c=2
const cloneObj= lodash.cloneDeep(obj)

console.log(cloneObj)


const dayjs= require("dayjs");


// console.log(dayjs().format("YYYY-MM-DD HH:mm:ss"))




// __dirname= file ka directory 
// process.cwd() -- fjaha se Node js process start huaa 