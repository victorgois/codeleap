import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h2>CodeLeap Network</h2>
        </div>
        <div className="header-right">
          <span className="username">@{user}</span>
          <button onClick={logout} className="secondary">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
