"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-hot-toast';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { fetchUser } = useAuth();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || 'Logged in successfully!');
        await fetchUser();
        if (data.role === 'admin') {
          router.push('/admin');
        } else {
          router.push('/');
        }
      } else {
        toast.error(data.error || 'Login failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-3xl font-bold text-center text-[#094793] mb-8">Sign In</h1>
      <div className="bg-gray-50 p-10 rounded-lg border border-gray-200 shadow-sm">
        <form onSubmit={handleSignIn}>
          <div className="mb-5">
            <label className="block mb-2 font-semibold text-gray-700">Email Address</label>
            <input 
              type="email" 
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-gray-700">Password</label>
            <input 
              type="password" 
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="w-full p-3.5 bg-[#f59a11] hover:bg-[#d8860c] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded font-bold text-base transition-colors"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          Don't have an account? <Link href="/create-account" className="text-[#094793] font-semibold hover:underline">Create one now</Link>
        </div>
      </div>
    </div>
  );
}
