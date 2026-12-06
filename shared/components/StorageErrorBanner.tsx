import { Pressable, Text, View } from 'react-native';
import { useStorageStatus } from '@/shared/storage';

export function StorageErrorBanner() {
  const error = useStorageStatus((s) => s.error);
  const setError = useStorageStatus((s) => s.setError);

  if (!error) return null;

  return (
    <View className="flex-row items-center gap-3 bg-danger px-4 pb-3 pt-12">
      <Text className="flex-1 font-semibold text-white">{error}</Text>
      <Pressable onPress={() => setError(null)} accessibilityRole="button" className="active:opacity-70">
        <Text className="font-bold text-white">Close</Text>
      </Pressable>
    </View>
  );
}