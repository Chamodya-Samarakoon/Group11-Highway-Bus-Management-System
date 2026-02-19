import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Navigation, CheckCircle } from "lucide-react";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { http } from "../../api/http";

type LocationForm = {
    busId: string;
    currentLocation: string;
    landmark: string;
    status: "ON_ROUTE" | "AT_STOP" | "DELAYED" | "COMPLETED";
    notes: string;
};

export default function UpdateLocation() {
    const nav = useNavigate();

    const [form, setForm] = useState<LocationForm>({
        busId: "",
        currentLocation: "",
        landmark: "",
        status: "ON_ROUTE",
        notes: "",
    });

    const [busy, setBusy] = useState(false);
    const [success, setSuccess] = useState(false);
    const [err, setErr] = useState<string | null>(null);
    const [detecting, setDetecting] = useState(false);

    const detectLocation = () => {
        if (!navigator.geolocation) {
            setErr("Geolocation is not supported by your browser.");
            return;
        }
        setDetecting(true);
        setErr(null);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setForm((f) => ({
                    ...f,
                    currentLocation: `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
                }));
                setDetecting(false);
            },
            () => {
                setErr("Could not detect location. Please enter it manually.");
                setDetecting(false);
            }
        );
    };

    const submit = async () => {
        setErr(null);
        const missing: string[] = [];
        if (!form.busId.trim()) missing.push("Bus ID");
        if (!form.currentLocation.trim()) missing.push("Current Location");
        if (missing.length > 0) {
            setErr(`Please fill in: ${missing.join(", ")}`);
            return;
        }
        setBusy(true);
        try {
            await http.post("/conductor/location", form);
            setSuccess(true);
        } catch (ex: any) {
            const status = ex?.response?.status;
            if (status === 403) {
                setErr("Access Denied: Conductor role required.");
            } else {
                setErr(ex?.response?.data?.message || "Failed to update location. Please try again.");
            }
        } finally {
            setBusy(false);
        }
    };

    if (success) {
        return (
            <section className="pageSection">
                <div style={{ maxWidth: 480, margin: "0 auto" }}>
                    <Card>
                        <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
                            <CheckCircle size={56} color="#22c55e" style={{ marginBottom: "1rem" }} />
                            <h2 style={{ marginBottom: "0.5rem" }}>Location Updated!</h2>
                            <p className="muted" style={{ marginBottom: "1.5rem" }}>
                                Your bus location has been successfully reported.
                            </p>
                            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
                                <Button onClick={() => {
                                    setSuccess(false);
                                    setForm({ busId: "", currentLocation: "", landmark: "", status: "ON_ROUTE", notes: "" });
                                }}>
                                    Update Again
                                </Button>
                                <Button variant="secondary" onClick={() => nav("/conductor")}>
                                    Back to Dashboard
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </section>
        );
    }

    return (
        <section className="pageSection">
            <header className="pageHeader">
                <h2 className="pageTitle">Update Bus Location</h2>
                <p className="pageSub">Report your current location during transit.</p>
            </header>

            <div style={{ maxWidth: 560, margin: "0 auto" }}>
                <Card>
                    <div className="form">

                        <Input
                            label="Bus ID"
                            placeholder="e.g. BUS007"
                            value={form.busId}
                            onChange={(e) => setForm({ ...form, busId: e.target.value })}
                        />

                        <label className="field">
                            <span className="field__label">Current Location</span>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                <input
                                    className="input"
                                    placeholder="e.g. Colombo Fort, or lat/lng"
                                    value={form.currentLocation}
                                    onChange={(e) => setForm({ ...form, currentLocation: e.target.value })}
                                    style={{ flex: 1 }}
                                />
                                <button
                                    type="button"
                                    onClick={detectLocation}
                                    disabled={detecting}
                                    title="Auto-detect my location"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.4rem",
                                        padding: "0 1rem",
                                        borderRadius: "8px",
                                        border: "1px solid #3b82f6",
                                        background: detecting ? "#eff6ff" : "#fff",
                                        color: "#3b82f6",
                                        fontWeight: 600,
                                        cursor: detecting ? "not-allowed" : "pointer",
                                        whiteSpace: "nowrap",
                                        fontSize: "13px",
                                    }}
                                >
                                    <Navigation size={14} />
                                    {detecting ? "Detecting..." : "Auto-detect"}
                                </button>
                            </div>
                        </label>

                        <Input
                            label="Nearby Landmark (optional)"
                            placeholder="e.g. Near Majestic City"
                            value={form.landmark}
                            onChange={(e) => setForm({ ...form, landmark: e.target.value })}
                        />

                        <label className="field">
                            <span className="field__label">Bus Status</span>
                            <select
                                className="input"
                                value={form.status}
                                onChange={(e) => setForm({ ...form, status: e.target.value as LocationForm["status"] })}
                            >
                                <option value="ON_ROUTE">🟢 On Route</option>
                                <option value="AT_STOP">🔵 At Stop</option>
                                <option value="DELAYED">🟠 Delayed</option>
                                <option value="COMPLETED">✅ Trip Completed</option>
                            </select>
                        </label>

                        <label className="field">
                            <span className="field__label">Notes (optional)</span>
                            <textarea
                                className="input"
                                rows={3}
                                placeholder="e.g. Heavy traffic near Galle Road"
                                value={form.notes}
                                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                                style={{ resize: "vertical" }}
                            />
                        </label>

                        {err && (
                            <div className="alert" style={{
                                color: "#dc2626",
                                background: "#fef2f2",
                                border: "1px solid #fecaca",
                                borderRadius: 8,
                                padding: "0.75rem 1rem"
                            }}>
                                {err}
                            </div>
                        )}

                        <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                            <Button variant="secondary" onClick={() => nav("/conductor")}>
                                Cancel
                            </Button>
                            <Button disabled={busy} onClick={submit} style={{ flex: 1 }}>
                                <MapPin size={15} style={{ marginRight: "0.4rem", verticalAlign: "middle" }} />
                                {busy ? "Updating..." : "Submit Location"}
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
}
