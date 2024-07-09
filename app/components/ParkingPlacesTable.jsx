import React from 'react';
import './ParkingPlacesTable.css';

const ParkingPlacesInteractiveTable = ({ parkingPlaces }) => {
    const createTables = () => {
        const tables = [];
        const totalSpaces = parkingPlaces.length;
        let currentIndex = 0;
        console.log(parkingPlaces);

        while (currentIndex < totalSpaces) {
            const rows = [];

            for (let i = 0; i < 6; i++) {
                const cols = [];

                // Первый столбец с парковочным местом (если есть)
                if (currentIndex < totalSpaces) {
                    cols.push(
                        <td key={parkingPlaces[currentIndex].id} className="parking-space cell">
                            {parkingPlaces[currentIndex].number}
                        </td>
                    );
                    currentIndex++;
                } else {
                    cols.push(<td key={`empty-middle-${currentIndex}-${i}`} className="empty-cell cell"> </td>);
                }

                // Второй столбец с парковочным местом (если есть)
                if (currentIndex < totalSpaces) {
                    cols.push(
                        <td key={parkingPlaces[currentIndex].id} className="parking-space cell">
                            {parkingPlaces[currentIndex].number}
                        </td>
                    );
                    currentIndex++;
                } else {
                    cols.push(<td key={`empty-right-${currentIndex}-${i}`} className="empty-cell cell"> </td>);
                }

                rows.push(<tr key={`row-${currentIndex}-${i}`}>{cols}</tr>);
            }

            tables.push(
                <table key={`table-${currentIndex}`} className="table">
                    <tbody>{rows}</tbody>
                </table>
            );
        }

        return tables;
    };

    return (
        <div className="table-container">
            {createTables()}
        </div>
    );
};

export default ParkingPlacesInteractiveTable;
