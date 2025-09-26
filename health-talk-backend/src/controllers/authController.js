const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

function createJwt(user) {
	const payload = { sub: user._id.toString(), email: user.email, name: user.name };
	return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function setAuthCookie(res, token) {
	const isProd = process.env.NODE_ENV === 'production';
	res.cookie('token', token, {
		httpOnly: true,
		secure: isProd,
		sameSite: isProd ? 'strict' : 'lax',
		maxAge: 7 * 24 * 60 * 60 * 1000,
		path: '/',
	});
}

exports.signup = async (req, res) => {
	try {
		const { name, email, password } = req.body;
		if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
		const existing = await User.findOne({ email });
		if (existing) return res.status(409).json({ error: 'User already exists' });
		const passwordHash = await bcrypt.hash(password, 10);
		const user = await User.create({ name, email, passwordHash, provider: 'local' });
		const token = createJwt(user);
		setAuthCookie(res, token);
		return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
	} catch (err) {
		return res.status(500).json({ error: 'Signup failed' });
	}
};

exports.login = async (req, res) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
		const user = await User.findOne({ email });
		if (!user || !user.passwordHash) return res.status(401).json({ error: 'Invalid credentials' });
		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
		const token = createJwt(user);
		setAuthCookie(res, token);
		return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
	} catch (err) {
		return res.status(500).json({ error: 'Login failed' });
	}
};

exports.google = async (req, res) => {
	try {
		const { credential } = req.body; // ID token from Google One Tap / react-oauth
		if (!credential) return res.status(400).json({ error: 'Missing Google credential' });
		const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID });
		const payload = ticket.getPayload();
		const email = payload.email;
		const name = payload.name;
		const googleId = payload.sub;
		let user = await User.findOne({ email });
		if (!user) {
			user = await User.create({ email, name, provider: 'google', googleId });
		}
		const token = createJwt(user);
		setAuthCookie(res, token);
		return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
	} catch (err) {
		return res.status(401).json({ error: 'Google verification failed' });
	}
};

exports.me = async (req, res) => {
	try {
		const user = await User.findById(req.user.id).select('_id email name provider');
		if (!user) return res.status(404).json({ error: 'Not found' });
		return res.json({ user: { id: user._id, email: user.email, name: user.name, provider: user.provider } });
	} catch (err) {
		return res.status(500).json({ error: 'Failed to fetch profile' });
	}
};

exports.logout = async (_req, res) => {
	const isProd = process.env.NODE_ENV === 'production';
	res.clearCookie('token', {
		httpOnly: true,
		secure: isProd,
		sameSite: isProd ? 'strict' : 'lax',
		path: '/',
	});
	return res.json({ ok: true });
};


