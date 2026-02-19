import { useEffect, useState } from "react";
import { bookingService } from "../../services/booking.service";
import type { Booking } from "../../types";
import Loading from "../../components/common/Loading";
import EmptyState from "../../components/common/EmptyState";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

/**
 * MyBookings Component
 * Displays a list of personal bus bookings for the logged-in passenger.
 */
export default function MyBookings() {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<Booking[]>([]);

    const loadBookings = async () => {
        try {
            setLoading(true);
            const data = await bookingService.myBookings();
            setItems(data);
        } catch (error) {
            console.error("Error fetching passenger bookings:", error);
            setItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, []);

    const handleCancel = async (id: string) => {
        const confirmCancel = window.confirm("Are you sure you want to cancel this booking?");
        if (!confirmCancel) return;
        try {
            await bookingService.cancel(id);
            await loadBookings();
        } catch (error) {
            console.error("Cancellation failed:", error);
            alert("Failed to cancel the booking. Please try again.");
        }
    };

    /**
     * Reads departure/arrival from the schedule object.
     * The API serializes departureLocation as "from" and arrivalLocation as "to"
     * via @JsonProperty in Schedule.java, so we check both names.
     */
    const getRoute = (b: Booking): string => {
        const s = b.schedule;
        if (!s) return "Route info unavailable";
        const from = (s as any).from || s.departureLocation;
        const to = (s as any).to || s.arrivalLocation;
        if (!from && !to) return "Route info unavailable";
        return `${from ?? "?"} → ${to ?? "?"}`;
    };

    const formatTime = (isoString?: string): string => {
        if (!isoString) return "N/A";
        try {
            return new Date(isoString).toLocaleString([], {
                dateStyle: "medium",
                timeStyle: "short",
            });
        } catch {
            return isoString;
        }
    };

    return (
        <section className="pageSection">
            <h2 className="pageTitle center">My Bookings</h2>

            {loading ? (
                <Loading />
            ) : items.length === 0 ? (
                <Card className="centerCard">
                    <EmptyState
                        title="No bookings yet"
                        subtitle="Book your first bus ticket to see it here!"
                    />
                </Card>
            ) : (
                <div className="list">
                    {items.map((b) => (
                        <Card key={b.id} className="bookingCard">
                            <div className="bookingTop">
                                <b>{b.schedule?.routeId || "Route N/A"}</b>
                                <span className={`status status--${b.status?.toLowerCase()}`}>
                                    {b.status}
                                </span>
                            </div>

                            {/* from/to come from @JsonProperty aliases on Schedule.java */}
                            <div className="bookingRow">
                                {getRoute(b)}
                            </div>

                            <div className="bookingRow">
                                <span>Departure: </span>
                                <b>{formatTime(b.schedule?.departureTime)}</b>
                            </div>

                            <div className="bookingRow">
                                <span>Seats: </span>
                                <b>
                                    {b.seatsBooked && b.seatsBooked.length > 0
                                        ? b.seatsBooked.join(", ")
                                        : "None"}
                                </b>
                            </div>

                            <div className="bookingRow">
                                <b>Total: LKR {(b.totalAmount || 0).toLocaleString()}</b>
                            </div>

                            <div className="cardFooter" style={{
                                marginTop: "1rem",
                                paddingTop: "1rem",
                                borderTop: "1px solid #eee",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}>
                                <div className="muted small">
                                    Booked on: {new Date(b.createdAt).toLocaleString()}
                                </div>

                                {b.status === "CONFIRMED" && (
                                    <Button
                                        variant="danger"
                                        onClick={() => handleCancel(b.id)}
                                    >
                                        Cancel Booking
                                    </Button>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </section>
    );
}
