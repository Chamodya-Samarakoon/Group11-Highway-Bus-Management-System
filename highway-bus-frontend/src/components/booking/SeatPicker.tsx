import { useMemo } from "react";
import "./SeatPicker.css";

/**
 * SeatPicker Component
 * Renders a realistic bus seating layout with a driver section, 
 * central aisle, and a 5-seat back bench.
 */
export default function SeatPicker({
    total,
    available,
    selected,
    onToggle,
    max = 5,
}: {
    total: number;
    available: number;
    selected: number[];
    onToggle: (seat: number) => void;
    max?: number;
}) {
    // Logic to determine which seats are "Booked"
    const unavailableSet = useMemo(() => {
        const countUnavailable = Math.max(0, total - available);
        const set = new Set<number>();
        for (let i = 1; i <= countUnavailable; i++) set.add(i);
        return set;
    }, [total, available]);

    /**
     * Grouping logic: Standard rows of 4 + 1 special back row of 5.
     * This prevents the "hanging" 2 seats at the bottom.
     */
    const rows = useMemo(() => {
        const backRowSize = 5;
        const mainSeatsCount = total - backRowSize;

        const seatArray = Array.from({ length: total }, (_, i) => i + 1);
        const mainSeats = seatArray.slice(0, mainSeatsCount);
        const backSeats = seatArray.slice(mainSeatsCount);

        const chunks: number[][] = [];

        // Create standard 2x2 rows
        for (let i = 0; i < mainSeats.length; i += 4) {
            chunks.push(mainSeats.slice(i, i + 4));
        }

        // Append the back row bench
        if (backSeats.length > 0) {
            chunks.push(backSeats);
        }

        return chunks;
    }, [total]);

    return (
        <div className="seatWrap">
            {/* Legend Section */}
            <div className="seatLegend">
                <div className="legendItem">
                    <span className="seat seat--free" /> Available
                </div>
                <div className="legendItem">
                    <span className="seat seat--selected" /> Selected
                </div>
                <div className="legendItem">
                    <span className="seat seat--busy" /> Booked
                </div>
            </div>

            <div className="busContainer">
                {/* Driver Section at the front */}
                <div className="driverRow">Driver</div>

                <div className="busLayout">
                    {rows.map((row, rowIdx) => {
                        const isLastRow = rowIdx === rows.length - 1;

                        return (
                            <div
                                key={rowIdx}
                                className={`seatRow ${isLastRow ? 'seatRow--back' : ''}`}
                            >
                                {row.map((seat, seatIdx) => {
                                    const isBusy = unavailableSet.has(seat);
                                    const isSelected = selected.includes(seat);
                                    const disabled = isBusy || (!isSelected && selected.length >= max);

                                    return (
                                        <div key={seat} className="seatCell">
                                            <button
                                                className={`seat ${isBusy ? "seat--busy" :
                                                        isSelected ? "seat--selected" :
                                                            "seat--free"
                                                    }`}
                                                disabled={disabled}
                                                onClick={() => onToggle(seat)}
                                                type="button"
                                            >
                                                {seat}
                                            </button>

                                            {/* Insert Aisle after the 2nd seat, 
                                                but NOT in the 5-seat back row
                                            */}
                                            {!isLastRow && seatIdx === 1 && <div className="busAisle" />}
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            </div>
            <p className="seatNote center">Max {max} seats allowed</p>
        </div>
    );
}