import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import API from "../component/api";
function Dashboard(){
   const loaction = useLocation();
   const[userdata,setUserdata] = useState("");
    // function displaydata(){
    // setUserdata(loaction.state);
    // console.log(userdata)
    // }
    const [check,setCheck] = useState(0);
    useEffect(()=>{
        setUserdata(loaction.state);
        console.log(userdata)
    },[check]);
    const checkendpoint = async ()=>{


        const response = await API.get("/api/get");
        console.log(response.data,"connected successs ");

    }

    return(
       <> 
       
        {/* <button onClick={()=>setCheck(check+1)}> button </button> */}
        <button onClick={checkendpoint}>button s</button>

        </>
        


    );
}
export default Dashboard;