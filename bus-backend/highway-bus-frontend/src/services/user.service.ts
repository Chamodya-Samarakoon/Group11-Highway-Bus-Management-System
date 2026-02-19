import { http } from "../api/http";
import type { User } from "../types";

export const userService = {
    async listAll() {
        const { data } = await http.get<User[]>("/users");
        return data;
    },

    async getById(id: string) {
        const { data } = await http.get<User>(`/users/${id}`);
        return data;
    },

    async create(payload: Partial<User>) {
        const { data } = await http.post<User>("/users", payload);
        return data;
    },

    async update(id: string, payload: Partial<User>) {
        const { data } = await http.put<User>(`/users/${id}`, payload);
        return data;
    },

    async remove(id: string) {
        const { data } = await http.delete(`/users/${id}`);
        return data;
    }
};