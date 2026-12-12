

const EventEmitter= require("events");
const event= new EventEmitter()
// console.log(event)


//define event 
event.on("greet",(name,age)=>{
    console.log(`Hello ${name},you are ${age} old`)
    // console.log("hello ,welcome to the event emit")
})

// event.on("greet", (name, age) => {
//   console.log(`Hello ${name},you are ${age} old`);
//   // console.log("hello ,welcome to the event emit")
// });
//trigger event
// event.emit("greet")
event.emit("greet","PREETI",25)
// event.emit("greet",name="PREETI",age=25);


//once
event.once("OnlyOnce",()=>{
console.log("only onece called ")
})

event.emit("OnlyOnce")
event.emit("OnlyOnce")


// Event remove listener 

const callBackEvent=(name,age)=>{
    console.log(`Hello ${name} you are ${age} old..........`)
}
event.on("removeListener",callBackEvent)
event.removeListener("removeListener",callBackEvent);//this will remove the emit event
event.emit("removeListener",name="Vipin",age=24)

