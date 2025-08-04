import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SelectionDialog from '../components/SelectionDialog.jsx';
import EndDateDialog from '../components/EndDateDialog.jsx';
import ParkingPlacesInteractiveTable from '../components/ParkingPlacesTable.jsx';
import './Orders.css';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronLeft, faChevronRight} from "@fortawesome/free-solid-svg-icons";

const Orders = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [orders, setOrders] = useState([]);
    const [cars, setCars] = useState([]);
    const [parkingPlaces, setParkingPlaces] = useState([]);
    const [floors, setFloors] = useState([]);
    const [currentFloorIndex, setCurrentFloorIndex] = useState(0);
    const [newOrder, setNewOrder] = useState({
        paitDays: '',
        startDate: getCurrentDate(),
        isDelay: false,
        carId: '',
        isElectricCar: false,
        parkingPlaceId: '',
        carNumber: '',
        parkingPlaceNumber: ''
    });
    const [editingOrderId, setEditingOrderId] = useState(null);
    const [showCarDialog, setShowCarDialog] = useState(false);
    const [showPlaceDialog, setShowPlaceDialog] = useState(false);
    const [showSuccesOrderDialig, setShowSuccesOrderDialig] = useState(null);
    const [placesByFloor, setPlacesByFloor] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchOrders();
        fetchCars();
        fetchParkingPlaces();
        fetchFloors();

        const interval = setInterval(() => {
            fetchOrders();
            fetchCars();
            fetchParkingPlaces();
            fetchFloors();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        getParkingPlacesByFloor();
    }, [currentFloorIndex, parkingPlaces]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const validateFields = () => {
        if (!newOrder.paitDays || !newOrder.startDate || !newOrder.carId || !newOrder.parkingPlaceId) {
            setTimeout(() => {
                setError(null);
            }, 3000);
            return false;
        }
        return true;
    };

    const fetchFloors = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/floors');
            setFloors(response.data);
        } catch (error) {
            console.error('Error fetching floors:', error);
        }
    };

    const fetchCars = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Cars');
            setCars(response.data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        }
    };

    const fetchParkingPlaces = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/ParkingPlaces');
            setParkingPlaces(response.data);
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

    const submitOrder = async () => {
        if (!validateFields()) {
            setError('Пожалуйста, заполните все поля.');
            return;
        }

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
                await axios.put(`https://api.parking.numerum.team/api/Orders/${editingOrderId}`, orderDto);
            } else {
                await axios.post('https://api.parking.numerum.team/api/Orders', orderDto);
            }
            fetchOrders();
            setNewOrder({
                paitDays: '',
                startDate: getCurrentDate(),
                isDelay: false,
                carId: '',
                isElectricCar: false,
                parkingPlaceId: '',
                carNumber: '',
                parkingPlaceNumber: '',
            });
            setEditingOrderId(null);
        } catch (error) {
            console.error('Error adding or updating order:', error);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        submitOrder();
    };

    const handleEdit = (order) => {
        const selectedCar = cars.find(car => car.id === order.carId);
        const selectedFloorId = parkingPlaces.find(place => place.id === order.parkingPlaceId).floorId;
        const floorIndex = floors.indexOf(floors.find(floor => floor.id === selectedFloorId));
        setCurrentFloorIndex(floorIndex);

        setNewOrder({
            paitDays: order.paitDays,
            startDate: order.startDate.split('T')[0],
            isDelay: order.isDelay,
            carId: order.carId.toString(),
            isElectricCar: selectedCar ? selectedCar.isElectric : false,
            parkingPlaceId: order.parkingPlaceId,
            parkingPlaceNumber: order.parkingPlaceNumber,
            carNumber: order.carNumber,
            endDate: order.endDate
        });
        setEditingOrderId(order.id);
    };

    const handleDelete = async (orderId) => {
        try {
            await axios.delete(`https://api.parking.numerum.team/api/Orders/${orderId}`);
            fetchOrders();
        } catch (error) {
            console.error('Error deleting order:', error);
        }
    };

    const handleDialogSelectCar = (selecteItem) => {
        setNewOrder({
            ...newOrder,
            carNumber: selecteItem.number,
            carId: selecteItem.id,
            isElectricCar: selecteItem.isElectric
        });
        setShowCarDialog(false);
    };

    const handleFloorChange = (increment) => {
        setCurrentFloorIndex(prevIndex => {
            let newIndex = prevIndex + increment;
            if (newIndex >= floors.length) {
                newIndex = 0;
            } else if (newIndex < 0) {
                newIndex = floors.length - 1;
            }
            return newIndex;
        });
    };

    const handleDialogSelectPlace = (selecteItem) => {
        setNewOrder({
            ...newOrder,
            parkingPlaceId: selecteItem.id,
            parkingPlaceNumber: selecteItem.number
        });
        setShowPlaceDialog(false);
    };

    const resetForm = () => {
        setNewOrder({
            paitDays: '',
            startDate: getCurrentDate(),
            isDelay: false,
            carId: '',
            isElectricCar: false,
            parkingPlaceId: '',
            carNumber: '',
            parkingPlaceNumber: '',
        });
        setEditingOrderId(null);
    };

    const getParkingPlacesByFloor = async () => {
        try {
            const places = parkingPlaces.filter(place =>
                place.floorId === floors[currentFloorIndex].id
            );
            setPlacesByFloor(places);
        } catch (error) {
        }
    };

    const onSelectItem = (selectedItem) => {
        setNewOrder({
            ...newOrder,
            parkingPlaceId: selectedItem.id,
            parkingPlaceNumber: selectedItem.number
        })
    };

    function getCurrentDate() {
        const now = new Date();
        const year = now.getFullYear();
        let month = now.getMonth() + 1;
        let day = now.getDate();

        if (month < 10) {
            month = `0${month}`;
        }
        if (day < 10) {
            day = `0${day}`;
        }

        return `${year}-${month}-${day}`;
    }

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

                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="markId"
                        name="markId"
                        placeholder="Выберите автомобиль"
                        value={newOrder.carNumber}
                        readOnly
                        onClick={() => setShowCarDialog(true)}
                    />
                    <div className="input-group-append">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowCarDialog(true)}
                        >
                            Выбрать
                        </button>
                    </div>
                </div>

                {
                    newOrder.carId && (!newOrder.endDate || newOrder.endDate.split('T')[0] == '0001-01-01') &&
                    <div className="mt-3 d-flex align-items-center mb-3">
                        <div className="col-4">
                            <button className="btn btn-link" onClick={() => handleFloorChange(-1)}>
                                <FontAwesomeIcon icon={faChevronLeft} />
                            </button>
                        </div>
                        <div className="col-4 text-center">
                            <span className="fs-5">{floors.length > 0 && floors[currentFloorIndex].number} этаж</span>
                        </div>
                        <div className="col-4 text-right">
                            <button className="btn btn-link" onClick={() => handleFloorChange(1)}>
                                <FontAwesomeIcon icon={faChevronRight} />
                            </button>
                        </div>
                    </div>
                }

                {
                    newOrder.carId && (!newOrder.endDate || newOrder.endDate.split('T')[0] == '0001-01-01') &&
                    <div className="mt-4 mb-3">
                        <div className="floor-plan">
                            <div className="floor-plan-container" style={{ maxHeight: '600px', overflowY: 'auto', backgroundColor: '#f2f2f2', padding: '10px' }}>
                                <ParkingPlacesInteractiveTable
                                    parkingPlaces={placesByFloor}
                                    onSelectItem={onSelectItem}
                                    selectedPlaceId={newOrder.parkingPlaceId}
                                    isElectricCar={newOrder.isElectricCar}
                                />

                            </div>
                        </div>
                    </div>
                }
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingOrderId ? 'Обновить' : 'Создать'}
                    </button>
                    <a className='btn btn-secondary' onClick={resetForm}>
                        {editingOrderId ? 'Отменить' : 'Сбросить'}
                    </a>
                </div>
                {
                    error &&
                    <div class="alert alert-danger mt-3" role="alert">
                        {error}
                    </div>
                }
            </form>
            <h3 className="mt-5">Список заказов</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Оплаченные дни</th>
                        <th>Дата начала</th>
                        <th>Дата окончания</th>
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
                            <td>{order.endDate.split('T')[0] != '0001-01-01' ? new Date(order.endDate).toLocaleDateString() : '-'}</td>
                            <td>{order.isDelay ? 'Да' : 'Нет'}</td>
                            <td>{order.carNumber}</td>
                            <td>{order.parkingPlaceNumber}</td>
                            <td>
                                <div className="btn-group">
                                    {!order.isDelay && (order.endDate.split('T')[0] == '0001-01-01' || !order.endDate) &&
                                        <button
                                            className="btn btn-warning"
                                            onClick={() => handleEdit(order)}
                                        >
                                            Изменить
                                        </button>
                                    }
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(order.id)}
                                    >
                                        Удалить
                                    </button>
                                    {
                                        order.endDate.split('T')[0] == '0001-01-01' &&
                                        <button
                                            className='btn btn-success'
                                            onClick={() => setShowSuccesOrderDialig(order)}
                                        >
                                            Завершить
                                        </button>
                                    }
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <SelectionDialog
                show={showCarDialog}
                handleClose={() => setShowCarDialog(false)}
                items={cars}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'number', label: 'Номер автомобиля' },
                ]}
                onSelect={handleDialogSelectCar}
            />

            <SelectionDialog
                show={showPlaceDialog}
                handleClose={() => setShowPlaceDialog(false)}
                items={
                    parkingPlaces.filter(place => (!newOrder.isElectricCar || place.hasCharging) && newOrder.carId)
                }
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'number', label: 'Номер парковочного места' },
                ]}
                onSelect={handleDialogSelectPlace}
            />

            <EndDateDialog
                order={showSuccesOrderDialig}
                onClose={() => setShowSuccesOrderDialig(null)}
                onSave={
                    async (selectedDate, order) => {
                        const orderDto = {
                            paitDays: parseInt(order.paitDays),
                            startDate: order.startDate,
                            isDelay: order.isDelay,
                            carId: parseInt(order.carId),
                            staffId: user?.id,
                            parkingPlaceId: parseInt(order.parkingPlaceId),
                            endDate: selectedDate
                        };

                        await axios.put(`https://api.parking.numerum.team/api/Orders/${order.id}`, orderDto);
                        fetchOrders();
                    }
                }
            />
        </div>
    );
};

export default Orders;
