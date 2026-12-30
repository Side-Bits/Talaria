import type { ReactNode } from 'react';
import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';

type Props = {
  children: ReactNode;
  centerContent?: boolean;
};

export function GlassOverlay({ children, centerContent = false }: Props) {
  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: -16,
        right: -16,
        userSelect: 'none',
        zIndex: 800
      }}
    >
      <BlurView
        experimentalBlurMethod="dimezisBlurView" // Enable blur on Android
        intensity={6}
        tint="light"
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      {centerContent ? (
        <View style={styles.centeredContent}>
          {children}
        </View>
      ) : children}
    </View>
  );
}

const styles = StyleSheet.create({
  centeredContent: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
});