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
        body: JSON.stringify({ packageType: packageType || 'basic' }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || 'Demo checkout complete');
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
                <p role="note">Demo checkout. No payment will be charged.</p>
                <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 mt-4 bg-[#2E7D32] hover:bg-[#1B5E20] disabled:opacity-50 text-white font-bold rounded transition"
            >Confirm demo checkout</button>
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
