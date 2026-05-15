# VoiceConnect

A Node.js based communication tool for integrating Twilio Voice and SMS into applications.

## About

VoiceConnect is a developer utility that simplifies Twilio Voice and SMS integration. Built for freelance projects and client applications where communication automation is needed.

**Developer:** Jishan Ali  
**LinkedIn:** https://www.linkedin.com/in/jishan-ali-8618a124a

## Features

- Outbound voice calls using Twilio Voice API
- SMS sending and delivery tracking
- Incoming webhook handling for calls and messages
- OTP / phone number verification flow
- TwiML response builder

## Tech Stack

- Node.js
- Express.js
- Twilio Node.js SDK
- Webhooks (ngrok for local dev)

## Project Structure

```
voiceconnect/
├── index.js          # Main entry point
├── sms.js            # SMS module
├── call.js           # Voice call module
├── webhook.js        # Webhook handler
├── verify.js         # OTP verification
├── .env.example      # Environment variables template
└── README.md
```

## Setup

```bash
# Install dependencies
npm install

# Copy env file and add your Twilio credentials
cp .env.example .env

# Run the server
node index.js
```

## Environment Variables

```
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_number
PORT=3000
```

## Use Cases

- Client notification systems
- OTP verification for web apps
- Automated voice alerts
- SMS-based customer engagement

## Status

Under active development. Core Voice and SMS modules are functional.
