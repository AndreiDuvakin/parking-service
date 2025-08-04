import React from 'react';
import './ParkingPlacesTable.css';

const ParkingPlacesInteractiveTable = ({ parkingPlaces, onSelectItem, selectedPlaceId, isElectricCar }) => {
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
                    let isOccupied = !parkingPlace.isFree;
                    const isSelected = selectedPlaceId && selectedPlaceId === parkingPlace.id;

                    if (isElectricCar && !parkingPlace.hasCharging) {
                        isOccupied = true;
                    }

                    cols.push(
                        <td
                            key={parkingPlace.id}
                            className={`parking-space cell`}
                            onClick={!isOccupied ? () => onSelectItem(parkingPlace) : undefined}
                        >
                            <div className={`parking-space-content ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : ''}`}>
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
                    let isOccupied = !parkingPlace.isFree;
                    const isSelected = selectedPlaceId && selectedPlaceId === parkingPlace.id;

                    if (isElectricCar && !parkingPlace.hasCharging) {
                        isOccupied = true;
                    }

                    cols.push(
                        <td
                            key={parkingPlace.id}
                            className={`parking-space cell`}
                            onClick={!isOccupied ? () => onSelectItem(parkingPlace) : undefined}
                        >
                            <div className={`parking-space-content ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : ''}`}>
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
