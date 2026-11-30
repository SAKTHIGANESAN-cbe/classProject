const express = require("express")

const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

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