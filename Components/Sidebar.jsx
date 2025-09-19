import React, { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { FaBars, FaSignOutAlt } from "react-icons/fa";
import { adminLinks, teacherLinks, studentLinks } from "../utils/Links";

const getLinksByRole = (role) => {
  switch (role) {
    case "admin":
      return adminLinks;
    case "teacher":
      return teacherLinks;
    case "student":
      return studentLinks;
    default:
      return [];
  }
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (!user) {
    return (
      <aside className="w-64 bg-blue-900 text-white flex flex-col min-h-screen shadow-lg">
        <div className="p-6 border-b border-blue-800 font-bold text-lg">Guest</div>
        <nav className="flex-1 p-4">
          <p className="text-teal-200">Please log in</p>
        </nav>
      </aside>
    );
  }

  const links = getLinksByRole(user.role);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-900 text-gold-500 p-2 rounded-full shadow-lg"
        onClick={() => setCollapsed((prev) => !prev)}
        aria-label="Toggle sidebar"
      >
        <FaBars className="text-xl" />
      </button>
      <aside
        className={`
          ${collapsed ? "w-16" : "w-64"}
          bg-gradient-to-b from-blue-900 via-teal-700 to-blue-800
          text-white flex flex-col min-h-screen shadow-lg
          transition-all duration-300
          fixed md:static z-40
          ${collapsed ? "-translate-x-0" : ""}
          ${collapsed ? "md:w-16" : "md:w-64"}
        `}
        style={{ top: 0, left: 0 }}
      >
        {/* Sidebar Header */}
        <div className={`flex items-center gap-2 p-6 border-b border-blue-800 font-bold text-lg ${collapsed ? "justify-center" : ""}`}>
          <span className="text-gold-500 text-2xl">★</span>
          {!collapsed && <span className="text-white">Skuli360</span>}
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 flex flex-col gap-1 mt-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className={`
                flex items-center gap-3 px-4 py-2 rounded-lg mx-2
                hover:bg-gold-500 hover:text-blue-900 transition-colors
                ${collapsed ? "justify-center" : ""}
              `}
              title={link.name}
            >
              <span className="text-xl text-gold-400">{link.icon}</span>
              {!collapsed && (
                <span className="font-semibold text-white">
                  {link.name}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="mt-auto mb-4 flex justify-center">
          <button
            onClick={logout}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg
              bg-gold-500 text-blue-900 font-bold shadow
              hover:bg-gold-400 transition
              ${collapsed ? "justify-center w-12 p-2" : "w-11/12"}
            `}
          >
            <FaSignOutAlt />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
      {/* Overlay for mobile when sidebar is open */}
      {collapsed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setCollapsed(false)}
        />
      )}
    </>
  );
};

export default Sidebar;