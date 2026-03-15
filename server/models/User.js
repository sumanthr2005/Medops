import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, default: 'Guest' },
  email: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
