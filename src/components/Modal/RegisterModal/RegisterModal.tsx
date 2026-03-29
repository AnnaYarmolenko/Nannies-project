import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import Modal from '../Modal';
import { registerSchema } from '@/schemas/modals.schema';
import { Button } from '@/components/Button/Button';
import styles from './RegisterModal.module.css';
import EyeOff from '@/assets/eye-off.svg?react';
import { registerUser } from '@/services/firebase/auth';

interface RegisterModalProps {
  onClose: () => void;
}

type RegisterModalData = {
  name: string;
  email: string;
  password: string;
};

export function RegisterModal({ onClose }: RegisterModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterModalData>({
    resolver: yupResolver(registerSchema),
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: RegisterModalData) => {
    try {
      setLoading(true);
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(prev => !prev);
  };

  return (
    <Modal onClose={onClose} size="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className={styles.title}>Registration</h2>
        <p className={styles.text}>
          Thank you for your interest in our platform! In order to register, we
          need some information. Please provide us with the following
          information.
        </p>
        <div className={styles.inputContainer}>
          <div className={styles.field}>
            <input {...register('name')} placeholder="Name" />
            {errors.name && (
              <p className={styles.error}>{errors.name.message}</p>
            )}
          </div>
          <div className={styles.field}>
            <input {...register('email')} placeholder="Email" />
            {errors.email && (
              <p className={styles.error}>{errors.email.message}</p>
            )}
          </div>
          <div className={styles.passwordField}>
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password')}
              placeholder="Password"
            />
            <button type="button" onClick={togglePassword}>
              <EyeOff />
            </button>
            {errors.password && (
              <p className={styles.error}>{errors.password.message}</p>
            )}
          </div>
        </div>

        <Button type="submit" className={styles.button} disabled={loading}>
          {loading ? 'Loading...' : 'Sign Up'}
        </Button>
      </form>
    </Modal>
  );
}
