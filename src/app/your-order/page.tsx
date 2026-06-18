import React from 'react';
import Link from 'next/link';
import { FaBoxOpen } from 'react-icons/fa';

export default function YourOrderPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-bold text-[#094793] mb-8 text-center">Your Orders</h1>
      
      <div className="text-center py-16 px-5 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <FaBoxOpen className="text-6xl text-gray-300 mx-auto mb-5" />
        <h2 className="text-2xl text-gray-600 mb-4 font-semibold">You haven't placed any orders yet.</h2>
        <p className="text-gray-500 mb-8">When you place orders, their status and details will appear here.</p>
        <Link href="/" className="inline-block px-8 py-3 bg-[#f59a11] hover:bg-[#d8860c] text-white rounded font-bold transition-colors">
          Start Shopping
        </Link>
      </div>
    </div>
  );
}
