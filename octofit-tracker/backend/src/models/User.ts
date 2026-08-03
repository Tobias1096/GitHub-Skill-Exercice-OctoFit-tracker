import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    displayName: { type: String, required: true, trim: true },
    fitnessGoal: { type: String, required: true, trim: true },
    teamName: { type: String, required: true, trim: true },
    joinedAt: { type: Date, required: true },
  },
  { collection: 'users', timestamps: true },
);

const User = model('User', userSchema);

export default User;
