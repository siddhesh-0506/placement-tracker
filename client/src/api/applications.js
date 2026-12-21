import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/applications'
});

export const fetchApplications = async (params = {}) => {
  const { data } = await api.get('/', { params });
  return data.data;
};

export const createApplication = async (payload) => {
  const { data } = await api.post('/', payload);
  return data.data;
};

export const updateApplication = async (id, payload) => {
  const { data } = await api.put(`/${id}`, payload);
  return data.data;
};

export const deleteApplication = async (id) => {
  await api.delete(`/${id}`);
};

// Turns any axios error into a list of readable messages.
export const getErrorMessages = (err) => {
  if (!err.response) {
    return ['Cannot reach the server. Is the backend running on port 5000?'];
  }
  const { details, message } = err.response.data || {};
  if (Array.isArray(details) && details.length > 0) return details;
  return [message || 'Something went wrong'];
};