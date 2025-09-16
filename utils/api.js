const BASE_URL = "http://localhost:5000";

// Function to handle sign up API requests
export const signupUser = async (userData) => {
    const response = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });
    return response.json();
};

// Login user function
export const loginUser = async (userData) => {
    const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });
    return response.json();
};

// function for password request
export const passwordResetRequest = async (email) => {
    const response = await fetch(`${BASE_URL}/api/forgot-password`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
    });
    return response.json();
};
// Password reset function
export const resetPassword = async (email) => {
    const response = await fetch(`${BASE_URL}/api/reset-password`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
    });
    return response.json();
}

// get current user function with roles
export const getCurrentUser = async (token) => {
    const response = await fetch(`${BASE_URL}/api/current-user`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};

// Function to fetch user profile
export const fetchUserProfile = async (token) => {
    const response = await fetch(`${BASE_URL}/api/profile`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};
// Function to update user profile
export const updateUserProfile = async (token, userData) => {
    const response = await fetch(`${BASE_URL}/api/profile`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(userData)
    });
    return response.json();
}
// Function to delete user account
export const deleteUserAccount = async (token) => {
    const response = await fetch(`${BASE_URL}/api/delete-account`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};
// Function to fetch all users (for admin)
export const fetchAllUsers = async (token) => {
    const response = await fetch(`${BASE_URL}/api/users`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
}
// Function to update user role (for admin)
export const updateUserRole = async (token, userId, role) => {
    const response = await fetch(`${BASE_URL}/api/users/${userId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ role })
    });
    return response.json();
};
// Function to delete a user (for admin)
export const deleteUser = async (token, userId) => {
    const response = await fetch(`${BASE_URL}/api/users/${userId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};

// Function to fetch courses
export const fetchCourses = async (token) => {
    const response = await fetch(`${BASE_URL}/api/courses`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};
// Function to create a new course (for admin)
export const createCourse = async (token, courseData) => {
    const response = await fetch(`${BASE_URL}/api/courses`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(courseData)
    });
    return response.json();
}
// Function to update a course (for admin)
export const updateCourse = async (token, courseId, courseData) => {
    const response = await fetch(`${BASE_URL}/api/courses/${courseId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(courseData)
    });
    return response.json();
};
// Function to delete a course (for admin)
export const deleteCourse = async (token, courseId) => {
    const response = await fetch(`${BASE_URL}/api/courses/${courseId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};
// Function to enroll in a course
export const enrollCourse = async (token, courseId) => {
    const response = await fetch(`${BASE_URL}/api/enroll`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ courseId })
    });
    return response.json();
};
// Function to fetch enrolled courses
export const fetchEnrolledCourses = async (token) => {
    const response = await fetch(`${BASE_URL}/api/enrolled-courses`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};
// Function to fetch course details
export const fetchCourseDetails = async (token, courseId) => {
    const response = await fetch(`${BASE_URL}/api/courses/${courseId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};
// Function to submit course feedback
export const submitFeedback = async (token, courseId, feedback) => {
    const response = await fetch(`${BASE_URL}/api/feedback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ courseId, feedback })
    });
    return response.json(); 
}
// Function to fetch feedback for a course
export const fetchFeedback = async (token, courseId) => {
    const response = await fetch(`${BASE_URL}/api/feedback/${courseId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    return response.json();
};


