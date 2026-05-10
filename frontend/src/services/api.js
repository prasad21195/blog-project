/**
 * api.js - ALL backend API calls are here.
 * 
 * This file uses Axios to send HTTP requests to Django backend.
 * We keep all API calls in ONE file so it's easy to find and maintain.
 * 
 * BASE_URL = http://127.0.0.1:8000/api/
 */
import axios from 'axios';

// Base URL of our Django backend
// In production (Render), set VITE_API_URL environment variable
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/',
});

/**
 * INTERCEPTOR - Runs before EVERY request.
 * If user is logged in, it adds the JWT token to the request header.
 * This is how Django knows who is making the request.
 */
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ============================================================
// AUTH API CALLS
// ============================================================

// Sign up a new user
export const signup = (userData) => API.post('signup/', userData);

// Login - returns access and refresh tokens
export const login = (credentials) => API.post('token/', credentials);

// Get current logged-in user info
export const getCurrentUser = () => API.get('user/');

// ============================================================
// BLOG POST API CALLS
// ============================================================

// Get all posts (with optional search and page number)
export const getPosts = (search = '', page = 1) =>
  API.get(`posts/?search=${search}&page=${page}`);

// Get a single post by ID
export const getPost = (id) => API.get(`posts/${id}/`);

// Create a new post
export const createPost = (postData) => API.post('posts/', postData);

// Update an existing post
export const updatePost = (id, postData) => API.put(`posts/${id}/`, postData);

// Delete a post
export const deletePost = (id) => API.delete(`posts/${id}/`);

// ============================================================
// COMMENT API CALLS
// ============================================================

// Get all comments for a specific post
export const getComments = (postId) => API.get(`posts/${postId}/comments/`);

// Add a comment to a post
export const addComment = (postId, content) =>
  API.post(`posts/${postId}/comments/`, { content });

// Delete a comment
export const deleteComment = (commentId) => API.delete(`comments/${commentId}/`);

export default API;
