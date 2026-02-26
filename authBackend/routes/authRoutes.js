const express=require("express");
const router=express.Router();
const protect=require("../middleware/protect")
const {registerUser,loginUser}=require("../controllers/authController");
router.post("/register",registerUser);
router.get("/profile",protect,(req,res)=>{
    res.json(req.user);
});
router.post("/login",loginUser);

module.exports=router;