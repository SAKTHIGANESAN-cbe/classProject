
const bcrypt = require("bcrypt");
const User = require("../model/user")

const loginUser = async(req,res)=>{

  try{
      

     const {email,password}=req.body;
     const user = await User.findOne({email });  //! chech email ?
    if(!email){
        return res.status(400).json({
           success : false,
           message : "No emial  "


        });
    }
    const validpassword = await bcrypt.compare(password,user.password)
    if(!validpassword){                            
        return res.status(400).json({           //! chech password ?
            success:false,
            message:"no pasword is correct !!"
        })
    }
   
    res.status(200).json({
        success:true,
        message:"login succcess,,,,",
        user:({
            id:user._id,
            name:user.name,
            email:user.email,
            password:user.password,
            age:user.age
        })
    })

  }
  catch(error){




    console.log(Response.data.user)
  }
    

}

const registerUser = async(req,res)=>{

    try{
        
        const{name,email,password,age} = req.body     // ! should use same variable name

    //    if(!name || !email || !password || !age){
    //       return res.status(400).json({

    //             success : false,
    //             message: "user existssss",
               
    //         })
    //    }
    

       

        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({  
                success : false,
                message: "user existssss",
                data : email
            })
        }


       const bcrypt = require("bcrypt")
  const hashedpassword  = await bcrypt.hash(password,10)
         
        const data =new User({
            name,
            email,
            password : hashedpassword,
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
         if(error.code==="invalid passwrd "){
            return res.status(400).json({               //! check error code status 
                success:false,             
                message:"enter invalied "
            })
         }

         if(error.code===1100){
            return res.status(409).json({
                success:false,
                message:"email already exists"            })
         }



      res.status(500).json({
        success: false,
        message : "Registration failed",     
        data:error
      })

    }
}

  
const getUser= async (req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data displayed successfully",
            data: users
        })


    }catch(error){
        res.status(500).json({
            success:false,
            message:"data display failed",
        })
    }
}



module.exports = { registerUser,getUser }
