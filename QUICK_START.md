# FocusFlow - Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the App
```bash
npm start
```

Then press:
- `i` for iOS simulator
- `a` for Android emulator
- Scan QR code with Expo Go app on your phone

## 📱 App Overview

### Home Screen
- View today's progress
- See your 3 tasks
- Get smart suggestions
- Quick actions to timer and routines

### Tasks Screen
- Add new tasks (max 3 per day)
- Use voice input (🎤 button)
- Swipe right to complete
- Swipe left to delete

### Timer Screen
- Choose duration: 10/25/45 minutes
- Start focus session
- Pause/resume/stop controls
- Visual progress circle

### Routines Screen
- View available routines
- Play routines step-by-step
- Default: Morning & Night routines

### Settings Screen
- Reset today's tasks
- View app info
- Feature list

## 🎯 Key Features

### Today's 3 Tasks
- Limited to 3 tasks to reduce overwhelm
- Auto-reset at midnight
- Swipe gestures for quick actions

### Voice-to-Task
- Tap microphone button
- Speak your task
- Automatically converts to text (needs speech-to-text service)

### Hyperfocus Timer
- Three preset durations
- Animated progress
- Notifications when done
- Haptic feedback

### Visual Routines
- Step-by-step guidance
- Big visuals and icons
- Progress tracking
- Skip option

### Smart Suggestions
- Time-based recommendations
- Incomplete task reminders
- Pattern-based suggestions

## 🛠️ Development

### Project Structure
```
src/
├── components/    # Reusable UI components
├── screens/       # App screens
├── stores/        # Zustand state management
├── types/         # TypeScript types
└── utils/         # Helper functions
```

### Key Files
- `App.tsx` - Main app with navigation
- `src/stores/` - State management (Zustand)
- `src/screens/` - All app screens
- `src/components/` - Reusable components

### State Management
- **Tasks**: `useTasksStore`
- **Timer**: `useTimerStore`
- **Routines**: `useRoutinesStore`
- **Suggestions**: `useSuggestionsStore`

## 📝 Notes

### Speech-to-Text
Currently uses placeholder. To implement:
1. Choose service (Google Cloud Speech, AWS Transcribe)
2. Update `src/components/VoiceButton.tsx`
3. Process audio and get transcript

### Permissions
App needs:
- Microphone (for voice input)
- Notifications (for timer alerts)

### Data Storage
- Tasks, routines stored in AsyncStorage
- Persists between app restarts
- Auto-reset at midnight

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### TypeScript Errors
```bash
npx tsc --noEmit
```

### Dependency Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Documentation

- `README.md` - Full documentation
- `SETUP.md` - Detailed setup instructions
- `FEATURES.md` - Feature documentation

## 🎨 Design

- **Colors**: Calming indigo and purple palette
- **Typography**: Large, readable fonts
- **Buttons**: Big, easy to tap
- **Animations**: Smooth, gentle transitions

## ✅ Testing Checklist

- [ ] Add tasks (max 3)
- [ ] Complete task (swipe right)
- [ ] Delete task (swipe left)
- [ ] Start timer
- [ ] Pause/resume timer
- [ ] View routines
- [ ] Play routine step-by-step
- [ ] Check suggestions on home
- [ ] Reset tasks in settings

## 🚧 Future Work

- Real speech-to-text
- Routine creation UI
- Statistics and insights
- Cloud sync
- More customization

---

**Happy Coding! 🎉**

