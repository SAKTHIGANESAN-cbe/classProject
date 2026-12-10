import { useNavigate } from "react-router-dom";
import { registerschema } from "../component/FormSchema/registerscheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import API from "../component/api";
import { useState } from "react";

function Register() {
     const navigate = useNavigate();
     const [submitError, setSubmitError] = useState("");
     const {register,handleSubmit,formState:{errors}} = useForm({
     resolver :zodResolver(registerschema)

     });
    
    const  OnSubmit1 = async(data)=>{
       
      try{
        setSubmitError("");
        //! to pass data from register to backend and to navigate => login page ...
 
        const response = await API.post("/api/auth/register", data);
    if(response.data.success===true){
        navigate("/login")
    }
       
      }
      catch(error){
           setSubmitError(
               error.response?.data?.message ||
               (error.code === "ERR_NETWORK" ? "Cannot reach the backend server. Make sure it is running on port 5000." : "Registration failed.")
           )
           console.error(error);
      }



        // alert("register successs  .....");
        // naviagte("/login",{
        //     state:data,
        // })
}


    return ( 
     <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      
     <form onSubmit={handleSubmit(OnSubmit1)} className="w-full max-w-md bg-blue-900 text-white p-5 rounded-xl shadow-md flex flex-col gap-2" >
        <h1 className="text-lg font-semibold text-center mb-1" > REGISTRATION  PAGE</h1>
        {submitError && <p role="alert" className="text-red-200">{submitError}</p>}

     <input type="text" placeholder="enter you name " required className="w-full px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400" {...register("name")}/>
     <p>{errors.name?.message}</p>
     <input type="email" placeholder="enter you email" required className="w-full px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400" {...register("email")}/>
     <p>{errors.email?.message}</p>
     <input type="password" placeholder="enter you password " className="w-full px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400" required  {...register("password")}/>
     <p>{errors.password?.message}</p>
     <input type="number" placeholder="enter you age " required className="w-full px-3 py-1.5 text-sm text-slate-900 placeholder-slate-400 bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400" {...register("age")}/>
     <p>{errors.age?.message}</p>
     <button type="submit" className="w-full py-1.5 mt-1 bg-red-600 hover:bg-red-700 text-white  rounded-lg  ">submit</button>
     </form>
     
  </div>
     );
}

export default Register;
