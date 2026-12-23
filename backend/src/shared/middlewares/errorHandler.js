import { logger } from "../logger/logger.js";

export function notFoundHandler(req, res, next) {
    res.status(404).json({ 
        error: 'Not Found',
        path: req.originalUrl,
        requestId: req.requestId,
    });
}

export function errorHandler(err, req, res, next) {
    let status = err.statusCode || 500;
    let message = status >= 500 ? 'Internal Server Error' : err.message;

    if(err.name === 'CastError' || err.name === 'ValidationError'){
        status = 400;
        message = err.message;
    }else if(err.name === 'MulterError'){
        status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        message = err.message;
    }
    
    logger.error('request_error', {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode: status,
        error: err.message
    })
}