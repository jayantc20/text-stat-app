require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const client = require('prom-client');
const logger = require('./config/logger');
const errorHandler = require('./middleware/error.middleware');
const apiRoutes = require('./routes/api.routes');

// Ensure uploads dir exists
const dir = './uploads';
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

// --- METRICS ---
client.collectDefaultMetrics();
const requestDuration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'],
});

const app = express();
const PORT = process.env.PORT || 3001;

// --- MIDDLEWARE STACK ---

const corsOptions = {
    origin: process.env.CLIENT_ORIGIN
};
app.use(cors(corsOptions));
app.use(helmet());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
app.use((req, res, next) => {
    const end = requestDuration.startTimer();
    res.on('finish', () => end({ method: req.method, route: req.path, status_code: res.statusCode }));
    next();
});

// --- ROUTES ---
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});
app.use('/api', apiRoutes);

// --- ERROR HANDLER ---

app.use(errorHandler);
// app.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`));

// Always declare server
let server = null;

// Start only outside test
if (process.env.NODE_ENV !== 'test') {
    server = app.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`));
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    logger.error(`UNHANDLED REJECTION! 💥 Shutting down...`, { error: err.message, stack: err.stack });
    server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', err => {
    logger.error(`UNCAUGHT EXCEPTION! 💥 Shutting down...`, { error: err.message, stack: err.stack });
    process.exit(1);
});

module.exports = { app, server };