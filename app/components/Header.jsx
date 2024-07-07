import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import './Header.css'; // Подключаем CSS-файл для дополнительных стилей

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light rounded">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <img src="app/public/лого-1-часть.png" alt="логотип" className="logo-text" />
          <img src="app/public/лого-2-часть.png" alt="логотип" className="rotating-logo" />
          <img src="app/public/лого-3-часть.png" alt="логотип" className="logo-text" />
          <ul className="navbar-nav ml-3">
            <li className="nav-item"><Link className="nav-link" to="/orders">Заказы</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/owners">Клиенты</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/cars">Авто</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/parkings">Парковки</Link></li>
          </ul>
        </div>
        <div className="d-flex align-items-center">
          {isAuthenticated ? (
            <div className="nav-item d-flex align-items-center">
              <span className="nav-link">{user?.login}</span>
              <button className="btn btn-outline-danger ml-2" onClick={logout}>Выход</button>
            </div>
          ) : (
            <div className="nav-item">
              <Link className="btn btn-primary" to="/login">Вход</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
