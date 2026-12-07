const User = require("../model/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body

        if(!name || !email || !password || age === undefined){
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }

        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            })
        }

        const hasedpassword = await bcrypt.hash(password, 10);
        const data = new User({
            name,
            email,
            password: hasedpassword,
            age
        })
        await data.save()

        res.status(201).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age
            }
        })

    }catch(error){

        if(error.name === "ValidationError"){
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }

        if(error.code === 11000){
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            })
        }

        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error.message
        })
    }
}


const loginUser = async(req,res) => {
    try{
        const {email, password} = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            })
        }
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                message: "JWT_SECRET is not configured"
            })
        }
    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({
            success: false,
            message: "no user id found"
        })
    }

    const validpassword = await bcrypt.compare(
        password, user.password
    )

    if(!validpassword){
        return res.status(400).json({
            success: false,
            message: "password is wrong"
        })
    }
   
    const token = jwt.sign({id:user._id,
        role:"user"
    },
process.env.JWT_SECRET,{
    expiresIn:"1d"
})
    res.status(200).json({
        success: true,
        message: "login success",
        token: token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            age: user.age
        }
    })
    } catch(error){
        res.status(500).json({
            success:false,
            message: error
        })
    }
}

const getusers = async(req,res) => {
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        })
    } catch(error){
        next(error);
    }
}


const updateuserprofile = async (req,res,next)=>{
   try {
    const {name,email,age} = req.body;

    const update ={}
    if(id===undefined){return res.status(400).json({
        success : true,
        message : "need to enter the id "

    })}
    if(name!==undefined)update.newname=name;
    if(email!==undefined)update.newemail=email;
    if(age!==undefined)update.newnage=age;

if(Object.keys(update).length===0){
    return res.status(400).json({
        success : true,
    message : "error validation "})

  }
  const updateuser = await User.findByIdAndUpdate(req.user.id, update, {
                new: true,
                runValidators: true
            }).select("-password");
 
  
   }catch(error){
    next(error)
   }
  

}

module.exports = {registerUser, loginUser, getusers, updateuserprofile}