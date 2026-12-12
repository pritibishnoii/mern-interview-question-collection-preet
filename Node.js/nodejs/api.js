// const http= require("http")

//   const https = require("https");

//   const fs = require("fs");
//   const options = {
//     key: fs.readFileSync("key.pem"),
//     cert: fs.readFileSync("cert.pem"),
//   };
  

// const userData = [
//   {
//     id: 1,
//     name: "Vipin Bishnoi",
//     email: "vipin@gmail.com",
//     age: 30,
//   },
//   {
//     id: 2,
//     name: "Preeti Bishnoi",
//     email: "preet@gmail.com",
//     age: 31,
//   },
//   {
//     id: 3,
//     name: "john doe",
//     email: "hohn@gmail.com",
//     age: 21,
//   },
// ];



// // const server= http.createServer((req,res)=>{
// //     res.setHeader("Content-type","application/json")
// //     res.write(JSON.stringify(userData));
// //     res.end()
// // }).listen(3000)





// const server = https.createServer(options, (req, res) => {
//   res.writeHead(200, { "Content-type": "text/plain" });

//   res.end("Hello world \n");
// });
  
//   server.listen(3000, () => {
//     console.log(`Server runing at  http://localhost:3000/`);
//   });


// // const server = http
// //   .createServer((req, res) => {
// //     res.writeHead(200,{"Content-type":"text/plain"});

// //     res.end("Hello world \n");
// //   })
// //   .listen(3000,()=>{
// //     console.log(`Server runing at  http://localhost:3000/`)
// //   });










const https= require("https");



// https.get("https://jsonplaceholder.typicode.com/posts/1",(res)=>{

//     let data='';
//     res.on("data",(chunk)=>{
//         data+=chunk;
//     })

//     res.on("end",()=>{
//         console.log("API Response",JSON.parse(data))
//     }).on("error",(err)=>{
//         console.log("ERROR",err.message)
//     })
// })



const fetch= require("node-fetch");

async function fetchData(){
    try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1"
        );
        const data= await response.json()
        console.log(data)
    } catch (error) {
        console.log("ERROR FETCHING DATA :",error.message)
    }
}

// fetchData()


const axios= require("axios");

async function fetchDataa(){
    try {
        const response= await axios.get("https://jsonplaceholder.typicode.com/posts/1")
        console.log("API Response: ",response.data)
    } catch (error) {
            console.log("ERROR FETCHING DATA :", error.message);
    }
}
fetchDataa()
