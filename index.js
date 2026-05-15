const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const smsRoutes = require('./webhook');

app.use('/webhook', smsRoutes);

app.get('/', (req, res) => {
  res.json({ 
    project: 'VoiceConnect',
    status: 'running',
    modules: ['sms', 'voice', 'verify', 'webhook']
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`VoiceConnect running on port ${PORT}`);
});
