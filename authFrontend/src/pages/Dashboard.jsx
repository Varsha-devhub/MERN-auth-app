import { useNavigate } from "react-router-dom"
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useEffect,useState } from "react";
import axios from "axios";
import "./Dashboard.css"

function Dashboard() {
  const [loading,setLoading]=useState(true);
  const navigate=useNavigate();
  const {logout}=useContext(AuthContext);
  const {setUser,user}=useContext(AuthContext);
   const handleLogout=()=>{
    logout();
    navigate("/")
  }

  useEffect(()=>{
    const fetchProfile=async()=>{
      try{
         await new Promise(resolve => setTimeout(resolve, 1500));
        const token=localStorage.getItem("token");
        const res=await axios.get("http://localhost:5000/api/auth/profile",
          {
            headers:{
              Authorization:`Bearer ${token}`,
            }
          }
        )
        setUser(res.data)
      }catch(error){
        if(error.response && error.response.status===401){
          localStorage.removeItem("token");
          logout();
    navigate("/")
        }
      }finally{
        setLoading(false);
      }
    }
    fetchProfile();
  },[]);
     
 if(loading){
  return (
    <div className="spinner-container">
      <div className="spinner">

      </div>
    </div>
  )
 }
  return (
   
    <div>
    
      

      <h2>Dashboard</h2>
      {user &&(
        <div>
          <p>Email:{user.email}</p>
        </div>
      )}
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard
