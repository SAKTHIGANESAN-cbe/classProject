const express = require("express")
const cors = require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")

const taskRoutes = require("./routes/taskRoutes")
const { errorMiddleware } = require("./midlleware/errorhandlingmiddleware")
const { limiter } = require("./midlleware/ratelimitingmiddleware")
const app = express()


const allowedorigins = [
    "http://localhost:5173",
    "https://class-project-amber.vercel.app"

]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }
        if(allowedorigins.includes(origin)){
            callback(null, true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())


app.use(limiter)
app.use("/api/auth",limiter, authRoutes);
app.use("/api/users",limiter, userRoutes);
app.use("/api/tasks", limiter, taskRoutes)
app.use(errorMiddleware)

const startServer = async () => {
    try {
        await connectDB()
        app.listen(5000, () => {
            console.log("Server is running on port 5000")
        })
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error.message)
        process.exit(1)
    }
}

startServer()