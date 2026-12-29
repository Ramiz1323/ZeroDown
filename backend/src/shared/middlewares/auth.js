import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export function requireAuth(req, res, next) {
    const cookieToken = req.cookies?.zerodown_token;
    const header = req.headers.authorization || '';
    const bearerToken = /^Bearer\s+(.+)$/i.exec(header)?.[1];
    const token = cookieToken || bearerToken;

    if (!token) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    
    try{
        const payload = jwt.verify(token, env.jwtSecret);
        req.user = payload;
        return next();
    }catch{
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}