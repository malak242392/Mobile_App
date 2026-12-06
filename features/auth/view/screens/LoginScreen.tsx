import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/shared/components/Button';
import { FormField } from '@/features/advertiser/view/components/FormField';
import { RoleSelector } from '../components/RoleSelector';
import { useLoginForm } from '../../viewmodel/useLoginForm';

export default function LoginScreen() {
  const form = useLoginForm();

  async function handleLogin() {
    const home = await form.submit();
    if (home) router.replace(home);
  }

  return (
    <ScrollView className="flex-1 bg-bg" contentContainerClassName="gap-3 p-6 pt-20" keyboardShouldPersistTaps="handled">
      <Text className="text-3xl font-bold text-primary">Welcome back</Text>
      <Text className="mb-2 text-muted">Log in to Smart Property Finder</Text>

      <Text className="text-sm font-semibold text-text">Log in as</Text>
      <RoleSelector role={form.role} onChange={form.setRole} />

      <FormField
        label="Email"
        value={form.email}
        onChangeText={form.setEmail}
        inputRef={form.refs.email}
        hasError={form.error?.field === 'email'}
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <FormField
        label="Password"
        value={form.password}
        onChangeText={form.setPassword}
        inputRef={form.refs.password}
        hasError={form.error?.field === 'password'}
        secureTextEntry={!form.visible}
        placeholder="Password"
      />
      <Pressable onPress={() => form.setVisible(!form.visible)} accessibilityRole="button">
        <Text className="font-semibold text-primary">{form.visible ? 'Hide' : 'Show'} password</Text>
      </Pressable>

      {form.error && <Text className="text-danger">{form.error.message}</Text>}

      {form.loading ? <ActivityIndicator /> : <Button title="Log in" onPress={handleLogin} />}

      <View className="mt-2 flex-row justify-center">
        <Text className="text-text">No account yet? </Text>
        <Pressable onPress={() => router.push('/signup')} accessibilityRole="link">
          <Text className="font-semibold text-primary">Sign up</Text>
        </Pressable>
      </View>

      <Text className="mt-4 text-center text-[13px] text-muted">
        Demo: sara@gmail.com (User) or ahmed@nilehomes.com (Advertiser), password: password123
      </Text>
    </ScrollView>
  );
}
