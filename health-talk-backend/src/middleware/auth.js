const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
	try {
		const token = req.cookies?.token || (req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : undefined);
		if (!token) {
			return res.status(401).json({ error: 'Unauthorized' });
		}
		const payload = jwt.verify(token, process.env.JWT_SECRET);
		req.user = { id: payload.sub, email: payload.email, name: payload.name };
		next();
	} catch (err) {
		return res.status(401).json({ error: 'Invalid token' });
	}
}

module.exports = authMiddleware;


