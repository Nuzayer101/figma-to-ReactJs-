import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center  from-black via-slate-900 to-indigo-900">
      <div className="w-full max-w-md px-8 py-10 rounded-2xl bg-black/30 backdrop-blur-lg shadow-xl">
        
        <h1 className="text-3xl font-semibold text-white text-center mb-8">
          Welcome back
        </h1>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-sm text-gray-300 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="Your email"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Password */}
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
            type="password"
            placeholder="Your password"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Sign In */}
        <button className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition text-white font-medium mb-5">
          Sign In
        </button>

        <div className="text-center text-gray-400 text-sm mb-4">
          or
        </div>

        {/* Google */}
        <button className="w-full py-3 rounded-lg bg-white/10 hover:bg-white/20 transition text-white font-medium">
          Sign in with Google
        </button>

        {/* Sign up */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Don’t you have an account?{" "}
          <span className="text-indigo-400 hover:underline cursor-pointer">
            Sign Up
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;
