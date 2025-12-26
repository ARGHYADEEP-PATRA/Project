import jwt from 'jsonwebtoken'
import { User } from '../Model/userModel.js'
export const isUserAuthenticated=async(req,res,next)=>{
   try{
    console.log("started")
    const token=req.cookies.token
    if(!token)
    {
         res.status(400)
        .json({
            success:false,
            message:"Please Login to get the resourse"
        })
    }
    const {id}=await jwt.verify(token,'arghyadeeppatra')
    if(!id)
    {
         res.status(400)
        .json({
            success:false,
            message:"Please Login to get the resourse"
        })
    }
    const user=await User.findById(id)
    // console.log(user)
    req.user=user
    next() 

   }catch(err)
   {
      res.status(400)
        .json({
            success:false,
            message:err.message
        })
   }
}