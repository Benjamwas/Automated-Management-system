import React from "react";
import Sidebar from "../Components/Sidebar";
import {  teacherLinks } from "../utils/Links";

const TeacherDashboard = () => {
    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar links={teacherLinks} role="Teacher" />
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>
                {/* Main content goes here */}
                {/* For example, class schedules, student performance, etc. */}
            </main>
        </div>
    );
}
export default TeacherDashboard;
