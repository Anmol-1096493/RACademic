import React, { useEffect, useRef } from 'react';
import Svg, { Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { Animated } from 'react-native';

export default function GradientHeart({
  size = 24,
  animate = false,
}: {
  size?: number;
  animate?: boolean;
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (animate) {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [animate]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Svg viewBox="0 0 24 24" width={size} height={size}>
        <Defs>
          <LinearGradient id="heartGradient" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#B41E4B" />
            <Stop offset="50%" stopColor="#D3104C" />
            <Stop offset="100%" stopColor="#F53C46" />
          </LinearGradient>
        </Defs>
        <Path
          fill="url(#heartGradient)"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
             2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81
             14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55
             11.54L12 21.35z"
        />
      </Svg>
    </Animated.View>
  );
}
