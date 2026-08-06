import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
// Logo file
import logoImg from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle function for mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when a link is clicked on mobile
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Fixed active style: Weight change hata kar color aur subtle indicator diya hai
  const activeStyle = ({ isActive }) =>
    `relative text-[16px] font-medium font-serif transition-colors duration-200 md:px-1 md:py-2 ${
      isActive
        ? "text-[#0b1628] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#0b1628]"
        : "text-gray-600 hover:text-[#0b1628]"
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* 1. Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img
                src={logoImg}
                alt="Hirely Logo"
                className="h-16 w-auto object-contain"
              />
            </Link>
          </div>

          {/* 2. Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <NavLink to="/" className={activeStyle}>
              Home
            </NavLink>
            <NavLink to="/worker" className={activeStyle}>
              Find Workers
            </NavLink>
            <NavLink to="/register" className={activeStyle}>
              Become a Worker
            </NavLink>
            <NavLink to="/about" className={activeStyle}>
              About
            </NavLink>
            <NavLink to="/contact" className={activeStyle}>
              Contact
            </NavLink>
          </div>

          {/* 3. Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/login"
              className="text-gray-700 hover:text-[#0b1628] font-serif text-[16px] font-medium transition-colors duration-200"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="bg-[#1e293b] text-white px-6 py-2.5 rounded-md font-serif text-[16px] font-medium hover:bg-slate-800 transition-colors duration-200 shadow-sm"
            >
              Get Started
            </Link>
          </div>

          {/* 4. Mobile Hamburger Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-slate-900 hover:bg-gray-100 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Mobile Menu Dropdown Panel */}
      <div
        className={`${isOpen ? "block" : "hidden"} md:hidden bg-white border-t border-gray-100 shadow-lg`}
        id="mobile-menu"
      >
        <div className="px-4 pt-3 pb-6 space-y-3 flex flex-col">
          <NavLink to="/" onClick={closeMenu} className={activeStyle}>
            Home
          </NavLink>
          <NavLink to="/worker" onClick={closeMenu} className={activeStyle}>
            Find Workers
          </NavLink>
          <NavLink to="/register" onClick={closeMenu} className={activeStyle}>
            Become a Worker
          </NavLink>
          <NavLink to="/about" onClick={closeMenu} className={activeStyle}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu} className={activeStyle}>
            Contact
          </NavLink>

          <div className="pt-4 pb-2 border-t border-gray-200 mt-2 flex flex-col space-y-3">
            <Link
              to="/login"
              onClick={closeMenu}
              className="text-center text-gray-700 hover:text-slate-900 py-2 font-serif text-[16px]"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              onClick={closeMenu}
              className="bg-[#1e293b] text-white text-center px-4 py-2.5 rounded-md font-serif text-[16px] font-medium hover:bg-slate-800"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
