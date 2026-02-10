import React from "react";
import logo from "../assets/Logo (7).png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full px-4 sm:px-8 md:px-12 py-4 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center">
        <img src={logo} alt="Logo" className="h-8 sm:h-10" />
      </Link>

      {/* Actions */}
      <div className="flex items-center gap-4 sm:gap-6">
        <Link
          to="/login"
          className="text-blue-50 text-sm sm:text-base hover:text-indigo-400 transition"
        >
          Sign in
        </Link>

        <Link
          to="/register"
          className="bg-[#4F46E5] hover:bg-indigo-600 transition
            rounded-md text-white capitalize font-semibold
            px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base"
        >
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
