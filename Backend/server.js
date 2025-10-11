import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import monitorRoutes from './routes/monitorRoutes.js';
import './cron/monitorJob.js'; // start cron job

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/monitors', monitorRoutes);

app.get('/api/test-slack', async (req, res) => {
  const { notify } = await import('./utils/slackNotifier.js');
  await notify('*Test alert* — this is a test message from uptime-monitor-backend');
  res.json({ ok: true, message: 'Slack test sent (if SLACK_WEBHOOK_URL is set)' });
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {})
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
