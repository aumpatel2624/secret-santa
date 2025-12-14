# Secret Santa Platform - Test Users Guide

## 🧪 Testing with Multiple Users

This guide shows you how to create and test with 3 users on the Secret Santa platform.

---

## 📝 Test User Accounts

Here are 3 pre-configured test users you can create:

### User 1: Alice
- **Name**: Alice Johnson
- **Email**: alice@example.com
- **Username**: alice123
- **Password**: Password@123

### User 2: Bob
- **Name**: Bob Smith
- **Email**: bob@example.com
- **Username**: bob456
- **Password**: Password@456

### User 3: Charlie
- **Name**: Charlie Brown
- **Email**: charlie@example.com
- **Username**: charlie789
- **Password**: Password@789

---

## 🎯 How to Create Test Users

### Method 1: Manual Signup (Recommended for Testing)

1. **Keep app running** on `http://localhost:5173`

2. **Create User 1 (Alice)**
   - Click "Sign up"
   - Enter:
     - Name: `Alice Johnson`
     - Email: `alice@example.com`
     - Username: `alice123`
     - Password: `Password@123`
     - Confirm Password: `Password@123`
   - Click "Sign Up"
   - You're logged in as Alice ✅

3. **Create User 2 (Bob) - Open Incognito Window**
   - Press `Ctrl+Shift+N` (new incognito window)
   - Visit `http://localhost:5173`
   - Click "Sign up"
   - Enter:
     - Name: `Bob Smith`
     - Email: `bob@example.com`
     - Username: `bob456`
     - Password: `Password@456`
     - Confirm Password: `Password@456`
   - Click "Sign Up"
   - You're logged in as Bob ✅

4. **Create User 3 (Charlie) - Open Another Incognito Window**
   - Press `Ctrl+Shift+N` (new incognito window)
   - Visit `http://localhost:5173`
   - Click "Sign up"
   - Enter:
     - Name: `Charlie Brown`
     - Email: `charlie@example.com`
     - Username: `charlie789`
     - Password: `Password@789`
     - Confirm Password: `Password@789`
   - Click "Sign Up"
   - You're logged in as Charlie ✅

---

## 🧪 Testing Scenarios

### Scenario 1: Test Chat (3 Windows Open)

1. **In Alice's window** (Window 1)
   - Type message: "Hi everyone! 👋"
   - Click Send
   - You'll see your message appear

2. **In Bob's window** (Incognito Window 1)
   - You'll see Alice's message appear in real-time
   - Type message: "Hey Alice! 🎉"
   - Click Send

3. **In Charlie's window** (Incognito Window 2)
   - You'll see both messages from Alice and Bob
   - Type message: "Hello team! 🎁"
   - Click Send

4. **View Participants**
   - All 3 windows should show all 3 users
   - All should show as "🟢 Online"
   - Participant count should show 3

✅ **Chat is working in real-time!**

---

### Scenario 2: Test Countdown Timer

1. **In any window**
   - Look at the left sidebar
   - You should see "Time Until Draw" with countdown
   - Timer shows: Days : Hours : Minutes : Seconds
   - Timer should be counting down each second

✅ **Countdown timer is working!**

---

### Scenario 3: Test Secret Santa Drawing

#### Step 1: Trigger the Draw

1. **In Alice's window (or any window)**
   - Look for "Trigger Draw (Admin)" button
   - Click it
   - Confirmation dialog appears
   - Click "OK" to confirm

#### Step 2: See Draw Notification

1. **All 3 windows** should show:
   - Alert message: "Names have been drawn! Click 'Reveal My Assignment' to see who you got."
   - The countdown timer changes to show "🎉 Names Drawn!"
   - A new button appears: "Reveal My Assignment"

#### Step 3: Reveal Assignments

1. **In Alice's window**
   - Click "Reveal My Assignment"
   - You see: "You need to give a gift to: [Bob or Charlie]"

2. **In Bob's window**
   - Click "Reveal My Assignment"
   - You see: "You need to give a gift to: [Alice or Charlie]"

3. **In Charlie's window**
   - Click "Reveal My Assignment"
   - You see: "You need to give a gift to: [Alice or Bob]"

✅ **Secret Santa drawing is working!**
✅ **Each person has exactly one assignment!**
✅ **No one got themselves!**

---

### Scenario 4: Test Online Status

1. **All 3 windows open**
   - Look at "Participants" list on left
   - All 3 should show "🟢 Online"
   - Count shows "🟢 3 Online"

2. **Close Bob's window**
   - Alice and Charlie's windows should update
   - Bob's status changes to "⚫ Offline"
   - Count changes to "🟢 2 Online"

3. **Refresh Alice's window** (F5)
   - Still shows Bob as offline
   - Charlie still shows as online

✅ **Online status tracking works!**

---

## 📊 Testing Checklist

Use this checklist to verify all features:

### Authentication ✅
- [ ] Alice can sign up with email/username/password
- [ ] Bob can sign up separately
- [ ] Charlie can sign up separately
- [ ] Each user gets unique session
- [ ] Can login with username and password
- [ ] Can logout

### Event Management ✅
- [ ] All 3 users join same event
- [ ] Participant list shows all 3
- [ ] Online count is accurate
- [ ] Status updates in real-time

### Chat ✅
- [ ] Messages appear in all windows
- [ ] Sender name is shown
- [ ] Timestamp is displayed
- [ ] Empty message rejected
- [ ] Long message rejected (>500 chars)
- [ ] Real-time delivery (no refresh needed)

### Countdown Timer ✅
- [ ] Timer displays (DD:HH:MM:SS)
- [ ] Updates every second
- [ ] Shows days, hours, minutes, seconds
- [ ] Synced across all 3 windows

### Secret Santa Drawing ✅
- [ ] Admin can trigger draw
- [ ] All 3 get notification
- [ ] Timer shows "Names Drawn!"
- [ ] Each user gets assignment
- [ ] No self-assignments
- [ ] Recipients are different for each person

### Reveal ✅
- [ ] Can't reveal before draw
- [ ] Can reveal after draw
- [ ] See correct recipient name
- [ ] Only your assignment shown

### UI/UX ✅
- [ ] Dashboard loads
- [ ] Chat panel is visible
- [ ] Timer display is clear
- [ ] Participant list shows all
- [ ] Buttons are clickable
- [ ] Messages update in real-time
- [ ] No errors in console

---

## 🔄 Repeat Testing

### Test Multiple Draws

1. **Make new event** (Reset database or clear data)
2. **Create 3 new users with different names**
3. **Trigger draw again**
4. **Verify different assignments**

### Test with 5+ Users

1. Create 5 or more users (open more incognito windows)
2. Trigger draw
3. Verify all get unique assignments
4. Verify no self-assignments

---

## 🛠️ Troubleshooting During Testing

### Messages Not Appearing?
- Check backend is running: `cd backend && npm run dev`
- Check browser console (F12) for errors
- Try refreshing (F5)

### Can't Sign Up?
- Check email/username not already used
- Password must be 8+ characters
- Username must be 3-20 chars, alphanumeric + underscore

### Draw Not Triggering?
- At least 3 participants needed
- MongoDB must be running
- Check backend logs for errors

### Timer Not Updating?
- Check WebSocket connection (F12 > Network)
- Refresh page
- Restart backend

### Users Not Appearing?
- Refresh the page
- Check backend is running
- Verify MongoDB has data

---

## 📝 Test Report Template

After testing, fill out this report:

```
TEST REPORT - Secret Santa Platform
Date: _______________
Tester: _______________

Users Created:
- [ ] Alice Johnson (alice123)
- [ ] Bob Smith (bob456)
- [ ] Charlie Brown (charlie789)

Features Tested:
- [ ] Signup & Login (3 users)
- [ ] Chat messaging (real-time)
- [ ] Countdown timer (ticking)
- [ ] Participant list (online status)
- [ ] Secret Santa draw (triggered)
- [ ] Assignment reveal (3 different assignments)

Issues Found:
[List any bugs or problems]

Working Well:
[List what works great]

Suggestions:
[Any improvements to suggest]

Overall Status: [ ] PASS [ ] FAIL
```

---

## 🎮 Advanced Testing

### Test Rapid Messages
1. Send 10+ messages in succession
2. Verify all appear
3. Check order is correct

### Test Disconnection
1. Close browser window suddenly
2. Watch other windows update status
3. Reopen same user - check relogin works

### Test Different Browsers
1. Test in Chrome
2. Test in Firefox
3. Test in Edge
4. Verify consistency

### Test Mobile (if available)
1. Test on phone/tablet
2. Verify responsive design
3. Verify touch interactions work

---

## 📊 Sample Test Results

### Expected Results After Draw:

**Alice's Assignment:**
- Recipient: Bob or Charlie (50% each)
- Can't be Alice

**Bob's Assignment:**
- Recipient: Alice or Charlie (50% each)
- Can't be Bob

**Charlie's Assignment:**
- Recipient: Alice or Bob (50% each)
- Can't be Charlie

### Possible Outcomes (3 Users):

**Outcome 1:**
- Alice → Bob
- Bob → Charlie
- Charlie → Alice

**Outcome 2:**
- Alice → Charlie
- Bob → Alice
- Charlie → Bob

---

## ✅ Success Criteria

The platform is working correctly when:

✅ 3 users can sign up independently
✅ All 3 see each other in participants
✅ All 3 can send messages in real-time
✅ Countdown updates every second
✅ Draw completes without errors
✅ Each user gets one assignment
✅ No user is assigned to themselves
✅ All users notified when draw happens
✅ Users can reveal assignments
✅ Status updates when user disconnects

---

## 🎊 Testing Complete!

Once you've verified all features work with 3 test users, the platform is ready for:

✅ Real usage with actual users
✅ Production deployment
✅ Inviting real participants
✅ Actual Secret Santa events!

---

## 📞 Need Help?

If something doesn't work:

1. Check **INSTALLATION_COMPLETE.md** for setup issues
2. Check **README.md** for API reference
3. Check browser console (F12) for JavaScript errors
4. Check backend logs for server errors
5. Restart MongoDB, backend, and frontend

---

**Happy Testing! 🎉**

Remember: This is a fully functional platform ready for real use!
