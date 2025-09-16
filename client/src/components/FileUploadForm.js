import React, { useState } from 'react';

export const FileUploadForm = ({ onSubmit, isLoading, progress }) => {
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedFile) {
            onSubmit(selectedFile);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="file" accept=".txt" onChange={handleFileChange} disabled={isLoading} />
            <button type="submit" disabled={!selectedFile || isLoading}>
                {isLoading ? `Uploading... ${progress}%` : 'Analyze File'}
            </button>
        </form>
    );
};