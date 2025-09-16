const analysisService = require('../services/analysis.service');
const logger = require('../config/logger');

const analyzeFile = async (req, res, next) => {
    // Check if a file was even attached by Multer before proceeding
    if (!req.file) {
        logger.warn('No file was present on the request.', { ip: req.ip });
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    try {
        // Log the start of the business logic for this request
        logger.info(`Controller processing file: ${req.file.originalname}`, { ip: req.ip });

        const stats = await analysisService.analyzeFileStream(req.file.path);

        // Log successful completion before sending the response
        logger.info(`Successfully processed file: ${req.file.originalname}, returning stats.`);

        res.status(200).json({ status: 'success', data: stats });
    } catch (error) {
        next(error);
    }
};

module.exports = { analyzeFile };