"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FaTrash, FaArrowRight } from 'react-icons/fa';
import Image from 'next/image';

export default function CartPage() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Premium Quality Afghani Pine Nuts (200g)",
      price: 24.99,
      quantity: 1,
      image: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Pine-Nuts-Afghani-website-products-1-Adbul-Wahidi_Kernel.jpeg"
    },
    {
      id: 2,
      name: "Saffron Threads (2g)",
      price: 15.99,
      quantity: 2,
      image: "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Pistachio-kernel-website-photos-3-Adbul-Wahidi_Kernel__1_-removebg-preview_iqqd-2p.png"
    }
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 5.99;
  const total = subtotal + shipping;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-[#094793] mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="bg-white p-16 text-center rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl text-gray-600 mb-4 font-semibold">Your cart is empty</h2>
            <Link href="/" className="inline-block px-8 py-3 bg-[#f59a11] hover:bg-[#d8860c] text-white rounded font-bold transition">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map(item => (
                <div key={item.id} className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-24 h-24 relative flex-shrink-0 bg-gray-50 rounded border border-gray-100">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg font-bold text-gray-800 line-clamp-2">{item.name}</h3>
                    <p className="text-[#094793] font-bold text-lg mt-2">€{item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded">
                      <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-gray-100">-</button>
                      <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-gray-100">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-red-500 p-2 hover:bg-red-50 rounded transition">
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Estimate</span>
                  <span className="font-semibold text-gray-800">€{shipping.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center border-t pt-4 mb-8">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-2xl font-black text-[#094793]">€{total.toFixed(2)}</span>
              </div>

              <Link href="/checkout">
                <button className="w-full py-4 bg-[#f59a11] hover:bg-[#d8860c] text-white font-bold rounded flex items-center justify-center gap-2 transition">
                  Proceed to Checkout <FaArrowRight />
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
