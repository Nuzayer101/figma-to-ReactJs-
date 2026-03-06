import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

const navigate = useNavigate()

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")

const handleLogin = async (e) => {
  e.preventDefault()

  const serverUrl = "http://localhost:3000/api/user/login"

  try {

    const res = await axios.post(serverUrl,{
      email,
      password
    })

    toast.success(res.data.message)

    setTimeout(() => {
      navigate("/")
    },1500)

  } catch (error) {

    toast.error(error.response?.data?.message || "Login Failed")

  }
}

return (
<>
<ToastContainer position="top-right" autoClose={3000} />

<div className="min-h-screen flex items-center justify-center from-black via-slate-900 to-indigo-900">

<div className="w-full max-w-md px-8 py-10 rounded-2xl bg-black/30 backdrop-blur-lg shadow-xl">
        
<h1 className="text-3xl font-semibold text-white text-center mb-8">
Welcome back
</h1>

<form onSubmit={handleLogin}>

<div className="mb-5">
<label className="block text-sm text-gray-300 mb-1">
Email
</label>

<input
value={email}
onChange={(e)=>setEmail(e.target.value)}
type="email"
placeholder="Your email"
className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
/>

</div>

<div className="mb-6">

<div className="flex justify-between items-center mb-1">

<label className="text-sm text-gray-300">
Password
</label>

<span className="text-sm text-indigo-400 cursor-pointer hover:underline">
Forgot?
</span>

</div>

<input
value={password}
onChange={(e)=>setPassword(e.target.value)}
type="password"
placeholder="Your password"
className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
/>

</div>

<button
type="submit"
className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition text-white font-medium mb-5"
>
Sign In
</button>

</form>

<div className="text-center text-gray-400 text-sm mb-4">
or
</div>

<p className="text-center text-gray-400 text-sm mt-6">
Don’t you have an account?{" "}
<Link
to="/register"
className="text-indigo-400 hover:underline cursor-pointer"
>
Register
</Link>
</p>

</div>
</div>
</>
);
};

export default Login;