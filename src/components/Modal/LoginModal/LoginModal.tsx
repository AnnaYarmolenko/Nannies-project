import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '@/schemas/modals.schema';
import Modal from '../Modal';
import { Button } from '@/components/Button/Button';
import styles from './LoginModal.module.css';
import EyeOff from '@/assets/eye-off.svg?react';
import { loginUser } from '@/services/firebase/auth';

interface LoginModalProps {
  onClose: () => void;
}

type LoginModalData = {
  email: string;
  password: string;
};

export function LoginModal({ onClose }: LoginModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginModalData>({
    resolver: yupResolver(loginSchema),
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: LoginModalData) => {
    try {
      setLoading(true);
      await loginUser({ email: data.email, password: data.password });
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
        <h2 className={styles.title}>Log In</h2>
        <p className={styles.text}>
          Welcome back! Please enter your credentials to access your account and
          continue your babysitter search.
        </p>
        <div className={styles.inputContainer}>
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
          {loading ? 'Loading...' : 'Log In'}
        </Button>
      </form>
    </Modal>
  );
}
