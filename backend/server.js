const express=require("express")
const cors=require("cors")
const app=express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes");


const { errorMiddleware } = require("./midlleware/errorhandlingmiddleware")   // centrailed error handling middle ware
const { limiter } = require("./midlleware/ratelimitingmiddleware")
app.use(errorMiddleware)

const allowedorigins =[
    " http://localhost:5173"
]


const corsOptions = {
    origin: function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true);
        }
        else{
            callback(new Error("not allowed by cors"))
        }
    },
    methods : ["GET","POST","PUT","DELETE","PATCH"],
    allowedorigins:["content Type","Auhtorization"]
}



app.use(limiter)
app.use(cors(corsOptions))
app.use(express.json())
app.use("/api/users", limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes)

app.get("/api/get", (req, res) => {
res.send("Backend API is working successfully!");
});

app.listen(5001,()=>{
    console.log("Server is running on server 5001")
    console.log("success")
})