const mongoose =require("mongoose");

const userSchema = new mongoose.Schema({
     name:{
        type : String,
        required : [true,"enter you name"],
        minlength : [3,"enter your anme at least 3 char "]



     },
     email:{
       type:String,
       required:[true,"enter email "],
       unique: true,
       lowercase:true,
       trim:true

     },
     password:{
        type:String,
        required:[true,"enter pass is mandatory"],
        trim:true,
        minlength:[6,"enter pass at least 6 char "]

     },

     age: {
          type: Number,
          required:true

     },
     profilePhotoKey:{
      type : String,
      default : null
     }
     


})

module.exports = mongoose.model("User",userSchema);