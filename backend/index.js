import express from "express";
import { connectDb } from "./db.js";
import userRoute from './routes/userRoutes.js'
import cookieParser from "cookie-parser";
import cors from 'cors'
import messageRoute from './routes/messageRoutes.js'
import dotenv from 'dotenv'
dotenv.config()

const app=express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json()) 
app.use(cookieParser())
connectDb()


app.use("/api/v1/user",userRoute)
app.use("/api/v1/message",messageRoute)


app.listen(5000,()=>{
    console.log("server is listning")
})

















// import { GoogleGenAI } from "@google/genai"
// const ai = new GoogleGenAI({});

// export const sendMessage = async (req, res) => {
//     console.log("start")
//     const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text); 
// }

// sendMessage()



// const express = require("express");
// const dotenv = require("dotenv");
// const { GoogleGenAI } = require("@google/genai");

// dotenv.config(); // Load environment variables from .env file

// const app = express();
// const port = process.env.PORT || 3000;
// app.use(express.json()); // Middleware to parse JSON request bodies

// // The GoogleGenAI client automatically uses the GEMINI_API_KEY environment variable
// const ai = new GoogleGenAI({});

// app.post("/generate", async (req, res) => {
//   try {
//     console.log(process.env.GEMINI_API_KEY)
//     const { prompt } = req.body;
//     const model = "gemini-2.5-flash"; // Choose an appropriate model

//     const response = await ai.models.generateContent({
//       model: model,
//       contents: [{ role: "user", parts: [{ text: prompt }] }],
//     });

//     const text = response.text; // Extract the generated text

//     res.send({ response: text });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running on port ${port}`);
// });