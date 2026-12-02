import { useEffect, useState } from "react";
import API from "../component/api";
import user from "../../../backend/model/user";
function Dashboard(){
   const loaction = useLocation();
//    const[userdata,setUserdata] = useState("");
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
const [userdata,setuserdata] = useState(); 
        useEffect(() => {
          
        const getdata = async () =>{
            try{
                const response = await API.get("api/get/getusers")
                if(response.data.seccess ===true){
                    setUserdata(response.data.data)
                }
            }
            catch(error){
                console.error(error.response.data);
            }
            
        };
        
         
        }, []);
    return(
       <div>
           {error && <p role="alert">{error}</p>}
           <table>
            <thead>
                 <tr>
                   <th>#</th>
                   <th>Age</th>
                   <th>ID</th>
                   <th>Name</th>
                 </tr>
            </thead>
              <tbody>
                {users.map((user, index) => (
          <tr key={user._id ?? index}>
          <td>{index + 1}</td>
          <td>{user.age}</td>
          <td>{user._id}</td>
          <td>{user.name}</td>
          </tr>
            ))}                
              </tbody>
           </table>
        </div>
    );
}
export default Dashboard;