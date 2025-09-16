import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setError(null);
        const { name, value } = e.target;
        if (name === 'email') setEmail(value);
        if (name === 'password') setPassword(value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await login(email, password);
            if (!res.success) throw new Error(res.error || 'Login failed');

            const userRole = res.user?.role || JSON.parse(localStorage.getItem('user'))?.role;

            if (userRole === 'admin') navigate('/admin/dashboard');
            else if (userRole === 'teacher') navigate('/teacher/dashboard');
            else if (userRole === 'student') navigate('/student/dashboard');
            else throw new Error("Invalid user role");

            setEmail('');
            setPassword('');
            setError(null);
            alert('Login Successful');
        } catch (err) {
            setError(`Wrong Credentials: ${err.message}`);
        }
    };

    return (
    <div className="flex items-center justify-center w-full h-screen bg-white/50 px-4">
        <div className="w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/20 bg-white/10 backdrop-blur-lg">
            {/* Left Side */}
            <div className="w-full md:w-1/2 p-8 md:p-10 text-white flex-1 flex-col justify-center bg-white/10 backdrop-blur-md border-r border-white/20 height-full">
                <h1 className="text-3xl font-bold mb-4 drop-shadow">Welcome to <span className="text-indigo-200">Skuli 360</span></h1>
                <p className="mb-2 text-sm leading-relaxed text-black/100 drop-shadow">
                    Study with comfort and experience personalized digital learning.
                </p>
                <p className="text-sm text-white/70">
                    You're about to enter the <span className="font-semibold text-indigo-100">E-Learning Platform</span> designed to assist you every step of the way.
                </p>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full md:w-1/2 bg-white/20 backdrop-blur-md p-8 md:p-10 text-white flex flex-col justify-center">
                <h2 className="text-2xl font-semibold mb-6 drop-shadow">Login to your account</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="bg-red-500/80 text-white p-3 rounded-lg shadow">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={handleChange}
                            required
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 border border-white/20 backdrop-blur"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={handleChange}
                            required
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 border border-white/20 backdrop-blur"
                        />
                    </div>

                    

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg bg-indigo-300/80 text-white hover-text-wheat font-semibold hover:bg-indigo-200/80 transition shadow"
                    >
                        Log In
                    </button>

                    <div className="text-center mt-4">
                        <Link
                            to="/pass-reset"
                            className="text-sm text-indigo-100 hover:underline"
                        >
                            Forgot your password?
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    </div>
    
);
};
   

export default Login;
