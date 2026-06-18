import React from 'react';

export default function ContactUsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-bold text-center text-[#094793] mb-12">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-5">Get in Touch</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We'd love to hear from you. Please fill out the form below or use our contact details to reach out.
          </p>
          <div className="mb-4 flex items-start gap-3">
            <strong className="min-w-[80px]">Address:</strong> 
            <span className="text-gray-700">Kassel, Bunsenstr 89</span>
          </div>
          <div className="mb-4 flex items-start gap-3">
            <strong className="min-w-[80px]">Phone:</strong> 
            <span className="text-gray-700">+49(1522)625-1119 <br/> +49(162)242-6621</span>
          </div>
          <div className="mb-4 flex items-start gap-3">
            <strong className="min-w-[80px]">Email:</strong> 
            <span className="text-gray-700">info@nazoanapinenuts.com</span>
          </div>
          <div className="mb-4 flex items-start gap-3">
            <strong className="min-w-[80px]">Hours:</strong> 
            <span className="text-gray-700">Mon-Sun 9.00 - 18.00</span>
          </div>
        </div>
        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
          <form>
            <div className="mb-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
            <div className="mb-4">
              <input type="email" placeholder="Your Email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
            <div className="mb-4">
              <textarea placeholder="Your Message" rows={5} className="w-full p-3 border border-gray-300 rounded resize-y focus:outline-none focus:border-[#f59a11]"></textarea>
            </div>
            <button className="px-8 py-3 bg-[#f59a11] hover:bg-[#d8860c] text-white rounded font-bold transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
