import type { ReactNode } from 'react';
import { Colors } from '@/constants/Colors';
import { Slot } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function AppLayout({ footer }: { footer: ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        globalStyles.middle,
        {
          flex: 1,
          paddingTop: insets.top,
          backgroundColor: Colors.light.background,
        },
      ]}
    >
      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 500,
          backgroundColor: '#FFF',
        }}
      >
        <View
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: '#ffffff00',
          }}
        >
          <AppNavigator />
        </View>
      </View>
      {footer}
    </View>
  );
}

function AppNavigator() {
  return <Slot />;
}
