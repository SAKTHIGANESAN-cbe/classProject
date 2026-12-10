const task = require("../model/task");
const User = require("../model/user");

const createtask = async (req,res) => {
    try{
       
        const {title,task } = req.body;
        const user = await User.findById("admin")
        if(!user || user.role !== "admin"){
         return res.status(400).json({
            success : false,
            message : " invalid user "
         })
        }

        const taskAssigned = await task.create({
            title,
            task
        });
        res.status(201).json({
            success: true,
            message : " task aggisned succesd fully ",
            data: task
        })


    }catch(error){
        next(error);
    }
}

module.exports = {createtask}