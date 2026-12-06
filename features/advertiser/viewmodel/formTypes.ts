import type { ComponentRef } from 'react';
import type { TextInput } from 'react-native';

// Type of a TextInput ref, used by the form hooks to focus a field
export type InputRef = ComponentRef<typeof TextInput>;
