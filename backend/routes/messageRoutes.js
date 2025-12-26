import express from "express";
import { fetchMessage, sendMessage } from "../controller/messageController.js";
import { isUserAuthenticated } from "../middleware/authMiddleware.js";

const router=express.Router()

router.post('/send',isUserAuthenticated,sendMessage)
router.get('/getallmessage',isUserAuthenticated,fetchMessage)

export default router