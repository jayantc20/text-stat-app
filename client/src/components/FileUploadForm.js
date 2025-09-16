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
        <form onSubmit={handleSubmit} data-testid="upload-form">
            <input type="file" accept=".txt" onChange={handleFileChange} disabled={isLoading} aria-label="Choose file" />
            <button type="submit" disabled={!selectedFile || isLoading}>
                {isLoading ? `Uploading... ${progress}%` : 'Analyze File'}
            </button>
        </form>
    );
};