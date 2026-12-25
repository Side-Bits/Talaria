import type { ReactNode } from 'react';
import { BlurView } from 'expo-blur';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

type Props = {
  children: ReactNode;
};

export function GlassOverlay({ children }: Props) {
  const { height: windowHeight } = useWindowDimensions();

  return (
    <View style={{ position: 'absolute', top: 0, height: windowHeight, left: -16, right: -16, userSelect: 'none' }}>
      <BlurView intensity={10} pointerEvents="none" style={StyleSheet.absoluteFillObject} />
      { children }
    </View>
  );
}
