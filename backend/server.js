const express = require("express")

const cors = require("cors")
const app = express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")                 // ! connect to data base => connectDb() 
dotenv.config()
connectDB()

app.use(cors())
app.use(express.json())


const userRoutes = require("./routes/userRoutes")
app.use("/api/users",userRoutes);                       // ? create route to connect it 

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success : true,
        message : "ok ok success"
    })




}) 


app.listen(5000,()=>{                
    console.log("port is running on 5000")
    console.log("this is port ")


})