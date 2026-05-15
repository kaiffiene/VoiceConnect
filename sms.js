require('dotenv').config();
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Send a simple SMS
async function sendSMS(to, message) {
  try {
    const msg = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: to
    });
    console.log('SMS sent:', msg.sid);
    return msg.sid;
  } catch (err) {
    console.error('SMS error:', err.message);
    throw err;
  }
}

// Send OTP
async function sendOTP(to, otp) {
  const message = `Your verification code is: ${otp}. Valid for 5 minutes.`;
  return sendSMS(to, message);
}

module.exports = { sendSMS, sendOTP };
