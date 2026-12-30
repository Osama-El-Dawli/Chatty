import * as Yup from 'yup';

export const registerSchema = Yup.object({
  name: Yup.string().required('Name is Required'),
  email: Yup.string()
    .trim()
    .email('Enter a Valid email')
    .required('Email is required'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
  confirmPassword: Yup.string()
    .required('Confirm your password')
    .oneOf([Yup.ref('password')], "password doesn't match"),
});
