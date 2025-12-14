# Product Requirements Document (PRD)
## Secret Santa - Name Drawing Platform

---

## 1. Executive Summary

### 1.1 Overview
A web-based platform that enables groups of friends to conduct a digital Secret Santa name draw for their trip. The platform replaces traditional paper chits with a secure, automated digital experience where participants can draw names, chat with each other, and see real-time participant status.

### 1.2 Objectives
- Provide a secure and fair automated Secret Santa name drawing system
- Enable real-time communication among participants
- Display live participant status and countdown to the draw
- Ensure anonymity of drawn names
- Create an engaging, user-friendly experience

### 1.3 Target Users
- Friend groups planning trips or events
- 5-20 participants per Secret Santa event
- Users comfortable with basic web applications

---

## 2. Product Scope

### 2.1 In Scope
- User authentication (login/signup)
- Automated name drawing with countdown timer
- Real-time chat functionality
- Live online/offline status tracking
- Individual assignment viewing (private to each user)
- Responsive web design

### 2.2 Out of Scope (V1)
- Mobile native applications
- Budget tracking/gift suggestions
- Email notifications
- Multiple concurrent Secret Santa events per user
- Admin panel for managing events
- Gift wishlist functionality
- Payment integration

---

## 3. User Personas

### Persona 1: The Organizer
- **Name:** Sarah
- **Age:** 26
- **Tech Savviness:** High
- **Goals:** Set up the Secret Santa efficiently, ensure everyone participates
- **Pain Points:** Coordinating schedules, ensuring fairness in traditional draws

### Persona 2: The Participant
- **Name:** Alex
- **Age:** 24
- **Tech Savviness:** Medium
- **Goals:** Easy signup, find out assignment quickly, chat with friends
- **Pain Points:** Forgetting whose name they drew, losing paper chits

---

## 4. Functional Requirements

### 4.1 Authentication System

#### 4.1.1 Sign Up
**Priority:** P0 (Must Have)

**User Story:**
As a new user, I want to create an account so that I can participate in the Secret Santa.

**Requirements:**
- **FR-AUTH-001:** System shall provide a signup form with the following fields:
  - Name (Full name, required, 2-50 characters)
  - Email (Valid email format, required, unique)
  - Username (Required, unique, 3-20 characters, alphanumeric + underscore)
  - Password (Required, minimum 8 characters)
  
- **FR-AUTH-002:** System shall validate all inputs before account creation
  - Email format validation
  - Username uniqueness check
  - Password strength indicator (optional but recommended)
  
- **FR-AUTH-003:** System shall hash passwords before storing in database
  
- **FR-AUTH-004:** System shall display appropriate error messages for:
  - Duplicate username
  - Duplicate email
  - Invalid input formats
  - Server errors

**Acceptance Criteria:**
- User can successfully create an account with valid inputs
- System prevents duplicate usernames and emails
- Passwords are securely hashed in database
- Clear error messages guide user corrections

---

#### 4.1.2 Login
**Priority:** P0 (Must Have)

**User Story:**
As a registered user, I want to log in so that I can access the Secret Santa platform.

**Requirements:**
- **FR-AUTH-005:** System shall provide a login form with:
  - Username field
  - Password field
  - Submit button
  
- **FR-AUTH-006:** System shall authenticate credentials against database
  
- **FR-AUTH-007:** System shall create a session token upon successful login
  
- **FR-AUTH-008:** System shall redirect authenticated users to the main dashboard
  
- **FR-AUTH-009:** System shall display error message for invalid credentials
  
- **FR-AUTH-010:** System shall provide a toggle to switch between Login and Signup views

**Acceptance Criteria:**
- Valid credentials grant access to dashboard
- Invalid credentials show appropriate error
- Session persists across page refreshes
- Smooth transition between login and signup forms

---

### 4.2 Main Dashboard

#### 4.2.1 Page Layout
**Priority:** P0 (Must Have)

**Requirements:**
- **FR-DASH-001:** Dashboard shall display three main sections:
  1. Header with title
  2. Left panel (60% width on desktop)
  3. Right panel (40% width on desktop)
  
- **FR-DASH-002:** Layout shall be responsive:
  - Desktop: Side-by-side panels
  - Tablet: Stacked panels
  - Mobile: Stacked panels with collapsible sections

---

#### 4.2.2 Header Section
**Priority:** P0 (Must Have)

**Requirements:**
- **FR-HEAD-001:** Header shall display:
  - Main title: "Secret Santa - [Group Name]"
  - User's name
  - Logout button
  
- **FR-HEAD-002:** Logout button shall:
  - Clear session
  - Redirect to login page
  - Update user's online status to offline

---

### 4.3 Left Panel - Communication Hub

#### 4.3.1 Live Chat
**Priority:** P0 (Must Have)

**User Story:**
As a participant, I want to chat with other participants in real-time so we can coordinate and share excitement.

**Requirements:**
- **FR-CHAT-001:** Chat interface shall display:
  - Message history (scrollable)
  - Message input field
  - Send button
  
- **FR-CHAT-002:** Each message shall show:
  - Sender's name
  - Message content
  - Timestamp (HH:MM format)
  
- **FR-CHAT-003:** System shall support real-time message delivery using WebSockets
  
- **FR-CHAT-004:** Messages shall be persisted in database
  
- **FR-CHAT-005:** Chat shall auto-scroll to latest message when new messages arrive
  
- **FR-CHAT-006:** User's own messages shall be visually distinguished (e.g., aligned right, different color)
  
- **FR-CHAT-007:** Maximum message length: 500 characters
  
- **FR-CHAT-008:** Chat shall load last 50 messages on initial load

**Acceptance Criteria:**
- Messages appear instantly for all online users
- Message history is preserved
- Clear visual distinction between sent and received messages
- Smooth scrolling and message display

---

#### 4.3.2 User Status Panel
**Priority:** P0 (Must Have)

**User Story:**
As a participant, I want to see who else is currently online so I know who's available to chat.

**Requirements:**
- **FR-STATUS-001:** Status panel shall display list of all registered users
  
- **FR-STATUS-002:** Each user entry shall show:
  - Username/Name
  - Online/Offline indicator (e.g., green/gray dot)
  
- **FR-STATUS-003:** Current user shall be highlighted or marked
  
- **FR-STATUS-004:** List shall update in real-time as users login/logout
  
- **FR-STATUS-005:** Users shall be sorted: Online users first (alphabetically), then offline users (alphabetically)
  
- **FR-STATUS-006:** System shall show total count: "X/Y online"

**Acceptance Criteria:**
- Real-time status updates when users join/leave
- Clear visual indicators for online/offline state
- User can easily identify themselves in the list

---

### 4.4 Right Panel - Name Drawing System

#### 4.4.1 Countdown Timer
**Priority:** P0 (Must Have)

**User Story:**
As a participant, I want to see when the name drawing will occur so I can be online at that time.

**Requirements:**
- **FR-TIMER-001:** System shall display countdown timer showing:
  - Days
  - Hours
  - Minutes
  - Seconds
  
- **FR-TIMER-002:** Countdown shall be set by the organizer/admin (default: 24 hours from first user signup)
  
- **FR-TIMER-003:** Timer shall be synchronized across all users
  
- **FR-TIMER-004:** Timer shall update every second
  
- **FR-TIMER-005:** When timer reaches 00:00:00, system shall automatically trigger name drawing

**Acceptance Criteria:**
- All users see the same countdown time
- Timer updates smoothly without lag
- Automatic draw occurs exactly when timer expires

---

#### 4.4.2 Automated Name Drawing
**Priority:** P0 (Must Have)

**User Story:**
As a participant, I want the system to randomly assign me someone's name so that the process is fair and automated.

**Requirements:**
- **FR-DRAW-001:** System shall perform random name assignment when countdown reaches zero
  
- **FR-DRAW-002:** Drawing algorithm shall ensure:
  - Each participant is assigned exactly one other participant
  - No participant is assigned to themselves
  - Assignments form a complete circle (A→B→C→A pattern)
  
- **FR-DRAW-003:** System shall only draw once all registered users have logged in at least once
  
- **FR-DRAW-004:** If not all users are registered when timer expires, system shall:
  - Extend timer by 6 hours (configurable)
  - Display notification to all users
  
- **FR-DRAW-005:** Drawing shall be irreversible once completed
  
- **FR-DRAW-006:** System shall notify all online users when draw is complete

**Acceptance Criteria:**
- Each user gets exactly one assignment
- No user is assigned to themselves
- Fair, random distribution
- All users notified when draw completes

---

#### 4.4.3 Assignment Display
**Priority:** P0 (Must Have)

**User Story:**
As a participant, I want to privately see whose name I drew so I know who to get a gift for.

**Requirements:**
- **FR-ASSIGN-001:** Before draw: Display "Drawing in progress..." or countdown
  
- **FR-ASSIGN-002:** After draw: Display assigned person's name
  
- **FR-ASSIGN-003:** Assignment shall be visible ONLY to the logged-in user
  
- **FR-ASSIGN-004:** System shall provide "Reveal Name" button that user must click after draw completes
  
- **FR-ASSIGN-005:** Once revealed, name shall remain visible on all future logins
  
- **FR-ASSIGN-006:** Display shall include:
  - Assigned person's full name
  - Reminder text: "This is your Secret Santa assignment. Keep it secret!"
  
- **FR-ASSIGN-007:** System shall allow user to re-view their assignment anytime after draw

**Acceptance Criteria:**
- Assignment is completely private to each user
- Clear, prominent display of assigned name
- Persistent across sessions
- Security measures prevent viewing others' assignments

---

### 4.5 Event Management

#### 4.5.1 Event Creation (Organizer Feature)
**Priority:** P1 (Should Have - can be manual DB entry for V1)

**Requirements:**
- **FR-EVENT-001:** System shall support creating a Secret Santa event with:
  - Event name/title
  - Draw date/time
  - Maximum participants (default: 20)
  
- **FR-EVENT-002:** System shall generate unique event link/code for sharing
  
- **FR-EVENT-003:** First registered user shall be designated as organizer (for V1)

---

## 5. Non-Functional Requirements

### 5.1 Performance
- **NFR-PERF-001:** Page load time shall be < 2 seconds on 4G connection
- **NFR-PERF-002:** Chat messages shall appear within 500ms for all online users
- **NFR-PERF-003:** System shall support up to 20 concurrent users per event
- **NFR-PERF-004:** Database queries shall execute in < 200ms

### 5.2 Security
- **NFR-SEC-001:** All passwords shall be hashed using bcrypt (minimum 10 salt rounds)
- **NFR-SEC-002:** Session tokens shall expire after 24 hours of inactivity
- **NFR-SEC-003:** All API endpoints shall be authenticated (except login/signup)
- **NFR-SEC-004:** Assignment data shall be encrypted in database
- **NFR-SEC-005:** WebSocket connections shall be authenticated
- **NFR-SEC-006:** System shall prevent SQL injection and XSS attacks

### 5.3 Reliability
- **NFR-REL-001:** System shall have 99% uptime during event period
- **NFR-REL-002:** Data shall be backed up every 6 hours
- **NFR-REL-003:** System shall gracefully handle WebSocket disconnections and reconnect automatically

### 5.4 Usability
- **NFR-USE-001:** Interface shall be intuitive requiring no user manual
- **NFR-USE-002:** Error messages shall be clear and actionable
- **NFR-USE-003:** Color scheme shall meet WCAG 2.1 AA contrast standards
- **NFR-USE-004:** Font size shall be minimum 14px for body text

### 5.5 Scalability
- **NFR-SCALE-001:** Architecture shall support horizontal scaling
- **NFR-SCALE-002:** Database shall handle up to 100 events simultaneously (future consideration)

---

## 6. Technical Architecture

### 6.1 Technology Stack

#### Frontend
- **Framework:** React 18+ with Vite
- **Language:** JavaScript (ES6+)
- **State Management:** React Context API or Redux (for complex state)
- **Real-time:** Socket.io-client
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Styling:** CSS Modules / Styled Components / Tailwind CSS
- **Form Handling:** Formik or React Hook Form (optional)

#### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Real-time:** Socket.io
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Validation:** express-validator or Joi
- **Environment Variables:** dotenv

#### Database
- **Database:** MongoDB 6+
- **ODM:** Mongoose
- **Hosting:** MongoDB Atlas (recommended for cloud deployment)

#### DevOps & Deployment
- **Version Control:** Git
- **Package Manager:** npm or yarn
- **Build Tool:** Vite
- **Environment:** Development, Staging, Production

---

### 6.2 Database Schema

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,           // Full name
  email: String,          // Unique, indexed
  username: String,       // Unique, indexed
  password: String,       // Hashed
  isOnline: Boolean,      // Default: false
  lastSeen: Date,
  socketId: String,       // For WebSocket connection
  createdAt: Date,
  updatedAt: Date
}
```

#### Events Collection
```javascript
{
  _id: ObjectId,
  title: String,          // e.g., "Friends Trip 2024"
  organizerId: ObjectId,  // Reference to Users
  drawDateTime: Date,     // When auto-draw occurs
  isDrawCompleted: Boolean, // Default: false
  maxParticipants: Number,  // Default: 20
  participants: [ObjectId], // Array of User IDs
  createdAt: Date,
  updatedAt: Date
}
```

#### Assignments Collection
```javascript
{
  _id: ObjectId,
  eventId: ObjectId,      // Reference to Events
  giverId: ObjectId,      // User who gives gift
  receiverId: ObjectId,   // User who receives gift
  isRevealed: Boolean,    // Has giver viewed assignment?
  revealedAt: Date,
  createdAt: Date
}
```

#### Messages Collection
```javascript
{
  _id: ObjectId,
  eventId: ObjectId,      // Reference to Events
  senderId: ObjectId,     // Reference to Users
  senderName: String,     // Denormalized for quick display
  content: String,        // Message text
  timestamp: Date,
  createdAt: Date
}
```

---

### 6.3 API Endpoints

#### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/logout` - End user session
- `GET /api/auth/me` - Get current user info

#### Events
- `GET /api/events/current` - Get current event details
- `GET /api/events/:id` - Get specific event
- `POST /api/events` - Create new event (admin/organizer)
- `PUT /api/events/:id/timer` - Update countdown timer

#### Assignments
- `GET /api/assignments/my-assignment` - Get logged-in user's assignment
- `POST /api/assignments/reveal` - Mark assignment as revealed
- `POST /api/assignments/draw` - Trigger manual draw (admin only)

#### Users
- `GET /api/users` - Get all participants (with online status)
- `GET /api/users/:id` - Get specific user
- `PUT /api/users/status` - Update online status

#### Messages
- `GET /api/messages` - Get message history (last 50)
- `POST /api/messages` - Send new message

---

### 6.4 WebSocket Events

#### Client → Server
- `connection` - User connects
- `disconnect` - User disconnects
- `send_message` - User sends chat message
- `user_typing` - User is typing (optional)

#### Server → Client
- `user_connected` - User joined
- `user_disconnected` - User left
- `new_message` - New chat message
- `status_update` - User online/offline status changed
- `draw_complete` - Name drawing completed
- `timer_update` - Countdown timer update (optional, every minute)

---

## 7. User Flows

### 7.1 New User Registration Flow
1. User opens application URL
2. System displays login modal (default view)
3. User clicks "Sign Up" toggle/link
4. User fills signup form (Name, Email, Username, Password)
5. User submits form
6. System validates inputs
7. System creates user account
8. System automatically logs in user
9. System redirects to main dashboard
10. System shows welcome message/tutorial (optional)

### 7.2 Login Flow
1. User opens application URL
2. System displays login modal
3. User enters username and password
4. User submits form
5. System validates credentials
6. System creates session token
7. System marks user as online
8. System redirects to dashboard
9. System establishes WebSocket connection
10. System broadcasts user's online status to others

### 7.3 Name Drawing Flow
1. Countdown timer reaches 00:00:00
2. System checks if all participants have registered
3. System runs random assignment algorithm
4. System creates assignments in database
5. System marks event as "draw completed"
6. System sends notification to all online users
7. User clicks "Reveal My Assignment" button
8. System displays assigned person's name
9. System marks assignment as revealed for that user
10. User sees persistent assignment display

### 7.4 Chat Flow
1. User types message in chat input
2. User clicks send or presses Enter
3. System validates message (not empty, length < 500)
4. System saves message to database
5. System broadcasts message via WebSocket to all connected users
6. All users' chat interfaces update in real-time
7. System auto-scrolls chat to latest message

---

## 8. UI/UX Specifications

### 8.1 Login/Signup Modal
**Design:**
- Centered modal overlay (600px max width)
- Semi-transparent dark background
- White modal with rounded corners
- Toggle tabs: "Login" | "Sign Up"
- Form fields with labels and placeholders
- Primary action button (blue/green)
- Validation messages below fields (red text)

### 8.2 Main Dashboard Layout
**Desktop (1200px+):**
```
┌─────────────────────────────────────────────────┐
│  Header: Secret Santa | Welcome, [Name] | Logout│
├──────────────────────────┬──────────────────────┤
│  Left Panel (60%)        │  Right Panel (40%)   │
│  ┌──────────────────────┐│  ┌─────────────────┐ │
│  │  Live Chat           ││  │  Countdown      │ │
│  │  (400px height)      ││  │  Timer          │ │
│  │                      ││  │                 │ │
│  └──────────────────────┘│  ├─────────────────┤ │
│  ┌──────────────────────┐│  │  Your           │ │
│  │  User Status         ││  │  Assignment     │ │
│  │  • User 1 (Online)   ││  │                 │ │
│  │  • User 2 (Offline)  ││  │                 │ │
│  │  X/Y online          ││  │                 │ │
│  └──────────────────────┘│  └─────────────────┘ │
└──────────────────────────┴──────────────────────┘
```

**Mobile (<768px):**
- Stacked single column
- Collapsible sections
- Fixed header
- Bottom navigation (optional)

### 8.3 Color Scheme (Suggested)
- **Primary:** #4A90E2 (Blue)
- **Secondary:** #50C878 (Emerald Green - for Christmas theme)
- **Accent:** #E74C3C (Red - for Secret Santa theme)
- **Success:** #2ECC71
- **Warning:** #F39C12
- **Error:** #E74C3C
- **Background:** #F5F7FA
- **Text:** #2C3E50
- **Online Indicator:** #2ECC71 (Green)
- **Offline Indicator:** #95A5A6 (Gray)

### 8.4 Typography
- **Headings:** 'Poppins', sans-serif or 'Inter', sans-serif
- **Body:** 'Roboto', sans-serif or system-ui
- **Title (H1):** 28px, bold
- **Section Headers (H2):** 20px, semi-bold
- **Body Text:** 14-16px, regular
- **Small Text:** 12px

---

## 9. Edge Cases & Error Handling

### 9.1 Authentication Errors
- **Duplicate username:** "Username already taken. Please choose another."
- **Duplicate email:** "Email already registered. Please login or use different email."
- **Invalid credentials:** "Invalid username or password. Please try again."
- **Session expired:** Auto-redirect to login with message: "Session expired. Please login again."

### 9.2 Drawing Edge Cases
- **Insufficient participants:** If <3 users registered, display: "Minimum 3 participants required."
- **User assigned to self:** Algorithm must retry until valid assignment
- **Network failure during draw:** System retries automatically, maintains draw integrity
- **Timer expired but not all users joined:** Extend timer and notify users

### 9.3 Chat Edge Cases
- **WebSocket disconnection:** Auto-reconnect with exponential backoff
- **Message send failure:** Display retry button and error indicator
- **Spam prevention:** Rate limit: max 10 messages per minute per user
- **Empty messages:** Prevent submission with client-side validation

### 9.4 Status Update Edge Cases
- **Multiple devices:** Latest connection wins, old session invalidated
- **Browser refresh:** Maintain online status, re-establish WebSocket
- **Lost connection:** Mark user offline after 30 seconds of no heartbeat

---

## 10. Security Considerations

### 10.1 Authentication Security
- **Password Requirements:**
  - Minimum 8 characters
  - Recommend: 1 uppercase, 1 lowercase, 1 number, 1 special character
  - Hash with bcrypt (12 rounds minimum)

### 10.2 Assignment Privacy
- **Database level:** Encrypt receiverId field (optional)
- **API level:** Only return assignment for authenticated user
- **Frontend level:** Never expose other users' assignments in state

### 10.3 Input Validation
- Sanitize all user inputs
- Validate on both client and server
- Prevent XSS attacks through proper escaping
- Use parameterized queries for MongoDB (Mongoose prevents injection by default)

### 10.4 Rate Limiting
- Login attempts: 5 per 15 minutes per IP
- Signup: 3 per hour per IP
- Chat messages: 10 per minute per user
- API requests: 100 per minute per user

---

## 11. Testing Requirements

### 11.1 Unit Tests
- Authentication functions
- Drawing algorithm
- Input validation functions
- WebSocket event handlers

### 11.2 Integration Tests
- API endpoint flows
- Database operations
- WebSocket message flow
- Session management

### 11.3 End-to-End Tests
- Complete user signup → login → chat → draw flow
- Multi-user scenarios
- Timer countdown and auto-draw

### 11.4 Manual Testing Checklist
- [ ] User can sign up with valid data
- [ ] User cannot sign up with duplicate username/email
- [ ] User can login with correct credentials
- [ ] User cannot login with wrong credentials
- [ ] User sees real-time chat updates
- [ ] User status updates in real-time
- [ ] Timer counts down correctly
- [ ] Auto-draw occurs at timer expiration
- [ ] Each user sees only their assignment
- [ ] Logout works correctly
- [ ] Responsive design works on mobile

---

## 12. Deployment Strategy

### 12.1 Development Environment
- Local MongoDB instance or MongoDB Atlas
- Node.js development server
- Vite dev server with hot reload
- Environment variables in `.env.development`

### 12.2 Production Environment
- **Frontend:** Vercel, Netlify, or AWS S3 + CloudFront
- **Backend:** Heroku, Railway, AWS EC2, or DigitalOcean
- **Database:** MongoDB Atlas (M0/M2 tier sufficient for V1)
- **WebSocket:** Ensure server supports WebSocket (not all hosts do)

### 12.3 Environment Variables
```
# Backend
PORT=5000
MONGODB_URI=mongodb://...
JWT_SECRET=your-secret-key
JWT_EXPIRE=24h
NODE_ENV=production

# Frontend
VITE_API_URL=https://api.yourapp.com
VITE_WS_URL=wss://api.yourapp.com
```

---

## 13. Success Metrics

### 13.1 Technical Metrics
- **Page Load Time:** < 2 seconds
- **Message Latency:** < 500ms
- **Uptime:** > 99%
- **Error Rate:** < 1%

### 13.2 User Engagement Metrics
- **Registration Completion:** > 90% of users who start signup
- **Draw Participation:** 100% of registered users receive assignment
- **Chat Activity:** Average 10+ messages per user
- **Return Rate:** > 80% users check assignment multiple times

### 13.3 User Satisfaction
- **Ease of Use:** Qualitative feedback
- **Fun Factor:** Qualitative feedback
- **Would Recommend:** > 80%

---

## 14. Future Enhancements (Post-V1)

### 14.1 Priority 1 (Next Version)
- Email notifications (draw completed, timer reminder)
- Admin dashboard for event management
- Manual timer adjustment
- Kick user functionality
- User avatar uploads

### 14.2 Priority 2 (Future)
- Multiple events per user
- Gift wishlist feature
- Budget setting and tracking
- Anonymous chat mode
- Gift reveal gallery (post-event)
- Event templates

### 14.3 Priority 3 (Long-term)
- Mobile apps (iOS/Android)
- Video chat integration
- Gift purchase tracking
- Social media sharing
- Event history and archives
- Group video reveal session

---

## 15. Development Timeline (Estimated)

### Phase 1: Foundation (Week 1-2)
- Database schema setup
- User authentication (signup/login)
- Basic UI layout
- User session management

### Phase 2: Core Features (Week 3-4)
- WebSocket integration
- Live chat functionality
- User status tracking
- Dashboard layout

### Phase 3: Drawing System (Week 5-6)
- Countdown timer
- Drawing algorithm
- Assignment display
- Testing drawing logic

### Phase 4: Polish & Testing (Week 7-8)
- UI/UX refinements
- Responsive design
- Error handling
- End-to-end testing
- Performance optimization

### Phase 5: Deployment (Week 9)
- Production setup
- Environment configuration
- Final testing
- Launch

**Total Estimated Time:** 9 weeks (can be compressed with multiple developers)

---

## 16. Risks & Mitigation

### 16.1 Technical Risks
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| WebSocket connection issues | High | Medium | Implement auto-reconnect, fallback to polling |
| Drawing algorithm fails | High | Low | Extensive testing, backup manual draw option |
| Database outage | High | Low | Use MongoDB Atlas (high availability), regular backups |
| Scalability issues | Medium | Medium | Design with scalability in mind, load testing |

### 16.2 User Experience Risks
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Timer confusion (time zones) | Medium | High | Use user's local time, clear timezone display |
| Users miss draw time | Medium | High | Add email reminders, extend window |
| Chat spam/abuse | Low | Medium | Rate limiting, moderation tools |
| Assignment accidentally revealed | High | Low | Clear UI warnings, confirmation dialogs |

---

## 17. Assumptions & Dependencies

### 17.1 Assumptions
- Users have reliable internet connection
- Users access from modern browsers (Chrome, Firefox, Safari, Edge - last 2 versions)
- Group size: 5-20 people
- Single event per deployment (V1)
- All users in similar time zones (can handle time zone in V2)

### 17.2 Dependencies
- MongoDB Atlas availability
- Socket.io library stability
- Third-party hosting services uptime
- User devices support WebSockets

---

## 18. Glossary

- **Secret Santa:** Gift exchange tradition where participants anonymously give gifts
- **Draw:** The process of randomly assigning gift recipients
- **Assignment:** The person a user must give a gift to
- **Organizer:** The person who sets up and manages the event
- **WebSocket:** Protocol for real-time, two-way communication
- **JWT:** JSON Web Token - used for secure authentication
- **Session:** Period of authenticated user activity

---

## 19. Appendix

### 19.1 Drawing Algorithm Pseudocode
```
function performDraw(participants):
  shuffle(participants)
  assignments = []
  
  for i from 0 to participants.length - 1:
    giver = participants[i]
    receiver = participants[(i + 1) % participants.length]
    
    assignments.push({
      giver: giver,
      receiver: receiver
    })
  
  return assignments
```

### 19.2 Sample API Response Formats

**Login Success:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

**Get Assignment:**
```json
{
  "success": true,
  "assignment": {
    "receiverName": "Jane Smith",
    "isRevealed": true,
    "revealedAt": "2024-12-15T10:30:00Z"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "message": "Invalid credentials",
    "code": "AUTH_INVALID"
  }
}
```

---

## Document Control

**Version:** 1.0  
**Last Updated:** December 14, 2024  
**Author:** Product Team  
**Reviewers:** Development Team, UX Team  
**Status:** Approved for Development

---

**End of Document**