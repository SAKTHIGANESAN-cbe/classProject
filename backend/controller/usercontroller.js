const User = require("../model/user")

const registerUser = async(req,res)=>{

    try{


        const{name,email,password,age} = req.body     // ! should use same variable name  
        const date =new User({
            name,
            email,
            password,
            age
        })

        await DataTransfer.save()              // ? to store data to mangodb 
        res.status(200).json({
            success:true,
            message : "Data stored successfully ,....",
            data: data
        })

    }
    catch(error){
      res.status(200).json({
        success: fail,
        message : "Registration failed",
        data:error
      })

    }
}


module.exports = { registerUser }
