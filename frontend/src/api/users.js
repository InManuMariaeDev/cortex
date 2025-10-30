import apiClient from '../api';
import axios from 'axios';

export const registerUser = (userData) => {
  return apiClient.post('/users', userData);
};

export const getUsers = () => {
  return apiClient.get('/users');
};

export const updateUser = (userId, userData) => {
  // Create a new object without the name and email properties
  const { name, email, ...updateData } = userData;
  return apiClient.put(`/users/${userId}`, updateData);
};

export const deleteUser = (userId) => {
  return apiClient.delete(`/users/${userId}`);
};

export const uploadProfileImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);

  return axios.post('http://localhost:8000/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
