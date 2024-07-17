import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SelectionDialog from '../components/SelectionDialog.jsx';

const Colors = () => {
    const [colors, setColors] = useState([]);
    const [newColor, setNewColor] = useState({ id: '', name: '', hex: '' });
    const [editingColorId, setEditingColorId] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchColors();

        const interval = setInterval(() => {
            fetchColors();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const validateFields = () => {
        if (!newColor.name || !newColor.hex) {
            setTimeout(() => {
                setError(null);
            }, 3000);
            return false;
        }
        return true;
    };

    const fetchColors = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.site/api/Colors');
            setColors(response.data);
        } catch (error) {
            console.error('Error fetching colors:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewColor({ ...newColor, [name]: value || '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateFields()) {
            setError('Пожалуйста, заполните все поля.');
            return;
        }

        try {
            if (editingColorId) {
                await axios.put(`https://api.parking.numerum.site/api/Colors/${editingColorId}`, newColor);
            } else {
                await axios.post('https://api.parking.numerum.site/api/Colors', newColor);
            }
            fetchColors();
            setNewColor({ id: '', name: '', hex: '' });
            setEditingColorId(null);
        } catch (error) {
            console.error('Error adding or updating color:', error);
        }
    };

    const handleEdit = (color) => {
        setNewColor({ id: color.id, name: color.name, hex: color.hex });
        setEditingColorId(color.id);
    };

    const handleDelete = async (colorId) => {
        try {
            await axios.delete(`https://api.parking.numerum.site/api/Colors/${colorId}`);
            fetchColors();
        } catch (error) {
            console.error('Error deleting color:', error);
        }
    };

    const resetForm = () => {
        setNewColor({ id: '', name: '', hex: '' });
        setEditingColorId(null);
    };

    return (
        <div className="container mt-4">
            <h3>Цвета</h3>
            <p>Выберите цвет</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="colorName">Название цвета</label>
                    <input
                        type="text"
                        className="form-control"
                        id="colorName"
                        name="name"
                        placeholder="Введите название цвета"
                        value={newColor.name}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="colorHex">HEX код цвета</label>
                    <input
                        type="text"
                        className="form-control"
                        id="colorHex"
                        name="hex"
                        placeholder="Введите HEX код цвета"
                        value={newColor.hex}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingColorId ? 'Обновить' : 'Создать'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={resetForm}>
                        {editingColorId ? 'Отменить' : 'Сбросить'}
                    </button>
                </div>
                {
                    error &&
                    <div class="alert alert-danger mt-3" role="alert">
                        {error}
                    </div>
                }
            </form>
            <h3 className="mt-5">Список цветов</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Название цвета</th>
                        <th>HEX код</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {colors.map((color) => (
                        <tr key={color.id}>
                            <td>{color.id}</td>
                            <td>{color.name}</td>
                            <td>{color.hex}</td>
                            <td>
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEdit(color)}
                                    >
                                        Изменить
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(color.id)}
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

export default Colors;
