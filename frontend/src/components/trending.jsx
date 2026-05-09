import React from 'react';
import { MapPin, Calendar, MessageSquare, ArrowUp, ArrowRight } from 'lucide-react';

const TrendingIssues = () => {
  const issues = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
      status: "In Progress",
      category: "Garbage",
      title: "Garbage not collected for over a week",
      upvotes: 64,
      description: "Garbage truck hasn't passed by Purok 7 for 8 days. Smell is unbearable.",
      location: "Purok 7",
      date: "2026-04-21",
      comments: 1,
      ref: "#AB-1039"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
      status: "Verified",
      category: "Flooding",
      title: "Flooding on main road blocks ambulance access",
      upvotes: 51,
      description: "Standing water makes the main road impassable for vehicles after heavy rain.",
      location: "Purok 1",
      date: "2026-04-26",
      comments: 0,
      ref: "#AB-1037"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      status: "In Progress",
      category: "Pothole",
      title: "Large pothole on Rizal Street causing accidents",
      upvotes: 47,
      description: "A deep pothole near the corner of Rizal and Mabini has caused two motorcycle accidents this week....",
      location: "Purok 3",
      date: "2026-04-22",
      comments: 2,
      ref: "#AB-1042"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "In Progress": return "bg-orange-100 text-orange-700";
      case "Verified": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case "Garbage": return "bg-emerald-100 text-emerald-700";
      case "Flooding": return "bg-blue-100 text-blue-700";
      case "Pothole": return "bg-orange-100 text-orange-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <section className="bg-[#f8f9fa] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
          <div>
            <p className="text-[#f97316] font-semibold text-sm uppercase tracking-wider mb-2">
              Trending Now
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#1e3a5f]">
              Most upvoted issues
            </h2>
          </div>
          <button className="flex items-center gap-2 bg-white border border-gray-300 hover:border-[#1e3a5f] hover:bg-gray-50 text-[#1e3a5f] font-medium px-5 py-2.5 rounded-lg transition-all">
            View all
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {issues.map((issue) => (
            <div
              key={issue.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Image & Badges */}
              <div className="relative h-48 bg-gray-200">
                <img
                  src={issue.image}
                  alt={issue.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 right-4 flex justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(issue.status)} backdrop-blur-sm`}>
                    {issue.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(issue.category)} backdrop-blur-sm`}>
                    {issue.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start gap-3 mb-3">
                  <h3 className="text-lg font-bold text-[#1e3a5f] leading-snug">
                    {issue.title}
                  </h3>
                  <button className="flex flex-col items-center justify-center w-11 h-11 rounded-full border border-gray-200 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 transition-colors flex-shrink-0">
                    <ArrowUp className="w-4 h-4 mb-0.5" />
                    <span className="text-xs font-bold">{issue.upvotes}</span>
                  </button>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                  {issue.description}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{issue.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      <span>{issue.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-gray-400" />
                      <span>{issue.comments}</span>
                    </div>
                    <span className="ml-auto font-mono text-gray-400">{issue.ref}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingIssues;