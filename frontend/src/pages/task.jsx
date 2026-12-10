import { useState } from "react";
import API from "../component/api";

function Task() {

    const [taskData,setTaskData ] = useState({
        title:"",
        task:""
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
                    task: ""
                });
            }
        }catch(error){
            console.error(error.response?.data || error.message);

    }
    }
    return ( 
               <div>
                <h1>
                    task manager 
                </h1>

                <form onSubmit={handlesubmit}>
                    <input type="text" placeholder="enter title " required value = { taskData.title } name= "title" onChange={handlechange} />
                    <input type="text" placeholder="enter task  " required value = { taskData.task }  name="task" onChange={handlechange} />
  
  <button type="submit"> add task </button>
                </form>
               </div>

     );
}

export default Task;