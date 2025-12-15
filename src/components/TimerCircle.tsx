import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { colors, typography } from '../types/theme';
import { formatTime } from '../utils/dateUtils';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface TimerCircleProps {
  totalSeconds: number;
  remainingSeconds: number;
  size?: number;
  strokeWidth?: number;
}

export const TimerCircle: React.FC<TimerCircleProps> = ({
  totalSeconds,
  remainingSeconds,
  size = 200,
  strokeWidth = 12,
}) => {
  const progress = useSharedValue(1);

  useEffect(() => {
    progress.value = withTiming(remainingSeconds / totalSeconds, { duration: 1000 });
  }, [remainingSeconds, totalSeconds]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const animatedProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference * (1 - progress.value);
    const opacityValue = interpolate(progress.value, [0, 1], [0.3, 1]);
    return {
      strokeDashoffset,
      opacity: opacityValue,
    };
  });

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} style={styles.svg}>
        {/* Background circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.border}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress circle */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.secondary}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeLinecap="round"
          animatedProps={animatedProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.textContainer}>
        <Text style={styles.timeText}>
          {formatTime(remainingSeconds)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  svg: {
    position: 'absolute',
  },
  textContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    ...typography.h1,
    color: colors.secondary,
    fontWeight: '800',
  },
});

