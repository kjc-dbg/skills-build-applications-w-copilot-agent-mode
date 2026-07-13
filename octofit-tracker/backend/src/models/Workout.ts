import { Schema, model } from 'mongoose';

const workoutSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    durationMinutes: { type: Number, required: true, min: 5 },
    caloriesBurnEstimate: { type: Number, required: true, min: 10 },
    equipment: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export const Workout = model('Workout', workoutSchema);
