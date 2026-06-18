"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { FaMapMarkerAlt, FaSearch, FaPhoneAlt, FaUser, FaRegHeart, FaShoppingCart } from 'react-icons/fa';
import { FiMenu, FiChevronDown } from 'react-icons/fi';
import { MdOutlineBarChart } from 'react-icons/md';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [catalogDropdownOpen, setCatalogDropdownOpen] = useState(false);
  const [activeCurrency, setActiveCurrency] = useState('€');
  const [activeCategoryDropdown, setActiveCategoryDropdown] = useState<string | null>(null);

  const phoneRef = useRef<HTMLDivElement>(null);
  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (phoneRef.current && !phoneRef.current.contains(event.target as Node)) {
        setPhoneDropdownOpen(false);
      }
      if (catalogRef.current && !catalogRef.current.contains(event.target as Node)) {
        setCatalogDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white border-b border-gray-200 relative z-50">
      {/* Top Bar */}
      <div className="bg-[#f8f8f8] border-b border-gray-200 text-[13px] text-gray-500 py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-[#094793]" />
            <span>Boston</span>
          </div>
          <div className="flex items-center">
            <div className="flex gap-5 mr-5">
              <Link href="/pricing" className="hover:text-[#f59a11] transition-colors">Pricing</Link>
              <Link href="/sell" className="hover:text-[#f59a11] transition-colors">Sell on Nazoana</Link>
              <Link href="#" className="hover:text-[#f59a11] transition-colors">Promotions</Link>
            </div>
            <div className="flex border-l border-gray-200">
              {['€', 'Kč', '£'].map((currency) => (
                <button 
                  key={currency}
                  className={`px-4 py-1 border-r border-gray-200 transition-colors ${activeCurrency === currency ? 'bg-white text-gray-800 font-medium' : 'hover:bg-white hover:text-gray-800'}`}
                  onClick={() => setActiveCurrency(currency)}
                >
                  {currency}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 ml-4">
              {user ? (
                <>
                  <span className="text-[#094793] font-medium">Hello, {user.name}</span>
                  {user.role === "admin" && (
                    <Link href="/admin" className="hover:text-[#f59a11] transition-colors">Dashboard</Link>
                  )}
                  <button onClick={logout} className="hover:text-red-500 transition-colors">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/sign-in" className="hover:text-[#f59a11] transition-colors">Login</Link>
                  <Link href="/create-account" className="hover:text-[#f59a11] transition-colors">Signup</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Bar */}
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center gap-8">
          <div className="flex items-center gap-5">
            <button className="text-2xl text-gray-800 hover:text-[#f59a11] transition-colors">
              <FiMenu />
            </button>
            <Link href="/" className="flex items-baseline font-black italic tracking-tighter">
              <span className="text-[#f59a11] text-3xl md:text-4xl uppercase">NAZOANA</span>
              <span className="text-[#094793] text-xl md:text-2xl font-medium ml-1 lowercase">pinenuts.com</span>
            </Link>
          </div>

          <div className="flex-1 max-w-2xl relative">
            <input 
              type="text" 
              placeholder="Search Products..." 
              className="w-full bg-gray-100 border border-transparent rounded-md py-3 pl-5 pr-12 text-sm outline-none focus:bg-white focus:border-[#f59a11] transition-all"
            />
            <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-[#f59a11]" />
          </div>

          <div className="flex items-center gap-2 font-bold text-base cursor-pointer relative group" ref={phoneRef} onClick={() => setPhoneDropdownOpen(!phoneDropdownOpen)}>
            <FaPhoneAlt className="text-gray-400 text-lg group-hover:text-[#094793] transition-colors" />
            <span className="group-hover:text-[#094793] transition-colors">+49(1522)625-1119</span>
            <FiChevronDown className={`text-[#094793] text-sm transition-transform ${phoneDropdownOpen ? 'rotate-180' : ''}`} />
            
            {/* Phone Dropdown */}
            {phoneDropdownOpen && (
              <div className="absolute top-full right-0 mt-4 bg-white border border-gray-200 shadow-lg rounded w-56 flex flex-col z-[60] overflow-hidden">
                <a href="tel:+4915226251119" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors border-b border-gray-100">Support: +49(1522)625-1119</a>
                <a href="tel:+491622426621" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors border-b border-gray-100">Sales: +49(162)242-6621</a>
                <a href="mailto:info@nazoanapinenuts.com" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Email Us</a>
              </div>
            )}
          </div>

          <div className="flex items-center gap-5 text-2xl text-gray-800">
            <Link href="/comparision" className="hover:text-[#f59a11] transition-colors">
              <MdOutlineBarChart />
            </Link>
            <Link href="/wishlist" className="hover:text-[#f59a11] transition-colors">
              <FaRegHeart />
            </Link>
            <Link href="/sign-in" className="hover:text-[#f59a11] transition-colors">
              <FaUser />
            </Link>
            <Link href="/cart" className="hover:text-[#f59a11] transition-colors relative">
              <FaShoppingCart />
              <span className="absolute -top-2 -right-2 bg-white border border-gray-200 rounded-full w-5 h-5 flex items-center justify-center text-[11px] font-bold text-gray-800">2</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#ffde00] relative">
        <div className="max-w-7xl mx-auto px-4 flex items-center">
          <div className="flex items-center gap-2 px-5 py-4 font-medium text-[15px] cursor-pointer relative hover:bg-black/5 transition-colors" ref={catalogRef} onClick={() => setCatalogDropdownOpen(!catalogDropdownOpen)}>
            <FiMenu />
            <span>Catalog</span>
            <FiChevronDown />
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#ff4d4f] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">TOP</span>
            
            {/* Catalog Dropdown */}
            {catalogDropdownOpen && (
              <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg rounded w-64 flex flex-col z-[60] overflow-hidden">
                <Link href="/catalog/all" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors border-b border-gray-100">All Products</Link>
                <Link href="/catalog/new" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors border-b border-gray-100">New Arrivals</Link>
                <Link href="/catalog/bestsellers" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors border-b border-gray-100">Bestsellers</Link>
                <Link href="/catalog/promotions" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Promotions & Offers</Link>
              </div>
            )}
          </div>

          <div className="flex items-center flex-1">
            <div className="px-5 py-4 flex items-center gap-2 font-medium text-sm cursor-pointer relative hover:bg-black/5 transition-colors" onMouseEnter={() => setActiveCategoryDropdown('nuts')} onMouseLeave={() => setActiveCategoryDropdown(null)}>
              <span>Dried fruits & Nuts</span>
              <FiChevronDown />
              {activeCategoryDropdown === 'nuts' && (
                <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg rounded w-52 flex flex-col z-[60] overflow-hidden">
                  <Link href="/category/almonds" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Almonds</Link>
                  <Link href="/category/pine-nuts" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Pine Nuts</Link>
                  <Link href="/category/pistachios" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Pistachios</Link>
                  <Link href="/category/dried-figs" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Dried Figs</Link>
                </div>
              )}
            </div>
            
            <div className="px-5 py-4 flex items-center gap-2 font-medium text-sm cursor-pointer relative hover:bg-black/5 transition-colors" onMouseEnter={() => setActiveCategoryDropdown('rice')} onMouseLeave={() => setActiveCategoryDropdown(null)}>
              <span>Rice & Grains</span>
              <FiChevronDown />
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#cf1322] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">NEW</span>
              {activeCategoryDropdown === 'rice' && (
                <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg rounded w-52 flex flex-col z-[60] overflow-hidden">
                  <Link href="/category/basmati-rice" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Basmati Rice</Link>
                  <Link href="/category/sella-rice" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Sella Rice</Link>
                </div>
              )}
            </div>
            
            <div className="px-5 py-4 flex items-center gap-2 font-medium text-sm cursor-pointer relative hover:bg-black/5 transition-colors" onMouseEnter={() => setActiveCategoryDropdown('tea')} onMouseLeave={() => setActiveCategoryDropdown(null)}>
              <span>Tea and Coffee</span>
              <FiChevronDown />
              {activeCategoryDropdown === 'tea' && (
                <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg rounded w-52 flex flex-col z-[60] overflow-hidden">
                  <Link href="/category/green-tea" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Green Tea</Link>
                  <Link href="/category/black-tea" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Black Tea</Link>
                </div>
              )}
            </div>
            
            <div className="px-5 py-4 flex items-center gap-2 font-medium text-sm cursor-pointer relative hover:bg-black/5 transition-colors" onMouseEnter={() => setActiveCategoryDropdown('sweets')} onMouseLeave={() => setActiveCategoryDropdown(null)}>
              <span>Sweets and Noodles</span>
              <FiChevronDown />
              {activeCategoryDropdown === 'sweets' && (
                <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg rounded w-52 flex flex-col z-[60] overflow-hidden">
                  <Link href="/category/traditional-sweets" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Traditional Sweets</Link>
                  <Link href="/category/noodles" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Noodles</Link>
                </div>
              )}
            </div>
            
            <div className="px-5 py-4 flex items-center gap-2 font-medium text-sm cursor-pointer relative hover:bg-black/5 transition-colors" onMouseEnter={() => setActiveCategoryDropdown('spices')} onMouseLeave={() => setActiveCategoryDropdown(null)}>
              <span>Spices and Herbs</span>
              <FiChevronDown />
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white text-gray-400 border border-gray-200 text-[9px] font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap">SPICES AND HERBS</span>
              {activeCategoryDropdown === 'spices' && (
                <div className="absolute top-full left-0 bg-white border border-gray-200 shadow-lg rounded w-52 flex flex-col z-[60] overflow-hidden">
                  <Link href="/category/saffron" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Saffron</Link>
                  <Link href="/category/cardamom" className="px-4 py-3 text-sm text-gray-800 hover:bg-gray-100 hover:text-[#f59a11] transition-colors">Cardamom</Link>
                </div>
              )}
            </div>
            
            <div className="px-5 py-4 flex items-center gap-2 font-medium text-sm cursor-pointer relative hover:bg-black/5 transition-colors">
              <span>Gifts Box</span>
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#1890ff] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">GIFT</span>
            </div>
          </div>

          <div className="ml-auto">
            <span className="bg-[#dcb300] px-2.5 py-1 text-[13px] font-bold rounded flex items-center gap-1">▶ 1/2</span>
          </div>
        </div>
      </div>
    </header>
  );
}
