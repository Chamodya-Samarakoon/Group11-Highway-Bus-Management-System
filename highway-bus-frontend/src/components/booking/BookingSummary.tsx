import Card from "../common/Card";

export default function BookingSummary({
    from,
    to,
    code,
    departureTime,
    arrivalTime,
    price,
    seats,
}: {
    from: string;
    to: string;
    code: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
    seats: number[];
}) {
    // Calculate total price based on number of selected seats
    const totalAmount = price * seats.length;

    return (
        <Card className="summary">
            <h3>Booking Summary</h3>

            {/* Bus/Route Code */}
            <div className="summaryRow">
                <span>Bus/Route</span>
                <b>{code || "N/A"}</b>
            </div>

            {/* Departure and Arrival Locations */}
            <div className="summaryRow">
                <span>Route</span>
                <b>{from || "Departure"} → {to || "Arrival"}</b>
            </div>

            {/* Formatted Departure and Arrival Times */}
            <div className="summaryRow">
                <span>Time</span>
                <b>{departureTime} - {arrivalTime}</b>
            </div>

            {/* List of selected seat numbers */}
            <div className="summaryRow">
                <span>Selected Seats</span>
                <b>{seats.length > 0 ? seats.join(", ") : "None"}</b>
            </div>

            {/* Individual seat price */}
            <div className="summaryRow">
                <span>Price per seat</span>
                <b>LKR {price.toLocaleString()}</b>
            </div>

            {/* Final calculation */}
            <div className="summaryTotal">
                <span>Total Amount</span>
                <b>LKR {totalAmount.toLocaleString()}</b>
            </div>

            {seats.length === 0 && (
                <p className="muted small" style={{ marginTop: '10px', color: '#ff4d4d' }}>
                    Please select at least one seat to continue.
                </p>
            )}
        </Card>
    );
}
