/**
 * Custom Authentication Service
 * 
 * Provides functions for authentication operations using our custom backend
 */

const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Make API request with error handling
 */
const apiRequest = async (endpoint, options = {}) => {
  try {
    const token = localStorage.getItem('authToken');
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers
      },
      ...options
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

/**
 * Store user data in localStorage
 */
const storeUserData = (userData) => {
  if (userData.token) {
    localStorage.setItem('authToken', userData.token);
  }
  localStorage.setItem('userData', JSON.stringify(userData));
};

/**
 * Clear user data from localStorage
 */
const clearUserData = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
};

/**
 * Register a new user
 */
export const registerUser = async (email, password, displayName, additionalData = {}) => {
  try {
    const response = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
        displayName,
        ...additionalData
      })
    });

    if (response.status === 'success' && response.data) {
      storeUserData(response.data);
    }

    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

/**
 * Log in an existing user
 */
export const loginUser = async (email, password) => {
  try {
    const response = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (response.status === 'success' && response.data) {
      storeUserData(response.data);
    }

    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

/**
 * Log out the current user
 */
export const logoutUser = async () => {
  try {
    await apiRequest('/auth/logout', {
      method: 'POST'
    });
  } catch (error) {
    console.error('Logout API error:', error);
  }

  clearUserData();
  return true;
};

/**
 * Send password reset email
 */
export const resetPassword = async (email) => {
  try {
    const response = await apiRequest('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    });

    return response.status === 'success';
  } catch (error) {
    console.error('Password reset error:', error);
    throw error;
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (profileData) => {
  try {
    const response = await apiRequest('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    });

    if (response.status === 'success' && response.data) {
      storeUserData(response.data);
    }

    return response.data;
  } catch (error) {
    console.error('Profile update error:', error);
    throw error;
  }
};

/**
 * Get current user data
 */
export const getCurrentUser = async () => {
  try {
    const response = await apiRequest('/auth/me');
    return response.data;
  } catch (error) {
    console.error('Get current user error:', error);
    if (error.message.includes('token') || error.message.includes('logged in')) {
      clearUserData();
    }
    throw error;
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken');
  return !!token;
};

/**
 * Get stored user data (synchronous)
 */
export const getStoredUser = () => {
  const userData = localStorage.getItem('userData');
  return userData ? JSON.parse(userData) : null;
}; 