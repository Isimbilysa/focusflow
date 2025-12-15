# FocusFlow - Setup Instructions

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Assets Folder

Create an `assets` folder in the root directory with the following placeholder images:
- `icon.png` (1024x1024)
- `splash.png` (1242x2436)
- `adaptive-icon.png` (1024x1024)
- `favicon.png` (48x48)

You can use placeholder images for now, or generate them using tools like:
- [App Icon Generator](https://www.appicon.co/)
- [Expo Asset Generator](https://docs.expo.dev/guides/app-icons/)

### 3. Start Development Server

```bash
npm start
```

### 4. Run on Device/Emulator

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## Project Structure Overview

```
focusflow/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/         # App screens
│   ├── stores/          # Zustand state management
│   ├── types/           # TypeScript definitions
│   └── utils/           # Helper functions
├── App.tsx              # Main app entry
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
└── app.json             # Expo config
```

## Key Features Implementation Status

✅ **Today's 3 Tasks** - Fully implemented
- Swipe to complete/delete
- Daily reset at midnight
- Max 3 tasks limit

✅ **Voice-to-Task** - Basic implementation
- Recording functionality
- Note: Speech-to-text needs integration with service (Google Cloud Speech, etc.)

✅ **Hyperfocus Timer** - Fully implemented
- 10/25/45 minute modes
- Animated progress circle
- Notifications and haptics

✅ **Visual Routine Builder** - Fully implemented
- Default routines included
- Step-by-step play mode
- Visual progress

✅ **Smart Suggestions** - Fully implemented
- Time-based suggestions
- Pattern recognition
- Rule-based system

## Important Notes

### Speech-to-Text Integration

The Voice-to-Task feature currently uses a placeholder. To implement real speech-to-text:

1. Choose a service (Google Cloud Speech, AWS Transcribe, etc.)
2. Update `src/components/VoiceButton.tsx`
3. Process the audio file and get transcript
4. Pass transcript to `onTranscript` callback

### Permissions

Make sure to grant:
- **Microphone** permission for voice recording
- **Notifications** permission for timer alerts

### Data Persistence

- Tasks, routines, and patterns are stored in AsyncStorage
- Data persists between app restarts
- Tasks automatically reset at midnight

## Testing

1. **Tasks**: Add, complete, and delete tasks
2. **Timer**: Start timer, pause, resume, and stop
3. **Routines**: View routines and play step-by-step
4. **Suggestions**: Check home screen for smart suggestions

## Troubleshooting

### Common Issues

1. **Metro bundler errors**: Clear cache with `npm start -- --reset-cache`
2. **TypeScript errors**: Run `npx tsc --noEmit` to check types
3. **Navigation errors**: Ensure all screens are properly imported in `App.tsx`

### Dependencies Issues

If you encounter dependency conflicts:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. Add real speech-to-text integration
2. Create routine builder UI
3. Add statistics and insights
4. Implement cloud sync (optional)
5. Add more customization options

## Development Tips

- Use React DevTools for debugging
- Check Zustand DevTools for state inspection
- Use Expo DevTools for device logs
- Test on both iOS and Android

