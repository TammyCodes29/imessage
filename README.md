<<<<<<< HEAD
# iMessage

A real-time messaging app built as a full-stack portfolio project. It pairs a responsive chat interface with Clerk authentication, MongoDB message storage, Socket.IO presence and delivery, and optional ImageKit media uploads.

## Features

- Sign in with Clerk and synchronize user profiles through a verified Clerk webhook.
- Browse people and recent conversations; search by name or email.
- Send real-time text messages and image/video attachments.
- See online presence and message timestamps.
- Personalize the app with light/dark mode, accent palettes, wallpapers, and optional typing sounds.
- Use the interface on desktop and mobile, with keyboard-friendly controls and reduced-motion support.

## Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 4, HeroUI, Zustand |
| Backend | Node.js, Express 5, MongoDB, Mongoose |
| Identity | Clerk |
| Realtime | Socket.IO |
| Media | ImageKit |

## Run locally

### Requirements

- Node.js 22 or newer and npm.
- A MongoDB connection string.
- A Clerk application with a publishable key and secret key.
- ImageKit credentials for media uploads (optional).
- A Clerk webhook signing secret to automatically sync account profiles.

### Configure environment

Create `frontend/.env.local`:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_replace_me
```

Create `backend/.env`:

```env
PORT=3000
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/imessage
CLERK_SECRET_KEY=sk_test_replace_me
CLERK_WEBHOOK_SIGNING_SECRET=whsec_replace_me
IMAGEKIT_PRIVATE_KEY=private_replace_me
```

Keep real credentials out of version control. `IMAGEKIT_PRIVATE_KEY` is optional unless you want image and video uploads. To sync new Clerk accounts automatically, configure the Clerk webhook endpoint as `http://localhost:3000/api/webhooks/clerk` for local development and subscribe to `user.created`, `user.updated`, and `user.deleted`.

### Install and start

In one terminal:

```powershell
cd backend
npm ci
npm run dev
```

In a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173`. The development frontend calls the API at `http://localhost:3000/api`.

## Production container

The root `Dockerfile` builds the frontend and API into a single image. Supply the Clerk publishable key at build time and backend secrets at runtime:

```powershell
docker build --build-arg VITE_CLERK_PUBLISHABLE_KEY=pk_test_replace_me -t imessage .
docker run --env-file backend/.env -p 3001:3001 imessage
```

Set `FRONTEND_URL` to the public application origin when deploying. The application serves its frontend and API from the same host in production.

## Useful commands

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run lint` | Run ESLint |
| `frontend` | `npm test` | Run the frontend utility tests |
| `frontend` | `npm run build` | Create the production frontend bundle |
| `backend` | `npm run build` | Copy the API source into `backend/dist` |
| `backend` | `npm run db:seed` | Seed sample users (requires backend environment) |

For an integration smoke test, sign in, open a conversation, send a text message, and—when ImageKit is configured—try an image or video attachment in two browser sessions to verify realtime delivery and presence.

## API overview

- `GET /health` — service health
- `GET /api/auth/check` — authenticated user profile
- `GET /api/messages/users` — people available to message
- `GET /api/messages/conversations` — recent conversations and latest-message previews
- `GET /api/messages/:id` — message history for a conversation
- `POST /api/messages/send/:id` — send a text message or multipart `media` attachment
=======
# Imessage

A full-stack real-time chat application built with React, Node.js, Express and Socket.io. Users sign in with Clerk, message each other instantly, share images and videos, and see who's online. Messages and user data persist in MongoDB, media is handled through ImageKit, and the frontend and backend are both deployed on Render.

## Features
- Real-time messaging and online presence tracking with Socket.io
- Secure authentication with Clerk
- Image and video sharing with ImageKit
- Light/dark mode, 11 themes and 13 wallpapers
- Optional keyboard sound effects
- Webhooks and scheduled cron jobs

## Tech Stack
React · Tailwind CSS · HeroUI · Zustand · Node.js · Express.js · MongoDB · Socket.io · Clerk · ImageKit · Render

## Live Demo
(https://imessage-ikdl.onrender.com/)
>>>>>>> f54d73ca35a2c61ef44521cdcb2224451218127a
