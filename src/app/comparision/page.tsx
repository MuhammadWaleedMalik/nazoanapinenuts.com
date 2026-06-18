import React from 'react';
import Link from 'next/link';
import { MdOutlineBarChart } from 'react-icons/md';

export default function ComparisionPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-bold text-[#094793] mb-8 text-center">Product Comparison</h1>
      
      <div className="text-center py-16 px-5 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <MdOutlineBarChart className="text-6xl text-gray-300 mx-auto mb-5" />
        <h2 className="text-2xl text-gray-600 mb-4 font-semibold">No products to compare.</h2>
        <p className="text-gray-500 mb-8">Add products to the comparison list to see their features side-by-side.</p>
        <Link href="/" className="inline-block px-8 py-3 bg-[#094793] hover:bg-[#073670] text-white rounded font-bold transition-colors">
          Browse Products
        </Link>
      </div>
    </div>
  );
}
