import React from 'react';

const StatItem = ({ label, value }) => <p><strong>{label}:</strong> {value.toLocaleString()}</p>;

const TopItemsList = ({ title, items }) => (
    <>
        <h3>{title}:</h3>
        <ul>
            {items.length > 0 ? items.map((item, index) => (
                <li key={index}>"{item.item}" (appeared {item.count.toLocaleString()} times)</li>
            )) : <li>Not enough data</li>}
        </ul>
    </>
);

export const StatsDisplay = ({ stats }) => {
    if (!stats) return null;
    return (
        <div className="stats-container">
            <h2>📊 Results</h2>
            <StatItem label="Word Count" value={stats.wordCount} />
            <StatItem label="Letter Count" value={stats.letterCount} />
            <StatItem label="Symbol Count" value={stats.symbolCount} />
            <TopItemsList title="Top 3 Most Common Words" items={stats.topWords} />
            <TopItemsList title="Top 3 Most Common Letters" items={stats.topLetters} />
        </div>
    );
};