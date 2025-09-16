import React from 'react';
import Sidebar from '../Components/Sidebar';
import { adminLinks } from '../utils/Links';

const AdminDashboard = () => {
    return (
        <div className='flex min-h-screen bg-gray-100'>
            <Sidebar links={adminLinks} role="Admin" />
            <main className='flex-1 p-6'>
                <h1 className='text-2xl font-bold mb-4'>Admin Dashboard</h1>
                {/* Main content goes here 
                // For example, overview stats, recent activities, etc.
                // Will be used as the homepage and will have basic analytics like the
                // no. of students present transferred  total teachers and general performance of
                // the school*/}

                
                
                </main>
        </div>
    );
}
export default AdminDashboard;