import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const ForgotPassword = () => {
    const { passwordReset, loading } = useAuth();
    const [email, setEmail] = useState("");
    const [alertMessage, setAlertMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await passwordReset({ personal_email: email });
        if (res?.success) {
            setAlertMessage("A password reset link has been sent to your E-mail");
        } else {
            setAlertMessage("Something Went wrong. Please try again.");
        }
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-yellow-500 to-yellow-700 p-4">
            <div className="backdrop-blur-md bg-white/20 p-8 rounded-2xl shadow-lg max-w-sm w-full p-2 border border-white/20">
                <h2 className="text-2xl font-bold text-black mb-6 text-center">Reset Password</h2>

                {alertMessage && (
                    <div className={`p-3 rounded-md mb-4 text-center text-white ${alertMessage.includes('success') ? 'bg-green-500' : 'bg-red-500'}`}>
                        {alertMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <label className="block text-sm font-medium text-black mb-2">
                        Email address
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="Enter your email"
                        required
                        className="w-full p-3 rounded-md bg-white/10 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                    <button 
                        type="submit"
                        disabled={loading}
                        className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 disabled:opacity-50"
                    >
                        {loading ? "Sending..." : "Send Reset Link"}
                    </button>
                    <Link className="mt-2 underline p-4 text-2" to="/">
                        Back to Login
                    </Link>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;