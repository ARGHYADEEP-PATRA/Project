import React from 'react'
import { useState } from 'react'
import Message from './Message'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { toast } from 'react-toastify';

function Home({isAuth,setIsAuth}) {
    
    const navigate=useNavigate()
    const [messages,setMessages]=useState(null)
    const [prompt,setPrompt]=useState("")
    const handleSubmit = async (e) => {
        try {
           

            const { data } = await axios.post("http://localhost:5000/api/v1/user/logout",{}, {
                headers: {

                    'Content-Type': 'application/json'
                },
                withCredentials: true  //if not used cookie not set in browser

            })
            console.log(data) 
            navigate("/login")
            setIsAuth(false)

        } catch (err) {
            console.log(err)
            toast.error(err.response.data.message||"Logout Falied", { position: 'top-center', autoClose: 3000 })
        }
    }




    const fetchMessages = async () => {
        try {
           

            const { data } = await axios.get("http://localhost:5000/api/v1/message/getallmessage", {
                headers: {

                    'Content-Type': 'application/json'
                },
                withCredentials: true  //if not used cookie not set in browser

            })
            console.log(data)
            setMessages(data.messages)
            

        } catch (err) {
            console.log(err)
            toast.error(err.response.data.message||"Logout Falied", { position: 'top-center', autoClose: 3000 })
        }
    }
   

    const sendMessage = async () => {
        try {
           

            const data  = await axios.post("http://localhost:5000/api/v1/message/send",{prompt}, {
                headers: {

                    'Content-Type': 'application/json'
                },
                withCredentials: true  //if not used cookie not set in browser

            })
            console.log(data)
            

        } catch (err) {
            console.log(err)
            toast.error(err.response.data.message||"Logout Falied", { position: 'top-center', autoClose: 3000 })
        }
    }



   
    useEffect(()=>{
       fetchMessages()
    },[])
    useEffect(()=>{
        if(!isAuth)
        {
            navigate("/login")
        }
    },[isAuth])

    return (

        <div>Home
            {!messages?"No Messages Yet":
            
           messages.map((message=>(
               
               <Message question={message.question} ans={message.answer} key={message._id}/>
        )))
            
            }
            <input type="text" placeholder='Enter a query' value={prompt} onChange={e=>setPrompt(e.target.value)} />
            <button onClick={sendMessage} >Send</button>


            <button onClick={handleSubmit}>Logout</button>
        </div>
    )
}

export default Home