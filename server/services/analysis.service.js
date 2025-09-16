const fs = require('fs');
const readline = require('readline');
const logger = require('../config/logger');

function analyzeFileStream(filePath) {
    return new Promise((resolve, reject) => {
        logger.info(`Starting analysis for file: ${filePath}`);

        const stats = {
            wordCount: 0,
            letterCount: 0,
            symbolCount: 0,
            wordFreq: new Map(),
            letterFreq: new Map(),
        };

        const stream = fs.createReadStream(filePath);
        const rl = readline.createInterface({ input: stream, crlfDelay: Infinity });

        rl.on('line', (line) => {
            stats.letterCount += (line.match(/[a-zA-Z]/g) || []).length;
            stats.symbolCount += (line.match(/[^a-zA-Z0-9\s]/g) || []).length;
            const words = line.trim().split(/\s+/).filter(Boolean);
            stats.wordCount += words.length;
            words.forEach(word => {
                const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
                if (cleanWord) stats.wordFreq.set(cleanWord, (stats.wordFreq.get(cleanWord) || 0) + 1);
            });
            for (const char of line) {
                if (/[a-zA-Z]/.test(char)) {
                    const lowerChar = char.toLowerCase();
                    stats.letterFreq.set(lowerChar, (stats.letterFreq.get(lowerChar) || 0) + 1);
                }
            }
        });

        rl.on('close', () => {
            const getTopThree = (freqMap) => [...freqMap.entries()].sort(([, a], [, b]) => b - a).slice(0, 3).map(([item, count]) => ({ item, count }));

            // Log successful completion before resolving
            logger.info(`Successfully analyzed file: ${filePath}, Word Count: ${stats.wordCount}`); // <-- Log success

            fs.unlink(filePath, (err) => {
                if (err) {
                    // Log error if temp file deletion fails
                    logger.error(`Failed to delete temp file: ${filePath}`, { error: err }); // <-- Log cleanup error
                }
            });

            resolve({
                wordCount: stats.wordCount,
                letterCount: stats.letterCount,
                symbolCount: stats.symbolCount,
                topWords: getTopThree(stats.wordFreq),
                topLetters: getTopThree(stats.letterFreq),
            });
        });

        rl.on('error', (err) => {
            // Log the critical stream processing error
            logger.error(`Error processing file stream for: ${filePath}`, { error: err }); // <-- Log processing error

            fs.unlink(filePath, () => { });
            reject(err);
        });
    });
}

module.exports = { analyzeFileStream };