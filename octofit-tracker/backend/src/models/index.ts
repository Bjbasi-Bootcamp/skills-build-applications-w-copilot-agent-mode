import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    role: { type: String, default: 'member' },
  },
  { timestamps: true },
);

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    members: [{ type: String, trim: true }],
    goal: { type: String, default: 'Stay active' },
  },
  { timestamps: true },
);

const activitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    durationMinutes: { type: Number, default: 0 },
    calories: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const leaderboardEntrySchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    score: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const workoutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    durationMinutes: { type: Number, default: 30 },
    difficulty: { type: String, default: 'beginner' },
  },
  { timestamps: true },
);

export const User = mongoose.model('User', userSchema);
export const Team = mongoose.model('Team', teamSchema);
export const Activity = mongoose.model('Activity', activitySchema);
export const LeaderboardEntry = mongoose.model('LeaderboardEntry', leaderboardEntrySchema);
export const Workout = mongoose.model('Workout', workoutSchema);
