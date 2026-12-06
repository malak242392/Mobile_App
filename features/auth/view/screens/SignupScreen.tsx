import { ActivityIndicator, Pressable, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/shared/components/Button';
import { FormField } from '@/features/advertiser/view/components/FormField';
import { RoleSelector } from '../components/RoleSelector';
import { useSignupForm } from '../../viewmodel/useSignupForm';
import { MIN_PASSWORD } from '../../viewmodel/validateAccount';

export default function SignupScreen() {
  const form = useSignupForm();
  const { values, error } = form;

  async function handleSignup() {
    const home = await form.submit();
    if (home) router.replace(home);
  }

  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="gap-3 p-6" keyboardShouldPersistTaps="handled">
      <Text className="text-sm font-semibold text-text">Sign up as</Text>
      <RoleSelector role={values.role} onChange={(role) => form.setField('role', role)} />

      <FormField label="Full name" value={values.name} onChangeText={(t) => form.setField('name', t)}
        inputRef={form.refs.name} hasError={error?.field === 'name'} placeholder="Full name" />
      <FormField label="Email" value={values.email} onChangeText={(t) => form.setField('email', t)}
        inputRef={form.refs.email} hasError={error?.field === 'email'} placeholder="name@example.com"
        keyboardType="email-address" autoCapitalize="none" />
      <FormField label="Mobile number" value={values.phone} onChangeText={(t) => form.setField('phone', t)}
        inputRef={form.refs.phone} hasError={error?.field === 'phone'} placeholder="01012345678"
        keyboardType="phone-pad" maxLength={11} />
      {values.role === 'advertiser' && (
        <FormField label="Company" value={values.company} onChangeText={(t) => form.setField('company', t)}
          inputRef={form.refs.company} hasError={error?.field === 'company'} placeholder="Company name" />
      )}
      <FormField label="Password" value={values.password} onChangeText={(t) => form.setField('password', t)}
        inputRef={form.refs.password} hasError={error?.field === 'password'} secureTextEntry={!form.visible}
        placeholder={`At least ${MIN_PASSWORD} characters`} />
      <Text className="-mt-2 text-[13px] text-muted">
        {values.password.length} characters {values.password.length >= MIN_PASSWORD ? '✅' : `(${MIN_PASSWORD} needed)`}
      </Text>
      <FormField label="Confirm password" value={values.confirm} onChangeText={(t) => form.setField('confirm', t)}
        inputRef={form.refs.confirm} hasError={error?.field === 'confirm'} secureTextEntry={!form.visible}
        placeholder="Type the password again" />
      <Pressable onPress={() => form.setVisible(!form.visible)} accessibilityRole="button">
        <Text className="font-semibold text-primary">{form.visible ? 'Hide' : 'Show'} password</Text>
      </Pressable>

      {error && <Text className="text-danger">{error.message}</Text>}
      {form.saveError && <Text className="text-danger">{form.saveError}</Text>}

      {form.loading ? <ActivityIndicator /> : <Button title="Create account" onPress={handleSignup} />}
    </ScrollView>
  );
}
