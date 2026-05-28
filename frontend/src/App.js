import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header.jsx';
import { AuthProvider } from './AuthContext.jsx';
import RoutesComponent from './routes/routes.jsx';

const App = () => (
    <Router>
      <AuthProvider>
        <div>
          <Header />
          <RoutesComponent />
        </div>
      </AuthProvider>
    </Router>
);

export default App;
