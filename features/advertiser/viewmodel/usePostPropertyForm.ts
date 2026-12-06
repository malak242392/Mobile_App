import { RefObject, useRef, useState } from 'react';
import { usePropertiesStore } from '@/features/properties/model/store';
import { useProfilesStore } from '@/features/profiles/model/store';
import { errorFeedback, successFeedback } from '@/shared/feedback';
import type { InputRef } from './formTypes';
import { FieldName, FormError, FormValues, validatePostProperty } from './validatePostProperty';

export { MIN_DESCRIPTION } from './validatePostProperty';

// VIEWMODEL for Post Property (Member 2). Pattern: Lab 2, Task 11.5
// (controlled inputs, validation, red error + useRef focus, new object, clear after save).

const EMPTY: FormValues = {
  type: 'rent',
  title: '',
  location: '',
  compound: '',
  address: '',
  mapsLink: '',
  price: '',
  rooms: '',
  area: '',
  description: '',
};

export function usePostPropertyForm() {
  const addProperty = usePropertiesStore((s) => s.addProperty);
  const advertiser = useProfilesStore((s) => s.currentAdvertiser);

  const [values, setValues] = useState<FormValues>(EMPTY);
  const [error, setError] = useState<FormError | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // one ref per required field, so we can focus the one that needs fixing
  const refs: Record<FieldName, RefObject<InputRef | null>> = {
    title: useRef<InputRef>(null),
    location: useRef<InputRef>(null),
    address: useRef<InputRef>(null),
    mapsLink: useRef<InputRef>(null),
    price: useRef<InputRef>(null),
    rooms: useRef<InputRef>(null),
    area: useRef<InputRef>(null),
    description: useRef<InputRef>(null),
  };

  // new object every time, never mutate the old state
  function setField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (error && error.field === field) setError(null);
  }

  // returns true when the property was added, so the screen can navigate away
  function save(photoUri?: string): boolean {
    setSaveError(null);
    const problem = validatePostProperty(values);
    if (problem) {
      setError(problem);
      refs[problem.field].current?.focus();
      errorFeedback(); // the error vibration (Lab 7, Step C)
      return false;
    }

    try {
      addProperty({
        id: `p${Date.now()}`,
        type: values.type,
        title: values.title.trim(),
        emoji: '🏠',
        location: values.location.trim(),
        compound: values.compound.trim(),
        address: values.address.trim(),
        mapsLink: values.mapsLink.trim(),
        price: Number(values.price),
        rooms: Number(values.rooms),
        area: Number(values.area),
        description: values.description.trim(),
        advertiserId: advertiser.id,
        photoUri,
      });
    } catch {
      setSaveError('The property could not be posted. Please try again.');
      errorFeedback();
      return false;
    }

    successFeedback(); // the success vibration (Lab 7, Step C)
    setValues(EMPTY);
    setError(null);
    return true;
  }

  return { values, setField, error, saveError, refs, save };
}
