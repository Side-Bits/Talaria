import { ThemedButton } from '@/components/ThemedButton';
import { ThemedText } from '@/components/ThemedText';
import { router } from 'expo-router';
import React from 'react';
import { Image, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { useSession } from '@/contexts/authContext';

export function NotFoundScreen() {
  const { session } = useSession();

  return (
    <View style={[globalStyles.center, { gap: 4 }]}>
      <View style={[globalStyles.center, { maxHeight: 200 }]}>
        <Image
          source={require('../assets/images/notfound.png')}
          style={{ width: 200, height: 200 }}
        />
      </View>
      <ThemedText type="title">Lost your way?</ThemedText>
      <ThemedText type="subtitle">No worries! Let&apos;s get you back on track</ThemedText>
      <ThemedButton
        title="Back to Home"
        width="auto"
        size="sm"
        buttonStyle={{ marginTop: 16 }}
        onPress={() => router.replace(session ? '/(app)/(main)/travels' : '/(auth)/sign-in')}
      />
    </View>
  );
}
