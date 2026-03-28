import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';
import { Container } from '@/layouts/Container/Container';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { Button } from '@/components/Button/Button';
import { LoginModal } from '../Modal/LoginModal/LoginModal';
import { RegisterModal } from '../Modal/RegisterModal/RegisterModal';

type HeaderProps = {
  variant?: 'default' | 'home';
};
export default function Header({ variant = 'default' }: HeaderProps) {
  const { user } = useAuth();
  const [modalType, setModalType] = useState<'login' | 'register' | null>(null);
  const openLogin = () => setModalType('login');
  const openRegister = () => setModalType('register');
  const closeModal = () => setModalType(null);

  return (
    <header className={`${styles.header} ${styles[variant]}`}>
      <Container>
        <div className={styles.container}>
          <NavLink to="/">
            <h1 className={styles.logo}>Nanny.Services</h1>
          </NavLink>
          <div className={styles.navContainer}>
            <nav className={styles.nav}>
              <NavLink to="/" className={styles.link}>
                Home
              </NavLink>
              <NavLink
                to="/nannies"
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.active}` : styles.link
                }>
                Nannies
              </NavLink>
              {user && (
                <NavLink to="/favorites" className={styles.link}>
                  Favorites
                </NavLink>
              )}
            </nav>
            <div className={styles.buttonContainer}>
              <Button type="button" onClick={openLogin} variant="secondary">
                Log In
              </Button>
              {modalType === 'login' && <LoginModal onClose={closeModal} />}
              <Button type="button" onClick={openRegister} className={styles.registerButton}>
                Registration
              </Button>
              {modalType === 'register' && (
                <RegisterModal onClose={closeModal} />
              )}
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
