import { useState,useContext,useEffect } from "react"
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";
import { FaEye,FaEyeSlash } from "react-icons/fa";

function Login() {
 const navigate =useNavigate(); 
 const {login}=useContext(AuthContext);
 const [serverError,setServerError]=useState("");
 const[showPassword,setShowPassword]=useState(false);
 const [loading,setLoading]=useState(false);
 const [errors,setErrors]=useState({})
  const [touched,setTouched]=useState({})
const [formData,setFormData]=useState({
  email:"",
  password:""
});
  const handleChange=(e)=>{
    const {name,value}=e.target;
    setServerError("");
    setFormData(prev=>({
      ...prev,
      [name]:value
    }))
  }
  const handleBlur=(e)=>{
    const {name}=e.target;
    setTouched(prev=>({
      ...prev,
      [name]:true
    }))
  }
const validateForm=()=>{
      let newErrors = {};
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!formData.email) {
  newErrors.email = "Email is required";
} else if (!emailRegex.test(formData.email)) {
  newErrors.email = "Invalid email format";
}

if (!formData.password) {
  newErrors.password = "Password is required";
}

setErrors(newErrors);
return newErrors;
  }

useEffect(()=>{
  validateForm();
},[formData])

  

const handleSubmit= async(e)=>{
  e.preventDefault();
  setServerError("");
  setTouched({
        email:true,
        password:true,
      });
      const newErrors=validateForm()
      if(Object.keys(newErrors).length>0){
        return;
      }
  
  
  setLoading(true);
   try{
    
      const response=await axios.post("http://localhost:5000/api/auth/login",formData);
      console.log("Login sucess:",response.data);
      login(response.data.token);
      alert("Login Successful");
      navigate("/dashboard");
    }catch(error){
      console.log("Login failed:",error.response?.data);

    if(error.response?.status===401 ){
      setServerError("Invalid email or password")
    }else{
      setServerError("Something went wrong .Try again.")
    }
    }finally{
      setLoading(false);
    }
}

return (
    <div className="form-container">
      <h2>Login</h2>
      {serverError && <p className="error-message">{serverError}</p>}
      <form onSubmit={handleSubmit} noValidate>
        <input type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              required
        />
        {touched.email && errors.email && (
              <p className="error-message">{errors.email}</p>
)}
        <div className="password-wrapper">
        <input type={showPassword?"text":"password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                required
        />
        <span className="eye-icon"
              onClick={()=>setShowPassword(!showPassword)}
        >
              {showPassword?<FaEyeSlash/>:<FaEye/>}
        </span>
        </div>
        {touched.password && errors.password && (
              <p className="error-message">{errors.password}</p>
)}
        <button type="submit"
        disabled={loading}>
         {loading?"Logging in...":"Login"} 
          </button>
      </form>
    </div>
  )
}

export default Login
