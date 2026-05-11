import React, { useEffect, useState } from "react";

const Dashboard = () => {

    const [issues, setIssues] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/issues/")
        .then(res => res.json())
        .then(data => setIssues(data))
        .catch(err => console.log(err));
    }, []);

    const total = issues.length;
    const pending = issues.filter(i => i.status === "pending").length;
    const inProgress = issues.filter(i => i.status === "in_progress").length;
    const resolved = issues.filter(i => i.status === "resolved").length;

    return (
        <div>

            {/* STATS */}
            <div className="grid grid-cols-4 gap-4 mb-6">

                <div className="bg-white p-4 rounded-xl border">
                    Total Reports <h2 className="text-xl font-bold">{total}</h2>
                </div>

                <div className="bg-white p-4 rounded-xl border">
                    Pending <h2 className="text-xl font-bold text-yellow-500">{pending}</h2>
                </div>

                <div className="bg-white p-4 rounded-xl border">
                    In Progress <h2 className="text-xl font-bold text-orange-500">{inProgress}</h2>
                </div>

                <div className="bg-white p-4 rounded-xl border">
                    Resolved <h2 className="text-xl font-bold text-green-500">{resolved}</h2>
                </div>

            </div>

            {/* TABLE + CHART */}
            <div className="grid grid-cols-2 gap-4">

                <div className="bg-white p-4 rounded-xl border">
                    <h3 className="font-bold mb-3">Recent Reports</h3>
                    <p className="text-gray-400 text-sm">No data yet</p>
                </div>

                <div className="bg-white p-4 rounded-xl border">
                    <h3 className="font-bold mb-3">Complaints per Purok</h3>
                    <p className="text-gray-400 text-sm">Chart placeholder</p>
                </div>

            </div>

        </div>
    );
};

export default Dashboard;