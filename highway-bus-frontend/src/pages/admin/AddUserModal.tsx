import React, { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { userService } from "../../services/user.service";
import type { Role } from "../../types";

interface AddUserModalProps {
    onClose: () => void;
    onRefresh: () => void;
}

export default function AddUserModal({ onClose, onRefresh }: AddUserModalProps) {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        role: "PASSENGER" as Role
    });

    const [busy, setBusy] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true);
        try {
            await userService.create(formData);
            onRefresh();
            onClose();
        } catch (err) {
            alert("Error creating user. Email may already exist.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content authCard" style={{ maxWidth: '400px' }}>
                <h2 className="authTitle">Add New User</h2>
                <form onSubmit={handleSubmit} className="form">
                    <Input
                        label="Full Name"
                        placeholder="Enter full name"
                        value={formData.fullName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                    />
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, password: e.target.value })}
                        required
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
                            {busy ? "Saving..." : "Save User"}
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