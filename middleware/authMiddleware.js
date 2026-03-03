import jwt from 'jsonwebtoken';

export const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies['token']

        if (!token) {
            return res.status(401).json({ message: 'Token does not exist' })
        }

        const decoded = jwt.verify(token, process.env.JWTSECRETKEY);

        if (!decoded) {
            res.status(500).json({ message: 'Invalid Token!!' })
        }
        req.user = decoded;
        next();

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Internal server error' })
    }
}