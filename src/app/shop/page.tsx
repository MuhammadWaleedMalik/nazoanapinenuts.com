import React from 'react';
import Link from 'next/link';

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-bold text-[#094793] mb-8 text-center">Shop All Products</h1>
      <div className="text-center bg-gray-50 p-16 rounded-lg border border-gray-200">
        <p className="text-gray-600 text-xl mb-8">Browse our complete collection of premium products.</p>
        <Link href="/" className="inline-block px-8 py-3 bg-[#f59a11] hover:bg-[#d8860c] text-white rounded font-bold transition-colors">
          Return to Home
        </Link>
      </div>
    </div>
  );
}
