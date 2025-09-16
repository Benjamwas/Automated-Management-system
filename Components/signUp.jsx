import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext';

export default function SignUp() {
    const {signUp, authLoading} = useAuth();
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        role: 'student' // Default role can be set to 'student'
    });

const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, email, role } = form;

    const res = await signUp({
        full_name: fullName,
        personal_email: email,
        role: role
    });

    if (res?.success) {
        alert(`User created successfully, a reset link has been sent to ${email}`);
        setForm({ fullName: '', email: '', role: 'student' }); // Reset form after successful signup
    } else {
        alert(`Failed to create user: ${res.error}`);
    }
};

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className='flex w-full h-screen bg-gradient-to-br from-indigo-900 to-purple-900 items-center justify-center px-4'>
            <div className='w-full max-w-md bg-[#2a1d61] rounded-3xl shadow-2xl p-8'>
                <h2 className='text-2xl font-bold text-white mb-6'>Sign Up a new user</h2>
                <form onSubmit={handleSubmit}>
                    <label className='block text-sm text-white mb-2'>Full Name:</label>
                    <input
                        type='text'
                        name='fullName'
                        value={form.fullName}
                        onChange={handleChange}
                        required
                        className='w-full p-3 rounded-md bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400'
                    />
                    <label className='block text-sm text-white mt-4 mb-2'>Email:</label>
                    <input
                        type='email'
                        name='email'
                        value={form.email}
                        onChange={handleChange}
                        required
                        className='w-full p-3 rounded-md bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400'
                    />
                    <label className='block text-sm text-white mt-4 mb-2'>Role:</label>
                    <select
                        name='role'
                        value={form.role}
                        onChange={handleChange}
                        className='w-full p-3 rounded-md bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400'>
                        <option value='student'>Student</option>
                        <option value='teacher'>Teacher</option>
                        <option value='admin'>Admin</option>
                        </select>
                    <button 
                        type='submit'
                        disabled={authLoading}
                        className='mt-6 w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 disabled:opacity-50'
                    >
                        {authLoading ? "Creating..." : "Create Account"}
                    </button>
                </form>
            </div>
        </div>
    );
}
