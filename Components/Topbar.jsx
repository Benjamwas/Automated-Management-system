import React, {useEffect, useState}  from "react";
import { FaBell, FaEnvelope, FaUserCircle, FaCog, FaUsers, FaBook, FaSignOutAlt } from "react-icons/fa";
import axios from "axios";
import { useAuth } from "../Context/AuthContext";
import { getCurrentUser } from "../utils/api";

const Topbar = () => {
  const {user,authToken,logout} = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [messages,setMessages] = useState([]);

  useEffect(() => {
    // Fetch notifications from the backend
    const fetchNotifications = async () => {
      if (!authToken) return;
      try {
        const res = await axios.get("http://localhost:5000/api/notifications", {
          Headers: {
            Authorization: `Bearer ${authToken}`
          },
        });
        // Assuming the response contains an array of notifications
        setNotifications(res.data);
        const unread = res.data.filter((n) => !n.read).length;
        setUnreadCount(unread);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    // Fetch messages from the backend
    const fetchMessages = async () => {
      if (!authToken) return;
      try {
        const res = await axios.get("http://localhost:5000/api/messages", {
          Headers: {
            Authorization: `Bearer ${authToken}`
          },
        });
        // Assuming the response contains an array of messages
        setMessages(res.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchNotifications();
    fetchMessages();
  }, [authToken]
  );


  if (!user) {
    return null; // or a loading state
  }
  

return (
  <header className="bg-gradient-to-r from-blue-900 to-teal-700 shadow-lg p-4 flex justify-between items-center text-white">
    {/* Left side */}
    <div className="text-xl font-bold">
      Skuli360 - <span className="capitalize text-blue-200">{user.role} Panel</span>
    </div>

    {/* Right side */}
    <div className="flex items-center space-x-6">
      {/* Notifications */}
      <div className="relative cursor-pointer transition transform hover:scale-110">
        <FaBell className="text-2xl" />
        {notifications > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
            {notifications}
          </span>
        )}
      </div>

      {/* Messages */}
      <div className="relative cursor-pointer transition transform hover:scale-110">
        <FaEnvelope className="text-2xl" />
        {messages > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
            {messages}
          </span>
        )}
      </div>

      {/* Role-Specific Icons */}
      {user.role === "admin" && (
        <FaUsers className="text-2xl cursor-pointer transition transform hover:scale-110" title="Manage Users" />
      )}
      {user.role === "teacher" && (
        <FaBook className="text-2xl cursor-pointer transition transform hover:scale-110" title="My Classes" />
      )}
      {user.role === "student" && (
        <FaCog className="text-2xl cursor-pointer transition transform hover:scale-110" title="Settings" />
      )}

      {/* User Info */}
      <div className="flex items-center space-x-3">
        <FaUserCircle className="text-3xl text-blue-300" />
        <div className="hidden md:block">
          <p className="font-semibold">{user.full_name}</p>
          <p className="text-blue-200 text-sm capitalize">{user.role}</p>
        </div>
      </div>

      {/* Logout button */}
      <button
        onClick={logout}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-500 transition-colors"
      >
        <FaSignOutAlt className="inline-block mr-2" /> Logout
      </button>
    </div>
  </header>
);
};
export default Topbar;


        