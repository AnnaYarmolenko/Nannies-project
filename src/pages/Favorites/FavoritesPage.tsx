import styles from './FavoritesPage.module.css';
import { useAuth } from '@/context/AuthContext';
import { NavLink } from 'react-router-dom';

export default function FavoritesPage() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <NavLink to="/" />;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Favorites Page Nannies App</h1>
    </div>
  );
}
