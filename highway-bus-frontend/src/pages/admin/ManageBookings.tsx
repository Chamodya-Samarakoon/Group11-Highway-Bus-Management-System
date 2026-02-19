import { useEffect, useState } from "react";
import type { Booking } from "../../types";
import { bookingService } from "../../services/booking.service";
import Loading from "../../components/common/Loading";
import AdminTable from "../../components/admin/AdminTable";
import Button from "../../components/common/Button";

/**
 * ManageBookings Component
 * Admin view to monitor all passenger bookings with the ability to cancel them.
 */
export default function ManageBookings() {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<Booking[]>([]);

    const loadData = async () => {
        try {
            setLoading(true);
            const data = await bookingService.adminBookings();
            setItems(data);
        } catch (error) {
            console.error("Failed to load admin bookings:", error);
            setItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleCancel = async (id: string) => {
        if (!window.confirm("Admin: Are you sure you want to cancel this booking?")) return;
        try {
            await bookingService.cancel(id);
            await loadData();
        } catch (error) {
            console.error("Admin cancellation failed:", error);
            alert("Failed to cancel the booking.");
        }
    };

    return (
        <section className="pageSection">
            <header className="pageHeader">
                <h2 className="pageTitle">Manage Bookings</h2>
                <p className="pageSub">View and manage all passenger bookings across the system.</p>
            </header>

            {loading ? (
                <Loading />
            ) : (
                <AdminTable
                    title="Bookings"
                    columns={["Code", "From", "To", "Seats", "Total", "Status", "Created", "Actions"]}
                >
                    {items.map((b) => {
                        const from = (b.schedule as any)?.from || b.schedule?.departureLocation;
                        const to = (b.schedule as any)?.to || b.schedule?.arrivalLocation;
                        return (
                            <tr key={b.id}>
                                <td>{b.schedule?.routeId || b.scheduleCode || "N/A"}</td>

                                <td>{from || <span className="muted small">—</span>}</td>
                                <td>{to || <span className="muted small">—</span>}</td>

                                <td>
                                    {(b.seatsBooked && b.seatsBooked.length > 0)
                                        ? b.seatsBooked.join(", ")
                                        : (b.seats && b.seats.length > 0)
                                            ? b.seats.join(", ")
                                            : "No seats"}
                                </td>

                                <td>
                                    <b>LKR {(b.totalAmount || b.totalPrice || b.schedule?.priceLkr || 0).toLocaleString()}</b>
                                </td>

                                <td>
                                    <span className={`status status--${b.status?.toLowerCase()}`}>
                                        {b.status}
                                    </span>
                                </td>

                                <td>{b.createdAt ? new Date(b.createdAt).toLocaleString() : "N/A"}</td>

                                <td>
                                    {b.status !== "CANCELLED" ? (
                                        <Button variant="danger" onClick={() => handleCancel(b.id)}>
                                            Cancel
                                        </Button>
                                    ) : (
                                        <span className="muted small">None</span>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </AdminTable>
            )}
        </section>
    );
}
