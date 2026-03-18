import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
      <Link to="/products">Товары</Link>
      {user?.role === 'admin' && (
        <Link to="/admin/users">Управление пользователями</Link>
      )}
      {user ? (
        <button onClick={handleLogout}>Выйти</button>
      ) : (
        <Link to="/login">Войти</Link>
      )}
    </nav>
  );
}