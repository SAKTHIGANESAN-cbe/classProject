import { useState } from "react";
import API from "../component/api";

function Task() {

    const [taskData,setTaskData ] = useState({
        title:"",
        description:""
    })

    const handlechange = (e)=> {

        e.preventDefault();
        setTaskData({...taskData,
            [e.target.name]:e.target.value,
    })
    }
    const handlesubmit=async(e)=> {
        e.preventDefault();
        try{
            const response =  await API.post("/api/tasks", taskData);
            if(response.data.success){
                alert(" task addded success fully ! ")
                setTaskData({
                    title : "",
                    description: ""
                });
            }
        }catch(error){
            console.error(error.response?.data || error.message);

    }
    }
    return ( 
             <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl" >
                <h1 className="text-3xl font-bold text-gray-800 text-center mb-8" >
                    task manager 
                </h1>

                <form onSubmit={handlesubmit} 
                 className="flex flex-col gap-5"
                 >
                    <input type="text"
                     placeholder="enter title " 
                     required value = { taskData.title } 
                     name= "title"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                       onChange={handlechange} />
                    <input type="text"
                     placeholder="enter task  " 
                     required value = { taskData.description } 
                      name="description" 
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                       onChange={handlechange} />
  
  <button type="submit"> add task </button>
                </form>
               </div>
             </div>

     );
}

export default Task;