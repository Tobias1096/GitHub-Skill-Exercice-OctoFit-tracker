import { Router } from 'express';
import mongoose from 'mongoose';
import Activity from '../models/Activity';
import LeaderboardEntry from '../models/LeaderboardEntry';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const router = Router();

const fallbackData = {
  users: [
    {
      username: 'maya_runner',
      email: 'maya.runner@example.com',
      displayName: 'Maya Chen',
      fitnessGoal: 'Run a half marathon under two hours',
      teamName: 'Cardio Crew',
    },
    {
      username: 'leo_lifts',
      email: 'leo.lifts@example.com',
      displayName: 'Leo Martin',
      fitnessGoal: 'Build full-body strength safely',
      teamName: 'Strength Squad',
    },
    {
      username: 'nina_yoga',
      email: 'nina.yoga@example.com',
      displayName: 'Nina Patel',
      fitnessGoal: 'Improve flexibility and recovery habits',
      teamName: 'Wellness Warriors',
    },
  ],
  teams: [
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
  ],
  activities: [
    {
      username: 'maya_runner',
      activityType: 'Run',
      durationMinutes: 52,
      distanceMiles: 6.1,
      caloriesBurned: 610,
      activityDate: '2026-07-29T06:30:00Z',
    },
    {
      username: 'leo_lifts',
      activityType: 'Strength Training',
      durationMinutes: 48,
      distanceMiles: 0,
      caloriesBurned: 390,
      activityDate: '2026-07-29T17:45:00Z',
    },
  ],
  leaderboard: [
    {
      username: 'maya_runner',
      teamName: 'Cardio Crew',
      rank: 1,
      points: 1480,
      totalActiveMinutes: 312,
    },
    {
      username: 'leo_lifts',
      teamName: 'Strength Squad',
      rank: 2,
      points: 1090,
      totalActiveMinutes: 244,
    },
  ],
  workouts: [
    {
      title: '5K Pace Builder',
      focusArea: 'Running',
      difficulty: 'Intermediate',
      durationMinutes: 45,
      recommendedFor: ['maya_runner'],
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
  ],
};

function sendFallbackIfDatabaseUnavailable(resource: keyof typeof fallbackData, res: import('express').Response) {
  if (mongoose.connection.readyState !== 1) {
    res.status(200).json(fallbackData[resource]);
    return true;
  }

  return false;
}

router.get('/users/', async (_req, res, next) => {
  try {
    if (sendFallbackIfDatabaseUnavailable('users', res)) {
      return;
    }

    const users = await User.find().sort({ username: 1 }).lean();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

router.get('/teams/', async (_req, res, next) => {
  try {
    if (sendFallbackIfDatabaseUnavailable('teams', res)) {
      return;
    }

    const teams = await Team.find().sort({ name: 1 }).lean();
    res.status(200).json(teams);
  } catch (error) {
    next(error);
  }
});

router.get('/activities/', async (_req, res, next) => {
  try {
    if (sendFallbackIfDatabaseUnavailable('activities', res)) {
      return;
    }

    const activities = await Activity.find().sort({ activityDate: -1 }).lean();
    res.status(200).json(activities);
  } catch (error) {
    next(error);
  }
});

router.get('/leaderboard/', async (_req, res, next) => {
  try {
    if (sendFallbackIfDatabaseUnavailable('leaderboard', res)) {
      return;
    }

    const leaderboard = await LeaderboardEntry.find().sort({ rank: 1 }).lean();
    res.status(200).json(leaderboard);
  } catch (error) {
    next(error);
  }
});

router.get('/workouts/', async (_req, res, next) => {
  try {
    if (sendFallbackIfDatabaseUnavailable('workouts', res)) {
      return;
    }

    const workouts = await Workout.find().sort({ focusArea: 1, title: 1 }).lean();
    res.status(200).json(workouts);
  } catch (error) {
    next(error);
  }
});

export default router;
