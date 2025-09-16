const multer = require('multer');
const logger = require('../config/logger');

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 1024 * 1024 * 1000 }, // 1GB
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'text/plain') {
            logger.warn('File rejected: Incorrect MIME type', {
                mimetype: file.mimetype,
                originalname: file.originalname,
                ip: req.ip
            });
            return cb(new Error('Only .txt files are allowed!'), false);
        }
        cb(null, true);
    }
}).single('file');

const uploadMiddleware = (req, res, next) => {
    upload(req, res, (err) => {
        if (err) {
            logger.error(err.message, { ip: req.ip, stack: err.stack });
            return res.status(400).json({ message: err.message });
        }
        next();
    });
};

module.exports = uploadMiddleware;
