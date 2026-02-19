import { CalendarDays, Ticket, Bus } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../../components/common/Card";

export default function DriverDashboard() {
    return (
        <section className="pageSection">
            <header className="pageHeader">
                <h2 className="pageTitle">Conductor/Driver Dashboard</h2>
                <p className="pageSub">Manage your assigned bus and passenger lists.</p>
            </header>

            <div className="grid grid--3">
                {/* View Schedules Link */}
                <Link to="/conductor/schedules" className="no-underline">
                    <Card className="statCard hoverable">
                        <CalendarDays size={32} className="muted" />
                        <h3>View Schedules</h3>
                        <p className="small muted">Check departure times and assigned routes.</p>
                    </Card>
                </Link>

                {/* View Bookings Link */}
                <Link to="/conductor/bookings" className="no-underline">
                    <Card className="statCard hoverable">
                        <Ticket size={18} className="muted" /> {/* FIX: Matches icon usage */}
                        <h3>Passenger Bookings</h3>
                        <p className="small muted">View and verify passenger ticket lists.</p>
                    </Card>
                </Link>

                {/* Assigned Bus Info */}
                <Card className="statCard">
                    <Bus size={32} className="muted" /> {/* FIX: Used the imported Bus icon */}
                    <h3>Current Bus</h3>
                    <p className="small muted">Status: Ready for Departure</p>
                </Card>
            </div>
        </section>
    );
}