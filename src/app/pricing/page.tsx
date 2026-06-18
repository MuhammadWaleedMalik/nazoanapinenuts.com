"use client";

import React from 'react';
import Link from 'next/link';

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-bold text-center text-[#094793] mb-4">Choose Your Package</h1>
      <p className="text-center text-gray-600 mb-12">Select a membership package that best fits your needs.</p>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Basic Package */}
        <div className="border border-gray-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Basic</h2>
          <div className="text-4xl font-black text-[#f59a11] mb-6">$19<span className="text-lg text-gray-500 font-normal">/mo</span></div>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Standard Shipping</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Access to all products</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Basic support</li>
          </ul>
          <Link href="/checkout?package=basic" className="block text-center w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded transition-colors">
            Select Basic
          </Link>
        </div>

        {/* Standard Package */}
        <div className="border-2 border-[#f59a11] rounded-lg p-8 shadow-md relative bg-white flex flex-col">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#f59a11] text-white px-3 py-1 rounded-full text-sm font-bold">MOST POPULAR</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Standard</h2>
          <div className="text-4xl font-black text-[#f59a11] mb-6">$49<span className="text-lg text-gray-500 font-normal">/mo</span></div>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Free Priority Shipping</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 5% discount on all nuts</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Priority support</li>
            <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Early access to sales</li>
          </ul>
          <Link href="/checkout?package=standard" className="block text-center w-full py-3 px-4 bg-[#f59a11] hover:bg-[#d8860c] text-white font-bold rounded transition-colors">
            Select Standard
          </Link>
        </div>

        {/* Premium Package */}
        <div className="border border-gray-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow bg-[#094793] text-white flex flex-col">
          <h2 className="text-2xl font-bold mb-2">Premium</h2>
          <div className="text-4xl font-black text-[#f59a11] mb-6">$99<span className="text-lg text-white/70 font-normal">/mo</span></div>
          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-center gap-2"><span className="text-[#f59a11]">✓</span> Free Next-Day Shipping</li>
            <li className="flex items-center gap-2"><span className="text-[#f59a11]">✓</span> 15% discount on everything</li>
            <li className="flex items-center gap-2"><span className="text-[#f59a11]">✓</span> 24/7 Dedicated Support</li>
            <li className="flex items-center gap-2"><span className="text-[#f59a11]">✓</span> Exclusive premium items</li>
          </ul>
          <Link href="/checkout?package=premium" className="block text-center w-full py-3 px-4 bg-white hover:bg-gray-100 text-[#094793] font-bold rounded transition-colors">
            Select Premium
          </Link>
        </div>
      </div>
    </div>
  );
}
