import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  MapPin, Calendar, MessageSquare, Camera, Search, Filter, X, 
  ArrowUp, Send, User, Trash2 
} from 'lucide-react';
import L from 'leaflet';

// Fix for default Leaflet marker icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Custom colored markers
const createCustomIcon = (color) => {
  const colorMap = {
    'pending': '#9ca3af',
    'verified': '#3b82f6',
    'in-progress': '#f97316',
    'resolved': '#22c55e'
  };
  
  const html = `
    <div style="
      background-color: ${colorMap[color] || '#9ca3af'};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>
  `;
  
  return L.divIcon({
    html,
    className: 'custom-marker',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

// Lucena City, Quezon coordinates
const LUCENA_CENTER = [13.9333, 121.6167];

// Approximate purok locations
const purokLocations = {
  'Purok 1': [13.9350, 121.6150],
  'Purok 2': [13.9320, 121.6180],
  'Purok 3': [13.9380, 121.6200],
  'Purok 4': [13.9300, 121.6100],
  'Purok 5': [13.9400, 121.6250],
  'Purok 6': [13.9280, 121.6220],
  'Purok 7': [13.9360, 121.6080]
};

// --- Add Report Modal ---
const AddReportModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    category: '',
    location: '',
    purok: '',
    description: '',
    photo: null
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    setFormData({ category: '', location: '', purok: '', description: '', photo: null });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 rounded-t-3xl flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#1e3a5f]">Submit a Report</h2>
            <p className="text-sm text-gray-500">Help us improve the barangay</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category <span className="text-red-500">*</span></label>
            <select required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f97316]">
              <option value="">Select a category</option>
              <option value="Flooding">Flooding</option>
              <option value="Pothole">Pothole</option>
              <option value="Garbage">Garbage/Waste</option>
              <option value="Streetlight">Streetlight</option>
              <option value="Drainage">Drainage</option>
              <option value="Noise">Noise Complaint</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Purok <span className="text-red-500">*</span></label>
            <select required value={formData.purok} onChange={(e) => setFormData({...formData, purok: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f97316]">
              <option value="">Select your purok</option>
              {Object.keys(purokLocations).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Location <span className="text-red-500">*</span></label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" required placeholder="Street, landmark..." value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f97316]" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description <span className="text-red-500">*</span></label>
            <textarea required rows="4" placeholder="Describe the issue in detail..." value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f97316] resize-none" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Photo <span className="text-gray-400 font-normal">(optional)</span></label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#f97316] transition-colors cursor-pointer">
              <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
              <input type="file" className="hidden" accept="image/*" onChange={(e) => setFormData({...formData, photo: e.target.files[0]})} />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors">Cancel</button>
            <button type="submit" className="flex-1 bg-[#f97316] hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-orange-500/30">Submit Report</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Report Detail Modal ---
const ReportDetailModal = ({ report, isOpen, onClose, onUpvote, onComment }) => {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([
    { id: 1, user: 'Maria S.', text: 'Salamat sa pag-report! Nakakarelax na may action na.', timestamp: '2h ago' },
    { id: 2, user: 'Juan D.', text: 'Same issue here sa amin. Hope ma-fix soon!', timestamp: '5h ago' }
  ]);

  if (!isOpen || !report) return null;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now(),
      user: 'You',
      text: newComment,
      timestamp: 'Just now'
    };
    
    setComments([comment, ...comments]);
    setNewComment('');
    onComment?.(report.id, comment);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "pending": return "bg-gray-400 text-gray-700";
      case "verified": return "bg-blue-100 text-blue-700";
      case "in-progress": return "bg-orange-100 text-orange-700";
      case "resolved": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case "Flooding": return "bg-blue-100 text-blue-700";
      case "Pothole": return "bg-orange-100 text-orange-700";
      case "Garbage": return "bg-emerald-100 text-emerald-700";
      case "Streetlight": return "bg-yellow-100 text-yellow-700";
      case "Noise": return "bg-purple-100 text-purple-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 rounded-t-3xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)}`}>
              {report.status.replace('-', ' ').toUpperCase()}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(report.category)}`}>
              {report.category}
            </span>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="p-8">
          {/* Image */}
          <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
            <img src={report.image} alt={report.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2">
                <p className="text-sm font-semibold text-[#1e3a5f]">{report.location}</p>
                <p className="text-xs text-gray-500">{report.date}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1e3a5f] mb-3">{report.title}</h2>
                <p className="text-gray-600 leading-relaxed">{report.description}</p>
              </div>

              {/* Progress Timeline */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-[#1e3a5f] mb-4">Status Timeline</h3>
                <div className="relative pl-6 border-l-2 border-gray-200 space-y-4">
                  <div className="relative">
                    <div className="absolute -left-[25px] w-4 h-4 bg-green-500 rounded-full border-4 border-white"></div>
                    <p className="text-sm font-medium text-gray-700">Reported</p>
                    <p className="text-xs text-gray-500">{report.date}</p>
                  </div>
                  {report.status !== 'pending' && (
                    <div className="relative">
                      <div className={`absolute -left-[25px] w-4 h-4 ${report.status === 'verified' ? 'bg-blue-500' : 'bg-gray-300'} rounded-full border-4 border-white`}></div>
                      <p className={`text-sm font-medium ${report.status === 'verified' ? 'text-blue-700' : 'text-gray-400'}`}>Verified</p>
                      {report.status === 'verified' && <p className="text-xs text-gray-500">2 days ago</p>}
                    </div>
                  )}
                  {report.status === 'in-progress' && (
                    <div className="relative">
                      <div className="absolute -left-[25px] w-4 h-4 bg-orange-500 rounded-full border-4 border-white animate-pulse"></div>
                      <p className="text-sm font-medium text-orange-700">In Progress</p>
                      <p className="text-xs text-gray-500">Currently being addressed</p>
                    </div>
                  )}
                  {report.status === 'resolved' && (
                    <>
                      <div className="relative">
                        <div className="absolute -left-[25px] w-4 h-4 bg-orange-500 rounded-full border-4 border-white"></div>
                        <p className="text-sm font-medium text-orange-700">In Progress</p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[25px] w-4 h-4 bg-green-500 rounded-full border-4 border-white"></div>
                        <p className="text-sm font-medium text-green-700">Resolved</p>
                        <p className="text-xs text-gray-500">Issue fixed!</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Comments Section */}
              <div>
                <h3 className="font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Comments ({comments.length})
                </h3>
                
                {/* Comment Input */}
                <form onSubmit={handleAddComment} className="mb-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                      />
                      <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-[#f97316] hover:bg-orange-50 rounded-lg transition-colors">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </form>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        comment.user === 'You' ? 'bg-[#1e3a5f]' : 'bg-gray-300'
                      }`}>
                        <span className="text-white text-xs font-bold">
                          {comment.user === 'You' ? 'Y' : comment.user.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-sm text-[#1e3a5f]">{comment.user}</span>
                          <span className="text-xs text-gray-400">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-600">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="space-y-4">
              {/* Upvote */}
              <button 
                onClick={() => onUpvote?.(report.id)}
                className="w-full flex flex-col items-center justify-center gap-2 p-4 border-2 border-orange-200 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-colors group"
              >
                <ArrowUp className="w-6 h-6 text-orange-600 group-hover:scale-110 transition-transform" />
                <span className="text-2xl font-bold text-[#1e3a5f]">{report.upvotes}</span>
                <span className="text-xs text-gray-500">Upvotes</span>
              </button>

              {/* Reference */}
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Reference</p>
                <p className="font-mono font-bold text-[#1e3a5f]">#{report.ref}</p>
              </div>

              {/* Share */}
              <button className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors">
                Share Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Report Component ---
const Report = () => {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [reports, setReports] = useState([
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
      status: "pending",
      category: "Flooding",
      title: "Clogged drainage causing flood during rain",
      description: "Every time it rains heavily, the area near the chapel floods up to knee-level.",
      location: "Purok 2",
      purok: "Purok 2",
      date: "2026-04-28",
      comments: 3,
      upvotes: 24,
      ref: "AB-1039"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
      status: "verified",
      category: "Flooding",
      title: "Flooding on main road blocks ambulance access",
      description: "Standing water makes the main road impassable for vehicles after heavy rain.",
      location: "Purok 1",
      purok: "Purok 1",
      date: "2026-04-26",
      comments: 0,
      upvotes: 51,
      ref: "AB-1037"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1505672675388-8913501fe3a8?auto=format&fit=crop&w=800&q=80",
      status: "in-progress",
      category: "Streetlight",
      title: "Broken streetlight near elementary school",
      description: "Streetlight has been out for 5 days. Area is very dark for students walking home.",
      location: "Purok 4",
      purok: "Purok 4",
      date: "2026-04-25",
      comments: 2,
      upvotes: 18,
      ref: "AB-1040"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      status: "verified",
      category: "Pothole",
      title: "Large pothole on Rizal Street causing accidents",
      description: "A deep pothole near the corner of Rizal and Mabini has caused two motorcycle accidents this week.",
      location: "Purok 3",
      purok: "Purok 3",
      date: "2026-04-22",
      comments: 2,
      upvotes: 47,
      ref: "AB-1042"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
      status: "pending",
      category: "Garbage",
      title: "Garbage not collected for over a week",
      description: "Garbage truck hasn't passed by Purok 7 for 8 days. Smell is unbearable.",
      location: "Purok 7",
      purok: "Purok 7",
      date: "2026-04-21",
      comments: 1,
      upvotes: 64,
      ref: "AB-1039"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1516450360409-994903982f7c?auto=format&fit=crop&w=800&q=80",
      status: "resolved",
      category: "Noise",
      title: "Loud karaoke past midnight",
      description: "Neighbors play karaoke until 3am every weekend. Children cannot sleep.",
      location: "Purok 5",
      purok: "Purok 5",
      date: "2026-04-20",
      comments: 5,
      upvotes: 32,
      ref: "AB-1035"
    }
  ]);

  const statusFilters = [
    { key: 'all', label: 'All', color: 'bg-gray-600' },
    { key: 'pending', label: 'Pending', color: 'bg-gray-400' },
    { key: 'verified', label: 'Verified', color: 'bg-blue-500' },
    { key: 'in-progress', label: 'In Progress', color: 'bg-orange-500' },
    { key: 'resolved', label: 'Resolved', color: 'bg-green-500' }
  ];

  const mapMarkers = reports
    .filter(r => purokLocations[r.purok])
    .map(r => ({
      id: r.id,
      purok: r.purok,
      status: r.status,
      position: purokLocations[r.purok],
      reportId: r.id
    }));

  const getStatusColor = (status) => {
    switch(status) {
      case "pending": return "bg-gray-400 text-gray-700";
      case "verified": return "bg-blue-100 text-blue-700";
      case "in-progress": return "bg-orange-100 text-orange-700";
      case "resolved": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case "Flooding": return "bg-blue-100 text-blue-700";
      case "Pothole": return "bg-orange-100 text-orange-700";
      case "Garbage": return "bg-emerald-100 text-emerald-700";
      case "Streetlight": return "bg-yellow-100 text-yellow-700";
      case "Noise": return "bg-purple-100 text-purple-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  // Filter reports
  const filteredReports = reports.filter(report => {
    const matchesStatus = selectedStatus === 'all' || report.status === selectedStatus;
    const matchesSearch = searchTerm === '' || 
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Handle upvote
  const handleUpvote = (reportId) => {
    setReports(prev => prev.map(r => 
      r.id === reportId ? { ...r, upvotes: r.upvotes + 1 } : r
    ));
  };

  // Handle add report
  const handleAddReport = (formData) => {
    const newReport = {
      id: Date.now(),
      image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
      status: "pending",
      category: formData.category,
      title: formData.location,
      description: formData.description,
      location: formData.location,
      purok: formData.purok,
      date: new Date().toISOString().split('T')[0],
      comments: 0,
      upvotes: 0,
      ref: `AB-${Math.floor(Math.random() * 10000)}`
    };
    setReports([newReport, ...reports]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <p className="text-[#f97316] font-semibold text-sm uppercase tracking-wider mb-1">Community Reports</p>
              <h1 className="text-3xl font-bold text-[#1e3a5f]">Reports across the barangay</h1>
              <p className="text-gray-500 mt-2">See what your neighbors are reporting on the live map. Spot something new? Add your own report.</p>
            </div>
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 bg-[#f97316] hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-orange-500/30"
            >
              <Camera className="w-5 h-5" />
              Add Report
            </button>
          </div>

          {/* Map Section */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="font-medium">Live Map - Lucena City, Quezon</span>
                  <span className="text-gray-400">•</span>
                  <span>Click markers for details</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {statusFilters.map((filter) => (
                    <button
                      key={filter.key}
                      onClick={() => setSelectedStatus(filter.key)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        selectedStatus === filter.key
                          ? 'bg-[#1e3a5f] text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${filter.color}`}></div>
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="relative h-96 w-full">
              <MapContainer center={LUCENA_CENTER} zoom={14} style={{ height: '100%', width: '100%', zIndex: 1 }} className="rounded-b-xl">
                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {mapMarkers.filter(m => selectedStatus === 'all' || reports.find(r => r.id === m.reportId)?.status === selectedStatus).map((marker) => (
                  <Marker key={marker.id} position={marker.position} icon={createCustomIcon(marker.status)} eventHandlers={{ click: () => {
                    const report = reports.find(r => r.id === marker.reportId);
                    if (report) setSelectedReport(report);
                  }}}><Popup><div className="p-2"><h3 className="font-bold text-[#1e3a5f]">{marker.purok}</h3><p className="text-sm text-gray-600 capitalize">{marker.status.replace('-', ' ')}</p></div></Popup></Marker>
                ))}
              </MapContainer>
            </div>

            {/* Legend */}
            <div className="p-4 bg-gray-50 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <span className="text-gray-600 font-medium">Legend:</span>
                {statusFilters.filter(f => f.key !== 'all').map((filter) => (
                  <div key={filter.key} className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${filter.color}`}></div>
                    <span className="text-gray-600">{filter.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#1e3a5f] mb-1">Recent Community Reports</h2>
            <p className="text-gray-500 text-sm">Latest reports from your neighborhood</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search reports..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:border-transparent w-64" />
            {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>}
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <div key={report.id} onClick={() => setSelectedReport(report)} className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer group hover:-translate-y-1">
              <div className="relative h-48 bg-gray-200">
                <img src={report.image} alt={report.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute top-3 left-3 right-3 flex justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)} backdrop-blur-sm`}>{report.status.replace('-', ' ').toUpperCase()}</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getCategoryColor(report.category)} backdrop-blur-sm`}>{report.category}</span>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start gap-3 mb-3">
                  <h3 className="text-lg font-bold text-[#1e3a5f] leading-snug group-hover:text-[#f97316] transition-colors">{report.title}</h3>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleUpvote(report.id); }}
                    className="flex flex-col items-center justify-center w-11 h-11 rounded-full border border-gray-200 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 transition-colors flex-shrink-0"
                  >
                    <ArrowUp className="w-4 h-4 mb-0.5" />
                    <span className="text-xs font-bold">{report.upvotes}</span>
                  </button>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{report.description}</p>
                <div className="mt-auto pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gray-400" /><span>{report.location}</span></div>
                    <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-gray-400" /><span>{report.date}</span></div>
                    <div className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5 text-gray-400" /><span>{report.comments}</span></div>
                    <span className="ml-auto font-mono text-gray-400">#{report.ref}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4"><Filter className="w-8 h-8 text-gray-400" /></div>
            <h3 className="text-lg font-semibold text-gray-700 mb-1">No reports found</h3>
            <p className="text-gray-500">Try adjusting your filters or search term</p>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddReportModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onSubmit={handleAddReport} />
      <ReportDetailModal report={selectedReport} isOpen={!!selectedReport} onClose={() => setSelectedReport(null)} onUpvote={handleUpvote} />
    </div>
  );
};

export default Report;