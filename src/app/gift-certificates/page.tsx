import React from 'react';

export default function GiftCertificatesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 min-h-[60vh] text-center">
      <h1 className="text-4xl font-bold text-[#094793] mb-6">Gift Certificates</h1>
      <p className="text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto">
        Give the gift of premium quality nuts, spices, and dried fruits. Our gift certificates are perfect for any occasion.
      </p>
      <div className="bg-white border border-gray-200 rounded-lg p-10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-[#f59a11] mb-5">Purchase a Gift Certificate</h2>
        <p className="text-gray-500 mb-8">Select an amount and add a personal message.</p>
        <button className="px-10 py-4 bg-[#094793] hover:bg-[#073670] text-white rounded font-bold text-base transition-colors">
          Buy Now
        </button>
      </div>
    </div>
  );
}
