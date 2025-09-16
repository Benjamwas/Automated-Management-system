import React from "react";
import Sidebar from "../Components/Sidebar";
import { studentLinks } from "../utils/Links";

const StudentDashboard = () => {
    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar links={studentLinks} role="Student" />
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
                {/* Main content goes here */}
                {/* For example, upcoming assignments, recent grades, etc. */}
            </main>
        </div>
    );
}
export default StudentDashboard;