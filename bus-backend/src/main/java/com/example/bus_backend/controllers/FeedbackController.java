package com.example.bus_backend.controllers;

import com.example.bus_backend.models.Feedback;
import com.example.bus_backend.services.FeedbackService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {
    private final FeedbackService service;

    public FeedbackController(FeedbackService service) {
        this.service = service;
    }

    // Frontend calls POST /api/feedback/submit
    @PostMapping("/submit")
    public ResponseEntity<?> submit(@RequestBody Feedback f) {
        // Set passengerID from JWT if authenticated
        try {
            String username = SecurityContextHolder.getContext().getAuthentication().getName();
            if (username != null && !username.equals("anonymousUser")) {
                f.setPassengerID(username);
            }
        } catch (Exception ignored) {
        }
        return ResponseEntity.ok(service.submit(f));
    }

    // Also accept POST at root for compatibility
    @PostMapping
    public ResponseEntity<?> submitRoot(@RequestBody Feedback f) {
        return submit(f);
    }

    // GET /api/feedback/my - current user's feedback
    @GetMapping("/my")
    public ResponseEntity<List<Feedback>> myFeedback() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(service.findByPassenger(username));
    }

    // GET /api/feedback/all - admin: all feedback
    @GetMapping("/all")
    public ResponseEntity<List<Feedback>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    // PUT /api/feedback/{id}/status - admin: update status
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable String id, @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return ResponseEntity.ok(service.updateStatus(id, status));
    }

    // PUT /api/feedback/{id} - admin: update feedback (also handles status updates)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateFeedback(@PathVariable String id, @RequestBody Feedback updated) {
        return ResponseEntity.ok(service.updateFeedback(id, updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable String id) {
        service.deleteFeedback(id);
        return ResponseEntity.ok("Feedback deleted successfully");
    }
}