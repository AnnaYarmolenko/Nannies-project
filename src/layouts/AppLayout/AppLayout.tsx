import { Outlet, useLocation } from 'react-router-dom';
import Header from '../../components/Header/Header';
import styles from './AppLayout.module.css';

export default function AppLayout() {
  const location = useLocation();

  const isHome = location.pathname === '/';

  return (
    <div className={styles.page}>
      {!isHome && <Header variant="default" />}
      <main className={`${styles.main} ${isHome ? styles.home : ''}`}>
        <Outlet />
      </main>
    </div>
  );
}
