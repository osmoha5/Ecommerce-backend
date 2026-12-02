import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    const token = auth.slice(7).trim();
    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    const secret = process.env.SECRET_API_KEY;
    if (!secret) {
        console.error('SECRET_API_KEY is not configured');
        return res.status(500).json({ success: false, message: 'Authentication is not configured' });
    }

    try {
        req.user = jwt.verify(token, secret);
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ success: false, message: 'Invalid or expired token' });
        }
        console.error(error);
        return res.status(500).json({ success: false, message: 'Authentication failed' });
    }
}
export default userAuth;