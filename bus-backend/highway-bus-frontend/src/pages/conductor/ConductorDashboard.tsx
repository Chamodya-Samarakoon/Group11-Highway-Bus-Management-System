import { CalendarDays, Ticket, Bus, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

export default function ConductorDashboard() {
    const nav = useNavigate();

    return (
        <section className="pageSection">
            <header className="pageHeader">
                <h2 className="pageTitle">Conductor/Driver Dashboard</h2>
                <p className="pageSub">Manage your assigned bus and passenger lists.</p>
            </header>

            <div className="grid grid--3">
                <Link to="/conductor/schedules" className="no-underline">
                    <Card className="statCard hoverable">
                        <CalendarDays size={32} className="muted" />
                        <h3>View Schedules</h3>
                        <p className="small muted">Check departure times and assigned routes.</p>
                    </Card>
                </Link>

                <Link to="/conductor/bookings" className="no-underline">
                    <Card className="statCard hoverable">
                        <Ticket size={18} className="muted" />
                        <h3>Passenger Bookings</h3>
                        <p className="small muted">View and verify passenger ticket lists.</p>
                    </Card>
                </Link>

                <Card className="statCard">
                    <Bus size={32} className="muted" />
                    <h3>Live Tracking</h3>
                    <p className="small muted">Update your bus location during transit.</p>
                    <Button
                        onClick={() => nav("/conductor/location")}
                        style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.4rem" }}
                    >
                        <MapPin size={15} />
                        Update Location
                    </Button>
                </Card>
            </div>
        </section>
    );
}
