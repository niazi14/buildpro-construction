import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom"; // use react-router-dom
import { Menu, X, HardHat } from "lucide-react";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Rentals", path: "/rentals" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
    { name: "Register", path: "/register" },
    { name: "Admin", path: "/admin/dashboard" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-yellow-400 p-2 rounded-lg">
              <HardHat className="w-6 h-6 text-black" />
            </div>
            <span className="text-black">BuildPro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors ${
                  isActive(link.path)
                    ? "text-yellow-400"
                    : "text-gray-600 hover:text-yellow-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black">
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-black" />
            ) : (
              <Menu className="w-6 h-6 text-black" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive(link.path)
                    ? "text-yellow-400"
                    : "text-gray-600 hover:text-yellow-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black">
              Get a Quote
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
