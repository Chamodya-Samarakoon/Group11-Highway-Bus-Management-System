package com.example.bus_backend.services;

import com.example.bus_backend.models.Booking;
import com.example.bus_backend.models.Schedule;
import com.example.bus_backend.repositories.BookingRepository;
import com.example.bus_backend.repositories.ScheduleRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BookingService {

    private final BookingRepository bookingRepo;
    private final ScheduleRepository scheduleRepo;

    public BookingService(BookingRepository bookingRepo, ScheduleRepository scheduleRepo) {
        this.bookingRepo = bookingRepo;
        this.scheduleRepo = scheduleRepo;
    }

    /**
     * Enriches the Booking object with data from the related Schedule.
     * This resolves the "undefined" route and "LKR 0" issues on the frontend.
     */
    private Booking populateBookingDetails(Booking b) {
        if (b.getScheduleId() != null) {
            scheduleRepo.findById(b.getScheduleId()).ifPresent(schedule -> {
                // Attach the full schedule object for React optional chaining
                // (b.schedule.routeId)
                b.setSchedule(schedule);

                // Map location fields directly to the booking for legacy frontend support
                b.setFrom(schedule.getDepartureLocation());
                b.setTo(schedule.getArrivalLocation());
                b.setScheduleCode(schedule.getRouteId());

                // Ensure departureTime is populated for the "My Bookings" card
                b.setDepartureTime(schedule.getDepartureTime().toString());
                // Calculate Total Amount if it's missing or zero
                double fare = schedule.getPriceLkr();
                int seatCount = b.getSeatsBooked() != null ? b.getSeatsBooked().size() : 0;
                double calculatedTotal = fare * seatCount;

                if (b.getTotalAmount() == null || b.getTotalAmount() <= 0) {
                    b.setTotalAmount(calculatedTotal);
                }

                // Set totalPrice for frontend components looking for that specific field name
                b.setTotalPrice(b.getTotalAmount());
            });
        }
        return b;
    }

    // CREATE: Sets timestamps and default status
    // src/main/java/com/example/bus_backend/services/BookingService.java

    // src/main/java/com/example/bus_backend/services/BookingService.java

    public Booking createBooking(Booking b) {
        Instant now = Instant.now();
        b.setBookingDate(now);
        b.setCreatedAt(now);

        if (b.getStatus() == null) {
            b.setStatus("CONFIRMED");
        }

        // --- UPDATE SCHEDULE SEAT MAP ---
        if (b.getScheduleId() != null && b.getSeatsBooked() != null) {
            scheduleRepo.findById(b.getScheduleId()).ifPresent(schedule -> {
                // 1. Add new seats to the schedule's list of taken seats
                List<Integer> taken = schedule.getFilledSeats();
                if (taken == null)
                    taken = new ArrayList<>();
                taken.addAll(b.getSeatsBooked());
                schedule.setFilledSeats(taken);

                // 2. Reduce the total available count
                int newAvailable = schedule.getAvailableSeats() - b.getSeatsBooked().size();
                schedule.setAvailableSeats(Math.max(0, newAvailable));

                scheduleRepo.save(schedule);
            });
        }

        return bookingRepo.save(b);
    }

    // READ ALL: For Admin and Conductor dashboards
    public List<Booking> getAllBookings() {
        return bookingRepo.findAll().stream()
                .map(this::populateBookingDetails)
                .collect(Collectors.toList());
    }

    // READ BY PASSENGER: For user-specific "My Bookings"
    public List<Booking> getBookingsByPassenger(String passengerId) {
        return bookingRepo.findByPassengerID(passengerId).stream()
                .map(this::populateBookingDetails)
                .collect(Collectors.toList());
    }

    // READ BY ID
    public Optional<Booking> getBooking(String id) {
        return bookingRepo.findById(id).map(this::populateBookingDetails);
    }

    // UPDATE: Status change
    public Booking cancelBooking(String id) {
        Booking b = bookingRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        b.setStatus("CANCELLED");
        return bookingRepo.save(b);
    }

    // Modify trip details
    public Booking modifyBooking(String id, Booking modified) {
        Booking b = bookingRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));

        b.setSeatsBooked(modified.getSeatsBooked());
        b.setCustomerName(modified.getCustomerName());
        b.setCustomerPhone(modified.getCustomerPhone());
        b.setTotalAmount(modified.getTotalAmount());

        Booking saved = bookingRepo.save(b);
        return populateBookingDetails(saved);
    }

    // DELETE
    public void deleteBooking(String id) {
        if (!bookingRepo.existsById(id)) {
            throw new RuntimeException("Cannot delete. Booking not found: " + id);
        }
        bookingRepo.deleteById(id);
    }
}