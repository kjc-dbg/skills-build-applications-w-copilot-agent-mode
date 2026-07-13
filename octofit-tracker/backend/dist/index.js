import express from 'express';
import db from './config/database.js';
import { API_PORT, getApiBaseUrl } from './config/runtime.js';
import { User } from './models/User.js';
import { Team } from './models/Team.js';
import { Activity } from './models/Activity.js';
import { Leaderboard } from './models/Leaderboard.js';
import { Workout } from './models/Workout.js';
const app = express();
const port = API_PORT;
const apiBaseUrl = getApiBaseUrl();
app.use(express.json());
app.get('/api', (_req, res) => {
    res.status(200).json({
        message: 'OctoFit API root',
        baseUrl: apiBaseUrl,
    });
});
app.get('/api/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        database: db.readyState === 1 ? 'connected' : 'disconnected',
        baseUrl: apiBaseUrl,
    });
});
app.get('/api/users/', (_req, res) => {
    User.find().populate('team', 'name city').sort({ name: 1 })
        .then((users) => {
        res.status(200).json({
            resource: 'users',
            count: users.length,
            items: users,
        });
    })
        .catch((error) => {
        res.status(500).json({ resource: 'users', error: 'Failed to fetch users', details: String(error) });
    });
});
app.get('/api/teams/', (_req, res) => {
    Team.find().populate('members', 'name fitnessLevel').sort({ totalPoints: -1, name: 1 })
        .then((teams) => {
        res.status(200).json({
            resource: 'teams',
            count: teams.length,
            items: teams,
        });
    })
        .catch((error) => {
        res.status(500).json({ resource: 'teams', error: 'Failed to fetch teams', details: String(error) });
    });
});
app.get('/api/activities/', (_req, res) => {
    Activity.find()
        .populate('user', 'name')
        .populate('team', 'name')
        .populate('workout', 'title difficulty')
        .sort({ completedAt: -1 })
        .then((activities) => {
        res.status(200).json({
            resource: 'activities',
            count: activities.length,
            items: activities,
        });
    })
        .catch((error) => {
        res.status(500).json({ resource: 'activities', error: 'Failed to fetch activities', details: String(error) });
    });
});
app.get('/api/leaderboard/', (_req, res) => {
    Leaderboard.find().populate('user', 'name').populate('team', 'name').sort({ rank: 1 })
        .then((entries) => {
        res.status(200).json({
            resource: 'leaderboard',
            count: entries.length,
            items: entries,
        });
    })
        .catch((error) => {
        res.status(500).json({ resource: 'leaderboard', error: 'Failed to fetch leaderboard', details: String(error) });
    });
});
app.get('/api/workouts/', (_req, res) => {
    Workout.find().sort({ category: 1, title: 1 })
        .then((workouts) => {
        res.status(200).json({
            resource: 'workouts',
            count: workouts.length,
            items: workouts,
        });
    })
        .catch((error) => {
        res.status(500).json({ resource: 'workouts', error: 'Failed to fetch workouts', details: String(error) });
    });
});
app.listen(port, () => {
    console.log(`OctoFit backend listening on port ${port}`);
    console.log(`API base URL: ${apiBaseUrl}`);
});
