# Secret Santa Platform

A real-time Secret Santa application built with Node.js, Express, MongoDB, React, and Socket.io. Create events, draw names, and reveal assignments with real-time updates and group chat.

## Features

✨ **User Authentication**
- Secure signup and login with JWT tokens
- Password hashing with bcryptjs
- Session management with local storage

🎁 **Secret Santa Drawing**
- Automatic name drawing algorithm (circular assignment)
- Scheduled draw with countdown timer
- Assignment reveal with protection (can't reveal until draw is complete)
- Real-time draw notifications

💬 **Real-Time Group Chat**
- WebSocket-powered instant messaging
- Message history
- Online user indicators
- Live status updates

👥 **Participant Management**
- Online/offline status tracking
- Participant list with real-time updates
- User profile information

⏰ **Countdown Timer**
- Real-time countdown to draw time
- Days, hours, minutes, seconds display
- Auto-trigger draw when time reaches zero

## Project Structure

```
Udaipur-2/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Assignment.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── events.js
│   │   ├── assignments.js
│   │   ├── users.js
│   │   └── messages.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── drawing.js
│   ├── index.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Auth.css
    │   │   └── Dashboard.css
    │   ├── components/
    │   │   ├── ChatPanel.jsx
    │   │   ├── ChatPanel.css
    │   │   ├── CountdownTimer.jsx
    │   │   ├── CountdownTimer.css
    │   │   ├── DrawSection.jsx
    │   │   ├── DrawSection.css
    │   │   ├── ParticipantsList.jsx
    │   │   ├── ParticipantsList.css
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Backend Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB URI and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/secret-santa
JWT_SECRET=your-very-secret-key-change-this-in-production
JWT_EXPIRE=24h
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## Frontend Setup

### Prerequisites
- Node.js (v16 or higher)

### Installation

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Events
- `GET /api/events/current` - Get current event
- `GET /api/events/:id` - Get event by ID

### Users
- `GET /api/users` - Get all participants
- `PUT /api/users/status` - Update user online status

### Assignments
- `GET /api/assignments/my-assignment` - Get user's assignment
- `POST /api/assignments/reveal` - Reveal assignment

### Messages
- `GET /api/messages` - Get message history
- `POST /api/messages` - Send message

## WebSocket Events

### Client to Server
- `user_join` - User joins event
- `send_message` - Send chat message
- `trigger_draw` - Trigger name drawing
- `start_countdown` - Start countdown timer
- `disconnect` - User leaves

### Server to Client
- `new_message` - Receive chat message
- `status_update` - User online/offline status
- `draw_complete` - Drawing completed
- `timer_update` - Countdown timer update
- `timer_reached` - Draw time reached
- `draw_error` - Drawing error

## Database Models

### User
- name: String
- email: String (unique)
- username: String (unique)
- password: String (hashed)
- isOnline: Boolean
- lastSeen: Date
- socketId: String
- eventId: ObjectId (ref: Event)

### Event
- title: String
- organizerId: ObjectId (ref: User)
- drawDateTime: Date
- isDrawCompleted: Boolean
- maxParticipants: Number
- participants: [ObjectId] (ref: User)

### Assignment
- eventId: ObjectId (ref: Event)
- giverId: ObjectId (ref: User)
- receiverId: ObjectId (ref: User)
- isRevealed: Boolean
- revealedAt: Date

### Message
- eventId: ObjectId (ref: Event)
- senderId: ObjectId (ref: User)
- senderName: String
- content: String
- timestamp: Date

## Key Features Implementation

### Secret Santa Drawing Algorithm
The drawing uses a circular assignment pattern:
- Participants: [A, B, C, D]
- Assignments: A→B, B→C, C→D, D→A
- Ensures everyone gets someone and no self-assignments

### Real-Time Updates
- Socket.io for WebSocket connections
- Real-time chat messages
- Live participant status
- Countdown timer synchronized across clients
- Instant draw notifications

### Security
- JWT authentication with token expiration
- Password hashing with bcryptjs (12 salt rounds)
- Request validation with express-validator
- Protected routes requiring authentication

## User Flow

1. **Sign Up/Login**
   - Create account or login
   - JWT token stored in localStorage

2. **Join Event**
   - Automatically added to current event
   - Join WebSocket room for event

3. **Pre-Draw**
   - View participants and their online status
   - Chat with other participants
   - See countdown to draw time

4. **Draw**
   - Admin triggers draw at scheduled time
   - Algorithm assigns Secret Santa pairs
   - All participants notified instantly

5. **Reveal**
   - Click "Reveal My Assignment" to see recipient
   - Can only reveal after draw is complete
   - Assignment information displayed with reveal time

6. **Chat**
   - Send messages to group chat
   - Real-time message delivery
   - Message history available

## Development

### Backend Development
```bash
cd backend
npm run dev
```

Uses nodemon for auto-reload on file changes.

### Frontend Development
```bash
cd frontend
npm run dev
```

Vite development server with hot module replacement.

### Build Frontend
```bash
cd frontend
npm run build
```

### Preview Production Build
```bash
cd frontend
npm run preview
```

## Error Handling

The API returns structured error responses:

```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE"
  }
}
```

Common error codes:
- `DUPLICATE_USER` - Email or username already exists
- `AUTH_INVALID` - Invalid credentials
- `TOKEN_EXPIRED` - JWT token expired
- `INVALID_TOKEN` - Invalid or missing token
- `NO_ASSIGNMENT` - User has no assignment yet
- `EVENT_NOT_FOUND` - Event not found

## Performance Considerations

- MongoDB indexes on frequently queried fields
- Message pagination (loads 50 most recent)
- WebSocket connection pooling
- JWT token caching
- Efficient chat message sorting with timestamps

## Future Enhancements

- Direct messaging between Secret Santas
- Gift wishlist management
- Email notifications
- Admin dashboard
- Event customization (budget, themes)
- Participant removal/addition
- Multiple concurrent events
- User profiles with avatars
- Analytics and statistics

## Deployment

### Backend (Heroku Example)
```bash
heroku create app-name
heroku config:set MONGODB_URI=your-atlas-uri JWT_SECRET=your-secret
git push heroku main
```

### Frontend (Vercel Example)
```bash
vercel
```

Update `VITE_API_URL` in `.env` to backend URL.

## Troubleshooting

### MongoDB Connection Error
- Check MongoDB URI in .env
- Ensure IP whitelist includes your IP (Atlas)
- Verify credentials are correct

### WebSocket Connection Failed
- Check backend is running on correct port
- Verify CORS settings in backend
- Check browser console for detailed error

### Message Not Sending
- Ensure user is authenticated
- Check WebSocket connection status
- Verify event ID is correct

## License

ISC

## Support

For issues, questions, or improvements, please open an issue in the repository.
