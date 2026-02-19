import { http } from "../api/http";
import type { Feedback } from "../types";


export const feedbackService = {
    // POST /api/feedback/submit
    async submit(payload: Omit<Feedback, "id" | "createdAt" | "status">) {
        const { data } = await http.post<Feedback>("/feedback/submit", payload);
        return data;
    },

    // GET /api/feedback/my — current user's feedback
    async myFeedback() {
        const { data } = await http.get<Feedback[]>("/feedback/my");
        return data;
    },

    // GET /api/feedback/all — admin: all feedback
    async adminFeedback() {
        const { data } = await http.get<Feedback[]>("/feedback/all");
        return data;
    },

    /**
     * Updates only the status of a feedback entry.
     * PUT /api/feedback/{id}/status
     */
    async updateStatus(id: string, status: string) {
        const { data } = await http.put<Feedback>(`/feedback/${id}/status`, { status });
        return data;
    },

    /**
     * Updates the entire feedback object.
     * PUT /api/feedback/{id}
     */
    async updateFeedback(id: string, payload: Partial<Feedback>) {
        const { data } = await http.put<Feedback>(`/feedback/${id}`, payload);
        return data;
    },

    /**
     * Deletes a feedback entry.
     * Hits: DELETE /api/feedback/{id}
     */
    async remove(id: string) {
        const { data } = await http.delete(`/feedback/${id}`);
        return data;
    }
};