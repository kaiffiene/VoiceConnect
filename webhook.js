const express = require('express');
const router = express.Router();
const twilio = require('twilio');

// Handle incoming SMS
router.post('/sms', (req, res) => {
  const incomingMsg = req.body.Body;
  const from = req.body.From;

  console.log(`Incoming SMS from ${from}: ${incomingMsg}`);

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message('Thanks for your message! We will get back to you shortly.');

  res.type('text/xml');
  res.send(twiml.toString());
});

// Handle incoming voice call
router.post('/voice', (req, res) => {
  const from = req.body.From;
  console.log(`Incoming call from ${from}`);

  const twiml = new twilio.twiml.VoiceResponse();
  twiml.say({ voice: 'alice' }, 'Hello! Thank you for calling. Please leave a message after the beep.');
  twiml.record({ maxLength: 30 });

  res.type('text/xml');
  res.send(twiml.toString());
});

module.exports = router;
