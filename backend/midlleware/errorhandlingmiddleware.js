const errorMiddleware= (error,req,res,next) => {const statuscode = error.statuscode|| 500 ;
    res.status(statuscode).json({
       success:false,
       message : error.message || "internal server error "


    }
    )
}

module.exports = { errorMiddleware };