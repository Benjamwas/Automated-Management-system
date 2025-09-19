import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaTasks,
} from "react-icons/fa";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

// Mapping of statistic types to icons and colors
const statMap = {
  students: {
    icon: <FaUserGraduate />,
    color: "bg-blue-600",
    title: "Students",
  },
  teachers: {
    icon: <FaChalkboardTeacher />,
    color: "bg-teal-500",
    title: "Teachers",
  },
  courses: {
    icon: <FaBook />,
    color: "bg-yellow-500",
    title: "Courses",
  },
  assignments: {
    icon: <FaTasks />,
    color: "bg-purple-600",
    title: "Assignments",
  },
};

// Reusable StatCard component
const StatCard = ({ type, value, trend }) => {
  const { icon, color, title } = statMap[type] || {};

  const isPositive = trend >= 0;
  const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight;
  const trendColor = isPositive ? "text-green-400" : "text-red-400";

  return (
    <div className="flex flex-col justify-between p-6 rounded-2xl backdrop-blur-md bg-white/10 border border-white/30 shadow-lg min-w-[220px] max-w-xs mx-2 text-white transition hover:scale-[1.02] duration-200">
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-full ${color}`}>
          <div className="w-6 h-6 text-white">{icon}</div>
        </div>
        <div className={`flex items-center space-x-1 ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
          <span className="text-sm font-medium">{Math.abs(trend)}%</span>
        </div>
      </div>
      <div className="mt-4">
        <h4 className="text-sm font-semibold text-white/70">{title}</h4>
        <p className="text-3xl font-bold text-white mt-1">{value}</p>
      </div>
    </div>
  );
};

// Main StatCards Component
const StatCards = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    assignments: 0,
    trends: {
      students: 0,
      teachers: 0,
      courses: 0,
      assignments: 0,
    },
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) throw new Error("No auth token found");

      const res = await axios.get("http://localhost:5000/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Example structure expected: { students: 50, trends: { students: 10, ... } }
      setStats(res.data);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || "Error fetching statistics");
      } else if (err.request) {
        setError("No response from server. Check your network connection.");
      } else {
        setError(err.message || "Unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-4">Loading statistics...</div>;

  if (error)
    return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div className="flex flex-wrap gap-4 p-4 justify-start items-stretch">
      {Object.keys(statMap).map((key) => (
        <StatCard
          key={key}
          type={key}
          value={stats[key]}
          trend={stats.trends?.[key] || 0}
        />
      ))}
    </div>
  );
};

export default StatCards;
