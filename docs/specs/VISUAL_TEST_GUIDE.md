# Visual Testing Guide - Secret Santa Platform

## 📸 What You Should See

This guide shows you exactly what the app should look like at each step.

---

## 🔑 Step 1: Login/Signup Page

When you open `http://localhost:5173`, you should see:

```
┌─────────────────────────────────────┐
│                                     │
│            🎁 Secret Santa          │
│                                     │
│         Welcome back!               │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Username                   │   │
│    │ [alice123           ]       │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Password                   │   │
│    │ [••••••••]                 │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │      Login                 │   │
│    └────────────────────────────┘   │
│                                     │
│  Don't have account? Sign up        │
│                                     │
└─────────────────────────────────────┘
```

**Colors:**
- Background: Purple gradient
- Card: White
- Button: Purple gradient
- Text: Black

---

## ✍️ Step 2: Signup Page

When you click "Sign up":

```
┌─────────────────────────────────────┐
│                                     │
│            🎁 Secret Santa          │
│                                     │
│            Join the fun!            │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Full Name                  │   │
│    │ [Alice Johnson      ]       │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Email                      │   │
│    │ [alice@example.com  ]      │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Username                   │   │
│    │ [alice123           ]       │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Password                   │   │
│    │ [••••••••]                 │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │ Confirm Password           │   │
│    │ [••••••••]                 │   │
│    └────────────────────────────┘   │
│                                     │
│    ┌────────────────────────────┐   │
│    │     Sign Up                │   │
│    └────────────────────────────┘   │
│                                     │
│  Already have account? Login        │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎯 Step 3: Main Dashboard

After signup/login, you see the main app:

```
┌─────────────────────────────────────────────────────────────────┐
│ 🎁 Secret Santa          Alice Johnson    [Logout]              │
├──────────────┬───────────────────────────────────────────────────┤
│              │                                                   │
│  ⏰ Time     │ 💬 Group Chat                                     │
│  Until Draw  │                                                   │
│              │ Alice Johnson: "Hi everyone!"                     │
│  DD:HH:MM:SS │ 11:45 AM                                         │
│              │                                                   │
│  ┌────────┐  │ Bob Smith: "Hey! 👋"                             │
│  │ ─────  │  │ 11:46 AM                                         │
│  │ ─────  │  │                                                   │
│  │ ─────  │  │ Charlie Brown: "Hello team!"                     │
│  │ ─────  │  │ 11:47 AM                                         │
│  └────────┘  │                                                   │
│              │ ┌─────────────────────────────┐                   │
│  🎁 Your     │ │ Type message...         Send │                 │
│  Assignment  │ └─────────────────────────────┘                   │
│              │                                                   │
│  Ready to    │                                                   │
│  Reveal?     │                                                   │
│              │                                                   │
│  [Reveal     │                                                   │
│   Assignment]│                                                   │
│              │                                                   │
│  👥 Partic.  │                                                   │
│  (3 Online)  │                                                   │
│              │                                                   │
│  🟢 Alice    │                                                   │
│  @alice123   │                                                   │
│              │                                                   │
│  🟢 Bob      │                                                   │
│  @bob456     │                                                   │
│              │                                                   │
│  🟢 Charlie  │                                                   │
│  @charlie789 │                                                   │
│              │                                                   │
└──────────────┴───────────────────────────────────────────────────┘
```

**Key Elements:**
- **Header**: Dark purple with white text
- **Sidebar**: 300px wide, white background with cards
- **Main Content**: Light purple background with chat panel
- **Chat Messages**:
  - Your messages: Purple bubble on right
  - Others' messages: White bubble on left
- **Buttons**: Purple gradient, rounded corners

---

## 📊 Countdown Timer (Before Draw)

In the sidebar, you should see:

```
┌────────────────────┐
│ Time Until Draw    │
│                    │
│  00 : 23 : 14 : 32 │
│  Days Hours Min Sec│
│                    │
│ Updates every sec  │
└────────────────────┘
```

---

## 📊 Countdown Timer (After Draw)

After drawing, the timer changes:

```
┌────────────────────┐
│                    │
│    🎉 Names Drawn! │
│                    │
│  The Secret Santa  │
│  drawing is        │
│  complete!         │
│                    │
└────────────────────┘
```

---

## 🎁 Assignment Section (Before Draw)

```
┌────────────────────┐
│ ⏳ Waiting for Draw │
│                    │
│ The Secret Santa   │
│ draw has not been  │
│ triggered yet.     │
│ Check back at the  │
│ scheduled time!    │
│                    │
│ [Trigger Draw]     │
│ (Admin)            │
└────────────────────┘
```

---

## 🎁 Assignment Section (Ready to Reveal)

After draw is triggered:

```
┌────────────────────┐
│ 🎁 Ready to Reveal?│
│                    │
│ Click the button   │
│ below to see who   │
│ you're buying a    │
│ gift for!          │
│                    │
│ ┌────────────────┐ │
│ │ Reveal My      │ │
│ │ Assignment     │ │
│ └────────────────┘ │
└────────────────────┘
```

---

## 🎁 Assignment Section (Revealed)

After clicking reveal:

```
┌────────────────────┐
│ 🎉 Your Assignment │
│                    │
│ You need to give a │
│ gift to:           │
│                    │
│  ┌──────────────┐  │
│  │    Bob       │  │
│  │   Smith      │  │
│  └──────────────┘  │
│                    │
│ Revealed: 12/14/25 │
└────────────────────┘
```

---

## 👥 Participants List

Should show all users:

```
┌────────────────────┐
│ 👥 Participants(3) │
│ 🟢 3 Online        │
│                    │
│ ┌────────────────┐ │
│ │ 👤 Alice J...  │ │
│ │ @alice123   🟢 │ │
│ └────────────────┘ │
│                    │
│ ┌────────────────┐ │
│ │ 👤 Bob Smith   │ │
│ │ @bob456     🟢 │ │
│ └────────────────┘ │
│                    │
│ ┌────────────────┐ │
│ │ 👤 Charlie B...|  │
│ │ @charlie789 🟢 │ │
│ └────────────────┘ │
└────────────────────┘
```

**Status Indicators:**
- 🟢 = Online (bright green circle)
- ⚫ = Offline (gray circle)

---

## 💬 Chat Panel (Full View)

```
┌────────────────────────────────────────┐
│ 💬 Group Chat          [3 messages]    │
├────────────────────────────────────────┤
│                                        │
│ ┌──────────────────────────────────┐   │
│ │ Alice Johnson                    │   │
│ │ Hi everyone! 👋                  │   │
│ │ 11:45 AM                         │   │
│ └──────────────────────────────────┘   │
│                          (Purple box)  │
│                                        │
│              ┌──────────────────────┐  │
│              │ Bob Smith            │  │
│              │ Hey Alice! 🎉        │  │
│              │ 11:46 AM             │  │
│              └──────────────────────┘  │
│                      (White box)       │
│                                        │
│ ┌──────────────────────────────────┐   │
│ │ Charlie Brown                    │   │
│ │ Hello team! 🎁                   │   │
│ │ 11:47 AM                         │   │
│ └──────────────────────────────────┘   │
│                          (Purple box)  │
│                                        │
├────────────────────────────────────────┤
│ [Type your message...            Send] │
└────────────────────────────────────────┘
```

---

## 🎨 Color Scheme

| Element | Color | Hex |
|---------|-------|-----|
| Background | Purple Gradient | #667eea → #764ba2 |
| Cards | White | #FFFFFF |
| Text | Dark Gray | #333333 |
| Buttons | Purple Gradient | #667eea → #764ba2 |
| Your Messages | Purple | #667eea |
| Others' Messages | White with border | #FFFFFF |
| Online Status | Bright Green | 🟢 |
| Offline Status | Gray | ⚫ |
| Hover Effects | Slightly darker | - |

---

## 📱 Mobile View (Responsive)

On phone/tablet, layout changes:

```
┌─────────────────────┐
│ 🎁 Secret Santa     │
│ Alice    [Logout]   │
├─────────────────────┤
│                     │
│ 💬 Group Chat       │
│ [Messages appear]   │
│ [Type message...]   │
│                     │
├─────────────────────┤
│                     │
│ 👥 Participants     │
│ 🟢 3 Online         │
│ [User list]         │
│                     │
├─────────────────────┤
│                     │
│ ⏰ Time Until Draw   │
│ DD:HH:MM:SS         │
│                     │
├─────────────────────┤
│                     │
│ 🎁 Assignment       │
│ [Reveal button]     │
│                     │
└─────────────────────┘
```

---

## ✨ Animations & Transitions

You should see:

1. **Page Load**: Fade in smoothly
2. **Messages**: Slide up with fade-in
3. **Status Changes**: Quick update (no animation)
4. **Button Hover**: Slight shadow, color shift
5. **Messages Input**: Focus border highlight
6. **Countdown**: Numbers update smoothly
7. **Draw Notification**: Alert appears

---

## 🔄 Real-Time Updates

Watch for these updating without page refresh:

| Event | What Changes |
|-------|--------------|
| New message | Appears in chat instantly |
| User joins | Added to participant list |
| User leaves | Status changes to offline |
| Countdown | Numbers update every second |
| Draw triggered | Button changes, timer shows "Drawn!" |
| Assignment revealed | Shows recipient name |

---

## 🎯 Testing Checklist

Visual Elements to Verify:

- [ ] Header displays event name and user name
- [ ] Logout button visible and clickable
- [ ] Sidebar shows all 4 cards (Timer, Assignment, Participants, Chat)
- [ ] Chat panel shows messages in correct order
- [ ] Messages display sender name and timestamp
- [ ] Your messages are on the right, others on left
- [ ] Countdown timer shows DD:HH:MM:SS format
- [ ] Participants list shows all users with avatars
- [ ] Online status indicators are visible (🟢 or ⚫)
- [ ] Draw button visible before drawing
- [ ] Reveal button appears after drawing
- [ ] All colors match the purple gradient theme
- [ ] Text is readable (good contrast)
- [ ] Buttons are clickable and responsive
- [ ] Animations are smooth, not jarring
- [ ] No text overlapping or layout issues
- [ ] Responsive on desktop, tablet, mobile

---

## 🆘 Visual Issues to Watch For

| Issue | Should NOT See | Should See |
|-------|---|---|
| Layout | Broken, misaligned | Clean, organized |
| Text | Blurry, too small | Clear, readable |
| Colors | Washed out, wrong | Vibrant, consistent |
| Messages | Overlapping | Separated, spaced |
| Buttons | Unclickable area | Full button clickable |
| Chat | Doesn't scroll | Scrolls smoothly |
| Status | Stuck on "loading" | Updates instantly |
| Responsive | Squished on mobile | Adapts to screen |

---

## 📸 Screenshots

As you test, consider taking screenshots of:

1. Login page
2. Signup page
3. Dashboard with 3 users
4. Chat with messages
5. Draw completed notification
6. Assignments revealed
7. Mobile view (if testing)
8. Error messages (if any occur)

---

## 🎊 Perfect Visual Experience

When everything is working perfectly:

✅ Dashboard loads in < 1 second
✅ Messages appear instantly in chat
✅ Timer updates smoothly every second
✅ All colors display correctly
✅ Text is crisp and readable
✅ Buttons respond immediately
✅ No layout shifts or jumps
✅ Mobile view looks great
✅ All animations are smooth
✅ No visual glitches

---

**Once you see all these visual elements working perfectly, the platform is ready to use! 🎉**
