import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [models, setModels] = useState([]);
    const [marks, setMarks] = useState([]);
    const [colors, setColors] = useState([]);
    const [owners, setOwners] = useState([]);
    const [newCar, setNewCar] = useState({
        carNumber: '',
        carModelId: '',
        carMarkId: '',
        carColorId: '',
        carOwnerId: ''
    });
    const [editingCarId, setEditingCarId] = useState(null);

    useEffect(() => {
        fetchCars();
        fetchModels();
        fetchMarks();
        fetchColors();
        fetchOwners();
    }, []);

    const fetchCars = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Cars');
            setCars(response.data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        }
    };

    const fetchModels = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Models');
            setModels(response.data);
        } catch (error) {
            console.error('Error fetching models:', error);
        }
    };

    const fetchMarks = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Marks');
            setMarks(response.data);
        } catch (error) {
            console.error('Error fetching marks:', error);
        }
    };

    const fetchColors = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Colors');
            setColors(response.data);
        } catch (error) {
            console.error('Error fetching colors:', error);
        }
    };

    const fetchOwners = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Owners');
            setOwners(response.data);
        } catch (error) {
            console.error('Error fetching owners:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewCar({ ...newCar, [name]: value });
    };

    const handleMarkChange = (e) => {
        const { name, value } = e.target;
        const selectedMark = marks.find(mark => mark.id === parseInt(value));
        const defaultModelId = selectedMark ? selectedMark.defaultModelId : '';
        setNewCar({ ...newCar, [name]: value, carModelId: defaultModelId });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const carDto = {
            number: newCar.carNumber,
            colorId: parseInt(newCar.carColorId),
            ownerId: parseInt(newCar.carOwnerId),
            modelId: parseInt(newCar.carModelId)
        };

        try {
            if (editingCarId) {
                await axios.put(`https://localhost:7112/api/Cars/${editingCarId}`, carDto);
            } else {
                await axios.post('https://localhost:7112/api/Cars', carDto);
            }
            fetchCars();
            setNewCar({
                carNumber: '',
                carModelId: '',
                carMarkId: '',
                carColorId: '',
                carOwnerId: ''
            });
            setEditingCarId(null);
        } catch (error) {
            console.error('Error adding or updating car:', error);
        }
    };

    const handleEdit = (car) => {
        setNewCar({
            carNumber: car.number,
            carModelId: car.modelId,
            carMarkId: car.markId,
            carColorId: car.colorId,
            carOwnerId: car.ownerId
        });
        setEditingCarId(car.id);
    };

    const handleDelete = async (carId) => {
        try {
            await axios.delete(`https://localhost:7112/api/Cars/${carId}`);
            fetchCars();
        } catch (error) {
            console.error('Error deleting car:', error);
        }
    };

    const filteredModels = models.filter(model => model.markId === parseInt(newCar.carMarkId));

    return (
        <div className="container mt-4">
            <h3>Автомобили</h3>
            <p>Выберите поле с автомобилем</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="carNumber">Номер авто</label>
                    <input
                        type="text"
                        className="form-control"
                        id="carNumber"
                        name="carNumber"
                        placeholder="Введите номер авто"
                        value={newCar.carNumber}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="carMarkId">Марка авто</label>
                    <select
                        className="form-control"
                        id="carMarkId"
                        name="carMarkId"
                        value={newCar.carMarkId}
                        onChange={handleMarkChange}
                    >
                        <option value="">Выберите марку</option>
                        {marks.map(mark => (
                            <option key={mark.id} value={mark.id}>{mark.name}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="carModelId">Модель авто</label>
                    <select
                        className="form-control"
                        id="carModelId"
                        name="carModelId"
                        value={newCar.carModelId}
                        onChange={handleInputChange}
                        disabled={!newCar.carMarkId}
                    >
                        <option value="">Выберите модель</option>
                        {filteredModels.map(model => (
                            <option key={model.id} value={model.id}>{model.name}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="carColorId">Цвет авто</label>
                    <select
                        className="form-control"
                        id="carColorId"
                        name="carColorId"
                        value={newCar.carColorId}
                        onChange={handleInputChange}
                    >
                        <option value="">Выберите цвет</option>
                        {colors.map(color => (
                            <option key={color.id} value={color.id}>{color.name}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="carOwnerId">Владелец авто</label>
                    <select
                        className="form-control"
                        id="carOwnerId"
                        name="carOwnerId"
                        value={newCar.carOwnerId}
                        onChange={handleInputChange}
                    >
                        <option value="">Выберите владельца</option>
                        {owners.map(owner => (
                            <option key={owner.id} value={owner.id}>{owner.firstName} {owner.lastName}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="btn btn-primary">
                    {editingCarId ? 'Обновить' : 'Сохранить'}
                </button>
            </form>
            <h3 className="mt-5">Список автомобилей</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Номер авто</th>
                        <th>Марка авто</th>
                        <th>Модель авто</th>
                        <th>Цвет авто</th>
                        <th>Владелец авто</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {cars.map((car) => (
                        <tr key={car.id}>
                            <td>{car.number}</td>
                            <td>{car.markName}</td>
                            <td>{car.modelName}</td>
                            <td>{car.colorName}</td>
                            <td>{car.ownerFirstName} {car.ownerLastName}</td>
                            <td>
                                <button
                                    className="btn btn-warning mr-2"
                                    onClick={() => handleEdit(car)}
                                >
                                    Изменить
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(car.id)}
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

export default Cars;
