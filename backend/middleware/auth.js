import jwt from 'jsonwebtoken';

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            error: { code: 'NO_TOKEN', message: 'Authentication required' }
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                error: { code: 'INVALID_TOKEN', message: 'Token is invalid or expired' }
            });
        }
        req.user = user;
        next();
    });
}

export { authenticateToken };
