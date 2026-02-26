import { createContext,useState } from "react";
export const AuthContext=createContext();
function AuthProvider({children}){
    const [user,setUser]=useState(null);
    const [isLoggedIn,setIsLoggedIn]=useState(!!localStorage.getItem("token"));
    const login=(token)=>{
        localStorage.setItem("token",token);
        setIsLoggedIn(true);
        
    }
    const logout=()=>{
        localStorage.removeItem("token");
        setIsLoggedIn(false);
    }
    return(
        <AuthContext.Provider value={{isLoggedIn,login,logout,user,setUser}}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;