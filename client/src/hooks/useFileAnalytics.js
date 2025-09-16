import { useState } from 'react';
import { uploadFile } from '../api/stats.api';

export const useFileAnalytics = () => {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const analyzeFile = async (file) => {
        if (!file) return;

        setIsLoading(true);
        setError('');
        setStats(null);
        setUploadProgress(0);

        try {
            const response = await uploadFile(file, (progressEvent) => {
                const percentCompleted = Math.round(
                    (progressEvent.loaded * 100) / progressEvent.total
                );
                setUploadProgress(percentCompleted);
            });
            setStats(response.data.data); // Note the new response structure
        } catch (err) {
            const message = err.response?.data?.message || 'An unexpected error occurred.';
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return { stats, error, isLoading, uploadProgress, analyzeFile };
};