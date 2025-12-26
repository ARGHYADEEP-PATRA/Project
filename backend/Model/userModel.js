import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcryptjs'


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],

    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"Email is unique one email can not be sign up two time"]
    },
    password:{
        type:String,
        required:[true,"Password is required "]
    },
    messages:[
        {
            type:Schema.Types.ObjectId,
            ref:"Message"
        }
    ]
})

userSchema.pre("save",async function(next) {
    if(!this.isModified("password"))
    {
         next()
    }
    this.password=await bcrypt.hash(this.password,8)
    return
})
userSchema.methods.comparePassword=async function(enteredPassword){
         return await bcrypt.compare(enteredPassword,this.password)
}

export const User=mongoose.model("User",userSchema)