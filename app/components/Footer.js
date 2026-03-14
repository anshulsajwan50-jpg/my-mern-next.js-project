"use client";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 md:px-1 py-20">
      {/* Top Sections */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 mb-6">
        <div>
          <h3 className="text-white font-semibold mb-3">Support</h3>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-white cursor-pointer transition">Manage your trips</li>
            <li className="hover:text-white cursor-pointer transition">Customer Service</li>
            <li className="hover:text-white cursor-pointer transition">Safety Resources</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Discover</h3>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-white cursor-pointer transition">Genius Loyalty</li>
            <li className="hover:text-white cursor-pointer transition">Seasonal Deals</li>
            <li className="hover:text-white cursor-pointer transition">Travel Articles</li>
            <li className="hover:text-white cursor-pointer transition">Business Booking</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Terms & Settings</h3>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-white cursor-pointer transition">Privacy Notice</li>
            <li className="hover:text-white cursor-pointer transition">Terms of Service</li>
            <li className="hover:text-white cursor-pointer transition">Accessibility</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Partners</h3>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-white cursor-pointer transition">Extranet Login</li>
            <li className="hover:text-white cursor-pointer transition">Partner Help</li>
            <li className="hover:text-white cursor-pointer transition">List Your Property</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">About</h3>
          <ul className="space-y-1 text-sm">
            <li className="hover:text-white cursor-pointer transition">About Us</li>
            <li className="hover:text-white cursor-pointer transition">Sustainability</li>
            <li className="hover:text-white cursor-pointer transition">Press Center</li>
            <li className="hover:text-white cursor-pointer transition">Careers</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-4 text-center text-sm space-y-1">
        <p className="font-semibold">INR</p>
        <p>Booking.com is part of Booking Holdings Inc., the world leader in online travel services.</p>
        <p>© 1996–2026 Booking.com™. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
