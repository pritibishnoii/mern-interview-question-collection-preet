const http= require("http")

// console.log(http)

// const server= http.createServer()
// const server= http.createServer((req,res)=>{
//     // res.write("hello");
//     res.writeHead(200,{"Content-Type":"text/html"})
//     res.write("<h1>Hello this is server page </h1>")
//     res.end("this is the end my first node js server")
//     // res.end()
// })
// console.log(server)



const server = http.createServer((req, res) => {
  
 if(req.url==="/"){
    res.writeHead(200,{'Content-Type':'text/plain'});
    // res.write("<h2>This is the Home Page</h2>")
    res.write(JSON.stringify({name:"Vipin",age:24}))
    res.end()
 }


//  else if(req.url==="/about"){
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.write("<h2>This is the About Page</h2>");
//     res.end();
//  }

//  else{
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.write("<h2>404 Not Found</h2>");
//     res.end();
//  }
});
server.listen(8000,()=>{
    console.log("Server is listening on port 8000")
})