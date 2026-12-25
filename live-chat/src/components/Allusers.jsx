import { useState, useEffect } from "react";
import axios from "axios";


const Allusers = ({setSelectedUser, setShowNewChat }) =>{

const[users, setUsers] = useState([])

    useEffect(()=>{

        const getUsers = async()=>{
     try{

        const response = await axios.get(
    "http://localhost:5000/api/users/all-users",
    {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }


    }
);
console.log("API Response:", response.data);

setUsers(response.data.users);

        }catch(error){
            console.log("something want wrong:", error)
        }
            }
            getUsers();
       

    },[])

      return(
        
        <>
         {users.map((user) => (
                <div className="user-item" key={user._id}
                onClick={() => { setSelectedUser(user); setShowNewChat(false); }} >
            <div className="user-avatar">
            {user.name.charAt(0).toUpperCase()} 
        </div>

        <div className="user-info">
            <h4>{user.name}</h4>
            <p>Start a conversation</p>
        </div>

    </div>
))}
        
  </>
)
   
}

export default Allusers;
