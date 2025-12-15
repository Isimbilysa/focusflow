# FocusFlow - ADHD-Friendly Productivity Assistant

FocusFlow ni app y'ubucuruzi yubatswe na React Native kugirango abantu bafite ADHD babafashe gukora imirimo yabo neza. App iha abakoresha ibikoresho byoroshye kandi byoroshye kugirango bakomeze gukora.

## Features

### 1. Today's 3 Tasks
- Sisitemu y'imikoro y'umunsi igaragaza gusa imikoro 3
- Koresha swipe kugirango wongere cyangwa ukure imikoro
- Animations zoroshye
- Reset buri munsi mu gitondo

### 2. Voice-to-Task
- Koresha mikrofoni kugirango wandike imikoro
- One-tap button
- Convert speech into task text
- Handle errors gracefully

### 3. Hyperfocus Timer
- Custom focus timer (10/25/45 minutes)
- Progress animation circle
- Local notifications when time is up
- Haptics when starting/stopping

### 4. Visual Routine Builder
- Create routines (Morning, Night, Study, etc.)
- Each routine has steps with icons and colors
- Swipeable carousel display
- Play mode: shows one step at a time

### 5. Context-Based Smart Suggestions
- Suggest tasks based on time of day
- Incomplete past tasks
- User patterns (frequently skipped tasks)

## Tech Stack

- **React Native** (latest)
- **TypeScript**
- **Expo**
- **Zustand** (state management)
- **React Navigation**
- **Reanimated** (animations)
- **AsyncStorage** (data persistence)
- **Expo SecureStore** (secure data)

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Run on iOS:**
```bash
npm run ios
```

4. **Run on Android:**
```bash
npm run android
```

## Project Structure

```
focusflow/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── TaskItem.tsx
│   │   ├── TimerCircle.tsx
│   │   └── VoiceButton.tsx
│   ├── screens/             # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── TasksScreen.tsx
│   │   ├── TimerScreen.tsx
│   │   ├── RoutinesScreen.tsx
│   │   ├── RoutineDetailScreen.tsx
│   │   ├── RoutinePlayScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── stores/              # Zustand stores
│   │   ├── tasksStore.ts
│   │   ├── timerStore.ts
│   │   ├── routinesStore.ts
│   │   └── suggestionsStore.ts
│   ├── types/               # TypeScript types
│   │   ├── index.ts
│   │   └── theme.ts
│   └── utils/               # Utility functions
│       ├── storage.ts
│       └── dateUtils.ts
├── App.tsx                  # Main app component
├── package.json
├── tsconfig.json
└── app.json
```

## Features Implementation

### Today's 3 Tasks
- Tasks are stored in AsyncStorage
- Automatically reset at midnight
- Swipe gestures to complete/delete
- Maximum 3 tasks per day

### Voice-to-Task
- Uses Expo AV for recording
- Placeholder for speech-to-text (needs integration with service like Google Cloud Speech)
- One-tap microphone button
- Error handling for permissions

### Hyperfocus Timer
- Three modes: 10, 25, 45 minutes
- Animated circular progress
- Local notifications on completion
- Haptic feedback
- Pause/resume functionality

### Visual Routine Builder
- Default routines included (Morning, Night)
- Each routine has multiple steps
- Step-by-step play mode
- Visual progress indicator

### Smart Suggestions
- Time-based suggestions (morning/evening)
- Incomplete task reminders
- Pattern-based suggestions (frequently skipped items)
- Rule-based system (ready for AI integration)

## Data Storage

- **AsyncStorage**: Used for tasks, routines, and user patterns
- **SecureStore**: Available for sensitive data (future use)
- **Automatic Reset**: Tasks reset daily at midnight

## UI/UX Design

- **Big buttons** for easy interaction
- **Minimal UI** to reduce distractions
- **Calming colors** (indigo, purple, soft tones)
- **Rounded cards** with gentle shadows
- **Smooth animations** using Reanimated
- **Accessible** font sizes and contrasts

## Development Notes

### Initial Setup
1. All configuration files are in place
2. TypeScript interfaces defined
3. Zustand stores implemented
4. Navigation structure ready
5. Reusable components created

### Testing
- Example data included in routines store
- Tasks can be added and managed
- Timer works with all modes
- Routines can be played step-by-step

### Future Enhancements
- Real speech-to-text integration
- AI-powered suggestions
- Routine creation UI
- Task categories
- Statistics and insights
- Cloud sync

## Permissions

The app requires:
- **Microphone**: For voice-to-task feature
- **Notifications**: For timer completion alerts

## License

Private project - All rights reserved

## Troubleshooting

### Cache Issues

If you encounter errors like `ENOENT: no such file or directory` or Metro bundler issues:

1. **Clear all caches:**
```bash
# Windows PowerShell
.\clear-cache.ps1

# Or manually:
npx expo start --clear
```

2. **Remove .expo directory:**
```bash
Remove-Item -Recurse -Force .expo
```

3. **Reinstall dependencies (if needed):**
```bash
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

### Common Errors

**Error: ENOENT: no such file or directory, mkdir '.expo\metro\externals\node:sea'**
- Solution: Run `.\clear-cache.ps1` or `npx expo start --clear`

**Error: PluginError: Failed to resolve plugin**
- Solution: Make sure `node_modules` is installed: `npm install`

**Error: No Android device found**
- Solution: Start Android emulator or connect a physical device

## Support

For issues or questions, please check the code comments or create an issue in the repository.

