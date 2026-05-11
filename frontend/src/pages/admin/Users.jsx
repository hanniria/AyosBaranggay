import React, { useState } from "react";
// ✅ FIX: Aliased the icon to avoid name conflict
import { Shield, Users as UsersIcon, UserCog, UserPlus } from "lucide-react";

const Users = () => {
  const [users] = useState([
    {
      id: 1,
      name: "Juan Reyes",
      initials: "JR",
      email: "juan@brgy.gov",
      role: "Admin",
      purok: "—",
      status: "Active",
      roleColor: "bg-pink-100 text-pink-700"
    },
    {
      id: 2,
      name: "Maria Santos",
      initials: "MS",
      email: "maria.s@email.com",
      role: "Resident",
      purok: "Purok 3",
      status: "Active",
      roleColor: "bg-gray-100 text-gray-700"
    },
    {
      id: 3,
      name: "Pedro Cruz",
      initials: "PC",
      email: "pedro@brgy.gov",
      role: "Purok Leader",
      purok: "Purok 5",
      status: "Active",
      roleColor: "bg-purple-100 text-purple-700"
    },
    {
      id: 4,
      name: "Ana Lopez",
      initials: "AL",
      email: "ana.lopez@email.com",
      role: "Resident",
      purok: "Purok 1",
      status: "Active",
      roleColor: "bg-gray-100 text-gray-700"
    },
    {
      id: 5,
      name: "Mang Jose",
      initials: "MJ",
      email: "jose@brgy.gov",
      role: "Staff",
      purok: "—",
      status: "Active",
      roleColor: "bg-blue-100 text-blue-700"
    },
    {
      id: 6,
      name: "Liza Mendoza",
      initials: "LM",
      email: "liza@email.com",
      role: "Resident",
      purok: "Purok 7",
      status: "Suspended",
      roleColor: "bg-gray-100 text-gray-700"
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <p className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-1">
            Access Control
          </p>
          <h1 className="text-3xl font-bold text-[#1e3a5f] mb-2">
            Users & Roles
          </h1>
        </div>
        <button className="flex items-center gap-2 bg-[#f97316] hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-lg shadow-orange-500/30">
          <UserPlus className="w-5 h-5" />
          Invite User
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Residents */}
        <div className="bg-white border rounded-xl p-5">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            {/* ✅ FIX: Updated to use the aliased icon */}
            <UsersIcon className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-[#1e3a5f]">1,284</p>
          <p className="text-sm text-gray-500">Residents</p>
        </div>

        {/* Purok Leaders */}
        <div className="bg-white border rounded-xl p-5">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-[#1e3a5f]">7</p>
          <p className="text-sm text-gray-500">Purok Leaders</p>
        </div>

        {/* Staff */}
        <div className="bg-white border rounded-xl p-5">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <UserCog className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-[#1e3a5f]">12</p>
          <p className="text-sm text-gray-500">Staff</p>
        </div>

        {/* Admins */}
        <div className="bg-white border rounded-xl p-5">
          <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-3">
            <Shield className="w-6 h-6 text-pink-600" />
          </div>
          <p className="text-3xl font-bold text-[#1e3a5f]">3</p>
          <p className="text-sm text-gray-500">Admins</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">
                  NAME
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">
                  EMAIL
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">
                  ROLE
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">
                  PUROK
                </th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">
                  STATUS
                </th>
                <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-4">
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users.map((user, index) => (
                <tr 
                  key={user.id}
                  className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#1e3a5f] rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{user.initials}</span>
                      </div>
                      <span className="text-sm font-medium text-[#1e3a5f]">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{user.email}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${user.roleColor}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{user.purok}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === "Active" 
                        ? "bg-green-100 text-green-700" 
                        : "bg-gray-200 text-gray-600"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-sm text-orange-600 hover:text-orange-700 font-medium">
                      Edit role
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;