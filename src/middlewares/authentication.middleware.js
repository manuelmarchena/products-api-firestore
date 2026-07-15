import jwt from 'jsonwebtoken';

const DEFAULT_JWT_SECRET = 'dev_secret_change_me';

export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Authorization token is required',
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decodedToken = jwt.verify(
            token,
            process.env.JWT_SECRET || DEFAULT_JWT_SECRET
        );

        req.user = decodedToken;

        return next();
    } catch {
        return res.status(403).json({
            message: 'Invalid or expired token',
        });
    }
};