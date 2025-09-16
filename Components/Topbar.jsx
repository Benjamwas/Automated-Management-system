import React from "react";
import { useAuth } from "../Context/AuthContext";
import { FaBell, FaEnvelope, FaUserCircle, FaCog, FaUsers, FaBook } from "react-icons/fa";

const Topbar = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <div className="text-xl font-bold text-gray-800">Skuli360</div>
        <div className="text-gray-600">Not Logged In</div>
      </header>
    );
  }

  const { role, full_name, notifications = 0, messages = 0 } = user;

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      {/* Left side */}
      <div className="text-xl font-bold text-gray-800">
        Skuli360 - {role} Panel
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative cursor-pointer">
          <FaBell className="text-gray-600 text-xl" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {notifications}
            </span>
          )}
        </div>

        {/* Messages */}
        <div className="relative cursor-pointer">
          <FaEnvelope className="text-gray-600 text-xl" />
          {messages > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {messages}
            </span>
          )}
        </div>

        {/* Role-Specific Icons */}
        {role === "admin" && (
          <FaUsers className="text-gray-600 text-xl cursor-pointer" title="Manage Users" />
        )}
        {role === "teacher" && (
          <FaBook className="text-gray-600 text-xl cursor-pointer" title="My Classes" />
        )}
        {role === "student" && (
          <FaCog className="text-gray-600 text-xl cursor-pointer" title="Settings" />
        )}

        {/* User Info */}
        <div className="flex items-center space-x-2">
          <FaUserCircle className="text-gray-600 text-2xl" />
          <div className="hidden md:block">
            <p className="text-gray-800 font-semibold">{full_name}</p>
            <p className="text-gray-500 text-sm">{role}</p>
          </div>
        </div>

        {/* Logout button */}
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded-md text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
