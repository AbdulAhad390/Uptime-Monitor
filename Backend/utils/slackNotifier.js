import { IncomingWebhook } from '@slack/webhook';

const url = process.env.SLACK_WEBHOOK_URL;
const webhook = url ? new IncomingWebhook(url) : null;

export async function notify(message, extras = {}){
  try {
    if(!webhook) {
      console.log('Slack webhook URL not configured. Message would be:', message);
      return;
    }
    await webhook.send({
      text: message,
      ...extras
    });
    console.log('Slack notification sent.');
  } catch (err) {
    console.error('Slack notify error:', err.message);
  }
}
