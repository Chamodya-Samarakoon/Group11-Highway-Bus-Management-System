import { http } from "../api/http";
import type { BusSchedule } from "../types";

export const scheduleService = {
    /**
     * Fetches all schedules for public browsing (GET is publicly allowed).
     */
    async listPublic(from?: string, to?: string) {
        const { data } = await http.get<BusSchedule[]>("/schedules", {
            params: { from, to }
        });
        return data;
    },

    /**
     * Fetches all schedules for admin management.
     */
    async listAdmin() {
        const { data } = await http.get<BusSchedule[]>("/schedules");
        return data;
    },

    /**
     * Creates a new schedule via the admin-protected endpoint.
     * Uses /api/admin/manage/schedules which is reliably guarded by hasRole("ADMIN").
     */
    async create(payload: Partial<BusSchedule>) {
        const { data } = await http.post<BusSchedule>("/admin/manage/schedules", payload);
        return data;
    },

    /**
     * Updates an existing schedule.
     */
    async update(id: string, payload: Partial<BusSchedule>) {
        const { data } = await http.put<BusSchedule>(`/schedules/${id}`, payload);
        return data;
    },

    /**
     * Deletes a schedule via the admin-protected endpoint.
     * Uses /api/admin/manage/schedules which is reliably guarded by hasRole("ADMIN").
     */
    async remove(id: string) {
        await http.delete(`/admin/manage/schedules/${id}`);
    },
};
