import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Cars = () => {
    const [cars, setCars] = useState([]);
    const [newCar, setNewCar] = useState({
        carNumber: '',
        carBrand: '',
        carModel: '',
        carColor: ''
    });

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const response = await axios.get('https://localhost:7112/api/Cars');
            console.log(response.data);
            setCars(response.data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewCar({ ...newCar, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('https://localhost:7112/api/Cars', newCar);
            fetchCars();
            setNewCar({
                carNumber: '',
                carBrand: '',
                carModel: '',
                carColor: ''
            });
        } catch (error) {
            console.error('Error adding car:', error);
        }
    };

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
                    <label htmlFor="carBrand">Марка авто</label>
                    <input
                        type="text"
                        className="form-control"
                        id="carBrand"
                        name="carBrand"
                        placeholder="Введите марку авто"
                        value={newCar.carBrand}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="carModel">Модель авто</label>
                    <input
                        type="text"
                        className="form-control"
                        id="carModel"
                        name="carModel"
                        placeholder="Введите модель авто"
                        value={newCar.carModel}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="carColor">Цвет авто</label>
                    <input
                        type="text"
                        className="form-control"
                        id="carColor"
                        name="carColor"
                        placeholder="Введите цвет авто"
                        value={newCar.carColor}
                        onChange={handleInputChange}
                    />
                </div>
                <button type="submit" className="btn btn-primary">Сохранить</button>
            </form>
            <h3 className="mt-5">Список автомобилей</h3>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Номер авто</th>
                        <th>Марка авто</th>
                        <th>Модель авто</th>
                        <th>Цвет авто</th>
                    </tr>
                </thead>
                <tbody>
                    {cars.map((car) => (
                        <tr key={car.id}>
                            <td>{car.number}</td>
                            <td>{car.markName}</td>
                            <td>{car.modelName}</td>
                            <td>{car.colorName}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Cars;