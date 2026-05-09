import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-[#faf8f5] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#1e3a5f]">AyosBarangay</h1>
                <p className="text-xs text-gray-500">COMMUNITY TRACKER</p>
              </div>
            </div>
          </div>

          {/* Navigation Links - Simplified */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="bg-[#e8f0fe] text-[#1e3a5f] px-4 py-2 rounded-full text-sm font-medium">Home</a>
            <a href="#" className="text-gray-600 hover:text-[#1e3a5f] px-3 py-2 rounded-md text-sm font-medium transition-colors">Report</a>
            <a href="#" className="text-[#f97316] hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">Emergency</a>
            <a href="#" className="text-gray-600 hover:text-[#1e3a5f] px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-4 py-2">
              <div className="w-8 h-8 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">MS</span>
              </div>
              <span className="text-sm font-medium text-gray-700">Maria S.</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;