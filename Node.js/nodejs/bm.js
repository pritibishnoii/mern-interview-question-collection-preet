// const os = require("os");
// console.log(os.platform())
// console.log(os.freemem())




// const  fs= require("fs");

//async way for handling file
// fs.readFile("text.txt",'utf8',(err,data)=>{
//     if(err){
//         console.error("error reading file")
//     }
//     console.log("File Content: ",data)
// })


//sync way 
// const data =fs.readFileSync("text.txt",'utf8');
// console.log(data)


// write file 

// fs.writeFile("data.txt","hello from node js ",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("File written sucessfully .")
// })

// fs.writeFile("text.txt","hello from node js ",(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log("File written sucessfully .")
// })



// append new data in existing file 

// fs.appendFile("data.txt","\n vipin bishnoi",(err)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log("file appended successfully")
// })




// // Delete file 

// fs.unlink("data.txt",(err)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log("File deleted/....")
// })



// // Rename File 
// fs.rename("data.txt","text.txt",(err)=>{
//     if(err){
//         console.log(err)
//     }
//     console.log("File renamed successfully ")
// })

// console.log(fs)






// const  fs = require("fs").promise;
// const fs = requier("fs/promise");
// 


// fs.writeFile("data1.txt","hello from fs promises node js ")
// .then(()=>{
//     console.log("File written / created successfully ")
// })
// .catch((err)=>{
//     console.log("Error writing file:",err)
// })
const fs = require("fs").promises;

async function writeFileExample(){
    try {
        
         await  fs.writeFile("dummy.txt","hello this is dummy file to read some dummy data ")
         console.log("File wriiten successfull")
    } catch (error) {
        console.log(error)
    }
}
writeFileExample()