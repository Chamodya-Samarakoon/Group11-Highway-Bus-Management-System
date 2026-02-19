import React, { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { userService } from "../../services/user.service";
import type { User, Role } from "../../types";

interface EditUserModalProps {
    user: User;
    onClose: () => void;
    onRefresh: () => void;
}

export default function EditUserModal({ user, onClose, onRefresh }: EditUserModalProps) {
    const [formData, setFormData] = useState({
        fullName: user.fullName || "",
        email: user.email || "",
        role: (user.role as Role) || "PASSENGER"
    });
    const [busy, setBusy] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true);
        try {
            await userService.update(user.id, formData);
            onRefresh();
            onClose();
        } catch (err) {
            alert("Error updating user. Please check your connection.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content authCard" style={{ maxWidth: '400px' }}>
                <h2 className="authTitle">Edit User</h2>
                <form onSubmit={handleSubmit} className="form">
                    <Input
                        label="Full Name"
                        value={formData.fullName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                    />
                    <Input
                        label="Email"
                        type="email"
                        value={formData.email}
                        disabled // Typically keep email disabled to prevent account mapping issues
                    />

                    <div className="input-group">
                        <label className="label">Role</label>
                        <select
                            className="input"
                            value={formData.role}
                            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, role: e.target.value as Role })}
                        >
                            <option value="PASSENGER">Passenger</option>
                            <option value="ADMIN">Admin</option>
                            <option value="DRIVER">Driver</option>
                            <option value="CONDUCTOR">Conductor</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                        <Button disabled={busy} type="submit" className="primary full">
                            {busy ? "Updating..." : "Update Details"}
                        </Button>
                        <Button type="button" onClick={onClose} className="pill--light full">
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}