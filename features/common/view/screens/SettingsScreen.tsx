import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/shared/components/Button';
import { useSession } from '@/features/auth/viewmodel/useSession';

export default function SettingsScreen() {
  const { signOut } = useSession();

  function handleLogout() {
    signOut();
    router.replace('/login'); // replace(): Back must not return to the app (Lab 3, Ex 09)
  }

  return (
    <View className="flex-1 justify-center gap-3 bg-bg p-6">
      <Text className="mb-4 text-center text-2xl font-bold text-primary">Settings</Text>
      <Button title="Log out" variant="danger" onPress={handleLogout} />
    </View>
  );
}
