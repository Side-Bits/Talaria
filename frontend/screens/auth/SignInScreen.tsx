import { router } from 'expo-router';
import { useSession } from '@/contexts/authContext';

import { ThemedText } from '@/components/ThemedText';
import { FormInput } from '@/components/FormInput';
import { ThemedButton } from '@/components/ThemedButton';
import { ThemedCheckbox } from '@/components/ThemedCheckbox';
import { Image, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { ApiError } from '@/services/api';
import { loginSchema } from '@/schemas/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { KeyboardAwareScrollView, KeyboardToolbar } from 'react-native-keyboard-controller';
import { useToast } from '@/hooks/useToast';

export function SignInScreen() {
  const { signIn } = useSession();
  const { showToast } = useToast();

  const {
    control,
    handleSubmit,
    trigger,
    formState: { isSubmitting },
  } = useForm<z.input<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const handleLogin = async (credentials: z.output<typeof loginSchema>) => {
    try {
      await signIn(credentials);
      // Navigation handled automatically by auth routing
    } catch (error) {
      showToast({
        title: 'Error',
        message: error instanceof ApiError ? error.message : 'Something went wrong',
        variant: 'error',
      });
    }
  };

  return (
    <>
      <KeyboardAwareScrollView contentContainerStyle={styles.container}>
        <View style={globalStyles.center}>
          <View
            style={[
              globalStyles.column,
              {
                justifyContent: 'center',
                maxWidth: 400,
                width: '100%',
                paddingHorizontal: 16,
              },
            ]}
          >
            <View style={[globalStyles.center, { maxHeight: 100 }]}>
              <Image
                source={require('../../assets/images/favicon.png')}
                style={{ width: 100, height: 100 }}
              />
            </View>
            <ThemedText type="title" style={styles.title}>
              Welcome back!
            </ThemedText>
            <FormInput
              control={control}
              trigger={trigger}
              name="identifier"
              type="email"
              label="Email"
              maxLength={254}
              leadingIcon={'mail-outline'}
              required
              disabled={isSubmitting}
            />
            <FormInput
              control={control}
              trigger={trigger}
              name="password"
              type="password"
              label="Password"
              maxLength={255}
              leadingIcon={'key-outline'}
              autoComplete="current-password"
              enterKeyHint="done"
              required
              disabled={isSubmitting}
            />
            <View style={[globalStyles.between, { marginBottom: 16 }]}>
              <ThemedCheckbox label="Remember me"></ThemedCheckbox>
              <ThemedText type="link" onPress={() => console.log('Forgot password')}>
                Forgot password?
              </ThemedText>
            </View>
            <ThemedButton
              title="Sign in"
              onPress={handleSubmit(handleLogin)}
              loading={isSubmitting}
            />
            {/* <View style={[globalStyles.between, { marginTop: 16, marginBottom: 16 }]}>
                    <View style={{ flex: 1, height: 1, backgroundColor: Colors.light.border }} />
                        <ThemedText type="default" style={{ color: Colors.light.textMuted, marginLeft: 16, marginRight: 16 }}>Or</ThemedText>
                    <View style={{ flex: 1, height: 1, backgroundColor: Colors.light.border }} />
                </View>
                <ThemedButton title='Continue with Google' buttonStyle={{ backgroundColor: '#FAFAFA' }} textStyle={{ color: Colors.light.onSurface }} onPress={() => console.log('Continue with Google')} /> */}
            <ThemedText style={styles.authPrompt}>
              Don&apos;t have an account?{' '}
              <ThemedText type="link" onPress={() => router.replace('/(auth)/sign-up')}>
                Sign up
              </ThemedText>
            </ThemedText>
          </View>
        </View>
      </KeyboardAwareScrollView>
      <KeyboardToolbar />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    width: '100%',
    textAlign: 'center',
    marginBottom: 16,
  },
  authPrompt: {
    marginTop: 16,
  },
});
