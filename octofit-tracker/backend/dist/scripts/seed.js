import mongoose from 'mongoose';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models/index.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User.deleteMany({}),
            Team.deleteMany({}),
            Activity.deleteMany({}),
            LeaderboardEntry.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.insertMany([
            {
                username: 'maya',
                email: 'maya@example.com',
                role: 'admin',
            },
            {
                username: 'liam',
                email: 'liam@example.com',
                role: 'member',
            },
            {
                username: 'sofia',
                email: 'sofia@example.com',
                role: 'member',
            },
        ]);
        await Team.insertMany([
            {
                name: 'River Runners',
                members: users.slice(0, 2).map((user) => user.username),
                goal: 'Complete 10 group runs',
            },
            {
                name: 'Peak Pioneers',
                members: [users[2].username],
                goal: 'Hit 5 strength sessions',
            },
        ]);
        await Activity.insertMany([
            {
                title: 'Morning run',
                type: 'cardio',
                durationMinutes: 35,
                calories: 320,
            },
            {
                title: 'Strength circuit',
                type: 'strength',
                durationMinutes: 45,
                calories: 280,
            },
        ]);
        await LeaderboardEntry.insertMany([
            { username: 'maya', score: 980 },
            { username: 'liam', score: 945 },
            { username: 'sofia', score: 890 },
        ]);
        await Workout.insertMany([
            {
                name: 'Tempo Run',
                durationMinutes: 30,
                difficulty: 'intermediate',
            },
            {
                name: 'Upper Body Blast',
                durationMinutes: 25,
                difficulty: 'beginner',
            },
        ]);
        console.log('Seed data inserted successfully');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
