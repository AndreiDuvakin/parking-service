import React from 'react';

const ParkingPlacesInteractiveTable = ({ parkingPlaces }) => {
    const createTable = () => {
        const rows = [];
        const colsPerSection = 8;
        const totalCols = Math.floor(parkingPlaces.length / 6);
        const emptyCell = <td className="empty-cell"></td>;

        let currentIndex = 0;
        const totalSpaces = parkingPlaces.length;

        // генерация строк таблицы
        while (currentIndex < totalSpaces) {
            // верхняя пустая строка
            rows.push(
                <tr key={`empty-top-${currentIndex}`}>
                    {Array(totalCols).fill(emptyCell)}
                </tr>
            );

            // строки с парковочными местами
            for (let row = 0; row < 5; row++) {
                const cols = [emptyCell];
                for (let col = 0; col < colsPerSection; col++) {
                    if (currentIndex < totalSpaces) {
                        cols.push(
                            <td key={`space-${currentIndex}`} className="parking-space">
                                {parkingPlaces[currentIndex].number}
                            </td>
                        );
                        currentIndex++;
                    } else {
                        cols.push(emptyCell);
                    }
                }
                cols.push(emptyCell);
                rows.push(<tr key={`row-${currentIndex}-${row}`}>{cols}</tr>);
            }

            // нижняя пустая строка
            rows.push(
                <tr key={`empty-bottom-${currentIndex}`}>
                    {Array(totalCols).fill(emptyCell)}
                </tr>
            );
        }

        return rows;
    };

    return (
        <table className="table">
            <tbody>{createTable()}</tbody>
        </table>
    );
};

export default ParkingPlacesInteractiveTable;
