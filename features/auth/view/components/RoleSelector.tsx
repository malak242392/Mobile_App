import { Pressable, Text, View } from 'react-native';
import { Role } from '../../model/types';

// User / Advertiser choice. The parent owns the state (function props, Lab 2, Ex 16).
type Props = { role: Role; onChange: (role: Role) => void };

const OPTIONS: { label: string; value: Role }[] = [
  { label: 'User', value: 'user' },
  { label: 'Advertiser', value: 'advertiser' },
];

export function RoleSelector({ role, onChange }: Props) {
  return (
    <View className="flex-row gap-3">
      {OPTIONS.map((o) => (
        <Pressable
          key={o.value}
          onPress={() => onChange(o.value)}
          className={`flex-1 items-center rounded-xl border p-3 active:opacity-70 ${role === o.value ? 'border-primary bg-primary' : 'border-border bg-card'}`}
          accessibilityRole="button"
          accessibilityState={{ selected: role === o.value }}
        >
          <Text className={role === o.value ? 'font-semibold text-white' : 'text-text'}>{o.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
