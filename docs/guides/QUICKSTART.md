# 🎁 Secret Santa v2.0 - Quick Start Guide

## What's New?

The Secret Santa app now includes **Role-Based Access Control** with three user roles:
- **👑 Admin**: Event organizer who can manage users and assign roles
- **🎁 Participant**: Active members who receive gift assignments
- **👁️ Viewer**: Observers who can chat but don't participate in the exchange

---

## Getting Started

### 1. Sign Up Process

When you create an account, you'll now see a **role selection screen**:

```
How would you like to participate?
○ 🎁 Participant          ← Default (selected)
   Join the gift exchange
○ 👁️ Viewer
   Watch without participating
```

**Special Note**: The **first person to sign up** automatically becomes the **Admin** (👑) regardless of their selection. They'll see a welcome message!

---

## User Roles Explained

### 👑 Admin Role
**What you can do:**
- ✅ Access the Admin Dashboard (`/admin/dashboard`)
- ✅ View all registered users
- ✅ Change user roles (Participant ↔ Viewer)
- ✅ See event statistics
- ✅ Participate in the gift exchange (get assigned a person)
- ✅ Send and receive chat messages
- ✅ View online/offline statuses

**Restrictions:**
- ❌ Cannot change your own role (prevents lockout)
- ❌ Cannot demote yourself

### 🎁 Participant Role
**What you can do:**
- ✅ Get assigned a person in the Secret Santa draw
- ✅ View and reveal your assignment
- ✅ Send and receive chat messages
- ✅ View all online/offline statuses
- ✅ See countdown timer

**Restrictions:**
- ❌ Cannot access the Admin Dashboard
- ❌ Cannot modify user roles
- ❌ Cannot view other participants' assignments

### 👁️ Viewer Role
**What you can do:**
- ✅ Send and receive chat messages
- ✅ View all online/offline statuses
- ✅ See countdown timer
- ✅ Watch the event unfold

**Restrictions:**
- ❌ Does NOT get assigned anyone in the draw
- ❌ Does NOT receive an assignment
- ❌ Cannot access the Admin Dashboard
- ❌ Cannot modify user roles

**Use Cases for Viewer:**
- Partners/spouses who aren't part of the group
- People who can't afford to participate
- Guests who want to watch the excitement
- People joining after the draw is complete

---

## Admin Dashboard Guide

### Accessing the Dashboard
1. **Sign up as the first user** (automatically becomes Admin)
2. Look for the **👑 Admin Panel** button in the header (top-right)
3. Click it to go to `/admin/dashboard`

### Dashboard Features

#### Tab 1: User Management
Shows a table of all users with:
- **Name**: User's full name
- **Username**: @ mention
- **Email**: Contact info
- **Role**: Current role with badge (👑 🎁 👁️)
- **Status**: Online (🟢) or Offline (⚪)
- **Actions**: Button to change role

#### Sorting Options
Click any of these to sort the user list:
- **Sort by Role** - Admin first, then Participants, then Viewers
- **Sort by Name** - Alphabetically (A-Z)
- **Sort by Status** - Online users first

#### Changing User Roles
1. Find the user in the table
2. Click **"Change Role"** button
3. Select new role in the modal dialog
4. Review any warnings (e.g., if draw already happened)
5. Click **"Confirm Change"**
6. **Instant update**: User sees notification real-time! 🚀

#### Tab 2: Event Overview
Shows statistics including:
- **Event Title**: Name of your event
- **Draw Status**: Not Started / Completed
- **Draw DateTime**: When the gift exchange will happen
- **User Statistics**:
  - 👑 Admin: 1
  - 🎁 Participants: 10
  - 👁️ Viewers: 4
  - Total: 15 users

---

## How the Drawing Works (New!)

### Before Drawing
- Only **Admin** and **Participant** roles are included
- **Viewers are completely excluded**
- System checks: minimum 3 active participants required

### During Drawing
- Draw happens on schedule (countdown timer)
- Admin can also manually trigger it
- Each participant gets assigned ONE person to give a gift to

### After Drawing
- **Participants** see message: "Secret Santa draw complete! Click to reveal your assignment."
- **Viewers** see message: "Draw completed! Participants have received their assignments."
- Participants click "Reveal My Assignment" to see who they got

---

## Real-Time Updates ⚡

**Everything updates instantly!** (no refresh needed)

### What's Real-Time:
- ✅ When someone comes online/goes offline
- ✅ When a new user joins
- ✅ When an admin changes someone's role
- ✅ When the draw completes
- ✅ Chat messages
- ✅ Countdown timer

### How It Works:
Behind the scenes, the app uses **WebSocket technology** to instantly push updates to all connected users. This means:
- Everyone sees role changes immediately
- No waiting for page refresh
- Super fast and responsive

---

## Edge Cases & Special Situations

### What if the first user signs up as "Viewer"?
✅ They're still automatically promoted to **Admin**. The system needs an admin to run the event!

### What if I'm Admin and try to change my own role?
❌ You can't! The system prevents this to avoid locking out the event organizer.

### What if there are less than 3 active participants?
❌ The draw won't happen. You need at least 3 Participants or Admins to run Secret Santa.

### What if someone changes from Participant to Viewer AFTER the draw?
⚠️ The system warns you that:
- Their assignment will be removed
- Their giver will be reassigned
- This cannot be undone

### What if I join after the draw already happened?
- If you're a **Participant**: You won't get an assignment (draw already happened)
- If you're a **Viewer**: You can still watch and chat!

---

## Tips & Best Practices

### 📋 For Event Organizers (Admins)
1. **Invite everyone** before the scheduled draw time
2. **Use Admin Dashboard** to monitor who's coming
3. **Consider who needs to participate** vs who just wants to watch
4. **Check online status** before triggering draw (make sure people are ready)
5. **Set a reasonable draw time** (give people time to sign up)

### 👥 For Participants
1. **Sign up early** so you get your role assigned
2. **Come online** before the draw happens
3. **Reveal your assignment** after the draw completes
4. **Keep it a secret** (don't tell who you got!)

### 👀 For Viewers
1. **Join to watch** without commitment
2. **Participate in chat** and enjoy the excitement
3. **Ask questions** to admins via chat
4. **Switch to Participant** anytime (if you change your mind)
   - (Ask admin to change your role)

---

## Troubleshooting

### "I'm not seeing the Admin Panel button"
- You're not an Admin
- Only the first user becomes Admin automatically
- Contact your event organizer if you need access

### "Role change isn't showing up for me"
- The system sends a notification
- Check the alert/popup that appeared
- Page might not have refreshed - try reloading
- Check your role badge (should show updated role)

### "I can't change my own role"
- This is intentional! Prevents admin from locking themselves out
- Ask another admin if there are multiple admins
- Contact system owner as last resort

### "Draw won't happen - getting error"
- Check that you have **at least 3 active Participants/Admins**
- Viewers don't count toward this minimum
- Make sure participants are online (though not required)

---

## FAQ

**Q: Can I have multiple admins?**
A: Currently, only one admin. Future versions will support multiple admins.

**Q: If someone leaves, can I delete them?**
A: Not in this version. You can change them to Viewer if they're taking up a slot.

**Q: Can viewers see assignments?**
A: No! Only the person who received the assignment and the person who gave it know.

**Q: What if the draw happens at a bad time?**
A: Admins can schedule a specific time, or trigger it manually whenever ready.

**Q: Can I change my role after signing up?**
A: Only if an Admin changes it for you via the dashboard.

**Q: Will my role be remembered if I log out?**
A: Yes! It's stored in your account.

---

## Getting Help

- **Technical Issues**: Check this guide first
- **Questions About Roles**: Refer to the "User Roles Explained" section
- **Report a Bug**: Contact your event organizer or system owner
- **Feature Requests**: Let us know what you'd like!

---

## What's Coming Next?

In future versions (v2.1+):
- 📧 Email notifications for role changes
- 📊 More detailed event statistics
- 👥 Multiple admin support
- 🔐 Additional security features
- 📱 Improved mobile experience

---

**Last Updated**: December 14, 2024
**Version**: 2.0 (Initial Release with Roles)

Enjoy your Secret Santa event! 🎉🎁
