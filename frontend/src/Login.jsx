import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'

function Login({isAuth,setIsAuth}) {
    const navigate=useNavigate()
    const [formData, setFormData] = useState({
        email: "",
        password: "",
       
    })
    const { email, password } = formData

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        //   console.log(formData)
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const myForm = new FormData()
            myForm.set("email", email)
            myForm.set("password", password)

            const { data } = await axios.post("http://localhost:5000/api/v1/user/login", myForm, {
                headers: {

                    'Content-Type': 'application/json'
                },
                withCredentials: true  //if not used cookie not set in browser

            })
            console.log(data)
            navigate("/")
            setIsAuth(true)

        } catch (err) {
            console.log(err)
            toast.error(err.response.data.message,{position:'top-center',autoClose:3000})
        }
    }
    useEffect(()=>{
           if(isAuth)
           {
            navigate("/")
           }
        },[isAuth])
    return (
        <div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                backgroundColor: '#f0f2f5', // light background
                fontFamily: 'Arial, sans-serif'
            }}>
                <h1>Log In</h1>
                <form
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: "400px",
                        padding: "40px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                        backgroundColor: "#ffffff",
                    }}
                    onSubmit={handleSubmit}
                >

                    <input
                        type="email"
                        placeholder='Email'
                        name='email'
                        style={{
                            fontSize: "18px",
                            padding: "12px",
                            marginBottom: "20px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            outline: "none",
                            transition: "0.3s"
                        }}
                        value={email}
                        onChange={handleChange}
                        required
                        onFocus={e => e.target.style.borderColor = "#007bff"}
                        onBlur={e => e.target.style.borderColor = "#ccc"}
                    />

                    <input
                        type="password"
                        placeholder='Password'
                        name='password'
                        style={{
                            fontSize: "18px",
                            padding: "12px",
                            marginBottom: "20px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            outline: "none",
                            transition: "0.3s"
                        }}
                        value={password}
                        onChange={handleChange}
                        required
                        onFocus={e => e.target.style.borderColor = "#007bff"}
                        onBlur={e => e.target.style.borderColor = "#ccc"}
                    />

                    <button
                        style={{
                            height: "45px",
                            fontSize: '20px',
                            backgroundColor: "#007bff",
                            color: "#fff",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            transition: "0.3s"
                        }}
                        onMouseOver={e => e.target.style.backgroundColor = "#0056b3"}
                        onMouseOut={e => e.target.style.backgroundColor = "#007bff"}
                    >
                        Login
                    </button>
                </form>

                <Link
                    to="/signup"
                    style={{
                        fontSize: "20px",
                        marginTop: "20px",
                        color: "#007bff",
                        textDecoration: "none",
                        transition: "0.3s"
                    }}
                    onMouseOver={e => e.target.style.textDecoration = "underline"}
                    onMouseOut={e => e.target.style.textDecoration = "none"}
                >
                    Signup
                </Link>
            </div>
            </div>
            )
}

 export default Login