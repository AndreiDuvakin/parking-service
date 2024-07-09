import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import './Header.css';

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const user = JSON.parse(localStorage.getItem('user'));
  const [isLogoOne, setIsLogoOne] = useState(true);
  const [isLogoTwo, setIsLogoTwo] = useState(false);
  const [isExpand, setIsExpand] = useState(false);

  const handleLogoClick = () => {
    setIsLogoOne(!isLogoOne);
    setIsExpand(true);
    setTimeout(() => {
      setIsLogoTwo(!isLogoTwo);
      setIsExpand(false);
    }, 3000);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light rounded">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center logo-container">
          {!isLogoOne &&
            <img src="app/public/лого-1-часть.png" alt="логотип" className={`logo-text ${!isLogoTwo ? 'hidden' : ''}`} />
          }
          {!isLogoTwo &&
            <img src="app/public/лого-1-часть-вариант-2.png" alt="логотип" className={`logo-text ${!isLogoOne ? 'hidden' : ''}`} />
          }
          <img
            src="app/public/лого-2-часть.png"
            alt="логотип"
            className={`rotating-logo ${isLogoOne ? 'expanded' : ''}`}
            onClick={handleLogoClick}
          />
          {!isLogoOne &&
            <img src="app/public/лого-3-часть.png" alt="логотип" className={`logo-text ${!isLogoTwo ? 'hidden' : ''}`} />
          }
          {!isLogoTwo &&
            <img src="app/public/лого-3-часть-вариант-2.png" alt="логотип" className={`logo-text ${!isLogoOne ? 'hidden' : ''}`} />
          }
        </div>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/orders" activeclassname="active">Заказы</NavLink></li>
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/owners" activeclassname="active">Клиенты</NavLink></li>
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/cars" activeclassname="active">Авто</NavLink></li>
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/parkings" activeclassname="active">Парковки</NavLink></li>
          </ul>
          <div className="d-flex align-items-center ml-auto">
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
      </div>
    </nav>
  );
}

export default Header;
