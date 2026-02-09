
import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/prof-ed', label: 'Professional Education' },
  { path: '/patient-ed', label: 'Patient Education' },
  { path: '/research', label: 'Research' },
  { path: '/products', label: 'Products' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/site-map', label: 'Site Map' },
  { path: '/queries', label: 'Queries' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact Us' },
];

const Navbar = () => {
  return (
    <nav className="bg-blue-900 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-start items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                px-4 py-4 text-sm font-medium transition-all duration-300 relative group
                ${isActive ? 'text-white bg-blue-700' : 'text-blue-100 hover:text-white hover:bg-blue-800'}
              `}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
