import { Schema, model } from 'mongoose';

const leaderboardEntrySchema = new Schema(
  {
    username: { type: String, required: true, trim: true },
    teamName: { type: String, required: true, trim: true },
    rank: { type: Number, required: true, min: 1 },
    points: { type: Number, required: true, min: 0 },
    totalActiveMinutes: { type: Number, required: true, min: 0 },
  },
  { collection: 'leaderboard', timestamps: true },
);

const LeaderboardEntry = model('LeaderboardEntry', leaderboardEntrySchema);

export default LeaderboardEntry;
