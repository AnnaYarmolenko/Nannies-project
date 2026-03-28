import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),

  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerSchema = yup.object({
  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),

  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),

  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const appointmentSchema = yup.object({
  address: yup
    .string()
    .required('Address is required'),

  phone: yup.string().required('Phone is required'),

  age: yup.string().required('Child age is required'),

  time: yup
    .string()
    .required('Time is required')
    .test(
      'after-9',
      'Please select time after 09:00',
      value => value !== '00:00' && value >= '09:00'
    ),

  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),

  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .required('Name is required'),

  comment: yup.string().defined()
});
