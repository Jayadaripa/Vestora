import React, { useState } from "react";
import logo from "../assets/verodha-logo-transparent.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <nav className="w-full h-20 bg-[#080b11] border-b border-white/5">
      <div className="max-w-[1440px] h-full mx-auto px-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Verodha Logo"
            className="w-12 h-12 object-contain"
          />

          <span className="text-3xl font-bold tracking-tight text-white">
            Verodha
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-10 ml-24">

          {/* Products */}
          <Link
            to="/products"
            className="text-base font-medium text-[#a1a9b8] hover:text-white transition-colors"
          >
            Products
          </Link>

          {/* Pricing */}
          <Link
            to="/pricing"
            className="text-base font-medium text-[#a1a9b8] hover:text-white transition-colors"
          >
            Pricing
          </Link>

          {/* About */}
          <Link
            to="/about"
            className="text-base font-medium text-[#a1a9b8] hover:text-white transition-colors"
          >
            About
          </Link>

          {/* Support */}
          <Link
            to="/support"
            className="text-base font-medium text-[#a1a9b8] hover:text-white transition-colors"
          >
            Support
          </Link>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="h-9 px-3 flex items-center gap-2 rounded-full border border-white/10 bg-[#101620]"
          >
            <span className="text-sm text-gray-400">
              ☀
            </span>

            <span
              className={`w-8 h-4 p-0.5 flex rounded-full transition ${
                darkMode ? "bg-[#00d09c]" : "bg-gray-600"
              }`}
            >
              <span
                className={`w-3 h-3 rounded-full bg-white transition-transform ${
                  darkMode ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </span>

            <span className="text-sm text-gray-400">
              ☾
            </span>
          </button>

          {/* Login */}
          <Link
            to="/login"
            className="text-base font-medium text-gray-300 hover:text-[#00d09c] transition"
          >
            Login
          </Link>

          {/* Open Account */}
          <Link
            to="/Signup"
            className="px-6 py-3 rounded-md bg-[#00d09c] text-[#06100d] text-base font-bold hover:bg-[#00e6ad] transition"
          >
            Open Account
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;