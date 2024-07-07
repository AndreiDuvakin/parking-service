import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Parkings = () => {
    const [parkingPlaces, setParkingPlaces] = useState([]);
    const [floors, setFloors] = useState([]);
    const [newParkingPlace, setNewParkingPlace] = useState({
        number: '',
        hasCharging: false,
        isFree: true,
        floorId: ''
    });
    const [editingParkingPlaceId, setEditingParkingPlaceId] = useState(null);

    useEffect(() => {
        fetchParkingPlaces();
        fetchFloors();
    }, []);

    const fetchParkingPlaces = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/parkingplaces');
            setParkingPlaces(response.data);
        } catch (error) {
            console.error('Error fetching parking places:', error);
        }
    };

    const fetchFloors = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/floors');
            setFloors(response.data);
        } catch (error) {
            console.error('Error fetching floors:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewParkingPlace({ ...newParkingPlace, [name]: value });
    };

    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        setNewParkingPlace({ ...newParkingPlace, [name]: checked });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const parkingPlaceDto = {
            number: parseInt(newParkingPlace.number),
            hasCharging: newParkingPlace.hasCharging,
            isFree: newParkingPlace.isFree,
            floorId: parseInt(newParkingPlace.floorId)
        };

        try {
            if (editingParkingPlaceId) {
                console.log(parkingPlaceDto);
                await axios.put(`https://localhost:7112/api/parkingplaces/${editingParkingPlaceId}`, parkingPlaceDto);
            } else {
                await axios.post('https://localhost:7112/api/parkingplaces', parkingPlaceDto);
            }
            fetchParkingPlaces();
            setNewParkingPlace({
                number: '',
                hasCharging: false,
                isFree: true,
                floorId: ''
            });
            setEditingParkingPlaceId(null);
        } catch (error) {
            console.error('Error adding or updating parking place:', error);
        }
    };

    const handleEdit = (parkingPlace) => {
        setNewParkingPlace({
            number: parkingPlace.number,
            hasCharging: parkingPlace.hasCharging,
            isFree: parkingPlace.isFree,
            floorId: parkingPlace.floorId.toString()
        });
        setEditingParkingPlaceId(parkingPlace.id);
    };

    const handleDelete = async (parkingPlaceId) => {
        try {
            await axios.delete(`https://localhost:7112/api/parkingplaces/${parkingPlaceId}`);
            fetchParkingPlaces();
        } catch (error) {
            console.error('Error deleting parking place:', error);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Парковочные места</h3>
            <p>Выберите поле с парковочным местом</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="number">Номер места</label>
                    <input
                        type="text"
                        className="form-control"
                        id="number"
                        name="number"
                        placeholder="Введите номер места"
                        value={newParkingPlace.number}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="hasCharging"
                        name="hasCharging"
                        checked={newParkingPlace.hasCharging}
                        onChange={handleCheckboxChange}
                    />
                    <label className="form-check-label" htmlFor="hasCharging">Наличие зарядки</label>
                </div>
                <div className="form-group form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="isFree"
                        name="isFree"
                        checked={newParkingPlace.isFree}
                        onChange={handleCheckboxChange}
                    />
                    <label className="form-check-label" htmlFor="isFree">Свободно</label>
                </div>
                <div className="form-group">
                    <label htmlFor="floorId">Этаж</label>
                    <select
                        className="form-control"
                        id="floorId"
                        name="floorId"
                        value={newParkingPlace.floorId}
                        onChange={handleInputChange}
                    >
                        <option value="">Выберите этаж</option>
                        {floors.map(floor => (
                            <option key={floor.id} value={floor.id}>{floor.number}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">
                    {editingParkingPlaceId ? 'Обновить' : 'Сохранить'}
                </button>
            </form>
            <h3 className="mt-5">Список парковочных мест</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Номер места</th>
                        <th>Наличие зарядки</th>
                        <th>Свободно</th>
                        <th>Этаж</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {parkingPlaces.map((parkingPlace) => (
                        <tr key={parkingPlace.id}>
                            <td>{parkingPlace.number}</td>
                            <td>{parkingPlace.hasCharging ? 'Да' : 'Нет'}</td>
                            <td>{parkingPlace.isFree ? 'Да' : 'Нет'}</td>
                            <td>{parkingPlace.floorNumber}</td>
                            <td>
                                <button
                                    className="btn btn-warning mr-2"
                                    onClick={() => handleEdit(parkingPlace)}
                                >
                                    Изменить
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(parkingPlace.id)}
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

export default Parkings;
