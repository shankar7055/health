const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	name: { type: String },
	email: { type: String, required: true, unique: true, index: true },
	passwordHash: { type: String },
	provider: { type: String, enum: ['local', 'google'], default: 'local' },
	googleId: { type: String },
	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now }
});

userSchema.pre('save', function(next) {
	this.updatedAt = Date.now();
	next();
});

const User = mongoose.model('User', userSchema);

module.exports = User;


