import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useAuth } from "../Context/AuthContext"; // 👈 consume auth
import { FaBars, FaChevronLeft } from "react-icons/fa";

const DashboardLayout = ({ children }) => {
  const { user, loading } = useAuth();
  const [isOpen, setIsOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Please log in to access the dashboard</p>; // 👈 basic guard

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar (desktop) */}
      <div
        className={`hidden md:block transition-all duration-300 ${
          isOpen ? "w-64" : "w-20"
        } bg-violet-800 text-white`}
      >
        <Sidebar links={user.role} role={user.role} isCollapsed={!isOpen} />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute bottom-4 right-[-12px] bg-violet-600 text-white rounded-full p-2 shadow-md hidden md:block"
        >
          <FaChevronLeft
            className={`transform transition-transform ${
              !isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-transform transform ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } bg-violet-800`}
      >
        <Sidebar links={user.role} role={user.role} />
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-white text-2xl"
        >
          ✕
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between bg-white shadow p-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-violet-700 text-2xl"
          >
            <FaBars />
          </button>
          <Topbar user={user} role={user.role} /> {/* 👈 pass auth user */}
        </div>

        <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
