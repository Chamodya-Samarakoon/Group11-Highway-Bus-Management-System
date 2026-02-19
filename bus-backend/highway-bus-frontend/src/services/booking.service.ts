import { http } from "../api/http";
import type { Booking } from "../types";

/**
 * Booking Service
 * Facilitates passenger bookings and administrative management.
 */
export const bookingService = {
    /**
     * Creates a new booking.
     * Matches 'scheduleId' and 'seatsBooked' to the backend @JsonProperty expectations.
     */
    async create(scheduleId: string, seats: number[]) {
        // 'seatsBooked' matches the Java model field to prevent it from saving as zero
        const { data } = await http.post<Booking>("/bookings", {
            scheduleId,
            seatsBooked: seats
        });
        return data;
    },

    /**
     * Fetches bookings for the currently authenticated passenger.
     */
    async myBookings() {
        const { data } = await http.get<Booking[]>("/bookings/my");
        return data;
    },

    /**
     * Fetches all system bookings for Admin/Conductor review.
     */
    async adminBookings() {
        const { data } = await http.get<Booking[]>("/bookings");
        return data;
    },

    /**
     * Updates a booking status to CANCELLED.
     */
    async cancel(id: string) {
        // id corresponds to the MongoDB _id string
        const { data } = await http.put<Booking>(`/bookings/${id}/cancel`);
        return data;
    },

    /**
     * Fetches a specific booking for ticket printing or detail view.
     */
    async getById(id: string) {
        const { data } = await http.get<Booking>(`/api/bookings/${id}`);
        return data;
    }
};