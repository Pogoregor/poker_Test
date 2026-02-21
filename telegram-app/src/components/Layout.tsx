import { Outlet, NavLink } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Layout() {
  const { user } = useUser();

  return (
    <>
      <nav className="nav">
        <NavLink to="/tournaments" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">🏆</span>
          Турниры
        </NavLink>
        <NavLink to="/leaderboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">📊</span>
          Рейтинг
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">👤</span>
          Профиль
        </NavLink>
        {user?.role === 'admin' && (
          <NavLink to="/admin" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">⚙️</span>
            Админ
          </NavLink>
        )}
      </nav>
      <div className="container">
        <Outlet />
      </div>
    </>
  );
}
