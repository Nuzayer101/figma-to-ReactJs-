import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {

const navigate = useNavigate()

const [username, setUserName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleFrom = async (e) => {
  e.preventDefault()

  const serverUrl = "http://localhost:3000/api/user/register"

  try {

    const res = await axios.post(serverUrl, {
      username,
      email,
      password
    })

    toast.success(res.data.message)

    setTimeout(() => {
      navigate("/login")
    }, 1500)

  } catch (error) {

    toast.error(error.response?.data?.message || "Register Failed")

  }
}

return (
<>
<ToastContainer position="top-right" autoClose={3000} />

<div className="min-h-screen flex items-center justify-center from-black via-slate-900 to-indigo-950 px-4">
  <div className="w-full max-w-sm sm:max-w-md md:max-w-lg 
    rounded-2xl bg-white/5 backdrop-blur-lg shadow-2xl 
    border border-white/10
    p-6 sm:p-8 md:p-10">

    <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center text-white mb-6 sm:mb-8">
      Create an account
    </h1>

    <form onSubmit={handleFrom} className="space-y-4 sm:space-y-5">

      <div>
        <label className="block text-sm text-gray-300 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          value={username}
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          placeholder="Your full name"
          className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
          text-white placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-300 mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
          text-white placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-300 mb-1">
          Password <span className="text-red-500">*</span>
        </label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password (at least 10 characters)"
          className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
          text-white placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-500 rounded-lg py-3 font-medium text-white
        hover:opacity-90 transition"
      >
        Register
      </button>

    </form>

    <div className="flex items-center gap-3 my-6">
      <div className="flex-1 h-px bg-white/10" />
      <span className="text-sm text-gray-400">or</span>
      <div className="flex-1 h-px bg-white/10" />
    </div>

    <p className="mt-6 text-center text-sm text-gray-400">
      Already have an account?{" "}
      <Link to="/login" className="text-indigo-400 hover:underline cursor-pointer">
        Sign in
      </Link>
    </p>

  </div>
</div>
</>
);
};

export default Register;