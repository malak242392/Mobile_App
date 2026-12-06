import { useRef, useState } from 'react';
import { useAuthStore } from '../model/store';
import { Role } from '../model/types';
import { EMAIL_PATTERN } from './validateAccount';
import { hashPassword } from './hashPassword';
import { homeFor, signIn } from './signIn';
import type { InputRef } from '@/features/advertiser/viewmodel/formTypes';
import { errorFeedback, successFeedback } from '@/shared/feedback';

type LoginField = 'email' | 'password';

// VIEWMODEL for Login (Lab 2, Task 11.5: controlled inputs, red error, focus the field)
export function useLoginForm() {
  const accounts = useAuthStore((s) => s.accounts);

  const [role, setRole] = useState<Role>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false); // show / hide password (Lab 2, Part 5)
  const [error, setError] = useState<{ field: LoginField | null; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const refs = { email: useRef<InputRef>(null), password: useRef<InputRef>(null) };

  function fail(field: LoginField | null, message: string) {
    setError({ field, message });
    if (field) refs[field].current?.focus();
    errorFeedback();
  }

  // returns where to go after a successful login, or null
  async function submit(): Promise<string | null> {
    setError(null);
    if (!EMAIL_PATTERN.test(email.trim())) {
      fail('email', 'Please enter a valid email');
      return null;
    }
    if (password === '') {
      fail('password', 'Please enter your password');
      return null;
    }

    const account = accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
    if (!account) {
      fail('email', 'No account found with this email');
      return null;
    }
    if (account.role !== role) {
      fail(null, `This email belongs to ${account.role === 'user' ? 'a User' : 'an Advertiser'} account. Choose it above.`);
      return null;
    }

    setLoading(true);
    try {
      const hash = await hashPassword(password);
      if (hash !== account.passwordHash) {
        fail('password', 'Wrong password');
        return null;
      }
      signIn(account);
      successFeedback();
      return homeFor(account.role);
    } catch {
      fail(null, 'Something went wrong. Please try again.');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { role, setRole, email, setEmail, password, setPassword, visible, setVisible, error, loading, refs, submit };
}
