// app/routes/routes.jsx

import {Routes, Route, Navigate} from 'react-router-dom';
import PrivateRoute from '../components/PrivateRoute.jsx';
import Orders from '../pages/Orders.jsx';
import Cars from '../pages/Cars.jsx';
import Login from '../pages/Login.jsx';
import Parkings from '../pages/Parkings.jsx';
import React from 'react';
import Owners from '../pages/Owners.jsx';
import Colors from '../pages/Colors.jsx';
import Floors from '../pages/Floors.jsx';
import Marks from '../pages/Marks.jsx';
import Models from '../pages/Models.jsx';

const RoutesComponent = () => (
    <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route element={<PrivateRoute/>}>
            <Route path="" element={<Navigate to="/orders"/>}/>
            <Route path="/orders" element={<Orders/>}/>
            <Route path="/cars" element={<Cars/>}/>
            <Route path="/parkings" element={<Parkings/>}/>
            <Route path="/owners" element={<Owners/>}/>
            <Route path="/colors" element={<Colors/>}/>
            <Route path="/floors" element={<Floors/>}/>
            <Route path="/marks" element={<Marks/>}/>
            <Route path="/models" element={<Models/>}/>
        </Route>
        <Route path="*" render={() => <Navigate to="/login"/>}/>
    </Routes>
);

export default RoutesComponent;
