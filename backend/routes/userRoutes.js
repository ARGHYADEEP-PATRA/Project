import express from "express";
import { getProfile, login, logout, signup } from "../controller/userController.js";
import { isUserAuthenticated } from "../middleware/authMiddleware.js";


const router=express.Router()
router.post("/signup",signup)
router.post("/login",login)
router.post("/logout",isUserAuthenticated,logout)
router.get("/getprofile",isUserAuthenticated,getProfile)



export default router;