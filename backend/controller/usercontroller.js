
const User = require("../model/user")

const registerUser = async(req,res)=>{

    try{
        
    //    if(!name || !email || !password || !age){
    //       return res.status(400).json({

    //             success : false,
    //             message: "user existssss",
    //             data : error
    //         })
    //    }



        const existinguser = await User.findOne({email})
        console.log(existinguser) 
        if(existinguser){
            return res.status(409).json({

                success : false,
                message: "user existssss",
                data : email
            })
        }



        const{name,email,password,age} = req.body     // ! should use same variable name  
        const data =new User({
            name,
            email,
            password,
            age
        })

        await data.save()              // ? to store data to mangodb 
        res.status(200).json({
            success:true,
            message : "Data stored successfully ,....",
            data:data
        })

    }

    catch(error){
      res.status(500).json({
        success: false,
        message : "Registration failed",
        data:error
      })

    }
}


module.exports = { registerUser }
