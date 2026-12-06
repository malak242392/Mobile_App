import { useRef, useState } from 'react';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';

// VIEWMODEL for the property photo (device feature: the camera, Lab 7, Part 4)
export function usePropertyPhoto() {
  // null at first, then { granted, canAskAgain } (Lab 7, Step A)
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  const [open, setOpen] = useState(false);
  const [facing, setFacing] = useState<CameraType>('back');
  const [photoUri, setPhotoUri] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [taking, setTaking] = useState(false);

  function openCamera() {
    setError(null);
    setOpen(true);
  }

  // Lab 7, Step D: the function form of the setter always gets the newest value
  function flip() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  async function takePhoto() {
    if (!cameraRef.current || taking) return;
    setTaking(true);
    try {
      const picture = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      setPhotoUri(picture.uri);
      setOpen(false);
    } catch {
      setError('The photo could not be taken. Please try again.');
    } finally {
      setTaking(false);
    }
  }

  return {
    permission,
    requestPermission,
    cameraRef,
    open,
    facing,
    photoUri,
    error,
    taking,
    openCamera,
    closeCamera: () => setOpen(false),
    flip,
    takePhoto,
    removePhoto: () => setPhotoUri(undefined),
    showCameraError: (message: string) => setError(`Camera error: ${message}`),
  };
}
