import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../component/api";

function Dashboard(){
    const location = useLocation();
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers")
                if (response.data.success === true) {
                    setUsers(response.data.data)
                }
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to fetch users")
            }
        };
        getdata();
    }, []);

    const userdata = location.state
    return(
       <div>
           {userdata && <p>Welcome, {userdata.name}</p>}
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