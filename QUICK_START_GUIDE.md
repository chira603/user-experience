# 🚀 Lumi Dashboard - Quick Start Guide

## Welcome to Your Complete Study Management System!

---

## 🎯 **Getting Started (5 Minutes)**

### Step 1: Launch the App
```bash
# If server isn't running:
cd /home/chirag/Education/User
python3 -m http.server 8000

# Then open in browser:
http://localhost:8000/dashboard.html
```

### Step 2: First-Time Welcome
- A **welcome tutorial** will automatically appear
- Click through 5 steps to learn the interface
- Skip anytime with "Skip Tutorial" button
- Restart later: Press **?** → Click "Restart Tutorial"

### Step 3: Activate Your Beacon
1. Select a **subject** from the dropdown (e.g., Mathematics)
2. Click a **status mode** (Available, Busy, Break, or Offline)
3. Click **"Activate Beacon"** button
4. Watch the beacon glow and start pulsing! 🎯

---

## 🗺️ **Campus Pulse Map - Real-Time Activity**

### What It Does
Shows where students are studying right now across campus

### How to Use
1. **View Zones** - See 4 campus zones with live student counts
2. **Filter Zones** - Click filter buttons (All, Library, Cafeteria, etc.)
3. **Click Any Zone** - Opens detailed modal showing:
   - Active students right now
   - Top subjects being studied
   - Peak activity times
   - List of active students with subjects

### Pro Tips
- Zones **update every 5 seconds** automatically
- **Opacity changes** based on time of day (libraries brighter during day)
- Click students in zone details to send study requests (future feature)

---

## 👥 **Study Groups - Find & Join Groups**

### Finding Groups
- **5 active groups** displayed on dashboard
- See: Group name, subject, location, time started, member count

### Joining a Group
1. Click **"View Details"** to see full group info
2. Check members, capacity, and location
3. Click **"Join Group"** - see loading animation
4. Success! You're now a member ✅

### Group Chat
1. After joining, click **"Open Chat"** or **"View Details"** → **"Open Chat"**
2. Type messages in the input box
3. Press **Enter** or click **send icon**
4. Watch for simulated group responses
5. Chat saves your messages!

### Group Features
- **Avatar Stacks** - See member profile pictures
- **Capacity Tracking** - "3/6 members" shows availability
- **Live Updates** - Groups update as members join
- **Location Info** - Exact campus location displayed

---

## 🎯 **My Beacon - Study Sessions**

### Starting a Session
1. Select subject + status
2. Click "Activate Beacon"
3. **Session timer starts** automatically!
4. Timer shows in beacon info: "Session: 00:15:30"

### During Your Session
- **Milestone Notifications** appear at:
  - 15 minutes: "🎉 15 minutes of focused study!"
  - 30 minutes: "🔥 30 minutes! You're on fire!"
  - 60 minutes: "🏆 1 hour completed! Amazing focus!"

### Ending a Session
1. Click **"Deactivate"** button
2. Beautiful **session summary** appears showing:
   - Total study time
   - Subject studied
   - Current streak
   - Total lifetime study hours

### Streak System
- Study **daily** to build your streak 🔥
- Streak saves automatically
- Miss a day = Streak resets to 1
- View detailed streak analytics by clicking **Streak stat card**

---

## 🔔 **Notifications - Stay Updated**

### Notification Center
1. Click **bell icon** in top-right
2. See all your notifications in one place
3. **Unread count badge** shows how many new notifications

### Managing Notifications
- **Filter** - Click tabs: All, Unread, Success, Info, Warning, Error
- **Mark as Read** - Click any notification
- **Delete** - Click trash icon on individual notifications
- **Mark All Read** - Button at top of notification center
- **Clear All** - Removes all notifications (with confirmation)

### Notification Types
- **Proximity Matches** - "Someone nearby studying same subject!"
- **Group Updates** - "Alex joined your study group"
- **Study Reminders** - "Take a break?" after long sessions
- **Achievements** - "Week Warrior badge unlocked!"
- **System** - Welcome messages and tips

### Toast Notifications
- **Auto-appear** in top-right corner
- **Click toast** to open notification center
- **Click X** to dismiss
- **Auto-dismiss** after 5 seconds
- **Vibrates** on mobile devices

---

## 📊 **Analytics - Track Your Progress**

### Accessing Analytics
Click **any stat card** on dashboard:
- **Day Streak Card** → Streak analytics with weekly chart
- **Study Partners Card** → General progress with achievements
- **Study Hours Card** → Subject distribution and weekly goal
- **Karma Points Card** → Achievements and badges

### Streak Analytics
- **Weekly Bar Chart** - See daily study minutes
- **Current Streak** - Days in a row
- **Best Streak** - Your personal record
- **Total Study Days** - Lifetime count
- **Average Session** - Mean session length

### Study Time Analytics
- **Subject Distribution** - Colored progress bars showing time per subject
- **Weekly Goal Progress** - Track toward 30-hour weekly goal
- **Daily/Weekly/All-Time Stats** - Comprehensive breakdown
- **Productivity Score** - Compare to campus average

### Achievements
- **Week Warrior** - 7 days in a row
- **Subject Master** - 10+ hours in one subject
- **Team Player** - Joined 5+ study groups
- **Early Bird** - Studied before 8 AM 3 times

---

## ⌨️ **Keyboard Shortcuts - Power User Mode**

### Essential Shortcuts
| Shortcut | Action |
|----------|--------|
| **?** | Show all keyboard shortcuts |
| **Alt + B** | Toggle beacon on/off |
| **Alt + S** | Focus search bar |
| **Esc** | Close any modal |

### Quick Status Changes
| Shortcut | Status |
|----------|--------|
| **Alt + 1** | Set to Available (Green) |
| **Alt + 2** | Set to Busy (Red) |
| **Alt + 3** | Set to Break (Yellow) |
| **Alt + 4** | Set to Offline (Gray) |

### Viewing Shortcuts
Press **?** anytime to see beautiful help modal with all shortcuts!

---

## 🎨 **Interactive Features - Click Everything!**

### What's Clickable?
- ✅ **All Buttons** - Join Group, Activate Beacon, etc.
- ✅ **All Cards** - Stat cards, feature cards, etc.
- ✅ **Campus Zones** - Click for detailed info
- ✅ **Study Groups** - View details, join, chat
- ✅ **Notifications** - Mark read, delete, filter
- ✅ **Profile Icon** - Settings and preferences (future)
- ✅ **Search Bar** - Press Alt+S or click to focus

### Visual Feedback
Every interaction has:
- **Hover effects** - Color changes, shadows
- **Click animations** - Scale, ripple effects
- **Loading states** - Spinners during actions
- **Success animations** - Checkmarks, color changes
- **Haptic feedback** - Vibration on mobile

---

## 💾 **Data Persistence - Your Progress is Saved**

### What's Saved Automatically
- ✅ **Study Streak** - Validated daily
- ✅ **Total Study Minutes** - Lifetime accumulation
- ✅ **Subject History** - Per-subject tracking
- ✅ **Notifications** - Last 50 notifications
- ✅ **Tutorial Status** - Won't show again
- ✅ **Analytics Data** - Daily/weekly patterns

### Viewing Your Data
Open browser console and type:
```javascript
window.lumiState
```
See all your app data!

---

## 🔍 **Testing Checklist - Try Everything!**

### ✅ Beacon Features
- [ ] Activate beacon with subject + status
- [ ] Watch session timer count up
- [ ] Get milestone notification at 15 minutes
- [ ] Deactivate and see session summary
- [ ] Check streak updated

### ✅ Campus Pulse
- [ ] Click any campus zone
- [ ] See active students and subjects
- [ ] Try filtering zones
- [ ] Watch counts update after 5 seconds

### ✅ Study Groups
- [ ] Join a study group
- [ ] View group details
- [ ] Open group chat
- [ ] Send a message
- [ ] See simulated response

### ✅ Notifications
- [ ] Click bell icon
- [ ] Filter by Unread
- [ ] Mark notification as read
- [ ] Delete a notification
- [ ] Click "Mark all read"

### ✅ Analytics
- [ ] Click Streak card
- [ ] View weekly chart
- [ ] Click Study Hours card
- [ ] See subject distribution
- [ ] Check weekly goal progress

### ✅ Keyboard Shortcuts
- [ ] Press **?** to view shortcuts
- [ ] Try **Alt + B** to toggle beacon
- [ ] Use **Alt + 1** to quick-set status
- [ ] Press **Esc** to close modal

---

## 🎯 **Daily Workflow Example**

### Morning (8:00 AM)
1. Open dashboard
2. Check notifications (bell icon)
3. View Campus Pulse to see where people are studying
4. Select subject: "Mathematics"
5. Set status: Available (Alt + 1)
6. Activate beacon
7. Join a study group at Library

### During Study (8:15 AM)
- Session timer running
- Get 15-minute milestone notification
- Open group chat to ask questions
- Receive proximity match notification
- Continue studying...

### Mid-Session (9:00 AM)
- Get 60-minute milestone notification! 🏆
- Take a break
- Set status to Break (Alt + 3)
- Check analytics dashboard
- See 60 minutes logged

### End of Day (6:00 PM)
- Deactivate beacon
- View session summary: 4 hours studied!
- Check streak: Now 13 days! 🔥
- View analytics: Subject distribution updated
- Tomorrow goal: Study earlier for "Early Bird" achievement

---

## 🎨 **Customization Tips**

### Theme Colors
All colors use CSS variables in `css/dashboard.css`:
```css
--primary: #6366f1    /* Indigo */
--secondary: #8b5cf6  /* Purple */
--success: #10b981    /* Green */
--error: #ef4444      /* Red */
```

### Modify Notifications
In `js/dashboard.js`, find `addNotification()`:
```javascript
addNotification('Custom Title', 'Custom message', 'success', 'high');
```

### Debug Mode
```javascript
// In browser console:
window.lumiState.beaconActive = true;
window.lumiState.studyStreak = 100;
localStorage.clear(); // Reset all data
```

---

## 🐛 **Troubleshooting**

### Beacon Won't Activate
- Make sure subject is selected
- Make sure status mode is selected
- Check console for errors (F12)

### Timer Not Showing
- Refresh page
- Check if beacon is active
- Look in beacon info section

### Notifications Not Appearing
- Check notification center (bell icon)
- Notifications generate every minute when beacon active
- Try activating beacon first

### Data Not Saving
- Check if localStorage is enabled
- Open console and type `localStorage.getItem('lumi_study_streak')`
- Clear cache if needed

### Tutorial Not Appearing
- Clear localStorage: `localStorage.removeItem('lumi_tutorial_completed')`
- Refresh page

---

## 🎓 **Pro Tips & Secrets**

### Easter Eggs
1. Open browser console (F12)
2. See colorful welcome message
3. Access state: `window.lumiState`

### Productivity Hacks
- Use **Alt + B** for quick beacon toggle
- Set weekly goal in analytics
- Join groups early for best spots
- Study same time daily for streaks
- Check Campus Pulse for quiet zones

### Hidden Features
- Click stat cards for detailed analytics
- Hover over notifications for delete button
- Press ? anytime for shortcuts
- Click toast notifications to open center
- Chat messages auto-respond with AI simulation

---

## 📚 **Additional Resources**

### Documentation Files
- `README.md` - Project overview
- `FEATURES_COMPLETE.md` - Complete feature list
- `PROJECT_SUMMARY.md` - Technical details
- `FILE_INDEX.md` - File structure

### Support
- Check console for debug info
- Review `js/dashboard.js` for logic
- Modify `css/dashboard.css` for styling
- Read original research: `Study Group Project Design Brief.pdf`

---

## 🎉 **You're Ready!**

All features are now active and ready to use. The Lumi dashboard is a complete study management system with:

✅ Real-time campus activity tracking  
✅ Study group formation and chat  
✅ Personal beacon with session tracking  
✅ Comprehensive notification system  
✅ Detailed analytics and insights  
✅ Keyboard shortcuts and power features  

**Happy Studying! 🚀**

---

Created: November 23, 2025  
Version: 2.0 Complete  
Status: 🎯 Ready for Production
