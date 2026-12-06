import { Text, View } from 'react-native';
import { Button } from '@/shared/components/Button';
import { useContact } from '../../viewmodel/useContact';

// Contact details with Call and Email buttons (the "Contact user/advertiser" use case)
type Props = { name: string; phone: string; email: string };

export function ContactCard({ name, phone, email }: Props) {
  const { error, call, sendEmail } = useContact(phone, email);

  return (
    <View className="gap-2 rounded-xl border border-border bg-card p-4">
      <Text className="font-bold text-text">Contact {name.split(' ')[0]}</Text>
      <Text className="text-muted">Phone: {phone}</Text>
      <Text className="text-muted">Email: {email}</Text>
      <View className="mt-1 flex-row gap-2">
        <View className="flex-1">
          <Button title="Call" onPress={call} />
        </View>
        <View className="flex-1">
          <Button title="Email" onPress={sendEmail} />
        </View>
      </View>
      {error && <Text className="text-danger">{error}</Text>}
    </View>
  );
}
