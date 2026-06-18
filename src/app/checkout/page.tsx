"use client";

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageType = searchParams.get('package');
  const { user, fetchUser } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("Please login to checkout");
      router.push('/sign-in');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageType: packageType || 'basic',
          cardNumber: formData.cardNumber,
          expiry: formData.expiry,
          cvv: formData.cvv
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || 'Payment successful!');
        await fetchUser();
        router.push('/');
      } else {
        toast.error(data.error || 'Checkout failed');
      }
    } catch (error) {
      toast.error('An error occurred during checkout');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-[70vh] py-10">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-[#094793] mb-8 text-center">Secure Checkout</h1>
        
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded text-blue-800">
            You are subscribing to the <strong>{packageType ? packageType.toUpperCase() : 'BASIC'}</strong> package.
          </div>

          <form onSubmit={handleCheckout} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name on Card *</label>
              <input type="text" name="nameOnCard" required value={formData.nameOnCard} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" placeholder="John Doe" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Card Number *</label>
              <input type="text" name="cardNumber" required value={formData.cardNumber} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" placeholder="1234 5678 9101 1121" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date *</label>
                <input type="text" name="expiry" required value={formData.expiry} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" placeholder="MM/YY" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CVV *</label>
                <input type="text" name="cvv" required value={formData.cvv} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:border-[#f59a11] outline-none" placeholder="123" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 mt-4 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-50 text-white font-bold rounded transition"
            >
              {loading ? 'Processing...' : 'Complete Payment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
