import { NavLink, useNavigate } from 'react-router-dom';
import styles from './Header.module.css';
import { Container } from '@/layouts/Container/Container';
import { useAuth } from '@/context/useAuth';
import { useState, useEffect } from 'react';
import { Button } from '@/components/Button/Button';
import { LoginModal } from '../Modal/LoginModal/LoginModal';
import { RegisterModal } from '../Modal/RegisterModal/RegisterModal';
import User from '@/assets/user.svg?react';
import { signOut } from 'firebase/auth';
import { auth } from '@/services/firebase/firebase';
import { getUserData } from '@/services/firebase/auth';

type HeaderProps = {
  variant?: 'default' | 'home';
};

type DBUser = {
  name?: string;
  email: string;
};

export default function Header({ variant = 'default' }: HeaderProps) {
  const { user } = useAuth();
  const [userData, setUserData] = useState<DBUser | null>(null);
  const [modalType, setModalType] = useState<'login' | 'register' | null>(null);
  const openLogin = () => setModalType('login');
  const openRegister = () => setModalType('register');
  const closeModal = () => setModalType(null);
  const navigate = useNavigate();

  const handleOut = async () => {
    await signOut(auth);
    navigate('/');
  };

useEffect(() => {
  if (!user) return;

  const fetchUser = async () => {
    const data = await getUserData(user.uid);
    setUserData(data);
  };

  fetchUser();
}, [user]);

const getNavClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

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
                className={getNavClass}>
                Nannies
              </NavLink>
              {user && (
                <NavLink to="/favorites" className={getNavClass}>
                  Favorites
                </NavLink>
              )}
            </nav>
            <div className={styles.buttonContainer}>
              {!user ? (
                <>
                  <Button type="button" onClick={openLogin} variant="secondary">
                    Log In
                  </Button>
                  {modalType === 'login' && <LoginModal onClose={closeModal} />}
                  <Button
                    type="button"
                    onClick={openRegister}
                    className={styles.registerButton}>
                    Registration
                  </Button>
                  {modalType === 'register' && (
                    <RegisterModal onClose={closeModal} />
                  )}
                </>
              ) : (
                <>
                  <p className={styles.userContainer}>
                    <User />
                    <span className={styles.userName}>{userData?.name}</span>
                  </p>
                  <Button type="button" onClick={handleOut} variant="secondary">
                    Log out
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
