
import { FaUsers, FaUserGraduate, FaChalkboardTeacher, FaChartBar, FaCog, FaBook, FaTasks, FaCalendarAlt, FaBell, FaFileAlt, FaComments } from "react-icons/fa";

export const adminLinks = [
    {name: "Overview",icon: FaChartBar, path: "/admin/overview"},
    {name: "Manage Users", icon: FaUsers, path: "/admin/manage-users", children: [
        {name: "Add User", icon: FaUsers, path: "/admin/add-user"},
        {name: "Edit User", icon: FaUsers, path: "/admin/edit-user"},
    ]},
    {name: "Students", icon: FaBook, path: "/admin/manage-students"},
    {name: "Teachers", icon: FaChalkboardTeacher, path: "/admin/manage-teachers"},
    {name: "Analytics", icon: FaChartBar, path: "/admin/analytics"},
    {name: "Settings", icon: FaCog, path: "/admin/settings"},
];

// Teacher-specific links
export const teacherLinks = [
    {name: "Dashboard", icon: FaChartBar, path: "/teacher/dashboard"},
    {name: "My Classes", icon: FaChalkboardTeacher, path: "/teacher/my-classes"},
    {name: "Assignments", icon: FaTasks, path: "/teacher/assignments"},
    {name: "Calendar", icon: FaCalendarAlt, path: "/teacher/calendar"},
    {name: "Messages", icon: FaComments, path: "/teacher/messages"},
    {name: "Analytics", icon: FaChartBar, path: "/teacher/settings"},
    {name: "Settings", icon: FaCog, path: "/teacher/settings"},
];

// Student-specific links
export const studentLinks = [
    {name: "Dashboard", icon: FaChartBar, path: "/student/dashboard"},
    {name: "My Lessons", icon: FaUserGraduate, path: "/student/my-courses"},
    {name: "Assignments", icon: FaTasks, path: "/student/assignments"},
    {name: "Quizzes", icon: FaBook, path: "/student/quizzes"},
    {name: "Calendar", icon: FaCalendarAlt, path: "/student/calendar"},
    {name: "Notifications", icon: FaBell, path: "/student/notifications"},
    {name: "Grades", icon: FaFileAlt, path: "/student/grades"},
    {name: "Messages", icon: FaComments, path: "/student/messages"},
    {name:"Calendar", icon: FaCalendarAlt, path:"/student/calendar" },
];
