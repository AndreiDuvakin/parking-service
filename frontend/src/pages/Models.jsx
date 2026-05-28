import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SelectionDialog from '../components/SelectionDialog.jsx';

const Models = () => {
    const [models, setModels] = useState([]);
    const [marks, setMarks] = useState([]);
    const [newModel, setNewModel] = useState({
        name: '',
        year: '',
        isElectric: false,
        markId: ''
    });
    const [editingModelId, setEditingModelId] = useState(null);
    const [showMarkDialog, setShowMarkDialog] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchModels();
        fetchMarks();

        const interval = setInterval(() => {
            fetchModels();
            fetchMarks();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const validateFields = () => {
        if (!newModel.name || !newModel.year || !newModel.markId) {
            setTimeout(() => {
                setError(null);
            }, 3000);
            return false;
        }
        return true;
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

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === 'checkbox' ? checked : value;
        setNewModel({ ...newModel, [name]: newValue });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateFields()) {
            setError('Пожалуйста, заполните все поля.');
            return;
        }

        try {
            if (editingModelId) {
                await axios.put(`https://api.parking.numerum.team/api/Models/${editingModelId}`, newModel);
            } else {
                await axios.post('https://api.parking.numerum.team/api/Models', newModel);
            }
            fetchModels();
            resetForm();
        } catch (error) {
            console.error('Error adding or updating model:', error);
        }
    };

    const handleEdit = (model) => {
        setNewModel({
            name: model.name,
            year: model.year,
            isElectric: model.isElectric,
            markId: model.markId.toString()
        });
        setEditingModelId(model.id);
    };

    const handleDelete = async (modelId) => {
        try {
            await axios.delete(`https://api.parking.numerum.team/api/Models/${modelId}`);
            fetchModels();
        } catch (error) {
            console.error('Error deleting model:', error);
        }
    };

    const resetForm = () => {
        setNewModel({
            name: '',
            year: '',
            isElectric: false,
            markId: ''
        });
        setEditingModelId(null);
    };

    const handleDialogSelectMark = (selectedItem) => {
        setNewModel({
            ...newModel,
            markId: selectedItem.id
        });
        setShowMarkDialog(false);
    };

    return (
        <div className="container mt-4">
            <h3>Модели автомобилей</h3>
            <p>Выберите модель автомобиля</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="modelName">Название модели</label>
                    <input
                        type="text"
                        className="form-control"
                        id="modelName"
                        name="name"
                        placeholder="Введите название модели"
                        value={newModel.name}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="modelYear">Год выпуска</label>
                    <input
                        type="number"
                        className="form-control"
                        id="modelYear"
                        name="year"
                        placeholder="Введите год выпуска"
                        value={newModel.year}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="modelIsElectric"
                        name="isElectric"
                        checked={newModel.isElectric}
                        onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="modelIsElectric">
                        Электрическая модель
                    </label>
                </div>
                <div className="form-group mt-3">
                    <label htmlFor="modelMarkId">Марка автомобиля</label>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            id="modelMarkId"
                            name="markId"
                            placeholder="Выберите марку автомобиля"
                            value={marks.find(mark => mark.id === parseInt(newModel.markId))?.name || ''}
                            readOnly
                            onClick={() => setShowMarkDialog(true)}
                        />
                        <div className="input-group-append">
                            <button
                                className="btn btn-outline-secondary"
                                type="button"
                                onClick={() => setShowMarkDialog(true)}
                            >
                                Выбрать
                            </button>
                        </div>
                    </div>
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingModelId ? 'Обновить' : 'Создать'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={resetForm}>
                        {editingModelId ? 'Отменить' : 'Сбросить'}
                    </button>
                </div>
                {
                    error &&
                    <div class="alert alert-danger mt-3" role="alert">
                        {error}
                    </div>
                }
            </form>
            <h3 className="mt-5">Список моделей автомобилей</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Название модели</th>
                        <th>Год выпуска</th>
                        <th>Электрическая модель</th>
                        <th>Марка автомобиля</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {models.map((model) => (
                        <tr key={model.id}>
                            <td>{model.id}</td>
                            <td>{model.name}</td>
                            <td>{model.year}</td>
                            <td>{model.isElectric ? 'Да' : 'Нет'}</td>
                            <td>{model.markName ? model.markName : '-'}</td>
                            <td>
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEdit(model)}
                                    >
                                        Изменить
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(model.id)}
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
        </div>
    );
};

export default Models;
