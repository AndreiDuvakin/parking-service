import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Owners = () => {
    const [owners, setOwners] = useState([]);
    const [newOwner, setNewOwner] = useState({
        firstName: '',
        lastName: '',
        patronymic: '',
        phone: '',
        email: '',
        birthday: ''
    });
    const [editingOwnerId, setEditingOwnerId] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchOwners();

        const interval = setInterval(() => {
            fetchOwners();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const validateFields = () => {
        if (!newOwner.firstName || !newOwner.lastName || !newOwner.phone || !newOwner.email || !newOwner.birthday) {
            setTimeout(() => {
                setError(null);
            }, 3000);
            return false;
        }
        return true;
    };

    const fetchOwners = async () => {
        try {
            const response = await axios.get('https://api.parking.numerum.site/api/owners');
            console.log()
            setOwners(response.data);
        } catch (error) {
            console.error('Error fetching owners:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewOwner({ ...newOwner, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateFields()) {
            setError('Пожалуйста, заполните все поля.');
            return;
        }

        const ownerDto = {
            firstName: newOwner.firstName,
            lastName: newOwner.lastName,
            patronymic: newOwner.patronymic,
            phone: newOwner.phone,
            email: newOwner.email,
            birthday: newOwner.birthday
        };

        try {
            if (editingOwnerId) {
                await axios.put(`https://api.parking.numerum.site/api/owners/${editingOwnerId}`, ownerDto);
            } else {
                await axios.post('https://api.parking.numerum.site/api/owners', ownerDto);
            }
            fetchOwners();
            setNewOwner({
                firstName: '',
                lastName: '',
                patronymic: '',
                phone: '',
                email: '',
                birthday: ''
            });
            setEditingOwnerId(null);
        } catch (error) {
            console.error('Error adding or updating owner:', error);
        }
    };

    const resetForm = () => {
        setNewOwner({
            firstName: '',
            lastName: '',
            patronymic: '',
            phone: '',
            email: '',
            birthday: ''
        });
        setEditingOwnerId(null);
    };

    const handleEdit = (owner) => {
        setNewOwner({
            firstName: owner.firstName,
            lastName: owner.lastName,
            patronymic: owner.patronymic,
            phone: owner.phone,
            email: owner.email,
            birthday: owner.birthday
        });
        setEditingOwnerId(owner.id);
    };

    const handleDelete = async (ownerId) => {
        try {
            await axios.delete(`https://api.parking.numerum.site/api/owners/${ownerId}`);
            fetchOwners();
        } catch (error) {
            console.error('Error deleting owner:', error);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Владельцы автомобилей</h3>
            <p>Добавьте или измените информацию о владельцах автомобилей.</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="firstName">Имя</label>
                    <input
                        type="text"
                        className="form-control"
                        id="firstName"
                        name="firstName"
                        placeholder="Введите имя"
                        value={newOwner.firstName}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="lastName">Фамилия</label>
                    <input
                        type="text"
                        className="form-control"
                        id="lastName"
                        name="lastName"
                        placeholder="Введите фамилию"
                        value={newOwner.lastName}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="patronymic">Отчество</label>
                    <input
                        type="text"
                        className="form-control"
                        id="patronymic"
                        name="patronymic"
                        placeholder="Введите отчество"
                        value={newOwner.patronymic}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Телефон</label>
                    <input
                        type="text"
                        className="form-control"
                        id="phone"
                        name="phone"
                        placeholder="Введите номер телефона"
                        value={newOwner.phone}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="Введите email"
                        value={newOwner.email}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="birthday">Дата рождения</label>
                    <input
                        type="date"
                        className="form-control"
                        id="birthday"
                        name="birthday"
                        value={newOwner.birthday.split('T')[0]}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="btn-group">
                    <button type="submit" className="btn btn-primary">
                        {editingOwnerId ? 'Обновить' : 'Создать'}
                    </button>
                    <a className='btn btn-secondary' onClick={resetForm}>
                        {editingOwnerId ? 'Отменить' : 'Сбросить'}
                    </a>
                </div>
                {
                    error &&
                    <div class="alert alert-danger mt-3" role="alert">
                        {error}
                    </div>
                }
            </form>
            <h3 className="mt-5">Список владельцев автомобилей</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Имя</th>
                        <th>Фамилия</th>
                        <th>Отчество</th>
                        <th>Телефон</th>
                        <th>Email</th>
                        <th>Дата рождения</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {owners.map((owner) => (
                        <tr key={owner.id}>
                            <td>{owner.firstName}</td>
                            <td>{owner.lastName}</td>
                            <td>{owner.patronymic}</td>
                            <td>{owner.phone}</td>
                            <td>{owner.email}</td>
                            <td>{new Date(owner.birthday).toLocaleDateString()}</td>
                            <td>
                                <div className="btn-group">
                                    <button
                                        className="btn btn-warning"
                                        onClick={() => handleEdit(owner)}
                                    >
                                        Изменить
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(owner.id)}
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

export default Owners;
