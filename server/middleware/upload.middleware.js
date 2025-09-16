const multer = require('multer');
const logger = require('../config/logger');

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 1024 * 1024 * 1000 }, // 1 GB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'text/plain') {
            // Log a warning when a file is rejected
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

module.exports = upload;