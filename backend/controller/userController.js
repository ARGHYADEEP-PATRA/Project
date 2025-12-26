import express from "express";
import { User } from "../Model/userModel.js";
import jwt from 'jsonwebtoken'

export const signup=async(req,res)=>{
    try{
       const user=await User.create(req.body)
       const token=await jwt.sign({id:user._id},"arghyadeeppatra")
       res
       .status(201)
       .cookie('token',token,{
        httpOnly:true,
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
       })
       .json({
        user
       })
    }catch(err)
    {
        console.log(err)
        res.status(400)
        .json({
            success:false,
            message:err.message
        })
    }
}
export const login=async(req,res)=>{
    try{
       const user=await User.findOne({email:req.body.email})
       if(!user)
       {
        res.status(400)
        .json({
            success:false,
            message:"email or password is wrong"
        })
       }
       const isPasswordValid=await user.comparePassword(req.body.password)
       console.log(isPasswordValid)
       if(!isPasswordValid)
       {
        res.status(400)
        .json({
            success:false,
            message:"email or password is wrong"
        })
       }


       const token=await jwt.sign({id:user._id},"arghyadeeppatra")

       res
       .status(201)
       .cookie('token',token,{
        httpOnly:true,
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
        
       })
       .json({
        user
       })
    }catch(err)
    {
        console.log(err)
        res.status(400)
        .json({
            success:false,
            message:err.message
        })
    }
}



export const logout=async(req,res)=>{
    try{
      
       
       res
       .status(201)
       .clearCookie('token')
       .json({
        success:true,
        message:"logout successfull"
       })
    }catch(err)
    {
        console.log(err)
        res.status(400)
        .json({
            success:false,
            message:err.message
        })
    }
}


export const getProfile=async (req,res)=>{
    try{
    res.status(200)
    .json({
        success:true,
        user:req.user
    })
}catch(err)
{
    console.log(err)
        res.status(400)
        .json({
            success:false,
            message:err.message
        })
}
}