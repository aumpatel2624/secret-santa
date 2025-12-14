# 🔧 Secret Santa v2.0 - Developer Notes

## Overview

This document provides technical details for developers working on the Secret Santa Role-Based Access Control feature.

---

## Architecture

### Role System
```
User Model
├── role: 'admin' | 'participant' | 'viewer'
├── First user → auto promoted to admin
├── Stored in JWT token for fast lookups
└── Indexed in database for queries

Role Change Flow:
Admin → Admin endpoint → Database Update → RoleChangeLog → WebSocket Broadcast
```

### Authentication Flow
```
User → Signup/Login → JWT with role → Store in localStorage
┌─────────────────────────────────────────────────┐
│ Frontend: user.role available immediately       │
│ Backend: Extract role from token for validation │
└─────────────────────────────────────────────────┘
```

### Authorization Pattern
```
Protected Endpoint
├── authenticate middleware (JWT check)
├── requireAdmin middleware (role check)
├── Handler (process request)
└── Return response or 403 Forbidden
```

---

## Key Files & Their Responsibilities

### Backend

#### `models/User.js`
- **Added**: `role` field with enum validation
- **Type**: String enum ['admin', 'participant', 'viewer']
- **Default**: 'participant'
- **Index**: true (for role-based queries)
- **Immutable**: Set once during signup, changed via admin endpoint

#### `models/RoleChangeLog.js`
- **Purpose**: Audit trail
- **Fields**: userId, changedBy, oldRole, newRole, timestamp, reason (optional)
- **Usage**: Log every role modification
- **Query Patterns**: Find changes for a user, or by who changed them

#### `middleware/auth.js`
- **authenticate()**: Extracts and validates JWT
  - Sets `req.userId`, `req.username`, `req.role`
  - Returns 401 if token invalid/expired
- **requireAdmin()**: Additional role validation
  - Checks `req.role === 'admin'`
  - Verifies user still exists in database
  - Returns 403 if not admin
  - **Pattern**: Use both middleware for admin routes

#### `routes/auth.js` Updates
- **Signup**:
  - Accepts `role` from request body
  - Validates: ['participant', 'viewer'] only
  - First user detection: `!event.organizerId`
  - Auto-promotion: `user.role = 'admin'`
  - JWT includes role payload
  - Response includes `isFirstUser` flag
- **Login**: Includes role in JWT and response
- **GET /me**: Includes role in response

#### `routes/admin.js` (NEW)
- **GET /users**:
  - Returns all users with stats
  - Excluded: passwords
- **PUT /users/:userId/role**:
  - Validates new role is 'participant' or 'viewer'
  - Prevents self-demotion
  - Checks minimum 3 participants
  - Creates RoleChangeLog entry
  - Emits WebSocket event
  - Returns success/error response
- **GET /dashboard-stats**:
  - Event info + statistics
  - User counts by role
  - Online/offline breakdown

#### `utils/drawing.js` Updates
- **Function**: `performDraw(eventId, participants)`
- **Change**: Filters participants before shuffle
  - Fetches user records to check roles
  - Excludes users with `role === 'viewer'`
  - Validates minimum 3 after filtering
  - **Error Message**: Clear indication viewers excluded
- **Caller Responsibility**: Can pre-filter to optimize

#### `index.js` (Socket.IO)
- **Event**: `role_changed` (incoming)
  - Payload: {userId, eventId, newRole, oldRole, changedBy}
  - Broadcasts `user_role_updated` to event room
  - Sends `your_role_changed` to affected user
- **Event**: `trigger_draw` (updated)
  - Populates participants with role data
  - Filters to eligible participants
  - Sends role-specific messages
- **Integration**: Admin endpoint emits this event after role change

### Frontend

#### `App.jsx` Updates
- **State**: Added `event` to pass to both Dashboard and AdminDashboard
- **Route**: `/admin/dashboard`
  - Protected: checks `isAuthenticated && isAdmin`
  - Redirects to `/` if not admin
  - Props: `user`, `event`, `onLogout`
- **Computed**: `const isAdmin = user?.role === 'admin'`

#### `pages/Signup.jsx` Updates
- **State**: Added `role: 'participant'` to formData
- **UI**: Role selection section after password
  - Radio buttons for participant/viewer
  - Icons and helper text
  - Default: Participant
- **API**: Includes `role` in signup request
- **Response**: Handles `isFirstUser` flag
  - Shows welcome message for 2 seconds
  - Then navigates to dashboard

#### `pages/Auth.css` Updates
- **Selectors**: `.role-selection`, `.role-options`, `.role-option`, `.role-label`
- **States**: hover, checked, disabled
- **Design**: Matches existing auth form styling
- **Icons**: 🎁 and 👁️ emojis

#### `components/RoleBadge.jsx` (NEW)
- **Props**: `role` (required), `showLabel` (optional, default true)
- **Returns**: Styled badge with icon and label
- **Usage**: Reusable in tables, headers, etc.
- **Config**: roleConfig object maps role to icon/color

#### `components/RoleBadge.css`
- **Styles**: Admin (gold), Participant (blue), Viewer (gray)
- **Variants**: With/without label
- **Responsive**: Smaller on mobile

#### `pages/AdminDashboard.jsx` (NEW)
- **Props**: `user`, `event`, `onLogout`
- **Access**: Checks `user?.role === 'admin'` on mount
- **Redirects**: Non-admins to home
- **Tabs**: 'users' and 'event'
- **Socket**: Connects and listens to:
  - `user_role_updated`: Updates participant in list
  - `status_update`: Updates online status
- **Handlers**: `handleRoleChange()` makes API call + emits WebSocket
- **Props to Children**: `users`, `stats`, `onRoleChange`, `currentUserId`

#### `components/admin/UserManagementTable.jsx` (NEW)
- **Props**: `users`, `stats`, `onRoleChange`, `currentUserId`
- **State**: `sortBy`, `sortOrder`, `selectedUser`, `showModal`
- **Sorting**: By role (admin first), name (A-Z), status (online first)
- **Features**:
  - User table with avatars
  - Role badges
  - Online/offline indicators
  - "Change Role" buttons
  - Disabled for current user
- **Handlers**: `handleRoleChangeClick()`, `handleConfirmRoleChange()`

#### `components/admin/RoleChangeModal.jsx` (NEW)
- **Props**: `user`, `onConfirm`, `onCancel`
- **State**: `selectedRole`
- **UI**: Modal dialog with:
  - User info (avatar, name, username, email)
  - Current role display
  - Radio buttons for new role
  - Warnings/info boxes for edge cases
- **Logic**: Only allows 'participant' and 'viewer' (no admin at signup)
- **Validation**: Can't confirm if no role selected or same as current

#### `pages/Dashboard.jsx` Updates
- **Props**: Added `onSetEvent` (unused for now)
- **Header**: Added admin panel button (visible only if `user?.role === 'admin'`)
- **Listeners** (NEW):
  - `user_role_updated`: Updates participant role in list
  - `your_role_changed`: Updates current user's role + redirects if demoted
- **Pattern**: WebSocket listeners called in socket creation effect

---

## Data Flow Examples

### Signup Flow
```
User fills form with role selection
    ↓
POST /api/auth/signup { role: 'participant' }
    ↓
Backend checks if first user (no organizerId)
    ↓
If first: set role = 'admin'
Else: use submitted role
    ↓
User saved with role
JWT signed with role payload
    ↓
Response includes role and isFirstUser flag
    ↓
Frontend updates user state
Shows welcome if first user
Navigates to dashboard
```

### Role Change Flow
```
Admin clicks "Change Role" in table
    ↓
Modal opens (selected user shown)
Admin picks new role
    ↓
Admin clicks "Confirm"
    ↓
PUT /api/admin/users/:userId/role { newRole: 'viewer' }
    ↓
Backend validates:
  - Admin role verified
  - Not self-demotion
  - Min 3 participants maintained
    ↓
If valid:
  - Update user.role in DB
  - Create RoleChangeLog entry
  - Emit WebSocket event 'user_role_updated'
    ↓
If invalid:
  - Return 400/403 with error message
    ↓
Frontend receives response
Updates local state
Modal closes
    ↓
WebSocket event received:
  - All clients update participant list
  - Affected user gets personal notification
```

### Drawing with Roles
```
Admin clicks "Trigger Draw" (or time reached)
    ↓
trigger_draw event emitted to socket
    ↓
Backend receives:
  - Fetch event with participants populated
  - Filter: only admin + participant roles
  - Check minimum 3 after filtering
    ↓
If valid:
  - performDraw(eventId, eligibleParticipants)
  - Update event.isDrawCompleted = true
  - Send role-based messages:
    * Participants: "Click to reveal..."
    * Viewers: "Draw completed..."
    ↓
If invalid:
  - Emit draw_error event
  - Show error to admin
```

---

## API Reference for Developers

### Authentication Headers
```javascript
headers: { Authorization: `Bearer ${token}` }
```

### Response Format
```javascript
{
  success: true,
  data: { /* varies */ },
  error: { message: "...", code: "..." } // if success: false
}
```

### Admin Endpoints

#### GET /api/admin/users
```javascript
// Response
{
  success: true,
  data: {
    users: [
      {
        _id, name, username, email, role, isOnline,
        lastSeen, createdAt
      }
    ],
    stats: { total, admin, participants, viewers }
  }
}
```

#### PUT /api/admin/users/:userId/role
```javascript
// Request
{ newRole: 'participant' | 'viewer' }

// Success Response (200)
{
  success: true,
  message: "User role updated successfully",
  data: { userId, oldRole, newRole, updatedAt }
}

// Errors
// 400: INVALID_ROLE - role not in enum
// 400: SELF_ROLE_CHANGE - trying to change own role
// 400: MIN_PARTICIPANTS_REQUIRED - would violate minimum
// 403: FORBIDDEN - not admin
// 404: NOT_FOUND - user doesn't exist
```

#### GET /api/admin/dashboard-stats
```javascript
// Response
{
  success: true,
  data: {
    event: {
      title, drawDateTime, isDrawCompleted, timeUntilDraw
    },
    users: {
      total, admin, participants, viewers, online, offline
    },
    assignments: { total, revealed }
  }
}
```

---

## Testing Strategy

### Unit Tests
```javascript
// tests/auth.test.js
describe('Role System', () => {
  test('First user becomes admin', async () => {
    const res = await signup({role: 'participant'});
    expect(res.user.role).toBe('admin');
  });

  test('Second user keeps selected role', async () => {
    // First user signup (ignored)
    const res = await signup({role: 'viewer'});
    expect(res.user.role).toBe('viewer');
  });
});
```

### Integration Tests
```javascript
// tests/admin.test.js
describe('Admin Endpoints', () => {
  test('Non-admin gets 403', async () => {
    const res = await putRole(participantToken, userId, 'viewer');
    expect(res.status).toBe(403);
  });

  test('Admin can change role', async () => {
    const res = await putRole(adminToken, userId, 'viewer');
    expect(res.status).toBe(200);
    expect(res.data.data.newRole).toBe('viewer');
  });
});
```

### E2E Tests
```javascript
// tests/e2e.test.js
describe('Complete Admin Flow', () => {
  test('Admin can manage users from dashboard', async () => {
    // Login as admin
    // Navigate to /admin/dashboard
    // See user list
    // Click change role
    // Confirm change
    // Verify role updated
  });
});
```

---

## Performance Considerations

### Database Indexes
- User.role: indexed for role-based queries
- RoleChangeLog.userId: indexed for audit lookups
- RoleChangeLog.timestamp: indexed for chronological queries

### JWT Token
- Role included in token to avoid DB lookup
- Reduces queries: no need to fetch user just to check role
- Trade-off: Role change requires new token on next auth

### WebSocket Efficiency
- Role updates broadcast to event room only
- Reduces message volume
- Personal notifications for affected user only

### Query Optimization
- Admin endpoints select specific fields only
- Password field never returned
- Use indexes for sorting (role, name)

---

## Common Pitfalls

### ❌ Incorrect
```javascript
// Don't trust frontend role
if (req.body.role !== 'admin') { /* ... */ }
```

### ✅ Correct
```javascript
// Always verify role from token/database
if (req.role !== 'admin') { /* ... */ }
```

---

### ❌ Incorrect
```javascript
// Don't include password in responses
return { user: userData }; // userData has password
```

### ✅ Correct
```javascript
// Explicitly exclude sensitive fields
const user = await User.findById(id).select('-password');
return { user };
```

---

### ❌ Incorrect
```javascript
// Don't update role without verification
user.role = req.body.newRole;
await user.save();
```

### ✅ Correct
```javascript
// Validate, log, and broadcast
if (req.role !== 'admin') return 403;
if (newRole not in enum) return 400;
const oldRole = user.role;
user.role = newRole;
await user.save();
await RoleChangeLog.create({...});
socket.emit('role_changed', {...});
```

---

## Debugging Tips

### Check JWT Payload
```javascript
// In browser console
const token = localStorage.getItem('token');
const payload = token.split('.')[1];
const decoded = JSON.parse(atob(payload));
console.log(decoded); // Should show { userId, username, role }
```

### Verify WebSocket Events
```javascript
// In browser DevTools → Network → WS
// Watch for incoming events:
// - user_role_updated
// - your_role_changed
// - status_update
```

### Check Database
```javascript
// Mongo shell
db.users.findOne({_id: ObjectId("...")})
// Should show role field

db.rolechangelogs.find({userId: ObjectId("...")})
// Should show audit trail
```

---

## Future Enhancements

### Multiple Admins
- Change first user to "event_organizer"
- Allow promoting participants to admin
- Multiple admins can manage roles

### Role History
- Dashboard tab showing role changes over time
- Who changed what, when, why

### Email Notifications
- Send email when role changes
- Notify new admins
- Digest of activity

### Advanced Permissions
- Custom role creation
- Granular permissions per role
- Budget limits by role

---

## References

- **PRD**: `prd_improved.md`
- **User Guide**: `QUICK_START.md`
- **Implementation Summary**: `IMPLEMENTATION_SUMMARY.md`
- **Socket.IO Docs**: https://socket.io/docs/
- **JWT Guide**: https://jwt.io/introduction

---

**Last Updated**: December 14, 2024
**Version**: 2.0
