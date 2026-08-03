import { Schema, model } from 'mongoose';

const teamSchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    city: { type: String, required: true, trim: true },
    motto: { type: String, required: true, trim: true },
    memberUsernames: [{ type: String, required: true, trim: true }],
    weeklyGoalMinutes: { type: Number, required: true, min: 0 },
  },
  { collection: 'teams', timestamps: true },
);

const Team = model('Team', teamSchema);

export default Team;
