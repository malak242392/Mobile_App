import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage } from 'zustand/middleware';

type StorageStatus = {
  error: string | null;
  setError: (message: string | null) => void;
};

export const useStorageStatus = create<StorageStatus>()((set) => ({
  error: null,
  setError: (message) => set({ error: message }),
}));

const safeAsyncStorage = {
  async getItem(key: string) {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.warn('Could not load', key, error);
      useStorageStatus.getState().setError('Your saved data could not be loaded.');
      return null;
    }
  },
  async setItem(key: string, value: string) {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.warn('Could not save', key, error);
      useStorageStatus.getState().setError('Your last change could not be saved on this phone.');
    }
  },
  async removeItem(key: string) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.warn('Could not remove', key, error);
    }
  },
};

export const appStorage = createJSONStorage(() => safeAsyncStorage);