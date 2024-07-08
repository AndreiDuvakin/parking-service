// app/routes/routes.jsx

import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute.jsx';
import Orders from '../pages/Orders.jsx';
import Cars from '../pages/Cars.jsx';
import Login from '../pages/Login.jsx';
import Parkings from '../pages/Parkings.jsx';
import React from 'react';
import Owners from '../pages/Owners.jsx';

const RoutesComponent = () => (
    <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateRoute />}>
            <Route path="" render={() => <Navigate to="/orders" replace />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/parkings" element={<Parkings />} />
            <Route path="/owners" element={<Owners />} />
        </Route>
    </Routes>
);

export default RoutesComponent;
