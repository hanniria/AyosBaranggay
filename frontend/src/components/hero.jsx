import React from 'react';
import { MapPin, TrendingUp, Camera, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-[#1e3a5f] via-[#1e3a5f] to-[#0f2b4d] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
          <div className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse"></div>
          <span className="text-white text-sm font-medium">Live community platform</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Para sa malinaw at{' '}
              <span className="text-[#f97316]">mabilis na serbisyo</span>
              <br />
              sa barangay.
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Report potholes, broken streetlights, drainage and other concerns.
              Track every step from report to resolution — transparently.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-[#f97316] hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                <Camera className="w-5 h-5" />
                Report an Issue
              </button>
              <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Browse Reports
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Card */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  In Progress
                </div>
                <span className="text-gray-400 text-sm">#AB-1642</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Large pothole on Rizal Street
              </h3>
              
              <p className="text-gray-500 mb-4">
                Verified by Brgy. Office. Maintenance scheduled this week.
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Purok 3</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>47 upvotes</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between text-xs text-gray-500">
                  <span>Pending</span>
                  <span className="font-semibold text-[#1e3a5f]">In Progress</span>
                  <span>Resolved</span>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
                  <div className="w-2/3 bg-gradient-to-r from-[#f97316] to-orange-400 shadow-lg"></div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#f97316]/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#f97316] mb-2">287</div>
              <div className="text-gray-400 text-sm uppercase tracking-wide">Total Reports</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#f97316] mb-2">192</div>
              <div className="text-gray-400 text-sm uppercase tracking-wide">Resolved</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#f97316] mb-2">67%</div>
              <div className="text-gray-400 text-sm uppercase tracking-wide">Resolution Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;