import React from 'react'
import api from "../api/axios.js"
import { useState } from "react"
import { useNavigate } from "react-router"

const Login = () => {
  const navigate=useNavigate()
  const [form,setform]=useState({
    email:"",
    password:""
  });
  const [msg,setmsg]=useState("");
  const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
      const response=await api.post("/auth/login",form)
      localStorage.setItem("token",response.data.token);
      setmsg(response.data.message)
      setTimeout(() => {
        
        navigate("/")
      }, 1000);


    }
    catch(err){
      setmsg(err.response?.data?.message)||"error"

    }
  }
  const handleChange=(e)=>{
    setform({
      ...form,
      [e.target.name]:e.target.value
    })


  }
  return (
    <div className=" h-screen flex justify-center items-center ">
      <div className="flex flex-col border-2 w-90 rounded justify-center p-2 items-center">
        {msg&&(<h1>{msg}</h1>)}
        <h1>LOGIN</h1>
      <form className="flex gap-5  flex-col  justify-center items-center rounded " onSubmit={handleSubmit}>
        <input placeholder="Enter Email" className="text-center rounded border-2" type="email" name="email" onChange={handleChange}/>
        <input  placeholder="Enter Password" type="password" name="password" className="text-center rounded border-2" onChange={handleChange} />
        <input type="submit" value="login" className="text-center border-2 rounded bg-blue-200 p-3 w-20" />

      </form>
      </div>
    </div>
  )
}

export default Login
