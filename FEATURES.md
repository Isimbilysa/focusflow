# FocusFlow - Features Documentation

## 1. Today's 3 Tasks

### Description
A focused task management system that limits users to 3 tasks per day, reducing overwhelm and decision fatigue.

### Features
- **Daily Limit**: Maximum 3 tasks per day
- **Swipe Gestures**: 
  - Swipe right to mark complete
  - Swipe left to delete
- **Auto Reset**: Tasks reset automatically at midnight
- **Visual Feedback**: Animated swipe indicators
- **Persistence**: Tasks saved to AsyncStorage

### Usage
1. Navigate to "Tasks" tab
2. Enter task text or use voice input
3. Tap "Add Task" or use voice button
4. Swipe right on task to complete
5. Swipe left on task to delete

### Implementation
- **Store**: `src/stores/tasksStore.ts`
- **Component**: `src/components/TaskItem.tsx`
- **Screen**: `src/screens/TasksScreen.tsx`

---

## 2. Voice-to-Task

### Description
Convert speech to text and automatically create tasks using voice input.

### Features
- **One-Tap Recording**: Simple microphone button
- **Visual Feedback**: Button changes color when recording
- **Error Handling**: Graceful handling of permissions and errors
- **Processing State**: Shows loading during transcription

### Current Status
- ✅ Audio recording implemented
- ⚠️ Speech-to-text needs integration (placeholder)
- ✅ Error handling for permissions
- ✅ UI feedback during recording

### Usage
1. Tap the microphone button
2. Speak your task
3. Tap again to stop recording
4. Task is automatically added (when speech-to-text is integrated)

### Implementation
- **Component**: `src/components/VoiceButton.tsx`
- Uses Expo AV for recording
- Note: Requires speech-to-text service integration

---

## 3. Hyperfocus Timer

### Description
A customizable focus timer with multiple duration options and visual progress feedback.

### Features
- **Three Modes**:
  - Quick Focus: 10 minutes
  - Deep Work: 25 minutes
  - Hyperfocus: 45 minutes
- **Animated Progress**: Circular progress indicator
- **Notifications**: Local notification when timer completes
- **Haptic Feedback**: Vibration on start/stop/pause
- **Pause/Resume**: Full control over timer state

### Usage
1. Navigate to "Timer" tab
2. Select duration mode (10/25/45 min)
3. Tap "Start Focus"
4. Timer runs with visual progress
5. Pause, resume, or stop as needed
6. Notification appears when complete

### Implementation
- **Store**: `src/stores/timerStore.ts`
- **Component**: `src/components/TimerCircle.tsx`
- **Screen**: `src/screens/TimerScreen.tsx`
- Uses Expo Notifications and Haptics

---

## 4. Visual Routine Builder

### Description
Create and play step-by-step routines with visual guidance.

### Features
- **Default Routines**: Morning and Night routines included
- **Step-by-Step Play**: One step at a time display
- **Visual Progress**: Progress bar showing completion
- **Icons & Colors**: Each step has icon and color
- **Navigation**: Previous/Next buttons
- **Skip Option**: Can skip routine at any time

### Default Routines

#### Morning Routine
1. 🌅 Wake Up
2. 💧 Drink Water
3. 🧘 Meditate

#### Night Routine
1. 📝 Journal
2. 📚 Read
3. 😴 Sleep

### Usage
1. Navigate to "Routines" tab
2. View available routines
3. Tap "Play" on a routine
4. Follow steps one at a time
5. Use Previous/Next to navigate
6. Complete or skip routine

### Implementation
- **Store**: `src/stores/routinesStore.ts`
- **Screens**: 
  - `src/screens/RoutinesScreen.tsx`
  - `src/screens/RoutineDetailScreen.tsx`
  - `src/screens/RoutinePlayScreen.tsx`

---

## 5. Context-Based Smart Suggestions

### Description
Intelligent suggestions based on time of day, incomplete tasks, and user patterns.

### Features
- **Time-Based**: 
  - Morning: Suggests morning routines
  - Evening: Suggests night routines
- **Incomplete Tasks**: Reminds about unfinished tasks
- **Pattern Recognition**: Identifies frequently skipped items
- **Priority System**: Sorts suggestions by importance
- **Actionable**: Suggestions can trigger actions

### Suggestion Types

1. **Morning** (5 AM - 12 PM)
   - Suggests morning routines
   - Priority: High

2. **Evening** (5 PM - 11 PM)
   - Suggests night routines
   - Priority: High

3. **Incomplete Tasks**
   - Shows count of incomplete tasks
   - Priority: Medium

4. **Pattern-Based**
   - Items skipped 3+ times
   - Priority: Low

### Usage
1. Suggestions appear on Home screen
2. View suggestion message
3. Tap "Try it" to act on suggestion
4. Suggestions update based on context

### Implementation
- **Store**: `src/stores/suggestionsStore.ts`
- **Screen**: `src/screens/HomeScreen.tsx`
- Rule-based system (ready for AI integration)

---

## UI/UX Design Principles

### ADHD-Friendly Design
- **Big Buttons**: Easy to tap, reduce errors
- **Minimal UI**: Fewer distractions
- **Calming Colors**: Indigo, purple, soft tones
- **Rounded Cards**: Softer, less harsh
- **Smooth Animations**: Gentle transitions
- **Clear Typography**: Readable fonts and sizes
- **High Contrast**: Accessible color combinations

### Color Palette
- Primary: `#6366F1` (Indigo)
- Secondary: `#8B5CF6` (Purple)
- Accent: `#EC4899` (Pink)
- Success: `#10B981` (Green)
- Calm: `#A78BFA` (Light Purple)

### Typography
- Headings: Bold, large (32px, 24px, 20px)
- Body: Regular, readable (16px, 18px)
- Captions: Smaller (14px)

---

## Data Storage

### AsyncStorage
- Tasks
- Routines
- User patterns
- Last reset timestamp

### SecureStore (Available)
- Reserved for sensitive data
- Not currently used
- Ready for future features

### Auto-Reset
- Tasks reset at midnight
- Based on device time
- Checks on app launch

---

## Navigation Structure

```
Home (Tab)
├── Today's Progress
├── Today's 3 Tasks
├── Smart Suggestions
└── Quick Actions

Tasks (Tab)
├── Active Tasks
├── Completed Tasks
└── Add Task Form

Timer (Tab)
├── Mode Selection
├── Timer Circle
└── Controls

Routines (Tab)
├── Routines List
├── Routine Detail (Stack)
└── Routine Play (Stack)

Settings (Tab)
├── Task Management
├── About
└── Features Info
```

---

## Future Enhancements

### Planned Features
- [ ] Real speech-to-text integration
- [ ] Routine creation UI
- [ ] Task categories
- [ ] Statistics and insights
- [ ] Cloud sync
- [ ] Custom themes
- [ ] Reminders
- [ ] Task templates
- [ ] AI-powered suggestions
- [ ] Export/Import data

### Technical Improvements
- [ ] Unit tests
- [ ] E2E tests
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Internationalization
- [ ] Dark mode

