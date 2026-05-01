import axios from 'axios';

const API_URL = 'http://localhost:8083/api/resources';

export const getResources = async (params) => {
    try {
        const response = await axios.get(`${API_URL}/search`, { params });
        return response.data;
    } catch (error) {
        console.error('Error fetching resources:', error);
        throw error;
    }
};

export const getResourceById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching resource:', error);
        throw error;
    }
};

export const createResource = async (resource) => {
    try {
        const response = await axios.post(API_URL, resource);
        return response.data;
    } catch (error) {
        console.error('Error creating resource:', error);
        throw error;
    }
};

export const updateResource = async (id, resource) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, resource);
        return response.data;
    } catch (error) {
        console.error('Error updating resource:', error);
        throw error;
    }
};

export const deleteResource = async (id) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
        console.error('Error deleting resource:', error);
        throw error;
    }
};
