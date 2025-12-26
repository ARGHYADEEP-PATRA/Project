import mongoose from "mongoose";


export const connectDb=()=>{
    mongoose.connect("mongodb://localhost:27017",{dbName:"ProjectGemini"})
    .then(()=>{
        console.log("mongodb connected")
    })
    .catch((err)=>{
        console.log(err)
    })
}