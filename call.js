require('dotenv').config();
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Make an outbound call
async function makeCall(to, twimlUrl) {
  try {
    const call = await client.calls.create({
      url: twimlUrl,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });
    console.log('Call initiated:', call.sid);
    return call.sid;
  } catch (err) {
    console.error('Call error:', err.message);
    throw err;
  }
}

// Generate simple TwiML response
function buildTwiML(message) {
  const VoiceResponse = twilio.twiml.VoiceResponse;
  const response = new VoiceResponse();
  response.say({ voice: 'alice' }, message);
  return response.toString();
}

module.exports = { makeCall, buildTwiML };
