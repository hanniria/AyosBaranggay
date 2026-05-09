import React from 'react';
import { Camera, Eye, ArrowUp, Users, BarChart3, Shield, AlertTriangle, CheckCircle, MapPin } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Camera className="w-5 h-5 text-white" />,
      title: "Photo + GPS Reporting",
      description: "Snap a photo, drop a pin, and submit in seconds with category tagging."
    },
    {
      icon: <Eye className="w-5 h-5 text-white" />,
      title: "Real-time Status Tracking",
      description: "Pending → Verified → In Progress → Resolved, visible to everyone."
    },
    {
      icon: <ArrowUp className="w-5 h-5 text-white" />,
      title: "Upvote Priority System",
      description: "Residents vote up urgent issues so officials know what's most critical."
    },
    {
      icon: <Users className="w-5 h-5 text-white" />,
      title: "Worker Assignment",
      description: "Officials assign tasks to teams with deadlines and notes."
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-white" />,
      title: "Per-Purok Analytics",
      description: "See complaint density and resolution rates per zone."
    },
    {
      icon: <Shield className="w-5 h-5 text-white" />,
      title: "Anonymous Reporting",
      description: "Sensitive concerns? Report safely without revealing identity."
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-white" />,
      title: "Emergency Alerts",
      description: "Quick reporting for fires, accidents, and urgent incidents."
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-white" />,
      title: "Verification System",
      description: "Admin review prevents false or duplicate reports."
    },
    {
      icon: <MapPin className="w-5 h-5 text-white" />,
      title: "Interactive Map",
      description: "See all reported issues plotted with category and status filters."
    }
  ];

  return (
    <section className="bg-[#faf8f5] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#f97316] font-semibold text-sm uppercase tracking-wider mb-3">
            What It Does
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1e3a5f] mb-4">
            Built for every resident, worker, and official
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            A complete toolkit to report, verify, assign, and resolve community concerns.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-[#1e3a5f] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#f97316] transition-colors duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-[#1e3a5f] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;