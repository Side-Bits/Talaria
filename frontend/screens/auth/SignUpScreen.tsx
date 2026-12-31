import { ThemedText } from '@/components/ThemedText';
import { ThemedButton } from '@/components/ThemedButton';
import { router } from 'expo-router';
import { ThemedCheckbox } from '@/components/ThemedCheckbox';
import { Image, StyleSheet, View } from 'react-native';
import { globalStyles } from '@/constants/Global';
import { useSession } from '@/contexts/authContext';
import { FormInput } from '@/components/FormInput';
import { signUpSchema } from '@/schemas/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ApiError } from '@/services/api';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useToast } from '@/hooks/useToast';

export function SignUpScreen() {
  const { signUp } = useSession();
  const { showToast } = useToast();

  const {
    control,
    handleSubmit,
    trigger,
    formState: { isSubmitting },
  } = useForm<z.input<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const handleSignUp = async (credentials: z.output<typeof signUpSchema>) => {
    try {
      await signUp({
        username: credentials.username,
        identifier: credentials.email,
        password: credentials.password,
      });
    } catch (error) {
      showToast({
        title: 'Error',
        message: error instanceof ApiError ? error.message : 'Something went wrong',
        variant: 'error',
      });
    }
  };

  return (
    <KeyboardAwareScrollView contentContainerStyle={styles.screen}>
      <View style={globalStyles.center}>
        <View style={[globalStyles.column, styles.form]}>
          <View style={[globalStyles.center, { maxHeight: 100 }]}>
            <Image
              source={require('../../assets/images/favicon.png')}
              style={{ width: 100, height: 100 }}
            />
          </View>
          <ThemedText type="title" style={styles.title}>
            Create Account
          </ThemedText>
          <FormInput
            control={control}
            trigger={trigger}
            label="Username"
            maxLength={32}
            name="username"
            required
            leadingIcon={'person-outline'}
            disabled={isSubmitting}
          />
          <FormInput
            control={control}
            trigger={trigger}
            label="Email"
            maxLength={254}
            type="email"
            name="email"
            required
            leadingIcon={'mail-outline'}
            disabled={isSubmitting}
          />
          <FormInput
            control={control}
            trigger={trigger}
            label="Password"
            maxLength={255}
            name="password"
            type="password"
            required
            leadingIcon={'key-outline'}
            disabled={isSubmitting}
          />
          <FormInput
            control={control}
            trigger={trigger}
            label="Confirm Password"
            maxLength={255}
            name="confirmPassword"
            type="password"
            required
            leadingIcon={'key-outline'}
            disabled={isSubmitting}
          />
          <View style={[globalStyles.gap, styles.terms]}>
            <ThemedCheckbox label="I agree to the" />
            <ThemedText type="link" onPress={() => router.push('/(auth)/terms')}>
              Terms
            </ThemedText>
            <ThemedText>and</ThemedText>
            <ThemedText type="link" onPress={() => router.push('/(auth)/privacy')}>
              Privacy Policy
            </ThemedText>
          </View>
          <ThemedButton
            title="Sign up"
            onPress={handleSubmit(handleSignUp)}
            disabled={isSubmitting}
          />
          {/* <View style={[globalStyles.between, { marginTop: 16, marginBottom: 16 }]}>
          <View style={{ flex: 1, height: 1, backgroundColor: Colors.light.border }} />
            <ThemedText type="default" style={{ color: Colors.light.textMuted, marginLeft: 16, marginRight: 16 }}>Or</ThemedText>
          <View style={{ flex: 1, height: 1, backgroundColor: Colors.light.border }} />
        </View>
        <ThemedButton title='Continue with Google' buttonStyle={{ backgroundColor: '#FAFAFA' }} textStyle={{ color: Colors.light.onSurface }} onPress={() => console.log('Continue with Google')} /> */}
          <ThemedText style={styles.authPrompt}>
            Already have an account?{' '}
            <ThemedText type="link" onPress={() => router.replace('/(auth)/sign-in')}>
              Sign in
            </ThemedText>
          </ThemedText>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
  },
  form: {
    width: '100%',
    maxWidth: 400,
    justifyContent: 'center',
  },
  title: {
    width: '100%',
    textAlign: 'center',
    marginBottom: 16,
  },
  terms: {
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  authPrompt: {
    marginTop: 16,
  },
});
