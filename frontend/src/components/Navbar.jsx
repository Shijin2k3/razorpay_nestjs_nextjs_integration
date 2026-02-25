import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="sticky top-0 left-0 right-0 z-50 h-16">
      <nav className="bg-black shadow-sm h-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            <Link to="/" className="text-xl font-bold text-white">
              Razorpay Integration
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
