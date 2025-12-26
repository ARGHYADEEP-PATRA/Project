import React from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import Signup from './Signup'
import { Bounce, toast, ToastContainer } from 'react-toastify'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'


function App() {
  
  const [isAuth,setIsAuth]=useState(false)
  console.log("isasd",isAuth)
  const getProfile = async () => {
        try {
            
            

            const data  = await axios.get("http://localhost:5000/api/v1/user/getprofile", {
                headers: {

                    'Content-Type': 'application/json'
                },
                withCredentials: true  //if not used cookie not set in browser

            })
            console.log(data)
            // navigate("/")
            setIsAuth(true)

        } catch (err) {
            console.log(err)
            toast.error(err.response.data.message,{position:'top-center',autoClose:3000})
        }
    }
    useEffect(()=>{
      getProfile()
    },[])
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Home isAuth={isAuth} setIsAuth={setIsAuth}/>} path='/' />
          <Route element={<Login isAuth={isAuth} setIsAuth={setIsAuth}/>} path='/login' />
          <Route element={<Signup isAuth={isAuth} setIsAuth={setIsAuth}/>} path='/signup' />
        </Routes>

      </BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    </div>
  )
}

export default App