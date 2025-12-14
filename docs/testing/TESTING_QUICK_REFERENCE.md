# 🚀 Quick Testing Reference Card

Print this out or keep it handy while testing!

---

## 🎯 30-Second Setup

```bash
# Terminal 1 - Backend
cd backend
npm start
# Wait for: "MongoDB connected"

# Terminal 2 - Frontend
cd frontend
npm run dev
# Wait for: "Local: http://localhost:5173"

# Browser
Open: http://localhost:5173
```

---

## 🔐 Test Users (All Password: password123)

```
ADMIN:
  admin / admin@example.com

PARTICIPANTS (8):
  alice_j / alice@example.com
  bob_smith / bob@example.com
  carol_d / carol@example.com
  david_w / david@example.com
  eve_m / eve@example.com
  frank_g / frank@example.com
  grace_l / grace@example.com
  henry_b / henry@example.com

VIEWERS (3):
  iris_c / iris@example.com
  jack_m / jack@example.com
  kate_t / kate@example.com
```

---

## 🔄 Multi-Browser Testing Shortcut

For real-time testing (Test 5.5, 7.1, 7.2):

```
Tab 1: Admin Dashboard
  - Login as: admin
  - URL: http://localhost:5173/admin/dashboard

Tab 2: Participant View
  - Login as: alice_j
  - URL: http://localhost:5173

Tab 3: Viewer View (Optional)
  - Login as: iris_c
  - URL: http://localhost:5173
```

---

## ✅ Critical Tests (Must Pass)

| # | Test | How | Pass When |
|---|------|-----|-----------|
| **1** | Admin Login | Login as `admin` | See "👑 Admin Panel" button |
| **2** | Participant Login | Login as `alice_j` | NO "👑 Admin Panel" button |
| **3** | Admin Dashboard Access | Click "👑 Admin Panel" | See 12-user table |
| **4** | Role Change Works | Change alice_j to viewer | Table updates immediately |
| **5** | Prevent Self-Demotion | Try to change own role | Button is disabled |
| **6** | Real-Time Update | Change role in Tab 1, watch Tab 2 | Alice sees notification |
| **7** | Draw Excludes Viewers | Trigger draw | Viewers get different message |
| **8** | Minimum Participants | Try to demote below 3 | Get error message |

---

## 🎨 Visual Checklist

```
Role Badges Should Look Like:
  👑 Gold/Yellow    = Admin
  🎁 Blue           = Participant
  👁️  Gray           = Viewer

Admin Dashboard Should Show:
  ✅ All 12 users in table
  ✅ Online/Offline status (🟢 ⚪)
  ✅ Role badges for each user
  ✅ "Change Role" buttons (disabled for self)
  ✅ Sort buttons (Role, Name, Status)
  ✅ Event Overview tab with stats

User Sorting Order (by Role):
  1. Admin (top)
  2. 8 Participants (middle)
  3. 3 Viewers (bottom)
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| **"Cannot connect to backend"** | Make sure `npm start` is running in backend folder |
| **"Blank page loads"** | Check console (F12) for errors, try refreshing |
| **"Login fails"** | Verify username/password exactly (case-sensitive), check DB is running |
| **"Real-time updates not working"** | Check Network tab → WS shows connected |
| **"Admin Panel button missing"** | You're not logged in as admin, try `admin` user |
| **"Role change gives error"** | You might have <3 participants, try Test 8.1 |

---

## ⏱️ Test Timing Guide

| Phase | Tests | Time | Critical? |
|-------|-------|------|-----------|
| Phase 1 | Auth (3 tests) | 5 min | 🔴 YES |
| Phase 2 | Badges (2 tests) | 5 min | 🟡 Medium |
| Phase 3 | Dashboard (3 tests) | 5 min | 🔴 YES |
| Phase 4 | Table (5 tests) | 10 min | 🟡 Medium |
| Phase 5 | Role Change (5 tests) | 15 min | 🔴 YES |
| Phase 6 | Drawing (4 tests) | 15 min | 🔴 YES |
| Phase 7 | WebSocket (3 tests) | 10 min | 🔴 YES |
| Phase 8 | Edge Cases (4 tests) | 10 min | 🔴 YES |
| Phase 9 | Responsive (4 tests) | 10 min | 🟡 Medium |
| Phase 10 | Database (2 tests) | 5 min | 🟡 Medium |
| Phase 11 | Errors (2 tests) | 5 min | 🟡 Medium |
| **TOTAL** | **48 tests** | **~95 min** | - |

---

## 📋 Daily Testing Checklist

### Start of Day
- [ ] Backend running (`npm start` in backend/)
- [ ] Frontend running (`npm run dev` in frontend/)
- [ ] Browser open to http://localhost:5173
- [ ] DevTools open (F12) to watch for errors

### Morning Run (30 min - Critical Tests Only)
- [ ] Test 1.1 - Admin Login
- [ ] Test 3.1 - Admin Dashboard Access
- [ ] Test 5.2 - Change Role Works
- [ ] Test 5.5 - Real-Time Update (2-browser)
- [ ] Test 6.1 - Participant Assignment View

### Afternoon Run (Full Test Suite)
- [ ] Run all tests in TESTING_GUIDE.md
- [ ] Document any issues found
- [ ] Take screenshots of issues

### End of Day
- [ ] Summarize findings
- [ ] Report bugs (if any)
- [ ] Note any blockers for next day

---

## 🎥 Screen Recording Notes

For bug reports, record these critical flows:

1. **Role Change Flow** (most important)
   - Login as admin → Admin Panel → Change role → Verify update

2. **Real-Time Update Flow**
   - Two browsers: Change role in one, see update in other

3. **Draw Flow**
   - Trigger draw → Participant sees assignment → Viewer sees message

4. **Any Errors**
   - Screenshot console errors (F12 → Console tab)

---

## 🔍 Developer Inspection Commands

Paste in browser console (F12 → Console):

```javascript
// Check JWT token has role
const token = localStorage.getItem('token');
const payload = JSON.parse(atob(token.split('.')[1]));
console.log('Role in JWT:', payload.role);

// Check current user object
const user = JSON.parse(localStorage.getItem('user'));
console.log('Current user:', user);

// Check WebSocket connection
console.log('Socket connected:', socket?.connected);
```

---

## ✨ Test Success Indicators

✅ **All tests pass when you see**:
- 12 users in admin dashboard
- Role badges show correct colors (gold/blue/gray)
- Can change roles (except own)
- Real-time updates across browsers
- Viewers excluded from draw
- No console errors (red X's)
- All sorting works
- Responsive on mobile

---

## 🚨 Show-Stopper Issues

**STOP testing and report immediately if**:
- [ ] Cannot login at all
- [ ] Admin dashboard crashes (blank page / error)
- [ ] Role changes cause 500 error
- [ ] WebSocket disconnects constantly
- [ ] Cannot access DB / connection errors
- [ ] Security issue found (unauthorized access possible)

---

## 📸 Screenshot Locations

Save to: `Z:\BWEB\Trips\Udaipur-2\test-screenshots\`

```
test-screenshots/
├── admin-dashboard.png
├── role-change-modal.png
├── real-time-update.png
├── error-cases/
│   ├── min-participants-error.png
│   ├── self-demotion-error.png
│   └── unauthorized-access.png
└── responsive/
    ├── mobile-375px.png
    ├── tablet-768px.png
    └── desktop-1920px.png
```

---

## 💡 Pro Tips

1. **Use Incognito Mode** for clean logins (no cached data)
2. **Use DevTools Mobile View** for responsive testing (F12 → Toggle Device Toolbar)
3. **Keep DevTools Open** to watch Network tab during role changes
4. **Open All 3 Browsers** at same time for real-time testing
5. **Sort by Role** first when checking admin dashboard (easier to verify)
6. **Disable Network** (DevTools → offline) to test error handling

---

## 📞 Need Help?

1. **Feature questions** → See `QUICK_START.md`
2. **Technical questions** → See `DEVELOPER_NOTES.md`
3. **API issues** → Check `COMPLETION_REPORT.md`
4. **Setup issues** → See `GETTING_STARTED.md`

---

**Last Updated**: December 14, 2025
**Status**: Ready for Testing
**Seed Users**: 12 (1 Admin, 8 Participants, 3 Viewers)
