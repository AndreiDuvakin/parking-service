import React, { useState, useEffect } from 'react';

const EndDateDialog = ({ order, onSave, onClose }) => {
    const [endDate, setEndDate] = useState(getDefaultEndDate());
    const [dateMessage, setDateMessage] = useState('');
    const [alertClass, setAlertClass] = useState('');

    useEffect(() => {
        if (order) {
            setEndDate(getDefaultEndDate());
            checkEndDate(endDate);
        }
    }, [order]);

    function getDefaultEndDate() {
        if (!order) return '';
        return order.startDate.split('T')[0]
    }

    const handleSave = () => {
        if (!order) return;

        onSave(endDate, order);
        onClose();
    };

    const handleDateChange = (e) => {
        const selectedDate = new Date(e.target.value);
        setEndDate(e.target.value);
        checkEndDate(e.target.value);
    };

    const checkEndDate = (selectedEndDate) => {
        if (!order) return;

        const startDate = new Date(order.startDate);
        const expectedEndDate = new Date(startDate.setDate(startDate.getDate() + order.paitDays));

        if (new Date(selectedEndDate) > expectedEndDate) {
            setDateMessage(`Предупреждение: Сдача автомобиля просрочена на ${Math.ceil((new Date(selectedEndDate) - expectedEndDate) / (1000 * 3600 * 24))} дней!`);
            setAlertClass('alert alert-danger');
        } else {
            setDateMessage('Заказ закрыт в срок.');
            setAlertClass('alert alert-success');
        }
    };

    if (!order) return null;
    
    const currentDate = new Date().toISOString().split('T')[0];
    const minDate = order.startDate.split('T')[0];

    return (
        <>
            <div className="modal-backdrop fade show"></div>
            <div className="modal show d-block" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Выбор даты окончания заказа</h5>
                            <button type="button" className="close" onClick={onClose}>
                                <span>&times;</span>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="form-group">
                                <label htmlFor="endDate">Дата окончания:</label>
                                <input
                                    type="date"
                                    id="endDate"
                                    className="form-control"
                                    value={endDate}
                                    onChange={handleDateChange}
                                    max={currentDate}
                                    min={minDate}
                                />
                            </div>
                            <div className={alertClass} role="alert">
                                {dateMessage}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" onClick={onClose}>
                                Отмена
                            </button>
                            <button type="button" className="btn btn-primary" onClick={handleSave}>
                                Сохранить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EndDateDialog;
