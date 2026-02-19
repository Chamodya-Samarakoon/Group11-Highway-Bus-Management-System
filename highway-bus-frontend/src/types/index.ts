export type Role = "PASSENGER" | "ADMIN" | "DRIVER" | "CONDUCTOR";

export interface User {
    id: string;
    email: string;
    fullName: string;
    role: string;
    username?: string; // Optional field to match login/registration responses
}

export type AuthResponse = {
    token: string;
    user: User;
};

// src/types/index.ts

// src/types/index.ts
export type BusSchedule = {
    id: string | undefined;
    seatsTotal: number;
    seatsAvailable: number;
    code: string;
    to: string;
    from: string;
    _id: string;               // Matches MongoDB _id
    busId: string;
    routeId: string;           // Matches "R010" in your DB
    type: "Express" | "Regular";
    priceLkr: number;          // Matches 1200 in your DB
    departureLocation: string; // Matches "Colombo"
    arrivalLocation: string;   // Matches "Galle"
    departureTime: string;
    arrivalTime: string;
    totalSeats: number;
    availableSeats: number;
};

export type Booking = {
    id: string;
    scheduleId: string;
    passengerID: string;

    // Populated object from backend to resolve "undefined" route fields
    schedule?: BusSchedule;

    // Primary fields matching your Java Booking model
    seatsBooked: number[];     // Array of seat numbers
    totalAmount: number;       // Total cost of the booking

    // Status and Timestamps
    status: "CONFIRMED" | "CANCELLED" | "PENDING";
    createdAt: string;

    // Legacy/Fallback fields for backward compatibility
    scheduleCode?: string;
    seats?: number[];
    totalPrice?: number;
};

export type Feedback = {
    _id: string;
    type: "Feedback" | "Complaint";
    busNumber?: string;
    subject: string;
    message: string;
    status?: "NEW" | "IN_PROGRESS" | "RESOLVED";
    createdAt: string;
};