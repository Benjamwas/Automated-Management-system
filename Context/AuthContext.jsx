import { createContext, useContext, useState, useEffect } from "react";
import {getCurrentUser} from "../utils/api"; // Adjust the import path as necessary


const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
      const [user, setUser] = useState({
        full_name: "Dev Admin",
        role: "admin",
        email: "admin@example.com",
        avatar: "/avatars/default.jpg"
    });

    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true); // starts as loading
    const [authLoading, setAuthLoading] = useState(false); // for login/signup loading states

    // Load from local storage on page refresh
    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

  // SignUp Function - called by admin
const signUp = async (fullName, email, role) => {
    setAuthLoading(true);
    try {
        const res = await fetch("http://localhost:5000/api/auth/signup", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({
                full_name: fullName,
                personal_email: email,
                role
            })
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.error || "SignUp failed");
        }

        alert(`User created successfully, a reset link has been sent to ${email}`);

        // Validate server response
        if (!data.user || !data.token) {
            throw new Error("Invalid response from server");
        }

        setUser(data.user);
        setToken(data.token);

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        console.log("Successful Sign Up", data);
        return { success: true };
    } catch (err) {
        console.error("SignUp Error:", err);
        return { success: false, error: err.message };
    } finally {
        setAuthLoading(false);
    }
};


    // Login Function
    const login = async (email, password) => {
        setAuthLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            if (!res.ok) throw new Error("Login failed");
            const data = await res.json();

            setUser(data.user); // Fixed: was user.data
            setToken(data.token);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            console.log("Successful Login", data);
            return { success: true };
        } catch (err) {
            console.log("Error Message:", err);
            return { success: false, error: err.message };
        } finally {
            setAuthLoading(false);
        }
    };

    // Log Out Function
    const logout = async () => {
        setAuthLoading(true);
        try {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
            console.log("User logged out");
        } finally {
            setAuthLoading(false);
        }
    };

    // Password recovery function
    const passwordReset = async (email) => {
        setAuthLoading(true);
        try {
            const response = await fetch("http://localhost:5000/api/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) throw new Error("Reset Request failed");

            const data = await response.json();
            console.log(data.Message || "Password Reset email sent.");
            return { success: true };
        } catch (error) {
            console.log(error.message);
            return { success: false, error: error.message };
        } finally {
            setAuthLoading(false);
        }
    };
    // Fetch current user with roles
    const fetchUser = async () => {
        setAuthLoading(true);
        try {
            const token = localStorage.getItem("token");
            if (!token) throw new Error("No token found");

            const userData = await getCurrentUser(token);
            if (!userData) throw new Error("Failed to fetch user data");

            setUser(userData.user);
            console.log("Current User:", userData.user);
        } catch (error) {
            console.error("Error fetching user:", error.message);
        } finally {
            setAuthLoading(false);
        }
    }

    // Restore  session on page load
    useEffect(()=>{
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");
        if (token && user) {
            setToken(token);
            setUser(JSON.parse(user));
        }
},[])


    return (
        <AuthContext.Provider value={{
            user,
            token,
            loading,
            authLoading,
            signUp,
            login,
            logout,
            passwordReset,
            fetchUser
        }}>
            {children}
        </AuthContext.Provider>
    );
};
