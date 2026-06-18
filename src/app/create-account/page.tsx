"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function CreateAccountPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    fullName: '',
    description: '',
    experience: '',
    age: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          age: parseInt(formData.age) || undefined
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || 'Account created successfully! Please sign in.');
        router.push('/sign-in');
      } else {
        toast.error(data.error || 'Signup failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-3xl font-bold text-center text-[#094793] mb-8">Create Account</h1>
      <div className="bg-gray-50 p-10 rounded-lg border border-gray-200 shadow-sm">
        <form onSubmit={handleSignUp}>
          <div className="mb-5 flex flex-col md:flex-row gap-5">
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Username *</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Full Name</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
          </div>
          <div className="mb-5 flex flex-col md:flex-row gap-5">
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Email Address *</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Password *</label>
              <input type="password" name="password" required value={formData.password} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
          </div>
          <div className="mb-5 flex flex-col md:flex-row gap-5">
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Experience</label>
              <input type="text" name="experience" value={formData.experience} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" placeholder="e.g. 5 years" />
            </div>
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
          </div>
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-gray-700">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" rows={3}></textarea>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full p-3.5 bg-[#f59a11] hover:bg-[#d8860c] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded font-bold text-base transition-colors"
          >
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link href="/sign-in" className="text-[#094793] font-semibold hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
