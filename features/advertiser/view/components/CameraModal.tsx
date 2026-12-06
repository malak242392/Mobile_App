import { RefObject } from 'react';
import { Linking, Modal, Pressable, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { Button } from '@/shared/components/Button';

// the permission object that useCameraPermissions() gives (null while checking)
type Permission = ReturnType<typeof useCameraPermissions>[0];

type Props = {
  visible: boolean;
  permission: Permission;
  requestPermission: () => void;
  cameraRef: RefObject<CameraView | null>;
  facing: CameraType;
  taking: boolean;
  error: string | null;
  onTake: () => void;
  onFlip: () => void;
  onClose: () => void;
  onCameraError: (message: string) => void;
};

// The camera, full screen. The same permission steps as Lab 7, Step A:
// checking → explain and ask → (refused for good) Open settings → the camera
export function CameraModal(props: Props) {
  const { visible, permission, requestPermission, cameraRef, facing, taking, error, onTake, onFlip, onClose, onCameraError } = props;

  function body() {
    if (!permission) {
      return <Text className="text-center text-white">Checking camera permission…</Text>;
    }

    if (!permission.granted) {
      return (
        <View className="gap-4 p-6">
          <Text className="text-center text-2xl font-bold text-white">Camera permission needed</Text>
          <Text className="text-center text-white">The camera is used only to take photos of your property.</Text>
          {permission.canAskAgain ? (
            <Button title="Allow camera" onPress={requestPermission} />
          ) : (
            <Button title="Open settings" onPress={() => Linking.openSettings()} />
          )}
          <Button title="Cancel" variant="danger" onPress={onClose} />
        </View>
      );
    }

    return (
      <View className="flex-1 self-stretch">
        <CameraView
          ref={cameraRef}
          style={{ flex: 1 }}
          facing={facing}
          onMountError={(event) => onCameraError(event.message)}
        />
        {error && <Text className="absolute left-4 right-4 top-16 text-center font-semibold text-danger">{error}</Text>}
        <View className="absolute bottom-10 left-4 right-4 flex-row gap-3">
          <Pressable onPress={onClose} className="flex-1 items-center rounded-xl bg-white/20 py-3 active:opacity-70" accessibilityRole="button">
            <Text className="font-semibold text-white">Cancel</Text>
          </Pressable>
          <Pressable onPress={onFlip} className="flex-1 items-center rounded-xl bg-white/20 py-3 active:opacity-70" accessibilityRole="button">
            <Text className="font-semibold text-white">Flip</Text>
          </Pressable>
          <Pressable
            onPress={onTake}
            disabled={taking}
            className={`flex-1 items-center rounded-xl bg-accent py-3 active:opacity-70 ${taking ? 'opacity-40' : ''}`}
            accessibilityRole="button"
          >
            <Text className="font-bold text-primary">{taking ? 'Taking…' : 'Take photo'}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-black">{body()}</View>
    </Modal>
  );
}
