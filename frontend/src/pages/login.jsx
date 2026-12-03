import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../component/api";
import { jwtDecode } from "jwt-decode";

function Login(){
    
        
     const navigate = useNavigate();   
     const[logindata,setLogindata] = useState({

     email :"",
     password :"" });

   async function handlesubmit(e){
    e.preventDefault();
    try {


      const decode = jwtDecode(response.data.token)
      console.log("decode executed ")
      const response = await API.post("/api/users/login", logindata)
      if (response.data.success) {
        localStorage.setItem("token", response.data.token)
        navigate("/dashboard", { state: response.data.user })
      }
    } catch (error) {
        console.log(error.message);
    }   }

    function handlechange(e) {
      e.preventDefault();
      setLogindata({
        ...logindata,
        [e.target.name]:e.target.value,
      });
    }
    
   
  return(
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4">
      
  <form onSubmit={handlesubmit} className="bg-blue-900  rounded-lg flex flex-col items-center justify-center p-3 gap-2" >
     <h1>Login page</h1>
   
    <input type="email" placeholder="you email " required name ="email" className="w-full px-3 py-1.5 rounded-lg border-2 text-slate-900 bg-white"  onChange={handlechange}/>
    <input type="password" placeholder="you password " required name ="password" className="w-full px-3 py-1.5 rounded-lg border-2 text-slate-900 bg-white" onChange={handlechange} />
    <button type="submit"  className="flex item-center justify-center rounded-lg border-3 bg-red-800  m-2">submit</button>
    <div>   </div>

  </form>
      </div>
   );


}
export default Login;




