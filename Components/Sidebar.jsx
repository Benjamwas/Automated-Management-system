import React from "react";
import { useAuth } from "../Context/AuthContext";
import { adminLinks, teacherLinks, studentLinks } from "../utils/Links.jsx"; // adjust path

const Sidebar = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <aside className="w-64 bg-violet-800 text-white flex flex-col min-h-screen shadow-lg">
        <div className="p-6 border-b border-violet-700">Guest</div>
        <nav className="flex-1 p-4">
          <p className="text-gray-300">Please log in</p>
        </nav>
      </aside>
    );
  }

  // Select links based on role
  let links = [];
  switch (user.role) {
    case "admin":
      links = adminLinks;
      break;
    case "teacher":
      links = teacherLinks;
      break;
    case "student":
      links = studentLinks;
      break;
    default:
      links = [];
  }

  return (
    <aside className="w-64 bg-violet-800 text-white flex flex-col min-h-screen shadow-lg">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-violet-700 capitalize">
        {user.role} Dashboard
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.path}
            className="flex items-center p-2 rounded hover:bg-violet-700 transition-colors"
          >
            <span className="mr-3 text-lg">{link.icon}</span>
            <span>{link.name}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
