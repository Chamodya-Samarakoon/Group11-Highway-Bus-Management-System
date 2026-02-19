import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import type { User } from "../../types";
import { userService } from "../../services/user.service";
import Loading from "../../components/common/Loading";
import AdminTable from "../../components/admin/AdminTable";
import Button from "../../components/common/Button";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";

/**
 * ManageUsers Component
 * Provides administrative oversight for all system accounts with search, 
 * role-based filtering, and sorting capabilities.
 */
export default function ManageUsers() {
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState<User[]>([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    // Filter and Search States
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState<string>("ALL");

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await userService.listAll();
            setUsers(data);
        } catch (error) {
            console.error("Failed to fetch users", error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await userService.remove(id);
                fetchUsers();
            } catch (err) {
                alert("Failed to delete user");
            }
        }
    };

    /**
     * Logic to filter users by search term (name/email) and role, 
     * followed by an alphabetical sort by Role.
     */
    const filteredAndSortedUsers = users
        .filter((u) => {
            const name = (u.fullName || u.username || "").toLowerCase();
            const email = (u.email || "").toLowerCase();
            const matchesSearch = name.includes(searchTerm.toLowerCase()) ||
                email.includes(searchTerm.toLowerCase());

            const matchesRole = roleFilter === "ALL" || u.role === roleFilter;

            return matchesSearch && matchesRole;
        })
        .sort((a, b) => {
            // Sorts users by Role group (Admin, Conductor, Driver, Passenger)
            return a.role.localeCompare(b.role);
        });

    return (
        <section className="pageSection">
            <div className="pageHeader" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: '1.5rem',
                gap: '15px',
                flexWrap: 'wrap'
            }}>
                <div>
                    <h2 className="pageTitle">Manage Users</h2>
                    <p className="pageSub">List of all system accounts.</p>
                </div>

                <div style={{ display: 'flex', gap: '10px', flex: 1, maxWidth: '600px' }}>
                    {/* Search Input Field */}
                    <div style={{ flex: 2, position: 'relative' }}>
                        <Search
                            size={18}
                            style={{
                                position: 'absolute',
                                left: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#666'
                            }}
                        />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            className="input"
                            style={{ paddingLeft: '40px', marginBottom: 0 }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Role Filter Dropdown */}
                    <div style={{ flex: 1 }}>
                        <select
                            className="input"
                            style={{ marginBottom: 0, paddingLeft: '10px' }}
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                        >
                            <option value="ALL">All Roles</option>
                            <option value="ADMIN">Admin</option>
                            <option value="PASSENGER">Passenger</option>
                            <option value="CONDUCTOR">Conductor</option>
                            <option value="DRIVER">Driver</option>
                        </select>
                    </div>
                </div>

                <Button onClick={() => setShowAddModal(true)} className="primary">
                    <Plus size={18} style={{ marginRight: '8px' }} />
                    ADD USER
                </Button>
            </div>

            {showAddModal && <AddUserModal onClose={() => setShowAddModal(false)} onRefresh={fetchUsers} />}

            {editingUser && (
                <EditUserModal
                    user={editingUser}
                    onClose={() => setEditingUser(null)}
                    onRefresh={fetchUsers}
                />
            )}

            {loading ? (
                <Loading />
            ) : (
                <AdminTable title="Users" columns={["Name", "Email", "Role", "Actions"]}>
                    {filteredAndSortedUsers.length === 0 ? (
                        <tr>
                            <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                                No users found matching filters.
                            </td>
                        </tr>
                    ) : (
                        filteredAndSortedUsers.map((u) => (
                            <tr key={u.id}>
                                <td>{u.fullName || u.username || "N/A"}</td>
                                <td>{u.email}</td>
                                <td>
                                    {/* Styled status tag for roles */}
                                    <span className={`status status--${u.role.toLowerCase()}`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td>
                                    <div className="actions-container" style={{ display: 'flex', gap: '8px' }}>
                                        <button
                                            className="action-btn edit-btn"
                                            onClick={() => setEditingUser(u)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="action-btn delete-btn"
                                            onClick={() => handleDelete(u.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </AdminTable>
            )}
        </section>
    );
}