import { useEffect, useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEye,FaEyeSlash } from "react-icons/fa";
import "./Register.css"
function Register()  {
  const [serverError,setServerError]=useState("");
  const [errors,setErrors]=useState({})
  const [touched,setTouched]=useState({})
  const [showPassword,setShowPassword]=useState(false);
  const [showConfirm,setShowConfirm]=useState(false);
  const [loading,setLoading]=useState(false);
  const navigate=useNavigate();
  const [formData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
    confirmPassword:""
  })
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
    let newErrors={};
    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!formData.email){
      newErrors.email="Email is required";
    }else if(!emailRegex.test(formData.email)){
      newErrors.email="Invalid email format"
    }
    if(!formData.password){
      newErrors.password="Password is required";
    }else if(formData.password.length<6){
      newErrors.password="Password must be atleast 6 charecters";
    }
    if(!formData.confirmPassword){
      newErrors.confirmPassword="Confirm your password";
    }else if(formData.password !== formData.confirmPassword){
      newErrors.confirmPassword="Password do not match";
    }
    
    return newErrors;
  }
  useEffect(()=>{
    const newErrors=validateForm();
    setErrors(newErrors);
  },[formData])
  const handleSubmit= async(e)=>{
    e.preventDefault();
    setServerError("");
   
    const newErrors=validateForm();
    setErrors(newErrors);
    setTouched({
      email:true,
      password:true,
      confirmPassword:true
    });
    
    if(Object.keys(newErrors).length>0){
      return;
    }
    setLoading(true);
    try{
      const response=await axios.post("http://localhost:5000/api/auth/register",formData);
      console.log("Registration sucess:",response.data);
      localStorage.setItem("token",response.data.token);
      alert("Registration Successful,Please login");
      navigate("/")
    }catch(error){
      if(error.response && error.response.status === 401){
        setServerError("User already exists")
      }else{
        setServerError("Registration failed");
      }
    }finally{
      setLoading(false);
    }
  }
  return (
    <div className="form-container">
      <h2>Register</h2>
      {serverError && 
      <p className="error-message">{serverError}</p>
      }
      <form onSubmit={handleSubmit}>
        <input type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              
        />
        
        <input type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                
        />
        {touched.email && errors.email && (<p className="error-message">{errors.email}</p>)}
        <div className="password-wrapper">
        <input type={showPassword?"text":"password"}
                name="password"
                placeholder="Password"
                value={formData.password}
               onChange={handleChange}
               onBlur={handleBlur}
               
        />
        <span className="eye-icon"
        onClick={()=>setShowPassword(!showPassword)}>
          {showPassword?<FaEyeSlash/>:<FaEye/>}
        </span>
       </div>
         {touched.password && errors.password &&(
          <p className="error-message">{errors.password}</p>)}

        <div className="password-wrapper">
        <input type={showConfirm?"text":"password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
         />
         <span className="eye-icon"
         onClick={()=>setShowConfirm(!showConfirm)}
         >
          {showConfirm?<FaEyeSlash/>:<FaEye/>}
         </span>
         </div>
         {touched.confirmPassword && errors.confirmPassword &&(
          <p className="error-message">{errors.confirmPassword}</p>)}
        <button type="submit"
        disabled={loading}>
           {loading?"Registering...":"Register"} 
        </button>
      </form>
    </div>
  )
}

export default Register
