import cron from 'node-cron';
import Monitor from '../models/Monitor.js';
import axios from 'axios';
import { notify } from '../utils/slackNotifier.js';

// run every 5 minutes
cron.schedule('*/5 * * * *', async () => {
  console.log('🕒 Running scheduled checks...');

  try {
    const monitors = await Monitor.find();
    for(const m of monitors){
      if(m.paused) continue;
      try {
        const start = Date.now();
        const resp = await axios.get(m.url, { timeout: 20000 });
        const rt = Date.now() - start;
        m.status = 'up';
        m.responseTime = rt;
        m.lastChecked = new Date();
        m.history.push({ status: 'UP', responseTime: rt, timestamp: new Date() });
        // limit history size
        if(m.history.length > 500) m.history.shift();
        await m.save();
      } catch (err) {
        m.status = 'down';
        m.responseTime = 0;
        m.lastChecked = new Date();
        m.history.push({ status: 'DOWN', responseTime: 0, timestamp: new Date() });
        if(m.history.length > 500) m.history.shift();
        await m.save();
        // send slack notification
        const message = `:rotating_light: *ALERT:* ${m.name} is DOWN\n> ${m.url}\nTime: ${new Date().toLocaleString()}`;
        await notify(message);
      }
    }
  } catch (err) {
    console.error('Error running monitor job:', err.message);
  }
}, {
  scheduled: true,
});

console.log('🗓 Monitor cron job scheduled (every 5 minutes).');
