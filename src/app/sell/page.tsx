import React from 'react';
import Link from 'next/link';

export default function SellPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-[#094793] py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Sell on Nazoana Pine Nuts</h1>
          <p className="text-xl text-blue-100 mb-10">
            Join our marketplace of premium nut, spice, and organic food vendors. Reach thousands of customers across Europe.
          </p>
          <button className="px-10 py-4 bg-[#f59a11] hover:bg-[#d8860c] text-white font-bold text-lg rounded-full transition shadow-lg">
            Start Selling Today
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why sell with us?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-blue-50 text-[#094793] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
            <h3 className="text-xl font-bold mb-3">Huge Audience</h3>
            <p className="text-gray-600">Get your products in front of thousands of active buyers looking specifically for premium organics.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-blue-50 text-[#094793] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
            <h3 className="text-xl font-bold mb-3">Low Fees</h3>
            <p className="text-gray-600">Keep more of what you earn with our highly competitive, transparent fee structure.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-blue-50 text-[#094793] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
            <h3 className="text-xl font-bold mb-3">Easy Setup</h3>
            <p className="text-gray-600">Our intuitive vendor dashboard makes listing products and managing orders a breeze.</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to grow your business?</h2>
              <p className="text-gray-600 mb-8">
                Fill out our quick vendor application form and our team will get back to you within 24 hours to help you set up your store.
              </p>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name / Company Name" className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                <input type="email" placeholder="Email Address" className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                <select className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none text-gray-600">
                  <option>What do you sell?</option>
                  <option>Nuts & Seeds</option>
                  <option>Spices & Herbs</option>
                  <option>Tea & Coffee</option>
                  <option>Other Organics</option>
                </select>
                <button className="w-full py-4 bg-[#094793] hover:bg-[#073670] text-white font-bold rounded transition">
                  Apply Now
                </button>
              </form>
            </div>
            <div className="bg-gray-100 hidden md:flex items-center justify-center p-10">
              <div className="w-full h-full bg-white rounded shadow-sm flex items-center justify-center text-gray-400 font-medium">
                [Vendor Dashboard Illustration]
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
