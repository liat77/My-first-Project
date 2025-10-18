import jwt from 'jsonwebtoken';


export function requireAuth(req, res, next) {
const header = req.headers.authorization || '';
const token = header.startsWith('Bearer ') ? header.slice(7) : null;
if (!token) return res.status(401).json({ message: 'identification missing' });
try {
const payload = jwt.verify(token, process.env.JWT_SECRET);
req.user = payload; // {_id, email, role}
next();
} catch (e) {
return res.status(401).json({ message: 'invalid token' });
}
}


export function requireAdmin(req, res, next) {
if (req.user?.role !== 'admin') return res.status(403).json({ message: 'permission denied' });
next();
}