import mongoose, { Schema } from "mongoose";



const messageSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"Question is required"],

    },
    answer:{
        type:String,
        required:true
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"User"
    }
})


export const Message=mongoose.model("Message",messageSchema)