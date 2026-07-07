import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
const app = express();
const port = process.env.PORT || 8000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
});
async function startServer() {
    await mongoose.connect(mongoUri);
    app.listen(port, () => {
        console.log(`Backend listening on port ${port}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
