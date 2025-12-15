import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import { colors, spacing, borderRadius, typography } from '../types/theme';

interface VoiceButtonProps {
  onTranscript: (text: string) => void;
  disabled?: boolean;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  onTranscript,
  disabled = false,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);

  const startRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission to access microphone is required!');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(newRecording);
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
      alert('Failed to start recording');
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    setIsRecording(false);
    setIsProcessing(true);

    try {
      await recording.stopAndUnloadAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });

      const uri = recording.getURI();
      if (!uri) {
        setIsProcessing(false);
        setRecording(null);
        alert('Failed to get recording URI');
        return;
      }

      // Send audio to Google Cloud Speech-to-Text API
      const transcript = await transcribeAudio(uri);
      if (transcript) {
        onTranscript(transcript);
      } else {
        alert('Failed to transcribe audio. Please try again.');
      }
    } catch (error) {
      console.error('Failed to stop recording', error);
      alert('Error processing recording');
    } finally {
      setIsProcessing(false);
      setRecording(null);
    }
  };

  const transcribeAudio = async (uri: string): Promise<string | null> => {
    try {
      // Read the audio file as base64
      const base64Audio = await getBase64FromUri(uri);

      // Call Google Cloud Speech-to-Text API
      const response = await fetch(
        'https://speech.googleapis.com/v1/speech:recognize?key=AIzaSyDL17nAH0Xmg_yB6K6zJ1JV5k9wN9JhZ8I',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            config: {
              encoding: 'LINEAR16',
              sampleRateHertz: 44100,
              languageCode: 'en-US',
            },
            audio: {
              content: base64Audio,
            },
          }),
        }
      );

      const result = await response.json();

      if (result.results && result.results.length > 0) {
        const transcript =
          result.results[0].alternatives[0].transcript;
        return transcript.trim();
      }

      return null;
    } catch (error) {
      console.error('Error transcribing audio:', error);
      return null;
    }
  };

  const getBase64FromUri = async (uri: string): Promise<string> => {
    const response = await fetch(uri);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handlePress = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isRecording && styles.buttonRecording,
        disabled && styles.buttonDisabled,
      ]}
      onPress={handlePress}
      disabled={disabled || isProcessing}
      activeOpacity={0.7}
    >
      {isProcessing ? (
        <ActivityIndicator color={colors.surface} />
      ) : (
        <Text style={styles.icon}>{isRecording ? '⏹️' : '🎤'}</Text>
      )}
      <Text style={styles.text}>
        {isProcessing
          ? 'Processing...'
          : isRecording
          ? 'Tap to Stop'
          : 'Voice Task'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonRecording: {
    backgroundColor: colors.error,
    shadowColor: colors.error,
    shadowOpacity: 0.35,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  icon: {
    fontSize: 28,
    marginRight: spacing.sm,
  },
  text: {
    ...typography.bodyLarge,
    color: colors.surface,
    fontWeight: '700',
  },
});

