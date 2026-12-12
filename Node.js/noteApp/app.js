import  express from "express";

const app = express();
const PORT=4000;

app.use(express.json())

let notes=[];

//get All notes ;
app.get("/notes",(req,res)=>{
    res.json({
        success:true,
        data:notes
    })
    return 
})


app.post("/notes",(req,res)=>{
    const {title,content}= req.body;
    const newNote={
        id:notes.length+1,
        title,
        content
    }

    notes.push(newNote);
    res.status(201).json({
        success:true,
        message:"Note added Successfully.",
        data:newNote
    })
})



app.get("/notes/:id",(req,res)=>{
    const note=  notes.find((n)=>n.id===parseInt(req.params.id));
    if(!note){
        return res.status(404).json({
        success:false,
        message:"Note not Found"
    })
    }
    res.json({
      success: true,
      data: note,
    });
})

app.listen(PORT,()=>{
    console.log(`Server is runing at http://localhost:${PORT}`)
})