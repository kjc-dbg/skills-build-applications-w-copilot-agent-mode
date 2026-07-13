import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { Team } from '../models/Team.js';
import { Activity } from '../models/Activity.js';
import { Leaderboard } from '../models/Leaderboard.js';
import { Workout } from '../models/Workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        console.log('Seed the octofit_db database with test data');
        await Promise.all([
            Activity.deleteMany({}),
            Leaderboard.deleteMany({}),
            User.deleteMany({}),
            Team.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const teams = await Team.insertMany([
            { name: 'Stride Squad', city: 'Seattle', motto: 'Consistency beats intensity', totalPoints: 0 },
            { name: 'Core Collective', city: 'Austin', motto: 'Strong core, strong life', totalPoints: 0 },
            { name: 'Pulse Pack', city: 'Chicago', motto: 'Train smart, finish stronger', totalPoints: 0 },
        ]);
        const workouts = await Workout.insertMany([
            {
                title: 'Morning Endurance Run',
                category: 'cardio',
                difficulty: 'intermediate',
                durationMinutes: 45,
                caloriesBurnEstimate: 430,
                equipment: ['running shoes', 'fitness watch'],
            },
            {
                title: 'Functional Strength Circuit',
                category: 'strength',
                difficulty: 'advanced',
                durationMinutes: 40,
                caloriesBurnEstimate: 390,
                equipment: ['dumbbells', 'kettlebell', 'mat'],
            },
            {
                title: 'Mobility Flow Recovery',
                category: 'mobility',
                difficulty: 'beginner',
                durationMinutes: 25,
                caloriesBurnEstimate: 140,
                equipment: ['mat', 'foam roller'],
            },
            {
                title: 'HIIT Sprint Intervals',
                category: 'cardio',
                difficulty: 'advanced',
                durationMinutes: 30,
                caloriesBurnEstimate: 360,
                equipment: ['running shoes'],
            },
        ]);
        const users = await User.insertMany([
            {
                name: 'Maya Patel',
                email: 'maya.patel@octofit.app',
                age: 29,
                fitnessLevel: 'advanced',
                goals: ['Improve 10K time', 'Maintain weekly consistency'],
                team: teams[0]._id,
            },
            {
                name: 'Jordan Rivera',
                email: 'jordan.rivera@octofit.app',
                age: 34,
                fitnessLevel: 'intermediate',
                goals: ['Build core strength', 'Reduce resting heart rate'],
                team: teams[1]._id,
            },
            {
                name: 'Avery Chen',
                email: 'avery.chen@octofit.app',
                age: 26,
                fitnessLevel: 'intermediate',
                goals: ['Increase mobility', 'Complete 4 workouts/week'],
                team: teams[2]._id,
            },
            {
                name: 'Samir Khan',
                email: 'samir.khan@octofit.app',
                age: 31,
                fitnessLevel: 'beginner',
                goals: ['Establish routine', 'Train pain free'],
                team: teams[0]._id,
            },
            {
                name: 'Elena Garcia',
                email: 'elena.garcia@octofit.app',
                age: 37,
                fitnessLevel: 'advanced',
                goals: ['Boost power output', 'Lead team challenges'],
                team: teams[1]._id,
            },
        ]);
        const teamMembers = {
            [String(teams[0]._id)]: users.filter((u) => String(u.team) === String(teams[0]._id)).map((u) => u._id),
            [String(teams[1]._id)]: users.filter((u) => String(u.team) === String(teams[1]._id)).map((u) => u._id),
            [String(teams[2]._id)]: users.filter((u) => String(u.team) === String(teams[2]._id)).map((u) => u._id),
        };
        await Promise.all([
            Team.findByIdAndUpdate(teams[0]._id, { members: teamMembers[String(teams[0]._id)] }),
            Team.findByIdAndUpdate(teams[1]._id, { members: teamMembers[String(teams[1]._id)] }),
            Team.findByIdAndUpdate(teams[2]._id, { members: teamMembers[String(teams[2]._id)] }),
        ]);
        await Activity.insertMany([
            {
                user: users[0]._id,
                team: teams[0]._id,
                workout: workouts[0]._id,
                durationMinutes: 46,
                distanceKm: 8.9,
                caloriesBurned: 445,
                completedAt: new Date('2026-07-10T06:25:00Z'),
            },
            {
                user: users[1]._id,
                team: teams[1]._id,
                workout: workouts[1]._id,
                durationMinutes: 42,
                distanceKm: 0,
                caloriesBurned: 402,
                completedAt: new Date('2026-07-10T18:40:00Z'),
            },
            {
                user: users[2]._id,
                team: teams[2]._id,
                workout: workouts[2]._id,
                durationMinutes: 28,
                distanceKm: 0,
                caloriesBurned: 152,
                completedAt: new Date('2026-07-11T07:15:00Z'),
            },
            {
                user: users[3]._id,
                team: teams[0]._id,
                workout: workouts[3]._id,
                durationMinutes: 31,
                distanceKm: 4.7,
                caloriesBurned: 372,
                completedAt: new Date('2026-07-12T12:00:00Z'),
            },
            {
                user: users[4]._id,
                team: teams[1]._id,
                workout: workouts[1]._id,
                durationMinutes: 44,
                distanceKm: 0,
                caloriesBurned: 410,
                completedAt: new Date('2026-07-12T17:55:00Z'),
            },
        ]);
        const leaderboardEntries = await Leaderboard.insertMany([
            { period: '2026-W28', rank: 1, points: 980, user: users[4]._id, team: teams[1]._id },
            { period: '2026-W28', rank: 2, points: 955, user: users[0]._id, team: teams[0]._id },
            { period: '2026-W28', rank: 3, points: 840, user: users[1]._id, team: teams[1]._id },
            { period: '2026-W28', rank: 4, points: 790, user: users[3]._id, team: teams[0]._id },
            { period: '2026-W28', rank: 5, points: 745, user: users[2]._id, team: teams[2]._id },
        ]);
        const teamPointTotals = leaderboardEntries.reduce((acc, entry) => {
            const teamId = String(entry.team);
            acc[teamId] = (acc[teamId] || 0) + entry.points;
            return acc;
        }, {});
        await Promise.all(teams.map((team) => Team.findByIdAndUpdate(team._id, { totalPoints: teamPointTotals[String(team._id)] || 0 })));
        console.log(`Seed complete: ${users.length} users, ${teams.length} teams, ${workouts.length} workouts, 5 activities, ${leaderboardEntries.length} leaderboard entries`);
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
