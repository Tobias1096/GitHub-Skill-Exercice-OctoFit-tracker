import mongoose from 'mongoose';
import Activity from '../models/Activity';
import LeaderboardEntry from '../models/LeaderboardEntry';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

const users = [
  {
    username: 'maya_runner',
    email: 'maya.runner@example.com',
    displayName: 'Maya Chen',
    fitnessGoal: 'Run a half marathon under two hours',
    teamName: 'Cardio Crew',
    joinedAt: new Date('2026-01-08T10:00:00Z'),
  },
  {
    username: 'leo_lifts',
    email: 'leo.lifts@example.com',
    displayName: 'Leo Martin',
    fitnessGoal: 'Build full-body strength safely',
    teamName: 'Strength Squad',
    joinedAt: new Date('2026-01-12T11:30:00Z'),
  },
  {
    username: 'nina_yoga',
    email: 'nina.yoga@example.com',
    displayName: 'Nina Patel',
    fitnessGoal: 'Improve flexibility and recovery habits',
    teamName: 'Wellness Warriors',
    joinedAt: new Date('2026-01-17T09:15:00Z'),
  },
  {
    username: 'omar_cycles',
    email: 'omar.cycles@example.com',
    displayName: 'Omar Brooks',
    fitnessGoal: 'Increase weekly endurance volume',
    teamName: 'Cardio Crew',
    joinedAt: new Date('2026-01-21T14:45:00Z'),
  },
];

const teams = [
  {
    name: 'Cardio Crew',
    city: 'Seattle',
    motto: 'Every mile counts',
    memberUsernames: ['maya_runner', 'omar_cycles'],
    weeklyGoalMinutes: 720,
  },
  {
    name: 'Strength Squad',
    city: 'Austin',
    motto: 'Form first, progress always',
    memberUsernames: ['leo_lifts'],
    weeklyGoalMinutes: 420,
  },
  {
    name: 'Wellness Warriors',
    city: 'Denver',
    motto: 'Recover stronger',
    memberUsernames: ['nina_yoga'],
    weeklyGoalMinutes: 360,
  },
];

const activities = [
  {
    username: 'maya_runner',
    activityType: 'Run',
    durationMinutes: 52,
    distanceMiles: 6.1,
    caloriesBurned: 610,
    activityDate: new Date('2026-07-29T06:30:00Z'),
  },
  {
    username: 'leo_lifts',
    activityType: 'Strength Training',
    durationMinutes: 48,
    distanceMiles: 0,
    caloriesBurned: 390,
    activityDate: new Date('2026-07-29T17:45:00Z'),
  },
  {
    username: 'nina_yoga',
    activityType: 'Yoga',
    durationMinutes: 40,
    distanceMiles: 0,
    caloriesBurned: 180,
    activityDate: new Date('2026-07-30T07:15:00Z'),
  },
  {
    username: 'omar_cycles',
    activityType: 'Cycling',
    durationMinutes: 75,
    distanceMiles: 18.4,
    caloriesBurned: 820,
    activityDate: new Date('2026-07-30T18:00:00Z'),
  },
  {
    username: 'maya_runner',
    activityType: 'Tempo Run',
    durationMinutes: 36,
    distanceMiles: 4.4,
    caloriesBurned: 455,
    activityDate: new Date('2026-08-01T06:45:00Z'),
  },
];

const leaderboard = [
  {
    username: 'maya_runner',
    teamName: 'Cardio Crew',
    rank: 1,
    points: 1480,
    totalActiveMinutes: 312,
  },
  {
    username: 'omar_cycles',
    teamName: 'Cardio Crew',
    rank: 2,
    points: 1325,
    totalActiveMinutes: 285,
  },
  {
    username: 'leo_lifts',
    teamName: 'Strength Squad',
    rank: 3,
    points: 1090,
    totalActiveMinutes: 244,
  },
  {
    username: 'nina_yoga',
    teamName: 'Wellness Warriors',
    rank: 4,
    points: 930,
    totalActiveMinutes: 218,
  },
];

const workouts = [
  {
    title: '5K Pace Builder',
    focusArea: 'Running',
    difficulty: 'Intermediate',
    durationMinutes: 45,
    recommendedFor: ['maya_runner', 'omar_cycles'],
    exercises: ['10-minute warmup jog', '4 x 800m tempo intervals', 'Cooldown walk'],
  },
  {
    title: 'Foundational Strength Circuit',
    focusArea: 'Strength',
    difficulty: 'Beginner',
    durationMinutes: 35,
    recommendedFor: ['leo_lifts'],
    exercises: ['Goblet squats', 'Dumbbell rows', 'Push-ups', 'Plank holds'],
  },
  {
    title: 'Recovery Flow',
    focusArea: 'Mobility',
    difficulty: 'All Levels',
    durationMinutes: 28,
    recommendedFor: ['nina_yoga', 'maya_runner'],
    exercises: ['Cat-cow sequence', 'Low lunge stretch', 'Pigeon pose', 'Box breathing'],
  },
];

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Seed the octofit_db database with test data');
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    await User.insertMany(users);
    await Team.insertMany(teams);
    await Activity.insertMany(activities);
    await LeaderboardEntry.insertMany(leaderboard);
    await Workout.insertMany(workouts);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
