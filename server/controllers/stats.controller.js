const analysisService = require('../services/analysis.service');
const logger = require('../config/logger');

const analyzeFile = async (req, res, next) => {
    // Check if a file was even attached by Multer before proceeding
    if (!req.file) {
        // Log the specific client error
        logger.warn('analyzeFile controller error: No file was present on the request.', { ip: req.ip });
        const err = new Error('No file uploaded.');
        err.status = 400;
        return next(err);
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