import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function ConductorLayout() {
    return (
        <div className="admin-layout">
            {/* Reusing admin-layout class for consistent dashboard styling */}
            <Navbar variant="conductor" />
            <main className="admin-main">
                <div className="container">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}