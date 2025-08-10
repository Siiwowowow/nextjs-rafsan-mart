'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import useAuth from '../hooks/useAuth'
import toast from 'react-hot-toast';
import { FiLogOut, FiUser, FiShoppingCart } from 'react-icons/fi';
import { FaUserCircle } from 'react-icons/fa';
import { usePathname, useRouter } from 'next/navigation'

export default function Navbar() {
  const { user, logOut } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success('Logged out successfully');
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout failed');
    }
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const getLinkClass = (href) => {
    const isActive = pathname === href;
    return `px-3 py-2 rounded-md transition-colors ${
      isActive 
        ? 'bg-blue-500 text-white' 
        : 'text-gray-700 hover:bg-blue-100 hover:text-blue-600'
    }`;
  };

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
      {/* Left side */}
      <div className="navbar-start">
        {/* Mobile menu */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul 
            tabIndex={0} 
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {navItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className={getLinkClass(item.href)}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Logo */}
        <Link href="/" className="btn btn-ghost text-xl">
          LeoMart
        </Link>
      </div>

      {/* Desktop nav */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className={getLinkClass(item.href)}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Right side */}
      <div className="navbar-end gap-2 flex items-center">
        {user ? (
          <div className="relative">
            <button 
              onClick={toggleDropdown}
              className="flex items-center gap-2 focus:outline-none"
            >
              <div className="avatar">
                <div className="w-8 rounded-full overflow-hidden">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="User Avatar" />
                  ) : (
                    <FaUserCircle className="w-full h-full text-gray-500" />
                  )}
                </div>
              </div>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20">
                <div className="px-4 py-2 text-sm text-gray-700 border-b">
                  <p className="font-medium">Hello, {user.displayName || user.email?.split('@')[0]}</p>
                </div>
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <FiUser className="text-gray-500" />
                  Profile
                </Link>
                <Link
                  href="/orders"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <FiShoppingCart className="text-gray-500" />
                  My Orders
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <FiLogOut className="text-gray-500" />
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link className="btn" href="/signup">
              SignUp
            </Link>
            <Link className="btn" href="/login">
              Login
            </Link>
          </>
        )}
      </div>

      {/* Click outside to close dropdown */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  );
}
