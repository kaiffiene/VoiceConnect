require('dotenv').config();
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const VERIFY_SERVICE_SID = process.env.TWILIO_VERIFY_SID;

// Send OTP via Twilio Verify
async function sendVerification(phoneNumber) {
  try {
    const verification = await client.verify.v2
      .services(VERIFY_SERVICE_SID)
      .verifications.create({ to: phoneNumber, channel: 'sms' });
    return verification.status;
  } catch (err) {
    console.error('Verify error:', err.message);
    throw err;
  }
}

// Check OTP entered by user
async function checkVerification(phoneNumber, code) {
  try {
    const result = await client.verify.v2
      .services(VERIFY_SERVICE_SID)
      .verificationChecks.create({ to: phoneNumber, code: code });
    return result.status === 'approved';
  } catch (err) {
    console.error('Check error:', err.message);
    throw err;
  }
}

module.exports = { sendVerification, checkVerification };
