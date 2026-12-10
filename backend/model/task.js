const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
    title:{
        type : String,
        required:true,
        trim: true 

         
    },
    task: {
        type :String,
        required:true,
        
        
    }
})