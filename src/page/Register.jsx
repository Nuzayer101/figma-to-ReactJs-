import React from 'react'

const Register = () => {
   return (
    <div className="min-h-screen flex items-center justify-center from-black via-slate-900 to-indigo-950 px-4">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg 
        rounded-2xl bg-white/5 backdrop-blur-lg shadow-2xl 
        border border-white/10
        p-6 sm:p-8 md:p-10">

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center text-white mb-6 sm:mb-8">
          Create an account
        </h1>

        {/* Form */}
        <form className="space-y-4 sm:space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Your full name"
              className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
                text-white placeholder-gray-500
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Your company name"
              className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
                text-white placeholder-gray-500
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Work Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              defaultValue="hello@cruip.com"
              className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
                text-white placeholder-gray-500
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Password (at least 10 characters)"
              className="w-full rounded-lg bg-black/40 border border-white/10 px-4 py-3 
                text-white placeholder-gray-500
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg py-3 font-medium text-white
              from-indigo-500 to-violet-600
              hover:opacity-90 transition"
          >
            Register
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-sm text-gray-400">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Google Button */}
        <button className="w-full rounded-lg py-3
          bg-white/10 border border-white/10
          text-gray-200 hover:bg-white/15 transition">
          Sign Up with Google
        </button>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <span className="text-indigo-400 hover:underline cursor-pointer">
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};
export default Register