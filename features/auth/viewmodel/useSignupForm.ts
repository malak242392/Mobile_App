import { RefObject, useRef, useState } from 'react';
import { useAuthStore } from '../model/store';
import { Account } from '../model/types';
import { SignupError, SignupField, SignupValues, validateSignup } from './validateAccount';
import { hashPassword } from './hashPassword';
import { homeFor, signIn } from './signIn';
import type { InputRef } from '@/features/advertiser/viewmodel/formTypes';
import { errorFeedback, successFeedback } from '@/shared/feedback';

const EMPTY: SignupValues = { role: 'user', name: '', email: '', phone: '', company: '', password: '', confirm: '' };

// VIEWMODEL for Sign up (Lab 2, Task 11.5)
export function useSignupForm() {
  const accounts = useAuthStore((s) => s.accounts);
  const addAccount = useAuthStore((s) => s.addAccount);

  const [values, setValues] = useState<SignupValues>(EMPTY);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState<SignupError | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const refs: Record<SignupField, RefObject<InputRef | null>> = {
    name: useRef<InputRef>(null),
    email: useRef<InputRef>(null),
    phone: useRef<InputRef>(null),
    company: useRef<InputRef>(null),
    password: useRef<InputRef>(null),
    confirm: useRef<InputRef>(null),
  };

  function setField<K extends keyof SignupValues>(field: K, value: SignupValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (error && error.field === field) setError(null);
  }

  // returns where to go after a successful sign up, or null
  async function submit(): Promise<string | null> {
    setSaveError(null);
    const email = values.email.trim();
    const emailTaken = accounts.some((a) => a.email.toLowerCase() === email.toLowerCase());
    const problem = validateSignup(values, emailTaken);
    if (problem) {
      setError(problem);
      refs[problem.field].current?.focus();
      errorFeedback();
      return null;
    }

    setLoading(true);
    try {
      const id = `${values.role === 'user' ? 'u' : 'a'}${Date.now()}`;
      const base = { id, name: values.name.trim(), email, phone: values.phone.trim(), memberSince: String(new Date().getFullYear()) };
      const account: Account = {
        id,
        role: values.role,
        email,
        passwordHash: await hashPassword(values.password),
        profile: values.role === 'advertiser' ? { ...base, company: values.company.trim() } : base,
      };
      addAccount(account);
      signIn(account);
      successFeedback();
      return homeFor(account.role);
    } catch {
      setSaveError('Your account could not be created. Please try again.');
      errorFeedback();
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { values, setField, visible, setVisible, error, saveError, loading, refs, submit };
}
