import React from 'react'
import api from '../api/axios.js'
import {useState} from 'react'
const Signup = () => {
  const [formData,setformData]=useState({
    name:"",
    email:"",
    password:""
  })
  const submitHandle=async (e)=>{
    e.preventDefault();
    try{
      const response=await api.post("auth/signup",formData)
      setmsg(response.data.message);

    }
    catch(err){
      setmsg(err.response.data.message)||"error"

    }

  }
  const [msg,setmsg]=useState("");
  const handleChange= (e)=>{
    setformData({
      ...formData,//it copies whole form
      [e.target.name]:e.target.value

    })

  }
  return (
    <>
    <div className=" h-screen flex justify-center items-center ">
      <div className="flex flex-col border-2 w-90 rounded justify-center p-2 items-center">

      {msg&&<h1>{msg}</h1>}
      <h1>SIGN UP</h1>

    <form className="flex gap-5  flex-col  justify-center items-center rounded " onSubmit={submitHandle} >
      <input className="text-center rounded border-2" name="name" type="text" placeholder='username' onChange={handleChange} value={formData.name} />
      <input className="text-center rounded border-2"  name="email" type="email" placeholder="email" onChange={handleChange} value={formData.email}/>
      <input className="text-center rounded border-2" name="password" type="password" placeholder="password" onChange={handleChange} value={formData.password}/>
      <input className="text-center border-2 rounded bg-blue-200 p-3 w-20" type="submit"/>
    </form>
    </div>
      </div>
    </>
  )
}

export default Signup
