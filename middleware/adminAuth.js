import jwt from 'jsonwebtoken';

const adminAuth = async (req, res, next) => {
    console.log("Raw Auth", req.headers.authorization);

    try {
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const token = auth.split(' ')[1];

        const decoded = jwt.verify(token, process.env.SECRET_API_KEY);
        if (decoded.role !== 'admin') {

            return res.status(403).json({ success: false, message: 'only admin can access ' });
        }
        req.admin = decoded;
        next();
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message })
    }
}
export default adminAuth;