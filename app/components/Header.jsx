import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import './Header.css';

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const user = JSON.parse(localStorage.getItem('user'));
  const [isLogoOne, setIsLogoOne] = useState(true);
  const [isLogoTwo, setIsLogoTwo] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [sizeLogo, setSizeLogo] = useState(70);

  useEffect(() => {
    let interval;
    if (isExpanded) {
      interval = setInterval(() => {
        setSizeLogo(prevSize => prevSize + 1);
      }, 10);
    } else {
      interval = setInterval(() => {
        setSizeLogo(prevSize => (prevSize > 70 ? prevSize - 1 : 70));
        if (sizeLogo <= 70) clearInterval(interval);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [isExpanded]);

  const handleLogoClick = () => {
    setIsExpanded(true);
    setTimeout(() => {
      setIsLogoOne(!isLogoOne);
      setIsLogoTwo(!isLogoTwo);
      setIsExpanded(false);
    }, 3000);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light rounded">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center logo-container">
          {!isLogoOne &&
            <img src="app/public/лого-1-часть.png" alt="логотип" className={`logo-text logo-r-1 ${isExpanded ? 'hidden' : ''}`} />
          }
          {!isLogoTwo &&
            <img src="app/public/лого-1-часть-вариант-2.png" alt="логотип" className={`logo-text logo-r-2 ${isExpanded ? 'hidden' : ''}`} />
          }
          <img
            src="app/public/лого-2-часть.png"
            alt="логотип"
            className={'rotating-logo'}
            onClick={handleLogoClick}
            style={{ height: `${sizeLogo}px` }}
          />
          {!isLogoOne &&
            <img src="app/public/лого-3-часть.png" alt="логотип" className={`logo-text logo-l-1 ${isExpanded ? 'hidden' : ''}`} />
          }
          {!isLogoTwo &&
            <img src="app/public/лого-3-часть-вариант-2.png" alt="логотип" className={`logo-text logo-l-2 ${isExpanded ? 'hidden' : ''}`} />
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
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/colors" activeclassname="active">Цвета</NavLink></li>
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/floors" activeclassname="active">Этажи</NavLink></li>
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/marks" activeclassname="active">Марки</NavLink></li>
            <li className="nav-item"><NavLink exact={"false"} className="nav-link" to="/models" activeclassname="active">Модели</NavLink></li>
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
