import { GoogleGenAI } from "@google/genai"
import axios from "axios";
import { Message } from "../Model/messageModel.js";
import { User } from "../Model/userModel.js";



export const sendMessage = async (req, res) => {
    try{ 
       
   const {prompt}=req.body
   console.log(prompt)
   const {data}=await axios.post("http://localhost:3000/generate",{prompt})
   
//    console.log(data.response)

   const message=await Message.create({
    question:prompt,
    answer:data.response,
    user:req.user._id
   })
   console.log(req.user._id)

   const user=await User.findByIdAndUpdate(req.user._id,{
    $push:{messages:message._id}
   })


   res.status(200)
   .json({
    success:true,
    message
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



export const fetchMessage = async (req, res) => {
    try{ 
    const user=await User.findById(req.user._id)
    const messageIds=user.messages
    const messages = await Message.find({ '_id': { $in: messageIds } });


   res.status(200)
   .json({
    success:true,
    messages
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
