import React, { useEffect, useState } from "react";
import { AlertTriangle, Phone, MapPin } from "lucide-react"; // Removed unused AdminLayout import

const Emergencies = () => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/issues/") // Added /api/ prefix
      .then(res => res.json())
      .then(data => setIssues(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      {/* HEADER RED BOX */}
      <div className="bg-red-600 text-white rounded-xl p-6 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <AlertTriangle className="w-10 h-10" />
          <div>
            <h1 className="text-xl font-bold">Emergency Response Center</h1>
            <p className="text-sm text-red-100">
              Active incidents - coordinate response immediately.
            </p>
          </div>
        </div>
      </div>

      {/* CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {issues.length === 0 ? (
          <p className="text-gray-500 col-span-2">No emergencies reported...</p>
        ) : (
          issues
            .filter(item => item.status === 'pending' || item.status === 'in_progress')
            .map((item) => (
              <div
                key={item.id}
                className="bg-white border rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                {/* TOP LABEL */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] px-2 py-1 rounded-full text-white ${
                    item.status === "in_progress" ? "bg-red-500" : "bg-orange-400"
                  }`}>
                    {item.status === "in_progress" ? "CRITICAL" : "HIGH"}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    #{item.reference_number || "EM-000"}
                  </span>
                </div>

                {/* TITLE */}
                <h2 className="text-lg font-semibold text-[#1e3a5f] mt-2">
                  {item.title}
                </h2>

                {/* LOCATION */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {item.location}
                </div>

                {/* CONTACT */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{item.reported_by || "Unknown"} - 09XXXXXXXXX</span>
                </div>

                {/* BUTTONS */}
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs py-2 rounded-lg transition-colors">
                    Dispatch Team
                  </button>
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs py-2 rounded-lg transition-colors">
                    Mark Resolved
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default Emergencies;