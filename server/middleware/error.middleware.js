const logger = require('../config/logger');

function errorHandler(err, req, res, next) {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    if (status >= 500) {
        logger.error(message, { stack: err.stack, ip: req.ip });
    } else {
        logger.warn(message, { ip: req.ip });
    }

    res.status(status).json({ message });
}

module.exports = errorHandler;
