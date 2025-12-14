# Product Requirements Document (PRD) - IMPROVEMENTS
## Secret Santa - Role-Based Access Control & Admin Dashboard

---

## Document Overview

**Document Type:** Feature Improvement PRD  
**Base Document:** Secret Santa v1.0 PRD  
**Version:** 2.0 (Improvements)  
**Last Updated:** December 14, 2024  
**Status:** Ready for Development

This document outlines **ONLY the new features and improvements** being added to the base Secret Santa platform. All previous v1.0 features remain as specified in the original PRD.

---

## 1. Improvement Summary

### 1.1 What's New
This improvement adds three major features to the Secret Santa platform:

1. **Role-Based Access Control** - Three user roles (Admin, Participant, Viewer)
2. **Admin Dashboard** - Dedicated `/dashboard` route for admin user management
3. **Default Admin** - First user automatically becomes admin

### 1.2 Why These Improvements
- **Flexibility:** Not everyone wants to participate in gift exchange
- **Observation:** Partners/guests want to watch the fun without participating
- **Control:** Organizers need ability to manage who participates
- **Security:** Prevent unauthorized access to admin functions
- **Clarity:** Clear distinction between active participants and observers

---

## 2. User Roles

### 2.1 Role Definitions

#### 2.1.1 Admin
**Priority:** P0 (Must Have)

**Description:**  
The event organizer with full control over the Secret Santa event.

**Capabilities:**
- ✅ Access admin dashboard (`/dashboard`)
- ✅ View all registered users
- ✅ Change any user's role (Participant ↔ Viewer)
- ✅ Participate in Secret Santa (gets assigned a person)
- ✅ Send and receive chat messages
- ✅ View all online/offline statuses
- ✅ Manual draw trigger (optional - future enhancement)
- ✅ All participant privileges

**Restrictions:**
- Cannot demote themselves (to prevent lockout)
- Cannot delete users (V1 limitation)

**Default Assignment:**  
First user to sign up automatically becomes Admin.

---

#### 2.1.2 Participant
**Priority:** P0 (Must Have)

**Description:**  
Active members who participate in the gift exchange.

**Capabilities:**
- ✅ Get assigned a person in the Secret Santa draw
- ✅ View their own assignment
- ✅ Send and receive chat messages
- ✅ View all online/offline statuses
- ✅ See countdown timer

**Restrictions:**
- ❌ Cannot access `/dashboard`
- ❌ Cannot modify user roles
- ❌ Cannot view other participants' assignments

---

#### 2.1.3 Viewer
**Priority:** P0 (Must Have)

**Description:**  
Observers who want to follow along but not participate in gift exchange.

**Capabilities:**
- ✅ Send and receive chat messages
- ✅ View all online/offline statuses
- ✅ See countdown timer (but no assignment after draw)
- ✅ Observe event activity

**Restrictions:**
- ❌ Does NOT get assigned anyone in Secret Santa draw
- ❌ Does NOT receive an assignment
- ❌ Cannot access `/dashboard`
- ❌ Cannot modify user roles

**Use Cases:**
- Partners/spouses who aren't part of the friend group
- People who can't afford to participate
- Guests who want to watch the excitement
- People joining after draw is complete

---

### 2.2 Role Comparison Matrix

| Feature | Admin | Participant | Viewer |
|---------|-------|-------------|--------|
| Access Dashboard | ✅ | ❌ | ❌ |
| Manage User Roles | ✅ | ❌ | ❌ |
| Get Assigned in Draw | ✅ | ✅ | ❌ |
| View Own Assignment | ✅ | ✅ | ❌ |
| Send Chat Messages | ✅ | ✅ | ✅ |
| View Online Status | ✅ | ✅ | ✅ |
| See Countdown Timer | ✅ | ✅ | ✅ |

---

## 3. Functional Requirements - NEW FEATURES

### 3.1 Role Selection During Signup

#### FR-ROLE-001: Role Selection in Signup Form
**Priority:** P0 (Must Have)

**User Story:**  
As a new user, I want to choose my role during signup so that the system knows my participation level.

**Requirements:**

**FR-ROLE-001.1:** Signup form shall include a "Role" field with two options:
- Radio button: "Participant" (I want to participate in gift exchange)
- Radio button: "Viewer" (I just want to watch and chat)

**FR-ROLE-001.2:** Default selection shall be "Participant"

**FR-ROLE-001.3:** Form shall include helper text:
- **Participant:** "You will be assigned someone to give a gift to"
- **Viewer:** "You can chat and observe, but won't participate in the exchange"

**FR-ROLE-001.4:** Role field shall be required (cannot submit without selection)

**FR-ROLE-001.5:** System shall save selected role to database upon successful signup

**FR-ROLE-001.6:** First user to sign up shall be automatically assigned "Admin" role regardless of their selection

**Acceptance Criteria:**
- User can clearly see and understand both role options
- Default selection is Participant
- Helper text clearly explains each role
- Form validates role selection
- Role is saved correctly in database
- First user becomes Admin automatically

---

#### FR-ROLE-002: Role Display After Signup
**Priority:** P0 (Must Have)

**Requirements:**

**FR-ROLE-002.1:** After successful signup, system shall display welcome message with role:
- "Welcome, [Name]! You are registered as a **[Role]**"
- If Admin: "Welcome, [Name]! You are the **Admin** for this event"

**FR-ROLE-002.2:** User's role shall be visible in the dashboard header:
- Format: "Welcome, [Name] (Admin)" or "Welcome, [Name] (Participant)"

**FR-ROLE-002.3:** User's own role shall be highlighted in the user status panel

---

### 3.2 Admin Dashboard (`/dashboard`)

#### FR-ADMIN-001: Dashboard Access Control
**Priority:** P0 (Must Have)

**User Story:**  
As an admin, I want exclusive access to a dashboard so I can manage the event.

**Requirements:**

**FR-ADMIN-001.1:** System shall create new route: `/dashboard`

**FR-ADMIN-001.2:** System shall restrict access to `/dashboard`:
- Only users with role "Admin" can access
- Non-admin users attempting access shall see "403 Forbidden" or be redirected to main page
- Unauthenticated users shall be redirected to login

**FR-ADMIN-001.3:** System shall provide navigation link to dashboard:
- Link visible ONLY to admin users
- Placement: Header navigation or dropdown menu
- Label: "Admin Dashboard" or "Manage Users"

**FR-ADMIN-001.4:** Dashboard shall be accessible anytime after login

**Acceptance Criteria:**
- Admin can access `/dashboard` successfully
- Participants cannot access `/dashboard`
- Viewers cannot access `/dashboard`
- Unauthenticated users are redirected to login
- Clear error message for unauthorized access

---

#### FR-ADMIN-002: User Management Table
**Priority:** P0 (Must Have)

**User Story:**  
As an admin, I want to see all registered users in a table so I can manage them effectively.

**Requirements:**

**FR-ADMIN-002.1:** Dashboard shall display a user management table with columns:
- **#** (Serial number)
- **Name** (Full name)
- **Username**
- **Email**
- **Role** (Current role with badge/color)
- **Status** (Online/Offline with indicator)
- **Actions** (Role change dropdown)

**FR-ADMIN-002.2:** Table shall display all registered users (including admin)

**FR-ADMIN-002.3:** Users shall be sortable by:
- Role (Admin → Participant → Viewer)
- Name (A-Z)
- Status (Online first)
- Registration date (newest first)

**FR-ADMIN-002.4:** Default sort: Role (Admin first), then alphabetically by name

**FR-ADMIN-002.5:** Table shall show total counts:
- "Total Users: X"
- "Admin: 1 | Participants: Y | Viewers: Z"

**FR-ADMIN-002.6:** Table shall update in real-time when:
- New user registers
- User's online/offline status changes
- User's role is changed

**Acceptance Criteria:**
- All users are visible in table
- Data is accurate and up-to-date
- Columns are clearly labeled
- Sorting works correctly
- Real-time updates function properly

---

#### FR-ADMIN-003: Role Modification
**Priority:** P0 (Must Have)

**User Story:**  
As an admin, I want to change users' roles so I can manage participation levels.

**Requirements:**

**FR-ADMIN-003.1:** Each user row (except admin) shall have a "Change Role" dropdown with options:
- "Participant"
- "Viewer"

**FR-ADMIN-003.2:** Admin's own row shall NOT have change role option (or it's disabled)
- Display message: "You cannot change your own role"

**FR-ADMIN-003.3:** When admin selects new role from dropdown:
- System shall show confirmation modal: "Change [Username]'s role from [Old Role] to [New Role]?"
- Modal buttons: "Confirm" | "Cancel"

**FR-ADMIN-003.4:** Upon confirmation:
- System shall update role in database
- System shall update UI immediately
- System shall show success message: "[Username]'s role changed to [New Role]"
- If user is online, system shall notify them in real-time

**FR-ADMIN-003.5:** Role change shall trigger business logic:
- **Participant → Viewer:** 
  - If draw not yet occurred: Simply change role
  - If draw already occurred: Remove their assignment, reassign their giver to someone else
- **Viewer → Participant:**
  - If draw not yet occurred: Simply change role, they'll be included in draw
  - If draw already occurred: Show warning: "Draw already completed. This user won't get an assignment."

**FR-ADMIN-003.6:** System shall prevent role changes if it breaks draw logic:
- Cannot change to Viewer if it would leave less than 3 participants
- Display error: "Minimum 3 participants required for Secret Santa"

**FR-ADMIN-003.7:** All role changes shall be logged for audit purposes

**Acceptance Criteria:**
- Admin can change any user's role (except own)
- Confirmation modal prevents accidental changes
- Role updates immediately in UI and database
- Business logic handles draw scenarios correctly
- Appropriate warnings/errors are shown
- User is notified of their role change if online

---

#### FR-ADMIN-004: Dashboard UI Layout
**Priority:** P0 (Must Have)

**Requirements:**

**FR-ADMIN-004.1:** Dashboard page shall have layout:
```
┌─────────────────────────────────────────────────┐
│  Header: Admin Dashboard | Back to Main         │
├─────────────────────────────────────────────────┤
│  Event Overview Section                         │
│  - Event Title: "Secret Santa - Friends Trip"  │
│  - Draw Status: "Not Started" / "Completed"     │
│  - Draw Time: [Countdown or Completed Time]     │
│  - Total Users: X (Admin: 1, Participants: Y,   │
│    Viewers: Z)                                   │
├─────────────────────────────────────────────────┤
│  User Management Table                          │
│  ┌──────────────────────────────────────────┐  │
│  │ # │ Name │ Username │ Email │ Role │ ... │  │
│  ├──────────────────────────────────────────┤  │
│  │ 1 │ Sarah│ sarah99  │ s@... │Admin│ ... │  │
│  │ 2 │ Alex │ alex_m   │ a@... │Part.│ ... │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

**FR-ADMIN-004.2:** Dashboard shall be responsive:
- Desktop: Full table view
- Tablet: Horizontal scroll for table
- Mobile: Card-based layout (stacked user cards)

**FR-ADMIN-004.3:** Dashboard shall include "Back to Main" link to return to chat/main interface

---

### 3.3 Role-Based UI Changes

#### FR-UI-001: Assignment Display Based on Role
**Priority:** P0 (Must Have)

**Requirements:**

**FR-UI-001.1:** Right panel "Your Assignment" section shall display based on role:

**For Admin & Participants (before draw):**
- Show countdown timer
- Show "Drawing in progress..." or "Waiting for draw..."

**For Admin & Participants (after draw):**
- Show "Reveal Assignment" button
- After reveal: Show assigned person's name

**For Viewers (before and after draw):**
- Show countdown timer
- Show message: "You are registered as a Viewer. You will not receive an assignment."
- No reveal button
- After draw: Show "Draw completed! Participants have received their assignments."

**Acceptance Criteria:**
- Correct content shown based on user role
- Viewers never see assignment interface
- Participants see assignment reveal option

---

#### FR-UI-002: User Status Panel Role Badges
**Priority:** P1 (Should Have)

**Requirements:**

**FR-UI-002.1:** User status panel shall display role badges next to usernames:
- **Admin:** Crown icon (👑) or "Admin" badge
- **Participant:** Gift icon (🎁) or "P" badge
- **Viewer:** Eye icon (👁️) or "V" badge

**FR-UI-002.2:** Badges shall have distinct colors:
- Admin: Gold/Yellow (#FFD700)
- Participant: Blue (#4A90E2)
- Viewer: Gray (#95A5A6)

**FR-UI-002.3:** Tooltip on hover shall explain role

---

### 3.4 Drawing Algorithm Update

#### FR-DRAW-001: Role-Based Draw Inclusion
**Priority:** P0 (Must Have)

**Requirements:**

**FR-DRAW-001.1:** Drawing algorithm shall ONLY include users with role "Admin" or "Participant"

**FR-DRAW-001.2:** Viewers shall be excluded from the draw entirely

**FR-DRAW-001.3:** Minimum participants check shall count only Admin + Participants:
- If (Admin + Participants) < 3, show error and delay draw

**FR-DRAW-001.4:** Draw completion notification shall:
- Notify Participants: "Secret Santa draw complete! Click to reveal your assignment."
- Notify Viewers: "Secret Santa draw complete! Participants have been assigned."

**Acceptance Criteria:**
- Only Admin and Participants are included in draw
- Viewers are completely excluded
- Minimum participant validation works correctly
- Different notifications sent based on role

---

## 4. Database Schema Updates

### 4.1 Users Collection - UPDATED

```javascript
{
  _id: ObjectId,
  name: String,              // Full name
  email: String,             // Unique, indexed
  username: String,          // Unique, indexed
  password: String,          // Hashed
  role: String,              // NEW: "admin" | "participant" | "viewer"
  isOnline: Boolean,         // Default: false
  lastSeen: Date,
  socketId: String,
  createdAt: Date,
  updatedAt: Date
}
```

**New Field Details:**
- **role:** 
  - Type: String
  - Enum: ["admin", "participant", "viewer"]
  - Default: "participant"
  - Required: true
  - Indexed: true (for faster role-based queries)

### 4.2 New Collection: RoleChangeLog

```javascript
{
  _id: ObjectId,
  userId: ObjectId,          // Reference to Users
  changedBy: ObjectId,       // Reference to Users (admin who made change)
  oldRole: String,           // Previous role
  newRole: String,           // New role
  reason: String,            // Optional: reason for change
  timestamp: Date,
  createdAt: Date
}
```

**Purpose:** Audit trail for role modifications

---

## 5. API Endpoints - NEW/UPDATED

### 5.1 Authentication Endpoints - UPDATED

#### POST `/api/auth/signup` - UPDATED
**Changes:** Now accepts role in request body

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "username": "johndoe",
  "password": "password123",
  "role": "participant"  // NEW: "participant" or "viewer"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "admin"  // NEW: Auto-assigned if first user
  },
  "isFirstUser": true  // NEW: Indicates if user is the admin
}
```

**Business Logic:**
1. Check if any users exist in database
2. If no users exist: Set role to "admin" regardless of submitted role
3. If users exist: Use submitted role ("participant" or "viewer")
4. Validate role is one of: ["participant", "viewer"]

---

### 5.2 Admin Endpoints - NEW

#### GET `/api/admin/users`
**Description:** Get all users (admin only)

**Authentication:** Required (JWT)  
**Authorization:** Admin role only

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "507f1f77bcf86cd799439011",
        "name": "Sarah Admin",
        "username": "sarah99",
        "email": "sarah@example.com",
        "role": "admin",
        "isOnline": true,
        "lastSeen": "2024-12-14T10:30:00Z",
        "createdAt": "2024-12-01T08:00:00Z"
      },
      {
        "id": "507f1f77bcf86cd799439012",
        "name": "Alex Participant",
        "username": "alex_m",
        "email": "alex@example.com",
        "role": "participant",
        "isOnline": false,
        "lastSeen": "2024-12-14T09:15:00Z",
        "createdAt": "2024-12-01T09:00:00Z"
      }
    ],
    "stats": {
      "total": 10,
      "admin": 1,
      "participants": 7,
      "viewers": 2
    }
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "error": {
    "message": "Access denied. Admin privileges required.",
    "code": "FORBIDDEN"
  }
}
```

---

#### PUT `/api/admin/users/:userId/role`
**Description:** Change a user's role (admin only)

**Authentication:** Required (JWT)  
**Authorization:** Admin role only

**Request Body:**
```json
{
  "newRole": "viewer"  // "participant" or "viewer"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User role updated successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439012",
    "oldRole": "participant",
    "newRole": "viewer",
    "updatedAt": "2024-12-14T10:30:00Z"
  }
}
```

**Error Responses:**

**400 Bad Request - Invalid Role:**
```json
{
  "success": false,
  "error": {
    "message": "Invalid role. Must be 'participant' or 'viewer'",
    "code": "INVALID_ROLE"
  }
}
```

**400 Bad Request - Self Role Change:**
```json
{
  "success": false,
  "error": {
    "message": "You cannot change your own role",
    "code": "SELF_ROLE_CHANGE"
  }
}
```

**400 Bad Request - Minimum Participants:**
```json
{
  "success": false,
  "error": {
    "message": "Cannot change role. Minimum 3 participants required.",
    "code": "MIN_PARTICIPANTS_REQUIRED"
  }
}
```

**Business Logic:**
1. Verify requester is admin
2. Verify target user exists
3. Verify target user is not the admin (prevent self-demotion)
4. If changing to viewer: Check if remaining participants ≥ 3
5. Update user role in database
6. Log role change in RoleChangeLog
7. If draw already occurred and role affects assignments, handle reassignment
8. Send real-time notification to affected user(s)

---

#### GET `/api/admin/dashboard-stats`
**Description:** Get dashboard statistics (admin only)

**Authentication:** Required (JWT)  
**Authorization:** Admin role only

**Response:**
```json
{
  "success": true,
  "data": {
    "event": {
      "title": "Secret Santa - Friends Trip 2024",
      "drawDateTime": "2024-12-20T18:00:00Z",
      "isDrawCompleted": false,
      "timeUntilDraw": "5 days 12 hours"
    },
    "users": {
      "total": 15,
      "admin": 1,
      "participants": 10,
      "viewers": 4,
      "online": 8,
      "offline": 7
    },
    "assignments": {
      "total": 0,  // 0 before draw, 10 after (matching participants)
      "revealed": 0
    }
  }
}
```

---

### 5.3 User Endpoints - UPDATED

#### GET `/api/users/me` - UPDATED
**Changes:** Now includes role in response

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "participant",  // NEW
    "isOnline": true,
    "createdAt": "2024-12-01T08:00:00Z"
  }
}
```

---

## 6. WebSocket Events - NEW/UPDATED

### 6.1 New Events

#### Server → Client: `role_changed`
**Description:** Notify user their role was changed by admin

**Payload:**
```json
{
  "userId": "507f1f77bcf86cd799439012",
  "oldRole": "participant",
  "newRole": "viewer",
  "changedBy": "sarah99",  // Admin username
  "timestamp": "2024-12-14T10:30:00Z"
}
```

**Client Behavior:**
- Show notification: "Your role has been changed to [New Role] by [Admin Name]"
- Refresh user interface to reflect new permissions
- If changed to Viewer after draw: Hide assignment section

---

#### Server → Client: `user_role_updated`
**Description:** Broadcast to all users when someone's role changes

**Payload:**
```json
{
  "userId": "507f1f77bcf86cd799439012",
  "username": "alex_m",
  "newRole": "viewer"
}
```

**Client Behavior:**
- Update user status panel to show new role badge
- Update user count in admin dashboard

---

## 7. UI/UX Specifications - NEW FEATURES

### 7.1 Signup Form - Role Selection

**Layout:**
```
┌────────────────────────────────────────┐
│         Create Your Account            │
├────────────────────────────────────────┤
│  Name:                                 │
│  [________________]                    │
│                                        │
│  Email:                                │
│  [________________]                    │
│                                        │
│  Username:                             │
│  [________________]                    │
│                                        │
│  Password:                             │
│  [________________]                    │
│                                        │
│  I want to:                            │
│  ○ Participate in gift exchange        │
│     → You'll be assigned someone       │
│  ○ Just watch and chat                 │
│     → You can observe without gifts    │
│                                        │
│         [Create Account]               │
│                                        │
│  Already have account? Login           │
└────────────────────────────────────────┘
```

**Design Details:**
- Radio buttons with clear labels
- Helper text in lighter gray below each option
- Default: "Participate" is selected
- Spacing: 16px between radio options

---

### 7.2 Admin Dashboard Layout

**Desktop View (1200px+):**
```
┌─────────────────────────────────────────────────────────────┐
│ Admin Dashboard                    [Back to Main] [Logout]  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Event Overview                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Secret Santa - Friends Trip 2024                      │  │
│  │ Status: ⏱️ Drawing in 5 days, 12 hours               │  │
│  │                                                        │  │
│  │ Total Users: 15                                       │  │
│  │ 👑 Admin: 1  |  🎁 Participants: 10  |  👁️ Viewers: 4 │  │
│  │ 🟢 Online: 8  |  ⚪ Offline: 7                        │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  User Management                                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ #  Name          Username   Email         Role  Status│  │
│  ├───────────────────────────────────────────────────────┤  │
│  │ 1  Sarah Admin   sarah99    s@x.com   [Admin 👑] 🟢  │  │
│  │ 2  Alex Smith    alex_m     a@x.com   [Part. ▼] 🟢   │  │
│  │ 3  Jane Doe      jane_d     j@x.com   [Part. ▼] ⚪   │  │
│  │ 4  Bob Viewer    bob_v      b@x.com   [View. ▼] 🟢   │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

**Role Dropdown (when clicked):**
```
[Participant ▼]
  ├─ Participant ✓
  └─ Viewer
```

**Mobile View (<768px):**
- Stacked cards for each user
- Swipe actions for role change
- Collapsible event overview

---

### 7.3 Role Badge Design

**Visual Specifications:**

**Admin Badge:**
- Background: Linear gradient gold (#FFD700 to #FFA500)
- Text: White, bold
- Icon: 👑 (crown emoji) or custom SVG
- Border-radius: 12px
- Padding: 4px 8px
- Font-size: 12px

**Participant Badge:**
- Background: #4A90E2 (solid blue)
- Text: White, semi-bold
- Icon: 🎁 (gift emoji) or "P"
- Border-radius: 12px
- Padding: 4px 8px
- Font-size: 12px

**Viewer Badge:**
- Background: #95A5A6 (gray)
- Text: White, regular
- Icon: 👁️ (eye emoji) or "V"
- Border-radius: 12px
- Padding: 4px 8px
- Font-size: 12px

---

### 7.4 Role Change Confirmation Modal

**Layout:**
```
┌─────────────────────────────────────┐
│  Confirm Role Change                │
├─────────────────────────────────────┤
│                                     │
│  Change alex_m's role from          │
│  Participant to Viewer?             │
│                                     │
│  ⚠️ Note: If the draw hasn't       │
│  happened yet, they will not        │
│  receive an assignment.             │
│                                     │
│     [Cancel]        [Confirm]       │
│                                     │
└─────────────────────────────────────┘
```

**Warning for Post-Draw Changes:**
```
┌─────────────────────────────────────┐
│  ⚠️ Warning: Draw Already Complete │
├─────────────────────────────────────┤
│                                     │
│  The Secret Santa draw has already  │
│  been completed.                    │
│                                     │
│  Changing alex_m to Viewer will:    │
│  • Remove their assignment          │
│  • Reassign their giver             │
│                                     │
│  This action cannot be undone.      │
│                                     │
│     [Cancel]        [I Understand]  │
│                                     │
└─────────────────────────────────────┘
```

---

### 7.5 Viewer Assignment Section

**What Viewers See (Right Panel):**
```
┌────────────────────────────────────┐
│  Secret Santa Status               │
├────────────────────────────────────┤
│                                    │
│  ⏱️ Drawing in: 5 days, 12 hours  │
│                                    │
│  👁️ You are registered as a       │
│     VIEWER                         │
│                                    │
│  You will not participate in the   │
│  gift exchange, but you can chat   │
│  and follow along with the fun!    │
│                                    │
└────────────────────────────────────┘
```

**After Draw (for Viewers):**
```
┌────────────────────────────────────┐
│  Secret Santa Status               │
├────────────────────────────────────┤
│                                    │
│  ✅ Draw Completed!                │
│                                    │
│  👁️ You are registered as a       │
│     VIEWER                         │
│                                    │
│  Participants have received their  │
│  assignments. Enjoy watching the   │
│  excitement!                       │
│                                    │
└────────────────────────────────────┘
```

---

## 8. Security Requirements - UPDATED

### 8.1 Role-Based Access Control

**SEC-RBAC-001:** All admin endpoints must verify:
1. User is authenticated (valid JWT)
2. User role is "admin"
3. Return 403 Forbidden if either check fails

**SEC-RBAC-002:** Frontend must hide admin features from non-admin users:
- No `/dashboard` link visible
- No admin-specific UI elements
- Client-side checks are for UX only; server-side is authoritative

**SEC-RBAC-003:** Role field in database must be:
- Validated against enum: ["admin", "participant", "viewer"]
- Not directly modifiable by user (only through admin endpoint)
- Protected in API responses (only show to authenticated users)

**SEC-RBAC-004:** Admin self-demotion must be prevented:
- Check if userId === requesterId before role change
- Return 400 error if attempting to change own role
- Prevent role changes via direct database access

---

## 9. Edge Cases & Error Handling - NEW

### 9.1 Role-Related Edge Cases

| Scenario | Behavior |
|----------|----------|
| Admin tries to change own role | Error: "You cannot change your own role" |
| Changing last participant to viewer | Error: "Minimum 3 participants required" |
| Role change after draw (Participant→Viewer) | Warning modal, reassign giver, remove assignment |
| Role change after draw (Viewer→Participant) | Warning: "Won't get assignment. Join next time." |
| First user selects "Viewer" role | Override to "Admin" automatically |
| Multiple admins try simultaneous role changes | Last write wins (race condition handled by DB) |
| User role changed while offline | Show notification on next login |
| Draw occurs with only viewers + 1 admin | Error: "Minimum 3 participants required" |

### 9.2 Admin Dashboard Edge Cases

| Scenario | Behavior |
|----------|----------|
| No users exist yet | Show empty state with welcome message |
| Admin account deleted manually from DB | First user to signup becomes new admin |
| Admin loses connection | Dashboard shows cached data with "Reconnecting..." |
| Very long user list (100+) | Implement pagination (20 per page) |
| Special characters in names | Sanitize and display correctly |
| User deletes account (future feature) | Remove from list, update counts |

---

## 10. Testing Requirements - NEW

### 10.1 Role-Based Tests

**Unit Tests:**
- [ ] First user automatically becomes admin
- [ ] Subsequent users get selected role (participant/viewer)
- [ ] Role validation accepts only valid enum values
- [ ] Admin cannot change own role
- [ ] Minimum participant validation works

**Integration Tests:**
- [ ] Signup with different roles saves correctly
- [ ] Admin can fetch all users
- [ ] Admin can change user roles
- [ ] Non-admin cannot access admin endpoints (403)
- [ ] Role change triggers WebSocket broadcast
- [ ] Drawing algorithm excludes viewers

**End-to-End Tests:**
- [ ] Complete admin flow: signup → dashboard → change role
- [ ] Participant flow: signup → see assignment after draw
- [ ] Viewer flow: signup → chat → no assignment shown
- [ ] Role change notification received in real-time

### 10.2 Admin Dashboard Tests

**UI Tests:**
- [ ] Dashboard accessible only to admin
- [ ] User table displays all users correctly
- [ ] Role badges render with correct colors
- [ ] Role dropdown shows current role selected
- [ ] Stats display accurate counts
- [ ] Responsive layout works on mobile

**Functional Tests:**
- [ ] Role change updates database
- [ ] Role change updates UI immediately
- [ ] Confirmation modal prevents accidental changes
- [ ] Error messages display for invalid actions
- [ ] Real-time updates work when user status changes

---

## 11. Migration Plan

### 11.1 Existing User Migration

**If deploying to existing Secret Santa instance:**

**Option 1: Fresh Start (Recommended for V1)**
- Archive old database
- Start fresh with new schema
- All users re-register with role selection

**Option 2: Data Migration**
1. Add `role` field to existing users
2. Set all existing users to "participant"
3. Manually promote first user to "admin"
4. Deploy new code
5. Notify users to update their role if needed

**Migration Script:**
```javascript
// Pseudo-code
async function migrateUsers() {
  // Get first user by createdAt
  const firstUser = await User.findOne().sort({ createdAt: 1 });
  
  // Set first user as admin
  await User.updateOne(
    { _id: firstUser._id },
    { $set: { role: 'admin' } }
  );
  
  // Set all others as participants
  await User.updateMany(
    { _id: { $ne: firstUser._id } },
    { $set: { role: 'participant' } }
  );
  
  console.log('Migration complete!');
}
```

---

## 12. Development Timeline

### Phase 1: Database & Backend (Week 1)
- [ ] Add role field to User schema
- [ ] Create RoleChangeLog collection
- [ ] Update signup endpoint to handle role selection
- [ ] Implement role-based access control middleware
- [ ] Create admin endpoints (GET users, PUT role change)
- [ ] Write backend unit tests

### Phase 2: Frontend - Signup & Role Selection (Week 2)
- [ ] Update signup form with role selection
- [ ] Add role display in user profile/header
- [ ] Update WebSocket to handle role events
- [ ] Implement role-based UI rendering
- [ ] Test signup flow with different roles

### Phase 3: Admin Dashboard (Week 3)
- [ ] Create `/dashboard` route
- [ ] Build user management table
- [ ] Implement role change dropdown
- [ ] Add confirmation modal
- [ ] Implement real-time updates
- [ ] Add responsive design for mobile

### Phase 4: Drawing Algorithm Update (Week 4)
- [ ] Update drawing algorithm to exclude viewers
- [ ] Add participant count validation
- [ ] Handle role changes before/after draw
- [ ] Test edge cases thoroughly

### Phase 5: Polish & Testing (Week 5)
- [ ] UI/UX refinements
- [ ] Role badge styling
- [ ] Error message improvements
- [ ] End-to-end testing
- [ ] User acceptance testing
- [ ] Documentation

**Total Estimated Time:** 5 weeks

---

## 13. Success Metrics - NEW

### 13.1 Role Adoption
- **Target:** 60% participants, 30% viewers, 10% didn't choose
- **Measure:** Role distribution in signup form selections

### 13.2 Admin Engagement
- **Target:** Admin visits dashboard at least 3 times before draw
- **Measure:** Dashboard page views per admin user

### 13.3 Role Changes
- **Target:** <10% of users need role changes after signup
- **Measure:** Number of role change actions in admin dashboard

### 13.4 Viewer Satisfaction
- **Target:** Viewers find the experience valuable (qualitative)
- **Measure:** Post-event survey responses

---

## 14. Future Enhancements

### 14.1 Next Version (v2.1)
- [ ] Multiple admin support (promote participants to admin)
- [ ] Role-based chat channels (participants-only channel)
- [ ] Custom role permissions (create custom roles)
- [ ] Email notifications for role changes
- [ ] Bulk role operations (change multiple users at once)

### 14.2 Long-term
- [ ] Role history/audit log in dashboard
- [ ] Advanced admin controls (kick user, ban user)
- [ ] Role-based budget limits
- [ ] Participant approval workflow (admin approves participants)
- [ ] Anonymous viewer mode (view without account)

---

## 15. API Reference Summary

### New Endpoints

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET | `/api/admin/users` | ✅ | Admin | Get all users |
| PUT | `/api/admin/users/:id/role` | ✅ | Admin | Change user role |
| GET | `/api/admin/dashboard-stats` | ✅ | Admin | Get dashboard stats |

### Updated Endpoints

| Method | Endpoint | Change |
|--------|----------|--------|
| POST | `/api/auth/signup` | Now accepts `role` field |
| GET | `/api/users/me` | Now returns `role` field |
| POST | `/api/assignments/draw` | Now excludes viewers |

### New WebSocket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `role_changed` | Server → Client | User's role was changed |
| `user_role_updated` | Server → Broadcast | Role change broadcast |

---

## 16. Implementation Checklist

### Backend Implementation
- [ ] Add role enum to User model
- [ ] Create RoleChangeLog model
- [ ] Update signup controller for role selection and first user logic
- [ ] Create admin middleware for role verification
- [ ] Implement GET `/api/admin/users`
- [ ] Implement PUT `/api/admin/users/:id/role`
- [ ] Implement GET `/api/admin/dashboard-stats`
- [ ] Update drawing algorithm to filter by role
- [ ] Add WebSocket events for role changes
- [ ] Write backend tests
- [ ] Add validation for role changes (min participants, etc.)

### Frontend Implementation
- [ ] Add role selection to signup form
- [ ] Create admin dashboard page (`/dashboard`)
- [ ] Create user management table component
- [ ] Create role change dropdown component
- [ ] Create role change confirmation modal
- [ ] Add role badges to user status panel
- [ ] Update assignment section for viewer role
- [ ] Add admin navigation link (conditional rendering)
- [ ] Implement role-based UI hiding/showing
- [ ] Add real-time role change listeners
- [ ] Update WebSocket connection for role events
- [ ] Style role badges and admin dashboard
- [ ] Make dashboard responsive
- [ ] Write frontend tests

### Testing
- [ ] Unit test: First user becomes admin
- [ ] Unit test: Role validation
- [ ] Integration test: Role change flow
- [ ] Integration test: Drawing with mixed roles
- [ ] E2E test: Admin dashboard complete flow
- [ ] E2E test: Viewer experience
- [ ] Manual test: All edge cases
- [ ] Performance test: Dashboard with 100+ users

### Documentation
- [ ] Update README with new features
- [ ] Document admin dashboard usage
- [ ] Create admin user guide
- [ ] Update API documentation
- [ ] Document role change process

---

## 17. Acceptance Criteria (Final)

### Must Have (V2.0 Release)
- ✅ User can select role (Participant/Viewer) during signup
- ✅ First user automatically becomes Admin
- ✅ Admin can access `/dashboard` route
- ✅ Admin can see all users in a table
- ✅ Admin can change any user's role (except own)
- ✅ Role changes are reflected immediately in UI
- ✅ Viewers are excluded from Secret Santa draw
- ✅ Viewers see appropriate messaging (no assignment)
- ✅ Role badges display correctly in user status panel
- ✅ Minimum 3 participants enforced for draw
- ✅ All features work on mobile, tablet, and desktop

### Nice to Have (Can defer to v2.1)
- Email notification on role change
- Bulk role operations
- Role change history/audit log
- Multiple admins support

---

## Document Control

**Version:** 2.0 (Improvements Only)  
**Last Updated:** December 14, 2024  
**Author:** Product Team  
**Reviewers:** Development Team, UX Team  
**Status:** Approved for Development  
**Related Documents:** Secret Santa v1.0 PRD

---

**END OF IMPROVEMENTS PRD**

---

## Quick Reference: What Changed from v1.0

1. **Role System Added:**
   - Three roles: Admin, Participant, Viewer
   - Role selection during signup
   - First user auto-promoted to Admin

2. **Admin Dashboard Added:**
   - New `/dashboard` route
   - User management table
   - Role change functionality
   - Event statistics overview

3. **Database Changes:**
   - User schema: Added `role` field
   - New collection: RoleChangeLog

4. **API Changes:**
   - Updated: `POST /api/auth/signup` (accepts role)
   - New: `GET /api/admin/users`
   - New: `PUT /api/admin/users/:id/role`
   - New: `GET /api/admin/dashboard-stats`

5. **UI Changes:**
   - Signup form: Role selection
   - Main dashboard: Role badges
   - New page: Admin dashboard
   - Assignment section: Viewer-specific messaging

6. **Business Logic Changes:**
   - Drawing algorithm excludes viewers
   - Minimum participant validation
   - Role-based access control