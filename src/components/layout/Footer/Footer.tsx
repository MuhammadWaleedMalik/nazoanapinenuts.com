import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-5 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        <div>
          <h3 className="text-lg font-extrabold text-gray-900 mb-5">My account</h3>
          <ul className="space-y-3">
            <li><Link href="/sign-in" className="text-[#0066c0] text-sm hover:underline">Sign in</Link></li>
            <li><Link href="/create-account" className="text-[#0066c0] text-sm hover:underline">Create account</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-extrabold text-gray-900 mb-5">Nazoana Store</h3>
          <ul className="space-y-3">
            <li><Link href="/about-us" className="text-[#0066c0] text-sm hover:underline">About us</Link></li>
            <li><Link href="/contact-us" className="text-[#0066c0] text-sm hover:underline">Contact us</Link></li>
            <li><Link href="/gift-certificates" className="text-[#0066c0] text-sm hover:underline">Gift certificates</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-extrabold text-gray-900 mb-5">Your Service</h3>
          <ul className="space-y-3">
            <li className="flex items-center text-sm"><span className="text-[10px] text-gray-800 mr-2">•</span><Link href="/your-order" className="text-[#0066c0] hover:underline">Your Order</Link></li>
            <li className="flex items-center text-sm"><span className="text-[10px] text-gray-800 mr-2">•</span><Link href="/wishlist" className="text-[#0066c0] hover:underline">Wishlist</Link></li>
            <li className="flex items-center text-sm"><span className="text-[10px] text-gray-800 mr-2">•</span><Link href="/comparision" className="text-[#0066c0] hover:underline">Comparision</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-extrabold text-gray-900 mb-5">Contact Us</h3>
          <ul className="space-y-2 text-sm text-gray-800">
            <li className="flex items-start"><span className="text-[10px] mr-2 mt-1">•</span> Kassel, Bunsenstr 89</li>
            <li className="flex items-start"><span className="text-[10px] mr-2 mt-1">•</span> <Link href="tel:+4915226251119" className="text-[#0066c0] hover:underline">+49(1522)625-1119</Link></li>
            <li className="flex items-start"><span className="text-[10px] mr-2 mt-1">•</span> <Link href="tel:+491622426621" className="text-[#0066c0] hover:underline">+49(162)242-6621</Link></li>
            <li className="flex items-start"><span className="text-[10px] mr-2 mt-1">•</span> Mon-Sun 9.00 - 18.00</li>
            <li className="flex items-start"><span className="text-[10px] mr-2 mt-1">•</span> <Link href="mailto:info@nazoanapinenuts.com" className="text-[#0066c0] hover:underline">info@nazoanapinenuts.com</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="border-t border-gray-200 pt-5 flex items-center text-sm text-gray-500">
          © 2026 Nazoana Pine Nuts. All Rights Reserved. | <Link href="/" className="text-[#0066c0] hover:underline ml-1">Visit Our Website</Link>
        </div>
      </div>
    </footer>
  );
}
