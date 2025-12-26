import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function Signup({isAuth,setIsAuth}) {
    const navigate=useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    const { name, email, password, confirmPassword } = formData

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        //   console.log(formData)
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const myForm = new FormData()
            myForm.set("name", name)
            myForm.set("email", email)
            myForm.set("password", password)

            const { data } = await axios.post("http://localhost:5000/api/v1/user/signup", myForm, {
                headers: {

                    'Content-Type': 'application/json'
                },
                withCredentials: true  //if not used cookie not set in browser

            })
            console.log(data)
            navigate("/")
            

        } catch (err) {
            console.log(err)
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
            {/* <form style={{display:'flex',flexDirection:'column',width:'300px'}} onSubmit={handleSubmit}>
            <input type="text" name='name' placeholder='Name' value={name} onChange={handleChange}  />
            <input type="email" name='email' placeholder='Email' value={email} onChange={handleChange}  />
            <input type="password" name='password' placeholder='Password' value={password} onChange={handleChange}  />
            <input type="password" name='confirmPassword' placeholder='Confirm Password' value={confirmPassword} onChange={handleChange}  />
            <button >Sign Up</button>
        </form> */}

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                backgroundColor: '#f0f2f5',
                fontFamily: 'Arial, sans-serif'
            }}>
                <h1>Sign Up</h1>
                <form
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: "400px",
                        padding: "40px",
                        borderRadius: "10px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        backgroundColor: "#ffffff",
                    }}
                    onSubmit={handleSubmit}
                >
                    <input
                        type="text"
                        placeholder='Name'
                        name='name'
                        style={{
                            fontSize: "18px",
                            padding: "12px",
                            marginBottom: "15px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            outline: "none",
                            transition: "0.3s"
                        }}
                        value={name}
                        onChange={handleChange}
                        required
                        onFocus={e => e.target.style.borderColor = "#007bff"}
                        onBlur={e => e.target.style.borderColor = "#ccc"}
                    />

                    <input
                        type="email"
                        placeholder='Email'
                        name='email'
                        style={{
                            fontSize: "18px",
                            padding: "12px",
                            marginBottom: "15px",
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
                            marginBottom: "15px",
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

                    <input
                        type="password"
                        placeholder='Confirm Password'
                        name='confirmPassword'
                        style={{
                            fontSize: "18px",
                            padding: "12px",
                            marginBottom: "20px",
                            borderRadius: "5px",
                            border: "1px solid #ccc",
                            outline: "none",
                            transition: "0.3s"
                        }}
                        value={confirmPassword}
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
                        Sign Up
                    </button>
                </form>

                <Link
                    to="/login"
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
                    Login
                </Link>
            </div>

    </div>)
            
}

export default Signup

           