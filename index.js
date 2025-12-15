import express from "express"
import dotenv from "dotenv"
dotenv.config()

const app = express()

app.use(express.json())

const PORT = process.env.PORT

app.get("/",(req,res)=>{
    res.send("server is start")

})

//fetch data

app.get("/users",(req,res)=>{
    res.json({message : "all data get"})
})

app.post("/users",(req,res)=>{
    res.json({message : "all data post"})

})

app.put("/users",(req,res)=>{
    res.json({message : "all data update successfully"})
})

app.delete("/users",(req,res)=>{
    res.json({message : "all data deleted successfully"})

})





app.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`)
})
