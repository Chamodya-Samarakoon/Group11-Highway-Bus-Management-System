import { useEffect, useState } from "react";
import type { Feedback } from "../../types";
import { feedbackService } from "../../services/feedback.service";
import Loading from "../../components/common/Loading";
import AdminTable from "../../components/admin/AdminTable";

export default function ManageFeedback() {
    const [loading, setLoading] = useState(true);
    const [items, setItems] = useState<Feedback[]>([]);

    const load = async () => {
        try {
            setLoading(true);
            const data = await feedbackService.adminFeedback();
            setItems(data);
        } catch (error) {
            console.error("Failed to fetch feedback:", error);
            setItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <section className="pageSection">
            <header className="pageHeader">
                <h2 className="pageTitle">Manage Feedback</h2>
                <p className="pageSub">View complaints and feedback from passengers.</p>
            </header>

            {loading ? (
                <Loading />
            ) : (
                <AdminTable
                    title="System Feedback"
                    /* Status and Actions columns removed */
                    columns={["Type", "Bus", "Message", "Created"]}
                >
                    {items.map((f) => (
                        /* Using _id for React keys from MongoDB */
                        <tr key={f._id}>
                            <td>{f.type}</td>

                            {/* busNumber mapping from database */}
                            <td>{f.busNumber || "-"}</td>

                            {/* Consolidated message column */}
                            <td style={{ maxWidth: '400px', whiteSpace: 'normal' }}>
                                <b>{f.subject}</b>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '4px' }}>
                                    {f.message}
                                </p>
                            </td>

                            {/* Date display formatted from createdAt */}
                            <td>
                                {f.createdAt ? new Date(f.createdAt).toLocaleString() : "N/A"}
                            </td>
                        </tr>
                    ))}
                </AdminTable>
            )}
        </section>
    );
}