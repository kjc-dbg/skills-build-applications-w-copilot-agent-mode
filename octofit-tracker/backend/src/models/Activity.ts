import { Schema, model } from 'mongoose';

const activitySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    workout: { type: Schema.Types.ObjectId, ref: 'Workout', required: true },
    durationMinutes: { type: Number, required: true, min: 5 },
    distanceKm: { type: Number, min: 0 },
    caloriesBurned: { type: Number, required: true, min: 10 },
    completedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

export const Activity = model('Activity', activitySchema);
