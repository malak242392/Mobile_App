import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useSession } from '@/features/auth/viewmodel/useSession';
import { homeFor } from '@/features/auth/viewmodel/signIn';

// The first screen: wait for the saved session, then go to the right place
export default function Index() {
  const { ready, session } = useSession();

  if (!ready) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <ActivityIndicator />
      </View>
    );
  }

  return <Redirect href={session ? homeFor(session.role) : '/login'} />;
}
