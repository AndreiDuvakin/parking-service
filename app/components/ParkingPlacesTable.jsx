import React from 'react';
import './ParkingPlacesTable.css';

const ParkingPlacesInteractiveTable = ({ parkingPlaces, onSelectItem, selectedPlace }) => {
    const createTables = () => {
        const sortedParkingPlaces = [...parkingPlaces].sort((a, b) => a.number - b.number);

        const tables = [];
        const totalSpaces = parkingPlaces.length;
        let currentIndex = 0;

        while (currentIndex < totalSpaces) {
            const rows = [];

            for (let i = 0; i < 6; i++) {
                const cols = [];

                if (currentIndex < totalSpaces) {
                    const parkingPlace = sortedParkingPlaces[currentIndex];
                    cols.push(
                        <td
                            key={parkingPlace.id}
                            className={'parking-space cell'}
                        >
                            <div onClick={() => onSelectItem(parkingPlace)} className={`parking-space-content ${!parkingPlace.isFree ? 'occupied' : ''}`}>
                                {parkingPlace.number}
                            </div>
                        </td>
                    );
                    currentIndex++;
                } else {
                    cols.push(<td key={`empty-middle-${currentIndex}-${i}`} className="empty-cell cell"> </td>);
                }

                if (currentIndex < totalSpaces) {
                    const parkingPlace = sortedParkingPlaces[currentIndex];
                    cols.push(
                        <td
                            key={parkingPlace.id}
                            className={`parking-space cell`}
                        >
                            <div onClick={() => onSelectItem(parkingPlace)} className={`parking-space-content  ${!parkingPlace.isFree ? 'occupied' : ''}`}>
                                {parkingPlace.number}
                            </div>
                        </td>
                    );
                    currentIndex++;
                } else {
                    cols.push(<td key={`empty-right-${currentIndex}-${i}`} className="empty-cell cell"> </td>);
                }

                rows.push(<tr key={`row-${currentIndex}-${i}`}>{cols}</tr>);
            }

            tables.push(
                <table key={`table-${currentIndex}`} className="table interactive-table">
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
