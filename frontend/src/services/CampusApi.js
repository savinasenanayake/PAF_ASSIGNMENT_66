import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api/campus';

export const CampusApi = {
    getAll: () => axios.get(API_BASE_URL),
    getById: (id) => axios.get(`${API_BASE_URL}/${id}`),
    create: (data) => axios.post(API_BASE_URL, data),
    update: (id, data) => axios.put(`${API_BASE_URL}/${id}`, data),
    delete: (id) => axios.delete(`${API_BASE_URL}/${id}`),
    getStats: () => axios.get(`${API_BASE_URL}/stats`)
};
