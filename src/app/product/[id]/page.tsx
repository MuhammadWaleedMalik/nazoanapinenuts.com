"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FaStar, FaHeart, FaRegHeart, FaShoppingCart, FaTruck, FaShieldAlt } from 'react-icons/fa';
import Image from 'next/image';
import { useParams } from 'next/navigation';

export default function ProductPage() {
  const params = useParams();
  const productId = params?.id as string;
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  // In a real app, you would fetch the product data using the ID.
  // We'll use dummy data for this example.
  const product = {
    id: productId,
    name: "Premium Quality Afghani Pine Nuts (200g)",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.8,
    reviews: 124,
    description: "Sourced directly from the lush forests of Afghanistan, our pine nuts are organically grown, carefully harvested, and roasted to perfection. They are rich in flavor and packed with essential nutrients.",
    stock: 15,
    images: [
      "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Pine-Nuts-Afghani-website-products-1-Adbul-Wahidi_Kernel.jpeg",
      "https://asanshop.eu/images/thumbnails/480/580/detailed/10/Pine-nuts-2_edsa-gj.jpeg"
    ]
  };

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#094793]">Home</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-[#094793]">Catalog</Link>
          <span>/</span>
          <Link href="/category/nuts" className="hover:text-[#094793]">Nuts</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium truncate">{product.name}</span>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square relative rounded-lg overflow-hidden border border-gray-200 bg-white flex items-center justify-center">
                <Image src={product.images[0]} alt={product.name} fill className="object-contain p-4" />
                <button 
                  onClick={() => setWishlist(!wishlist)}
                  className="absolute top-4 right-4 bg-white p-3 rounded-full shadow hover:bg-gray-50 transition"
                >
                  {wishlist ? <FaHeart className="text-red-500 text-xl" /> : <FaRegHeart className="text-gray-400 text-xl" />}
                </button>
              </div>
              <div className="flex gap-4">
                {product.images.map((img, i) => (
                  <div key={i} className={`w-24 h-24 relative rounded border-2 cursor-pointer ${i === 0 ? 'border-[#f59a11]' : 'border-gray-200'}`}>
                    <Image src={img} alt={`Thumbnail ${i}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-yellow-400">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>
                <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
                <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-sm font-semibold">In Stock ({product.stock})</span>
              </div>

              <div className="flex items-end gap-3 mb-8">
                <span className="text-4xl font-bold text-[#094793]">€{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through mb-1">€{product.originalPrice}</span>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8 border-b border-gray-100 pb-8">
                {product.description}
              </p>

              {/* Add to Cart Area */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center border border-gray-300 rounded h-14 w-full sm:w-32">
                  <button onClick={decrement} className="px-4 text-xl text-gray-600 hover:bg-gray-50 h-full w-full">-</button>
                  <span className="px-4 font-semibold text-center w-full">{quantity}</span>
                  <button onClick={increment} className="px-4 text-xl text-gray-600 hover:bg-gray-50 h-full w-full">+</button>
                </div>
                <Link href="/cart" className="flex-1">
                  <button className="w-full h-14 bg-[#f59a11] hover:bg-[#d8860c] text-white font-bold rounded flex items-center justify-center gap-3 transition">
                    <FaShoppingCart className="text-xl" />
                    Add to Cart
                  </button>
                </Link>
              </div>

              <button className="w-full h-14 bg-[#094793] hover:bg-[#073670] text-white font-bold rounded transition mb-8">
                Buy it now
              </button>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-8">
                <div className="flex items-center gap-3 text-gray-700">
                  <FaTruck className="text-2xl text-gray-400" />
                  <div className="text-sm">
                    <strong className="block">Fast Shipping</strong>
                    <span className="text-gray-500">Delivery in 2-3 days</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FaShieldAlt className="text-2xl text-gray-400" />
                  <div className="text-sm">
                    <strong className="block">Secure Payment</strong>
                    <span className="text-gray-500">100% safe checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
