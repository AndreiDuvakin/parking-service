import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Orders = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [orders, setOrders] = useState([]);
    const [cars, setCars] = useState([]);
    const [parkingPlaces, setParkingPlaces] = useState([]);
    const [newOrder, setNewOrder] = useState({
        paitDays: '',
        startDate: '',
        isDelay: false,
        carId: '',
        isElectricCar: false,
        parkingPlaceId: ''
    });
    const [editingOrderId, setEditingOrderId] = useState(null);

    useEffect(() => {
        fetchOrders();
        fetchCars();
        fetchParkingPlaces();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const fetchCars = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Cars');
            setCars(response.data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        }
    };

    const fetchParkingPlaces = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/ParkingPlaces');
            const availableParkingPlaces = response.data.filter(place => place.isFree);
            availableParkingPlaces.sort((a, b) => a.number - b.number);
            setParkingPlaces(availableParkingPlaces);
        } catch (error) {
            console.error('Error fetching parking places:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        const inputValue = type === 'checkbox' ? checked : value;

        if (name === 'carId') {
            const selectedCar = cars.find(car => car.id === parseInt(value));
            const isElectricCar = selectedCar ? selectedCar.isElectric : false;
            setNewOrder({ ...newOrder, [name]: value, isElectricCar, parkingPlaceId: '' });
        } else {
            setNewOrder({ ...newOrder, [name]: inputValue });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const orderDto = {
            paitDays: parseInt(newOrder.paitDays),
            startDate: newOrder.startDate,
            isDelay: newOrder.isDelay,
            carId: parseInt(newOrder.carId),
            staffId: user?.id,
            parkingPlaceId: parseInt(newOrder.parkingPlaceId)
        };

        try {
            if (editingOrderId) {
                await axios.put(`https://localhost:7112/api/Orders/${editingOrderId}`, orderDto);
            } else {
                await axios.post('https://localhost:7112/api/Orders', orderDto);
            }
            fetchOrders();
            setNewOrder({
                paitDays: '',
                startDate: '',
                isDelay: false,
                carId: '',
                isElectricCar: false,
                parkingPlaceId: ''
            });
            setEditingOrderId(null);
        } catch (error) {
            console.error('Error adding or updating order:', error);
        }
    };

    const handleEdit = (order) => {
        const selectedCar = cars.find(car => car.id === order.carId);
        setNewOrder({
            paitDays: order.paitDays,
            startDate: order.startDate.split('T')[0],
            isDelay: order.isDelay,
            carId: order.carId.toString(),
            isElectricCar: selectedCar ? selectedCar.isElectric : false,
            parkingPlaceId: order.parkingPlaceId.toString()
        });
        setEditingOrderId(order.id);
    };

    const handleDelete = async (orderId) => {
        try {
            await axios.delete(`https://localhost:7112/api/Orders/${orderId}`);
            fetchOrders();
        } catch (error) {
            console.error('Error deleting order:', error);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Заказы</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="paitDays">Оплаченные дни</label>
                    <input
                        type="number"
                        className="form-control"
                        id="paitDays"
                        name="paitDays"
                        placeholder="Введите количество оплаченных дней"
                        value={newOrder.paitDays}
                        onChange={handleInputChange}
                        min={1}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="startDate">Дата начала</label>
                    <input
                        type="date"
                        className="form-control"
                        id="startDate"
                        name="startDate"
                        value={newOrder.startDate}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="isDelay"
                        name="isDelay"
                        checked={newOrder.isDelay}
                        onChange={handleInputChange}
                    />
                    <label className='form-check-label' htmlFor="isDelay">Задержка</label>
                </div>
                <div className="form-group">
                    <label htmlFor="carId">Автомобиль</label>
                    <select
                        className="form-control"
                        id="carId"
                        name="carId"
                        value={newOrder.carId}
                        onChange={handleInputChange}
                    >
                        <option value="">Выберите автомобиль</option>
                        {cars.map(car => (
                            <option key={car.id} value={car.id}>{car.number}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="parkingPlaceId">Место для парковки</label>
                    <select
                        className="form-control"
                        id="parkingPlaceId"
                        name="parkingPlaceId"
                        value={newOrder.parkingPlaceId}
                        onChange={handleInputChange}
                        disabled={!newOrder.carId}
                    >
                        <option value="">Выберите место для парковки</option>
                        {parkingPlaces
                            .filter(place => !newOrder.isElectricCar || place.hasCharging)
                            .map(place => (
                                <option key={place.id} value={place.id}>{place.number}</option>
                            ))
                        }
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">
                    {editingOrderId ? 'Обновить' : 'Создать'}
                </button>
            </form>
            <h3 className="mt-5">Список заказов</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Оплаченные дни</th>
                        <th>Дата начала</th>
                        <th>Задержка</th>
                        <th>Автомобиль</th>
                        <th>Место для парковки</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.paitDays}</td>
                            <td>{new Date(order.startDate).toLocaleDateString()}</td>
                            <td>{order.isDelay ? 'Да' : 'Нет'}</td>
                            <td>{order.carNumber}</td>
                            <td>{order.parkingPlaceNumber}</td>
                            <td>
                                <button
                                    className="btn btn-warning mr-2"
                                    onClick={() => handleEdit(order)}
                                >
                                    Изменить
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(order.id)}
                                >
                                    Удалить
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Orders;
