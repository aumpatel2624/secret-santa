# 🧪 Secret Santa v2.0 - Comprehensive Testing Guide

**Last Updated**: December 14, 2025
**Status**: ✅ Ready for Testing
**Test Data**: 12 Pre-seeded Users (1 Admin, 8 Participants, 3 Viewers)

---

## 📋 Quick Start

### 1. Start Backend
```bash
cd backend
npm start
```
✅ Should see: "MongoDB connected" + "Secret Santa server running on port 5000"

### 2. Start Frontend (New Terminal)
```bash
cd frontend
npm run dev
```
✅ Should see: "Local: http://localhost:5173"

### 3. Open Browser
```
http://localhost:5173
```

### 4. Login with Test User
Use any credentials from the list below.

---

## 🔐 Test User Credentials

All passwords are: **`password123`**

### 👑 Admin User (1)
| # | Name | Username | Email | Role |
|---|------|----------|-------|------|
| 1 | Admin User | `admin` | admin@example.com | 👑 Admin |

### 🎁 Participant Users (8)
| # | Name | Username | Email | Role |
|---|------|----------|-------|------|
| 2 | Alice Johnson | `alice_j` | alice@example.com | 🎁 Participant |
| 3 | Bob Smith | `bob_smith` | bob@example.com | 🎁 Participant |
| 4 | Carol Davis | `carol_d` | carol@example.com | 🎁 Participant |
| 5 | David Wilson | `david_w` | david@example.com | 🎁 Participant |
| 6 | Eve Martinez | `eve_m` | eve@example.com | 🎁 Participant |
| 7 | Frank Garcia | `frank_g` | frank@example.com | 🎁 Participant |
| 8 | Grace Lee | `grace_l` | grace@example.com | 🎁 Participant |
| 9 | Henry Brown | `henry_b` | henry@example.com | 🎁 Participant |

### 👁️ Viewer Users (3)
| # | Name | Username | Email | Role |
|---|------|----------|-------|------|
| 10 | Iris Chen | `iris_c` | iris@example.com | 👁️ Viewer |
| 11 | Jack Moore | `jack_m` | jack@example.com | 👁️ Viewer |
| 12 | Kate Taylor | `kate_t` | kate@example.com | 👁️ Viewer |

---

## 🎯 Test Scenarios

### Phase 1: Authentication & Login (5 minutes)

#### Test 1.1: Login as Admin
- [ ] Navigate to http://localhost:5173/login
- [ ] Enter username: `admin`
- [ ] Enter password: `password123`
- [ ] Click "Login"
- [ ] ✅ Should redirect to dashboard
- [ ] ✅ Should show "Admin User" in header
- [ ] ✅ Should see "👑 Admin Panel" button in header

**Expected Result**: Admin user logged in successfully with admin button visible

---

#### Test 1.2: Login as Participant
- [ ] Login with username: `alice_j`
- [ ] Enter password: `password123`
- [ ] Click "Login"
- [ ] ✅ Should redirect to dashboard
- [ ] ✅ Should show "Alice Johnson" in header
- [ ] ❌ Should NOT see "👑 Admin Panel" button

**Expected Result**: Participant user logged in without admin button

---

#### Test 1.3: Login as Viewer
- [ ] Login with username: `iris_c`
- [ ] Enter password: `password123`
- [ ] Click "Login"
- [ ] ✅ Should redirect to dashboard
- [ ] ✅ Should show "Iris Chen" in header
- [ ] ❌ Should NOT see "👑 Admin Panel" button

**Expected Result**: Viewer user logged in without admin button

---

### Phase 2: Role Badges & Display (5 minutes)

#### Test 2.1: View Role Badges on Dashboard
- [ ] Login as `admin`
- [ ] Look at participants list on left sidebar
- [ ] ✅ Should see role badges next to each user (👑 🎁 👁️)
- [ ] ✅ Admin badge should be gold/yellow
- [ ] ✅ Participant badge should be blue
- [ ] ✅ Viewer badge should be gray

**Expected Result**: All role badges display correctly with proper colors and icons

---

#### Test 2.2: Check Role Badge in Header
- [ ] Login as `alice_j` (participant)
- [ ] Look in top right corner near username
- [ ] ✅ Should see role indicator (🎁 icon)
- [ ] Logout and login as `iris_c` (viewer)
- [ ] ✅ Should see role indicator (👁️ icon)

**Expected Result**: Role badges display in header for all users

---

### Phase 3: Admin Dashboard Access (5 minutes)

#### Test 3.1: Admin Dashboard Access (Authorized)
- [ ] Login as `admin`
- [ ] Click "👑 Admin Panel" button in header
- [ ] ✅ Should navigate to `/admin/dashboard`
- [ ] ✅ Should see user table with all 12 users
- [ ] ✅ Should see "User Management" and "Event Overview" tabs
- [ ] ✅ Should see statistics box with counts

**Expected Result**: Admin successfully accesses admin dashboard

---

#### Test 3.2: Admin Dashboard Access (Unauthorized - Participant)
- [ ] Login as `alice_j` (participant)
- [ ] Try to navigate to `http://localhost:5173/admin/dashboard` directly
- [ ] ✅ Should redirect to home page (`/`)
- [ ] ❌ Should NOT see admin dashboard

**Expected Result**: Participant blocked from accessing admin dashboard

---

#### Test 3.3: Admin Dashboard Access (Unauthorized - Viewer)
- [ ] Login as `iris_c` (viewer)
- [ ] Try to navigate to `http://localhost:5173/admin/dashboard` directly
- [ ] ✅ Should redirect to home page (`/`)
- [ ] ❌ Should NOT see admin dashboard

**Expected Result**: Viewer blocked from accessing admin dashboard

---

### Phase 4: User Management Table (10 minutes)

#### Test 4.1: View All Users in Table
- [ ] Login as `admin`
- [ ] Click "👑 Admin Panel"
- [ ] ✅ Should see table with all 12 users
- [ ] ✅ Each row should show:
  - [ ] User number/avatar
  - [ ] Name
  - [ ] Username
  - [ ] Email
  - [ ] Role badge (👑 🎁 👁️)
  - [ ] Online status (🟢 or ⚪)
  - [ ] "Change Role" button
- [ ] ✅ Your row (Admin User) should have "Change Role" button disabled

**Expected Result**: User table displays all users with correct information

---

#### Test 4.2: Sort by Role
- [ ] In admin dashboard, click "Sort by Role" button
- [ ] ✅ Should reorder table:
  - [ ] Admin at top
  - [ ] 8 Participants in middle
  - [ ] 3 Viewers at bottom
- [ ] ✅ Click again to reverse order

**Expected Result**: Table sorts by role correctly

---

#### Test 4.3: Sort by Name
- [ ] Click "Sort by Name" button
- [ ] ✅ Should sort alphabetically (A → Z)
- [ ] Verify order: Alice, Bob, Carol, David, Eve, Frank, Grace, Henry, Iris, Jack, Kate...
- [ ] ✅ Click again to reverse (Z → A)

**Expected Result**: Table sorts by name (A-Z) correctly

---

#### Test 4.4: Sort by Status
- [ ] Click "Sort by Status" button
- [ ] ✅ Should place online users first
- [ ] ✅ Offline users should be below
- [ ] (Note: All should be offline initially unless you have multiple tabs open)

**Expected Result**: Table sorts by status correctly

---

#### Test 4.5: Event Overview Tab
- [ ] In admin dashboard, click "Event Overview" tab
- [ ] ✅ Should see event details:
  - [ ] Event title: "Holiday Secret Santa 2024"
  - [ ] Draw date/time
  - [ ] Draw status (should be "Not Started")
- [ ] ✅ Should see statistics:
  - [ ] 1 Admin
  - [ ] 8 Participants
  - [ ] 3 Viewers
  - [ ] Total: 12 users

**Expected Result**: Event overview displays correct information

---

### Phase 5: Role Change Functionality (15 minutes)

#### Test 5.1: Open Role Change Modal
- [ ] Login as `admin`
- [ ] Click "👑 Admin Panel"
- [ ] Ensure on "User Management" tab
- [ ] Find "Alice Johnson" (Participant) in table
- [ ] Click "Change Role" button for Alice
- [ ] ✅ Should open modal dialog
- [ ] ✅ Modal should show:
  - [ ] User info (name, username, email)
  - [ ] Current role: "🎁 Participant"
  - [ ] Radio button options for new role
- [ ] ✅ "Admin" option should be disabled/hidden

**Expected Result**: Role change modal opens correctly

---

#### Test 5.2: Change Participant to Viewer
- [ ] Follow Test 5.1 to open modal for Alice
- [ ] Click radio button for "👁️ Viewer"
- [ ] ✅ "Confirm Change" button should be enabled
- [ ] Click "Confirm Change"
- [ ] ✅ Modal should close
- [ ] ✅ Table should update immediately:
  - [ ] Alice's role should now show 👁️ Viewer
  - [ ] Alice should move below participants in default sort

**Expected Result**: Role change succeeds and updates immediately

---

#### Test 5.3: Change Viewer to Participant
- [ ] Find "Iris Chen" (Viewer) in table
- [ ] Click "Change Role"
- [ ] Select "🎁 Participant" option
- [ ] Click "Confirm Change"
- [ ] ✅ Iris's role should change to Participant
- [ ] ✅ Should see notification/confirmation

**Expected Result**: Viewer → Participant change succeeds

---

#### Test 5.4: Cannot Change Own Role
- [ ] Find "Admin User" (yourself) in table
- [ ] ✅ "Change Role" button should be disabled (grayed out)
- [ ] ✅ Hovering should show tooltip: "You cannot change your own role"
- [ ] Verify you cannot click the button

**Expected Result**: Cannot change your own role (safety feature)

---

#### Test 5.5: Real-Time Update (Multi-Browser Test)
- [ ] Open two browser windows/tabs:
  - [ ] Tab 1: Admin logged in at `/admin/dashboard`
  - [ ] Tab 2: Participant (alice_j) at dashboard
- [ ] In Tab 1: Change Alice's role from Participant to Viewer
- [ ] ✅ Tab 1 should update immediately
- [ ] ✅ Tab 2 (Alice's view):
  - [ ] Should see notification: "Your role has been changed to Viewer"
  - [ ] Role badge should update
  - [ ] Header should show new role

**Expected Result**: Real-time updates work across multiple clients

---

### Phase 6: Role-Based Drawing (15 minutes)

#### Test 6.1: View Draw Section as Participant
- [ ] Login as `alice_j` (participant)
- [ ] On dashboard, look for "Gift Assignment" section
- [ ] ✅ Should see countdown timer
- [ ] ✅ Should show "Draw starts on: [date]"
- [ ] ✅ Should see button to reveal assignment (if already drawn)
- [ ] ✅ Should show message about waiting for draw

**Expected Result**: Participant sees appropriate assignment section

---

#### Test 6.2: View Draw Section as Viewer
- [ ] Login as `iris_c` (viewer)
- [ ] Look for assignment section
- [ ] ✅ Should see message: "You are registered as a Viewer. You will not receive an assignment."
- [ ] ✅ Should still see countdown timer
- [ ] ✅ Should NOT see reveal button (no assignment to reveal)

**Expected Result**: Viewer sees appropriate message

---

#### Test 6.3: Manual Draw Trigger (Admin Only)
- [ ] Login as `admin`
- [ ] On dashboard, find "Trigger Draw" button (if available)
- [ ] Or modify draw date to past: Update event in database
- [ ] Once draw can trigger, admin clicks button
- [ ] ✅ Should see confirmation dialog or loading spinner
- [ ] ✅ All users should get real-time notification
- [ ] ✅ Participants should be able to reveal assignments
- [ ] ✅ Viewers should see "Draw completed" message

**Expected Result**: Draw successfully executes with role-specific messaging

---

#### Test 6.4: Draw Excludes Viewers
- [ ] After draw completes, check assignments
- [ ] ✅ Viewers (Iris, Jack, Kate) should NOT be in assignments
- [ ] ✅ Only Participants and Admin should have assignments
- [ ] ✅ Each participant should be assigned exactly one other person

**Expected Result**: Viewers are excluded from draw participation

---

### Phase 7: WebSocket Real-Time Updates (10 minutes)

#### Test 7.1: Real-Time Status Updates
- [ ] Open two browser windows:
  - [ ] Window 1: Admin at dashboard
  - [ ] Window 2: Alice (participant) at dashboard
- [ ] In Window 2, watch the participants list
- [ ] In Window 1, look at participants list
- [ ] ✅ Both should show same online/offline status
- [ ] Close Window 2
- [ ] ✅ Window 1 should show Alice as offline (⚪) within 1-2 seconds
- [ ] Refresh Window 1
- [ ] ✅ Alice should still show as offline

**Expected Result**: Real-time status updates via WebSocket

---

#### Test 7.2: Real-Time Chat Messages
- [ ] Open two browser windows with different users
- [ ] In Window 1 (admin), send message: "Hello from admin"
- [ ] ✅ Message should appear in Window 1 immediately
- [ ] ✅ Message should appear in Window 2 immediately
- [ ] In Window 2 (alice_j), send message: "Hello from Alice"
- [ ] ✅ Message should appear in both windows immediately

**Expected Result**: Chat messages broadcast in real-time

---

#### Test 7.3: Participants List Updates
- [ ] In admin dashboard, monitor participants list
- [ ] Open new browser window with new user (bob_smith)
- [ ] Login
- [ ] ✅ Admin should see Bob come online (🟢) in real-time
- [ ] In new window, logout
- [ ] ✅ Admin should see Bob go offline (⚪) in real-time

**Expected Result**: Participants list updates in real-time

---

### Phase 8: Edge Cases & Error Handling (10 minutes)

#### Test 8.1: Minimum Participants Validation
- [ ] Change 6 out of 8 participants to viewers
- [ ] You should have: 1 Admin + 2 Participants (below minimum of 3)
- [ ] Try to change the 3rd participant to viewer
- [ ] ✅ Should get error: "Cannot demote. Minimum 3 participants required"
- [ ] ❌ Change should NOT be applied
- [ ] Change one viewer back to participant
- [ ] ✅ Now you should have 3, so role change should work

**Expected Result**: System prevents demotion below minimum participants

---

#### Test 8.2: Self-Demotion Prevention
- [ ] Logout all other users
- [ ] Login as `admin`
- [ ] Try to change your own role
- [ ] ✅ "Change Role" button should be disabled
- [ ] If somehow you try via API, should get: "Cannot change your own role"

**Expected Result**: Cannot change own role

---

#### Test 8.3: Invalid Role Rejection
- [ ] (Developer Test) Try to POST signup with invalid role: `"super_admin"`
- [ ] ✅ Should get 400 error: "Invalid role"
- [ ] Try API call to change role to invalid value
- [ ] ✅ Should get 400 error

**Expected Result**: Invalid roles are rejected

---

#### Test 8.4: Unauthorized Access (Non-Admin)
- [ ] Login as `alice_j` (participant)
- [ ] Open browser DevTools → Network tab
- [ ] Try to call API: `GET /api/admin/users`
- [ ] ✅ Should get 403 Forbidden response
- [ ] Try to call: `PUT /api/admin/users/[id]/role`
- [ ] ✅ Should get 403 Forbidden response

**Expected Result**: Non-admins cannot access admin API endpoints

---

### Phase 9: UI/UX & Responsiveness (10 minutes)

#### Test 9.1: Desktop Layout (1920x1080)
- [ ] Open admin dashboard on desktop
- [ ] ✅ Should see full table with all columns visible
- [ ] ✅ No horizontal scroll needed
- [ ] ✅ All buttons visible and clickable
- [ ] ✅ Modal dialog centered on screen

**Expected Result**: Desktop layout is optimal

---

#### Test 9.2: Tablet Layout (768px width)
- [ ] Resize browser to 768px width (or use DevTools mobile view)
- [ ] ✅ Table should reflow gracefully
- [ ] ✅ Columns might stack or be hidden (acceptable)
- [ ] ✅ All buttons still clickable
- [ ] ✅ Modal responsive

**Expected Result**: Tablet view is responsive

---

#### Test 9.3: Mobile Layout (375px width)
- [ ] Resize browser to 375px width (iPhone size)
- [ ] ✅ Interface should still be usable
- [ ] ✅ No overlapping text
- [ ] ✅ Buttons should be touch-friendly (>44px)
- [ ] ✅ Modal should fit on screen

**Expected Result**: Mobile layout is usable

---

#### Test 9.4: Light/Dark Mode (If Implemented)
- [ ] Check role badges visibility on light theme
- [ ] ✅ Gold badge readable on light background
- [ ] ✅ Blue badge readable on light background
- [ ] ✅ Gray badge readable on light background
- [ ] Check on dark theme (if available)

**Expected Result**: Role badges visible on all themes

---

### Phase 10: Database & Audit Trail (5 minutes)

#### Test 10.1: RoleChangeLog Creation
- [ ] Login as admin
- [ ] Change a user's role
- [ ] (Developer) Query database:
  ```javascript
  db.rolechangelogs.find({}).pretty()
  ```
- [ ] ✅ Should see entry with:
  - [ ] userId
  - [ ] changedBy: admin's ID
  - [ ] oldRole
  - [ ] newRole
  - [ ] timestamp

**Expected Result**: Role changes are logged for audit trail

---

#### Test 10.2: JWT Token Contains Role
- [ ] (Developer) Login as any user
- [ ] Open browser DevTools → Application → LocalStorage
- [ ] Find `token` value
- [ ] (In console) Decode JWT:
  ```javascript
  const token = localStorage.getItem('token');
  const payload = JSON.parse(atob(token.split('.')[1]));
  console.log(payload);
  ```
- [ ] ✅ Should show `role` property in payload

**Expected Result**: JWT token includes role field

---

### Phase 11: Error Scenarios (5 minutes)

#### Test 11.1: Network Error Handling
- [ ] Open DevTools → Network tab
- [ ] Throttle to offline mode
- [ ] Try to change a user's role
- [ ] ✅ Should show error message (not crash)
- [ ] ✅ Application should remain usable
- [ ] Turn network back on
- [ ] ✅ Should work normally again

**Expected Result**: Application handles network errors gracefully

---

#### Test 11.2: WebSocket Disconnect
- [ ] Login to dashboard
- [ ] Open DevTools → Network → WS (WebSocket) tab
- [ ] Disconnect from a WebSocket manually (right-click → disconnect)
- [ ] Wait a moment
- [ ] ✅ Should automatically reconnect
- [ ] ✅ Messages should resume flowing

**Expected Result**: WebSocket reconnects automatically

---

---

## 📊 Test Execution Checklist

Use this checklist to track your testing progress:

### Phase 1: Authentication & Login
- [ ] Test 1.1: Login as Admin
- [ ] Test 1.2: Login as Participant
- [ ] Test 1.3: Login as Viewer

### Phase 2: Role Badges & Display
- [ ] Test 2.1: View Role Badges on Dashboard
- [ ] Test 2.2: Check Role Badge in Header

### Phase 3: Admin Dashboard Access
- [ ] Test 3.1: Admin Dashboard Access (Authorized)
- [ ] Test 3.2: Admin Dashboard Access (Unauthorized - Participant)
- [ ] Test 3.3: Admin Dashboard Access (Unauthorized - Viewer)

### Phase 4: User Management Table
- [ ] Test 4.1: View All Users in Table
- [ ] Test 4.2: Sort by Role
- [ ] Test 4.3: Sort by Name
- [ ] Test 4.4: Sort by Status
- [ ] Test 4.5: Event Overview Tab

### Phase 5: Role Change Functionality
- [ ] Test 5.1: Open Role Change Modal
- [ ] Test 5.2: Change Participant to Viewer
- [ ] Test 5.3: Change Viewer to Participant
- [ ] Test 5.4: Cannot Change Own Role
- [ ] Test 5.5: Real-Time Update (Multi-Browser Test)

### Phase 6: Role-Based Drawing
- [ ] Test 6.1: View Draw Section as Participant
- [ ] Test 6.2: View Draw Section as Viewer
- [ ] Test 6.3: Manual Draw Trigger (Admin Only)
- [ ] Test 6.4: Draw Excludes Viewers

### Phase 7: WebSocket Real-Time Updates
- [ ] Test 7.1: Real-Time Status Updates
- [ ] Test 7.2: Real-Time Chat Messages
- [ ] Test 7.3: Participants List Updates

### Phase 8: Edge Cases & Error Handling
- [ ] Test 8.1: Minimum Participants Validation
- [ ] Test 8.2: Self-Demotion Prevention
- [ ] Test 8.3: Invalid Role Rejection
- [ ] Test 8.4: Unauthorized Access (Non-Admin)

### Phase 9: UI/UX & Responsiveness
- [ ] Test 9.1: Desktop Layout (1920x1080)
- [ ] Test 9.2: Tablet Layout (768px width)
- [ ] Test 9.3: Mobile Layout (375px width)
- [ ] Test 9.4: Light/Dark Mode (If Implemented)

### Phase 10: Database & Audit Trail
- [ ] Test 10.1: RoleChangeLog Creation
- [ ] Test 10.2: JWT Token Contains Role

### Phase 11: Error Scenarios
- [ ] Test 11.1: Network Error Handling
- [ ] Test 11.2: WebSocket Disconnect

---

## 🐛 Bug Reporting Template

When you find an issue, document it like this:

```
### Bug: [Title]
**Status**: Open/In Progress/Fixed

**Severity**: Critical/High/Medium/Low

**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Result**:
[What should happen]

**Actual Result**:
[What actually happened]

**Screenshots**:
[Attach if applicable]

**Environment**:
- Browser: [Chrome/Firefox/Safari]
- OS: [Windows/Mac/Linux]
- Screen Size: [Desktop/Tablet/Mobile]
```

---

## ✅ Test Pass Criteria

**All Phases Pass When**:
- ✅ 95%+ of tests pass
- ✅ Critical bugs (Phase 3, 5, 6, 8) all resolved
- ✅ No unhandled errors in console
- ✅ No WebSocket connection errors
- ✅ Role-based access control working correctly
- ✅ Real-time updates functioning

---

## 🚀 Post-Testing Steps

### If All Tests Pass
1. ✅ Mark as "Ready for Production"
2. ✅ Deploy to staging environment
3. ✅ Run smoke tests on staging
4. ✅ Deploy to production
5. ✅ Monitor for errors (first 24 hours)

### If Issues Found
1. ❌ Document bugs
2. ❌ Assign to development team
3. ❌ Retest after fixes
4. ❌ Update this guide if needed

---

## 📞 Support

**Questions about testing?**
- Check QUICK_START.md for feature explanations
- Check DEVELOPER_NOTES.md for technical details
- Check browser console for error messages

**Found an issue?**
- Note the test number (e.g., "Test 5.2 failed")
- Document exact steps to reproduce
- Include browser console errors
- Attach screenshots if helpful

---

## 🎉 Final Notes

This test guide covers all aspects of the Role-Based Access Control feature:
- ✅ Authentication and role assignment
- ✅ Role-based UI (admin dashboard access)
- ✅ User management (role changes)
- ✅ Role-based drawing (viewers excluded)
- ✅ Real-time updates
- ✅ Security and validation
- ✅ UI/UX and responsiveness
- ✅ Edge cases and error handling
- ✅ Database audit trail

**Expected Test Duration**: 3-4 hours (all phases)
**Recommended**: 1-2 hours per session

Good luck with testing! 🚀
