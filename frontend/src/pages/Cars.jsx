import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SelectionDialog from '../components/SelectionDialog.jsx';

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [models, setModels] = useState([]);
    const [marks, setMarks] = useState([]);
    const [colors, setColors] = useState([]);
    const [owners, setOwners] = useState([]);
    const [newCar, setNewCar] = useState({
        carNumber: '',
        carModelId: '',
        carModelName: '',
        carMarkId: '',
        carMarkName: '',
        carColorId: '',
        carColorName: '',
        carOwnerId: '',
        carOwnerFirstName: '',
        carOwnerLastName: ''
    });
    const [editingCarId, setEditingCarId] = useState(null);
    const [showMarkDialog, setShowMarkDialog] = useState(false);
    const [showModelDialog, setShowModelDialog] = useState(false);
    const [showColorDialog, setShowColorDialog] = useState(false);
    const [showOwnerDialog, setShowOwnerDialog] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCars();
        fetchModels();
        fetchMarks();
        fetchColors();
        fetchOwners();

        const interval = setInterval(() => {
            fetchCars();
            fetchModels();
            fetchMarks();
            fetchColors();
            fetchOwners();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const validateFields = () => {
        if (!newCar.number || !newCar.markId || !newCar.modelId || !newCar.colorId || !newCar.ownerId) {
            setTimeout(() => {
                setError(null);
            }, 3000);
            return false;
        }
        return true;
    };

    const fetchCars = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Cars');
            setCars(response.data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        }
    };

    const fetchModels = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Models');
            setModels(response.data);
        } catch (error) {
            console.error('Error fetching models:', error);
        }
    };

    const fetchMarks = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Marks');
            setMarks(response.data);
        } catch (error) {
            console.error('Error fetching marks:', error);
        }
    };

    const fetchColors = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Colors');
            setColors(response.data);
        } catch (error) {
            console.error('Error fetching colors:', error);
        }
    };

    const fetchOwners = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.team/api/Owners');
            setOwners(response.data);
        } catch (error) {
            console.error('Error fetching owners:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewCar({ ...newCar, [name]: value || '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateFields()) {
            setError('Пожалуйста, заполните все поля.');
            return;
        }

        const carDto = {
            number: newCar.carNumber,
            colorId: newCar.carColorId,
            ownerId: newCar.carOwnerId,
            modelId: newCar.carModelId
        };

        try {
            if (editingCarId) {
                await axios.put(`https://api.parking.numerum.team/api/Cars/${editingCarId}`, carDto);
            } else {
                await axios.post('https://api.parking.numerum.team/api/Cars', carDto);
            }
            fetchCars();
            setNewCar({
                carNumber: '',
                carModelId: '',
                carModelName: '',
                carMarkId: '',
                carMarkName: '',
                carColorId: '',
                carColorName: '',
                carOwnerId: '',
                carOwnerFirstName: '',
                carOwnerLastName: ''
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
            carOwnerId: car.ownerId,
            carModelName: car.modelName,
            carMarkName: car.markName || '',
            carColorName: car.colorName || '',
            carOwnerFirstName: car.ownerFirstName || '',
            carOwnerLastName: car.ownerLastName || ''
        });
        setEditingCarId(car.id);
    };

    const handleDelete = async (carId) => {
        try {
            await axios.delete(`https://api.parking.numerum.team/api/Cars/${carId}`);
            fetchCars();
        } catch (error) {
            console.error('Error deleting car:', error);
        }
    };

    const handleDialogSelectMark = (selectedItem) => {
        setNewCar({
            ...newCar,
            carMarkId: selectedItem.id,
            carMarkName: selectedItem.name,
            carModelId: '',
            carModelName: ''
        });
        setShowMarkDialog(false);
    };

    const resetForm = () => {
        setNewCar({
            carNumber: '',
            carModelId: '',
            carModelName: '',
            carMarkId: '',
            carMarkName: '',
            carColorId: '',
            carColorName: '',
            carOwnerId: '',
            carOwnerFirstName: '',
            carOwnerLastName: ''
        });
        setEditingCarId(null);
    };

    const handleDialogSelectModel = (selectedItem) => {
        setNewCar({
            ...newCar,
            carModelId: selectedItem.id,
            carModelName: selectedItem.name
        });
        setShowModelDialog(false);
    };

    const handleDialogSelectColor = (selectedItem) => {
        setNewCar({
            ...newCar,
            carColorId: selectedItem.id,
            carColorName: selectedItem.name
        });
        setShowColorDialog(false);
    };

    const handleDialogSelectOwner = (selectedItem) => {
        setNewCar({
            ...newCar,
            carOwnerId: selectedItem.id,
            carOwnerFirstName: selectedItem.firstName,
            carOwnerLastName: selectedItem.lastName
        });
        setShowOwnerDialog(false);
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

                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="markId"
                        name="markId"
                        placeholder="Выберите марку"
                        value={newCar.carMarkName}
                        readOnly
                        onClick={() => setShowMarkDialog(true)}
                    />
                    <div className="input-group-append">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowMarkDialog(true)}
                        >
                            Выбрать
                        </button>
                    </div>
                </div>

                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="markId"
                        name="markId"
                        placeholder="Выберите модель"
                        value={newCar.carModelName}
                        readOnly
                        onClick={() => setShowModelDialog(true)}
                    />
                    <div className="input-group-append">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowModelDialog(true)}
                        >
                            Выбрать
                        </button>
                    </div>
                </div>

                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="markId"
                        name="markId"
                        placeholder="Выберите цвет"
                        value={newCar.carColorName}
                        readOnly
                        onClick={() => setShowColorDialog(true)}
                    />
                    <div className="input-group-append">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowColorDialog(true)}
                        >
                            Выбрать
                        </button>
                    </div>
                </div>

                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="markId"
                        name="markId"
                        placeholder="Выберите владельца"
                        value={newCar.carOwnerLastName && newCar.carOwnerFirstName ? `${newCar.carOwnerLastName} ${newCar.carOwnerFirstName}` : ''}
                        readOnly
                        onClick={() => setShowOwnerDialog(true)}
                    />
                    <div className="input-group-append">
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowOwnerDialog(true)}
                        >
                            Выбрать
                        </button>
                    </div>
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingCarId ? 'Обновить' : 'Создать'}
                    </button>
                    <a className='btn btn-secondary' onClick={resetForm}>
                        {editingCarId ? 'Отменить' : 'Сбросить'}
                    </a>
                </div>
                {
                    error &&
                    <div class="alert alert-danger mt-3" role="alert">
                        {error}
                    </div>
                }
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
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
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
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <SelectionDialog
                show={showMarkDialog}
                handleClose={() => setShowMarkDialog(false)}
                items={marks}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'name', label: 'Марка' },
                ]}
                onSelect={handleDialogSelectMark}
            />

            <SelectionDialog
                show={showModelDialog}
                handleClose={() => setShowModelDialog(false)}
                items={filteredModels}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'name', label: 'Модель' },
                ]}
                onSelect={handleDialogSelectModel}
            />

            <SelectionDialog
                show={showColorDialog}
                handleClose={() => setShowColorDialog(false)}
                items={colors}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'name', label: 'Цвет' },
                ]}
                onSelect={handleDialogSelectColor}
            />

            <SelectionDialog
                show={showOwnerDialog}
                handleClose={() => setShowOwnerDialog(false)}
                items={owners}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'lastName', label: 'Фамилия' },
                    { key: 'firstName', label: 'Имя' },
                ]}
                onSelect={handleDialogSelectOwner}
            />
        </div>
    );
};

export default Cars;
