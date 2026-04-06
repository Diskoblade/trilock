# TriLock - Secure Messaging Platform

A next-generation secure communication platform combining **encryption**, **obfuscation**, and **steganography** for triple-layer message protection.

## Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **Real-time:** Socket.IO
- **Auth:** JWT (httpOnly cookies)

## Security Layers

| Layer | Method | Purpose |
|-------|--------|---------|
| 1. Encryption | AES-256-GCM with PBKDF2 | Cryptographic protection |
| 2. Obfuscation | Base64 + character shifting + reversal | Pattern analysis resistance |
| 3. Steganography | LSB embedding in PNG images | Data hiding in plain sight |

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### Configuration

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

### Running

```bash
# Terminal 1 - Start server
cd server && npm run dev

# Terminal 2 - Start client
cd client && npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:5000

## Project Structure

```
trilock/
├── client/           # React frontend
│   └── src/
│       ├── components/
│       │   ├── landing/    # Landing page sections
│       │   ├── auth/       # Auth components
│       │   ├── chat/       # Chat UI components
│       │   └── common/     # Shared components
│       ├── pages/          # Route pages
│       ├── context/        # React contexts
│       └── utils/          # API helpers
├── server/           # Express backend
│   ├── config/       # DB configuration
│   ├── controllers/  # Route handlers
│   ├── middleware/    # Auth & upload middleware
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   └── socket/       # Socket.IO setup
├── services/         # Security services
│   ├── encryption.js     # AES-256-GCM
│   ├── obfuscation.js    # Multi-transform obfuscation
│   └── steganography.js  # LSB PNG embedding
└── uploads/          # Temporary file storage
```

## API Endpoints

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | /api/auth/signup | No | Register |
| POST | /api/auth/login | No | Login |
| POST | /api/auth/logout | Yes | Logout |
| GET | /api/auth/me | Yes | Current user |
| GET | /api/users | Yes | List users |
| GET | /api/messages/conversations | Yes | Get conversations |
| POST | /api/messages/conversations | Yes | Create conversation |
| GET | /api/messages/:id | Yes | Get messages |
| POST | /api/messages | Yes | Send message |
| POST | /api/secure/encrypt | Yes | Encrypt message |
| POST | /api/secure/decrypt | Yes | Decrypt message |
| POST | /api/secure/obfuscate | Yes | Encrypt + obfuscate |
| POST | /api/secure/deobfuscate | Yes | Reverse obfuscation |
| POST | /api/secure/embed | Yes | Hide in image |
| POST | /api/secure/extract | Yes | Extract from image |

## Message Types

- **Plain** - Standard text message
- **Encrypted** - AES-256-GCM encrypted
- **Obfuscated** - Encrypted + multi-layer obfuscation
- **Steganographic** - Full pipeline: encrypt → obfuscate → embed in PNG
