import { Schema, model } from 'mongoose';

const workoutSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    focusArea: { type: String, required: true, trim: true },
    difficulty: { type: String, required: true, trim: true },
    durationMinutes: { type: Number, required: true, min: 0 },
    recommendedFor: [{ type: String, required: true, trim: true }],
    exercises: [{ type: String, required: true, trim: true }],
  },
  { collection: 'workouts', timestamps: true },
);

const Workout = model('Workout', workoutSchema);

export default Workout;
