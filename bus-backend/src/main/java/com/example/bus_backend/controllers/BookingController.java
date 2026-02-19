package com.example.bus_backend.controllers;

import com.example.bus_backend.models.Booking;
import com.example.bus_backend.services.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin("*")
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    // Frontend calls POST /api/bookings
    @PostMapping
    public ResponseEntity<?> createRoot(@RequestBody Booking b) {
        return createBooking(b);
    }

    // Legacy: POST /api/bookings/create (kept for Postman compatibility)
    @PostMapping("/create")
    public ResponseEntity<?> create(@RequestBody Booking b) {
        return createBooking(b);
    }

    private ResponseEntity<?> createBooking(Booking b) {
        try {
            // Set passengerID from JWT if authenticated
            try {
                String username = SecurityContextHolder.getContext().getAuthentication().getName();
                if (username != null && !username.equals("anonymousUser")) {
                    b.setPassengerID(username);
                }
            } catch (Exception ignored) {}
            Booking saved = service.createBooking(b);
            return ResponseEntity.ok(saved);
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // GET /api/bookings - admin: all bookings
    @GetMapping
    public List<Booking> getAll() {
        return service.getAllBookings();
    }

    // GET /api/bookings/my - current user's bookings
    @GetMapping("/my")
    public ResponseEntity<List<Booking>> myBookings() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(service.getBookingsByPassenger(username));
    }

    @GetMapping("/passenger/{passengerId}")
    public ResponseEntity<List<Booking>> getByPassenger(@PathVariable String passengerId) {
        return ResponseEntity.ok(service.getBookingsByPassenger(passengerId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBooking(@PathVariable String id) {
        return service.getBooking(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable String id) {
        return ResponseEntity.ok(service.cancelBooking(id));
    }

    @PutMapping("/{id}/modify")
    public ResponseEntity<?> modify(@PathVariable String id, @RequestBody Booking modified) {
        return ResponseEntity.ok(service.modifyBooking(id, modified));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable String id) {
        service.deleteBooking(id);
        return ResponseEntity.ok("Booking deleted: " + id);
    }

    @GetMapping("/{id}/print")
    public ResponseEntity<?> printTicket(@PathVariable String id) {
        return service.getBooking(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
