import { Role } from '../model/types';

// Sign-up rules as a plain function (no React), like parseScan in Lab 7

export type SignupField = 'name' | 'email' | 'phone' | 'company' | 'password' | 'confirm';
export type SignupError = { field: SignupField; message: string };

export type SignupValues = {
  role: Role;
  name: string;
  email: string;
  phone: string;
  company: string; // only for advertisers
  password: string;
  confirm: string;
};

export const MIN_PASSWORD = 8;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^01[0125][0-9]{8}$/; // Egyptian mobile: 010 / 011 / 012 / 015 + 8 digits

// returns the first problem (in screen order), or null when everything is valid
export function validateSignup(values: SignupValues, emailTaken: boolean): SignupError | null {
  if (values.name.trim().length < 3) return { field: 'name', message: 'Name must be at least 3 characters' };
  if (!EMAIL_PATTERN.test(values.email.trim())) return { field: 'email', message: 'Please enter a valid email' };
  if (emailTaken) return { field: 'email', message: 'An account with this email already exists' };
  if (!PHONE_PATTERN.test(values.phone.trim())) {
    return { field: 'phone', message: 'Enter a valid mobile number (e.g. 01012345678)' };
  }
  if (values.role === 'advertiser' && values.company.trim() === '') {
    return { field: 'company', message: 'Please enter your company name' };
  }
  if (values.password.length < MIN_PASSWORD) {
    return { field: 'password', message: `Password must be at least ${MIN_PASSWORD} characters` };
  }
  if (values.password !== values.confirm) return { field: 'confirm', message: 'Passwords do not match' };
  return null;
}
