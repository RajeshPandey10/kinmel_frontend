import React from 'react'

const Footer = () => {
  return (
   <>
   <footer className="bg-gray-100 py-8">
  <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between text-sm text-gray-600">
    <div className="mb-4 md:mb-0">
      <h5 className="font-bold mb-2">Help</h5>
      <ul className="space-y-1">
        <li><a href="#" className="hover:text-gray-800">Order Status</a></li>
        <li><a href="#" className="hover:text-gray-800">Shipping &amp; Delivery</a></li>
        <li><a href="#" className="hover:text-gray-800">Returns</a></li>
        <li><a href="#" className="hover:text-gray-800">Contact Us</a></li>
      </ul>
    </div>
    <div className="mb-4 md:mb-0">
      <h5 className="font-bold mb-2">About Nike</h5>
      <ul className="space-y-1">
        <li><a href="#" className="hover:text-gray-800">News</a></li>
        <li><a href="#" className="hover:text-gray-800">Careers</a></li>
        <li><a href="#" className="hover:text-gray-800">Investors</a></li>
        <li><a href="#" className="hover:text-gray-800">Sustainability</a></li>
      </ul>
    </div>
    <div>
      <h5 className="font-bold mb-2">Follow Us</h5>
      <ul className="space-y-1">
        <li><a href="#" className="hover:text-gray-800">Instagram</a></li>
        <li><a href="#" className="hover:text-gray-800">Twitter</a></li>
        <li><a href="#" className="hover:text-gray-800">Facebook</a></li>
        <li><a href="#" className="hover:text-gray-800">YouTube</a></li>
      </ul>
    </div>
  </div>
  <div className="text-center text-xs text-gray-500 mt-6">
    © 2025 Nike, Inc. All Rights Reserved.
  </div>
</footer>

   </>
  )
}

export default Footer