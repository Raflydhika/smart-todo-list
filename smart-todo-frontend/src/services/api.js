import axios from 'axios';

const api = axios.create({
  // url Tambahan
  // baseURL: 'https://tz0sk7gn-5000.asse.devtunnels.ms', // Berubah Sewaktu waktu
  baseURL: 'http://localhost:5000/',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = localStorage.getItem('token');

    if (error.response?.status === 401 && token) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);

export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const getTasks = async () => {
  const response = await api.get('/task');
  return response.data;
};

export const getSortedTasks = async () => {
  const response = await api.get('/task/sorted');
  return response.data;
};

export const getTaskHistory = async () => {
  const response = await api.get('/task/history');
  return response.data;
};

export const getTaskById = async (id) => {
  const response = await api.get(`/task/${id}`);
  return response.data;
};

export const deleteHistory = async (id) => {
  const response = await api.delete(`/task/history/${id}`);

  return response.data;
};

export const deleteAllHistory = async () => {
  const response = await api.delete('/task/history');

  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post('/task', taskData);
  return response.data;
};

export const editTask = async (id, taskData) => {
  const response = await api.put(`/task/${id}`, taskData);
  return response.data;
};

export const completeTask = async (id, actualDuration) => {
  const response = await api.patch(`/task/${id}/complete`, {
    actual_time: Number(actualDuration),
  });

  return response.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(`/task/${id}`);
  return response.data;
};

export default api;
