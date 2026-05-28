import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Floors = () => {
    const [floors, setFloors] = useState([]);
    const [newFloor, setNewFloor] = useState({ number: '', freeCount: 0 });
    const [editingFloorId, setEditingFloorId] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchFloors();

        const interval = setInterval(() => {
            fetchFloors();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const validateFields = () => {
        if (!newFloor.number) {
            setTimeout(() => {
                setError(null);
            }, 3000);
            return false;
        }
        return true;
    };

    const fetchFloors = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Floors');
            setFloors(response.data);
        } catch (error) {
            console.error('Error fetching floors:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewFloor({ ...newFloor, [name]: value || '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateFields()) {
            setError('Пожалуйста, заполните все поля.');
            return;
        }

        try {
            if (editingFloorId) {
                await axios.put(`https://api.parking.numerum.team/api/Floors/${editingFloorId}`, newFloor);
            } else {
                await axios.post('https://api.parking.numerum.team/api/Floors', newFloor);
            }
            fetchFloors();
            setNewFloor({ number: '', freeCount: 0 });
            setEditingFloorId(null);
        } catch (error) {
            console.error('Error adding or updating floor:', error);
        }
    };

    const handleEdit = (floor) => {
        setNewFloor({ number: floor.number, freeCount: floor.freeCount });
        setEditingFloorId(floor.id);
    };

    const handleDelete = async (floorId) => {
        try {
            await axios.delete(`https://api.parking.numerum.team/api/Floors/${floorId}`);
            fetchFloors();
        } catch (error) {
            console.error('Error deleting floor:', error);
        }
    };

    const resetForm = () => {
        setNewFloor({ number: '', freeCount: 0 });
        setEditingFloorId(null);
    };

    return (
        <div className="container mt-4">
            <h3>Этажи</h3>
            <p>Выберите этаж</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="floorNumber">Номер этажа</label>
                    <input
                        type="text"
                        className="form-control"
                        id="floorNumber"
                        name="number"
                        placeholder="Введите номер этажа"
                        value={newFloor.number}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingFloorId ? 'Обновить' : 'Создать'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={resetForm}>
                        {editingFloorId ? 'Отменить' : 'Сбросить'}
                    </button>
                </div>
                {
                    error &&
                    <div class="alert alert-danger mt-3" role="alert">
                        {error}
                    </div>
                }
            </form>
            <h3 className="mt-5">Список этажей</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Номер этажа</th>
                        <th>Свободных мест</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {floors.map((floor) => (
                        <tr key={floor.id}>
                            <td>{floor.id}</td>
                            <td>{floor.number}</td>
                            <td>{floor.freeCount}</td>
                            <td>
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEdit(floor)}
                                    >
                                        Изменить
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(floor.id)}
                                    >
                                        Удалить
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Floors;
