import React from 'react';

export default function FaqsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-bold text-center text-[#094793] mb-10">Frequently Asked Questions</h1>
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-3">How do I place an order?</h3>
          <p className="text-gray-600">You can easily place an order by browsing our catalog, adding items to your cart, and proceeding to checkout. Our process is quick and secure.</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-3">What are your shipping policies?</h3>
          <p className="text-gray-600">We ship worldwide from our warehouse in Germany. Shipping costs and delivery times vary based on your location and the weight of your order.</p>
        </div>
      </div>
    </div>
  );
}
