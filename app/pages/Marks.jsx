import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SelectionDialog from '../components/SelectionDialog.jsx';

const Marks = () => {
    const [marks, setMarks] = useState([]);
    const [newMark, setNewMark] = useState({ name: '' });
    const [editingMarkId, setEditingMarkId] = useState(null);

    useEffect(() => {
        fetchMarks();

        const interval = setInterval(() => {
            fetchMarks();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const fetchMarks = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Marks');
            setMarks(response.data);
        } catch (error) {
            console.error('Error fetching marks:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewMark({ ...newMark, [name]: value || '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingMarkId) {
                await axios.put(`https://localhost:7112/api/Marks/${editingMarkId}`, newMark);
            } else {
                await axios.post('https://localhost:7112/api/Marks', newMark);
            }
            fetchMarks();
            setNewMark({ name: '' });
            setEditingMarkId(null);
        } catch (error) {
            console.error('Error adding or updating mark:', error);
        }
    };

    const handleEdit = (mark) => {
        setNewMark({ name: mark.name });
        setEditingMarkId(mark.id);
    };

    const handleDelete = async (markId) => {
        try {
            await axios.delete(`https://localhost:7112/api/Marks/${markId}`);
            fetchMarks();
        } catch (error) {
            console.error('Error deleting mark:', error);
        }
    };

    const resetForm = () => {
        setNewMark({ name: '' });
        setEditingMarkId(null);
    };

    return (
        <div className="container mt-4">
            <h3>Марки автомобилей</h3>
            <p>Выберите марку</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="markName">Название марки</label>
                    <input
                        type="text"
                        className="form-control"
                        id="markName"
                        name="name"
                        placeholder="Введите название марки"
                        value={newMark.name}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingMarkId ? 'Обновить' : 'Создать'}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={resetForm}>
                        {editingMarkId ? 'Отменить' : 'Сбросить'}
                    </button>
                </div>
            </form>
            <h3 className="mt-5">Список марок автомобилей</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Название марки</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {marks.map((mark) => (
                        <tr key={mark.id}>
                            <td>{mark.id}</td>
                            <td>{mark.name}</td>
                            <td>
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEdit(mark)}
                                    >
                                        Изменить
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(mark.id)}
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

export default Marks;
