const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const userRoutes = require("./routes/userRoutes")
app.use("/api/users", userRoutes)

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success : true,
        message : "ok ok success"
    })


}) 

const PORT = process.env.PORT || 5000

if (require.main === module) {
    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`port is running on ${PORT}`)
            })
        })
        .catch((error) => {
            console.error("Database connection failed:", error.message)
            process.exit(1)
        })
}

module.exports = app