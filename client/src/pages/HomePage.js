import React from 'react';
import { FileUploadForm } from '../components/FileUploadForm';
import { StatsDisplay } from '../components/StatsDisplay';
import { useFileAnalytics } from '../hooks/useFileAnalytics';

const HomePage = () => {
    const { stats, error, isLoading, uploadProgress, analyzeFile } = useFileAnalytics();

    return (
        <div className="App">
            <header className="App-header">
                <h1>📄 Advanced Text File Statistics</h1>
                <FileUploadForm
                    onSubmit={analyzeFile}
                    isLoading={isLoading}
                    progress={uploadProgress}
                />
                {error && <p className="error">{error}</p>}
                <StatsDisplay stats={stats} />
            </header>
        </div>
    );
};

export default HomePage;