import { useEffect, useState } from "react";
import type { BusSchedule } from "../../types";
import { scheduleService } from "../../services/schedule.service";
import Loading from "../../components/common/Loading";
import AdminTable from "../../components/admin/AdminTable";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import Input from "../../components/common/Input";

/**
 * ManageSchedules Component
 * Admin dashboard for creating and deleting bus schedules.
 * Also used by Conductors in read-only "View Schedules" mode.
 */
export default function ManageSchedules() {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<BusSchedule[]>([]);
    const [open, setOpen] = useState(false);

    // Determines if the current user is a Conductor (read-only view)
    const isConductor = window.location.pathname.includes('/conductor');

    // Initial state for the schedule form.
    // Uses "from"/"to" to match the field names the API returns and expects.
    const initialFormState = {
        routeId: "",
        busId: "",
        type: "Express" as "Express" | "Regular",
        from: "",
        to: "",
        departureTime: "",
        arrivalTime: "",
        priceLkr: 0,
        totalSeats: 40,
        availableSeats: 40,
    };

    const [form, setForm] = useState(initialFormState);

    /**
     * Helper to format ISO date strings for table display.
     */
    const formatTime = (isoString: string) => {
        if (!isoString) return "N/A";
        try {
            return new Date(isoString).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return isoString;
        }
    };

    const load = async () => {
        try {
            setLoading(true);
            const data = await scheduleService.listAdmin();
            setItems(data);
        } catch (error) {
            console.error("Failed to fetch schedules:", error);
            setItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const startCreate = () => {
        setForm(initialFormState);
        setOpen(true);
    };

    /**
     * Handles the creation of a new schedule.
     * Validates all required fields before sending to backend.
     */
    const save = async () => {
        const missing: string[] = [];
        if (!form.routeId) missing.push("Route ID");
        if (!form.from) missing.push("Departure Location");
        if (!form.to) missing.push("Arrival Location");
        if (!form.departureTime) missing.push("Departure Time");
        if (!form.arrivalTime) missing.push("Arrival Time");

        if (missing.length > 0) {
            alert(`Please fill in: ${missing.join(", ")}`);
            return;
        }

        try {
            await scheduleService.create(form);
            setOpen(false);
            await load();
        } catch (err: any) {
            console.error("Save error:", err);
            const msg = err?.response?.status === 403
                ? "Access Denied: Admin role required."
                : "Failed to save schedule. Check console.";
            alert(msg);
        }
    };

    const remove = async (id: string) => {
        if (!id) return;
        if (!window.confirm("Delete this schedule?")) return;
        try {
            await scheduleService.remove(id);
            await load();
        } catch (error) {
            alert("Failed to delete schedule.");
        }
    };

    return (
        <section className="pageSection">
            <header className="pageHeader">
                <h2 className="pageTitle">
                    {isConductor ? "View Schedules" : "Manage Schedules"}
                </h2>
                <p className="pageSub">
                    {isConductor
                        ? "View your assigned bus schedules."
                        : "Create or delete bus schedules across the system."}
                </p>
            </header>

            {loading ? (
                <Loading />
            ) : (
                <AdminTable
                    title="System Schedules"
                    columns={["Route ID", "Type", "From", "To", "Departure", "Arrival", "Price", "Actions"]}
                    right={!isConductor ? <Button onClick={startCreate}>+ Add Schedule</Button> : null}
                >
                    {items.map((s, index) => (
                        <tr key={s._id ?? s.id ?? index}>
                            <td><b>{s.routeId}</b></td>
                            <td>{s.type || "Express"}</td>
                            {/* API serializes departureLocation as "from" and arrivalLocation as "to" */}
                            <td>{s.from || s.departureLocation}</td>
                            <td>{s.to || s.arrivalLocation}</td>
                            <td>{formatTime(s.departureTime)}</td>
                            <td>{formatTime(s.arrivalTime)}</td>
                            <td>LKR {s.priceLkr.toLocaleString()}</td>
                            <td className="actions">
                                {isConductor ? (
                                    <span style={{ color: '#6c757d', fontSize: '13px', fontWeight: 'bold' }}>
                                        🔒 View Only
                                    </span>
                                ) : (
                                    <Button variant="danger" onClick={() => remove(s._id)}>Delete</Button>
                                )}
                            </td>
                        </tr>
                    ))}
                </AdminTable>
            )}

            {/* Modal is only reachable by Admins since the Add button is hidden for Conductors */}
            <Modal
                open={open}
                title="Add New Schedule"
                onClose={() => setOpen(false)}
            >
                <div className="form">
                    <div className="formRow">
                        <Input
                            label="Route ID"
                            value={form.routeId}
                            onChange={(e) => setForm({ ...form, routeId: e.target.value })}
                        />
                        <Input
                            label="Bus ID"
                            value={form.busId}
                            onChange={(e) => setForm({ ...form, busId: e.target.value })}
                        />
                    </div>

                    <label className="field">
                        <span className="field__label">Bus Type</span>
                        <select
                            className="input"
                            value={form.type}
                            onChange={(e) => setForm({ ...form, type: e.target.value as any })}
                        >
                            <option value="Express">Express</option>
                            <option value="Regular">Regular</option>
                        </select>
                    </label>

                    <div className="formRow">
                        <Input
                            label="Departure Location"
                            value={form.from}
                            onChange={(e) => setForm({ ...form, from: e.target.value })}
                        />
                        <Input
                            label="Arrival Location"
                            value={form.to}
                            onChange={(e) => setForm({ ...form, to: e.target.value })}
                        />
                    </div>

                    <div className="formRow">
                        <Input
                            label="Departure Time"
                            type="datetime-local"
                            value={form.departureTime}
                            onChange={(e) => setForm({ ...form, departureTime: e.target.value })}
                        />
                        <Input
                            label="Arrival Time"
                            type="datetime-local"
                            value={form.arrivalTime}
                            onChange={(e) => setForm({ ...form, arrivalTime: e.target.value })}
                        />
                    </div>

                    <Input
                        label="Price (LKR)"
                        type="number"
                        value={form.priceLkr}
                        onChange={(e) => setForm({ ...form, priceLkr: Number(e.target.value) })}
                    />

                    <div className="formRow">
                        <Input
                            label="Total Seats"
                            type="number"
                            value={form.totalSeats}
                            onChange={(e) => setForm({ ...form, totalSeats: Number(e.target.value) })}
                        />
                        <Input
                            label="Available Seats"
                            type="number"
                            value={form.availableSeats}
                            onChange={(e) => setForm({ ...form, availableSeats: Number(e.target.value) })}
                        />
                    </div>

                    <div className="modalActions">
                        <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button onClick={save}>Create Schedule</Button>
                    </div>
                </div>
            </Modal>
        </section>
    );
}
