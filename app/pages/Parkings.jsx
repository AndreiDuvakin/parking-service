import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SelectionDialog from '../components/SelectionDialog.jsx';

const Parkings = () => {
    const [parkingPlaces, setParkingPlaces] = useState([]);
    const [floors, setFloors] = useState([]);
    const [newParkingPlace, setNewParkingPlace] = useState({
        number: '',
        hasCharging: false,
        isFree: true,
        floorId: '',
        floorNumber: ''
    });
    const [editingParkingPlaceId, setEditingParkingPlaceId] = useState(null);
    const [showDialog, setShowDialog] = useState(false);

    useEffect(() => {
        fetchParkingPlaces();
        fetchFloors();

        const interval = setInterval(() => {
            fetchParkingPlaces();
            fetchFloors();
        }, 10000);

        return () => clearInterval(interval);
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
                await axios.put(`https://localhost:7112/api/parkingplaces/${editingParkingPlaceId}`, parkingPlaceDto);
            } else {
                await axios.post('https://localhost:7112/api/parkingplaces', parkingPlaceDto);
            }
            fetchParkingPlaces();
            setNewParkingPlace({
                number: '',
                hasCharging: false,
                isFree: true,
                floorId: '',
                floorNumber: ''
            });
            setEditingParkingPlaceId(null);
        } catch (error) {
            console.error('Error adding or updating parking place:', error);
        }
    };

    const resetForm = () => {
        setNewParkingPlace({
            number: '',
            hasCharging: false,
            isFree: true,
            floorId: '',
            floorNumber: ''
        });
        setEditingParkingPlaceId(null);
    };

    const handleEdit = (parkingPlace) => {
        setNewParkingPlace({
            number: parkingPlace.number,
            hasCharging: parkingPlace.hasCharging,
            isFree: parkingPlace.isFree,
            floorId: parkingPlace.floorId.toString(),
            floorNumber: parkingPlace.floorNumber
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

    const handleDialogSelect = (selectedItem) => {
        setNewParkingPlace({
            ...newParkingPlace,
            floorId: selectedItem.id,
            floorNumber: selectedItem.number
        });
        setShowDialog(false);
    };

    return (
        <div className="container mt-4">
            <h3>Парковочные места</h3>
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
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            id="floorId"
                            name="floorId"
                            placeholder="Выберите этаж"
                            value={newParkingPlace.floorNumber}
                            readOnly
                            onClick={() => setShowDialog(true)}
                        />
                        <div className="input-group-append">
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowDialog(true)}
                            >
                                Выбрать
                            </button>
                        </div>
                    </div>
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingParkingPlaceId ? 'Обновить' : 'Создать'}
                    </button>
                    <a className='btn btn-secondary' onClick={resetForm}>
                        {editingParkingPlaceId ? 'Отменить' : 'Сбросить'}
                    </a>
                </div>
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
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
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
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <SelectionDialog
                show={showDialog}
                handleClose={() => setShowDialog(false)}
                items={floors}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'number', label: 'Этаж' },
                ]}
                onSelect={handleDialogSelect}
            />
        </div>
    );
};

export default Parkings;
