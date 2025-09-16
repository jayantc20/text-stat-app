import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'http://127.0.0.1:3001/api',
});

export const uploadFile = (file, onUploadProgress) => {
    const formData = new FormData();
    formData.append('file', file);

    return apiClient.post('/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
        onUploadProgress, // Pass the progress callback to Axios
    });
};