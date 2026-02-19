package com.example.bus_backend.controllers;

import com.example.bus_backend.models.User;
import com.example.bus_backend.services.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * Controller for handling authentication requests.
 * Base URL: /api/auth
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Allows cross-origin requests from the React frontend
public class AuthController {

    @Autowired
    private AuthService authService;

    /**
     * Handles new user registration.
     * Hits: POST /api/auth/register
     * Expected Body: { fullName, email, password }
     * Returns: { token, user: { id, fullName, email, role } }
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            // Calls the register method in AuthService
            Map<String, Object> result = authService.register(user);
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            // Returns a 400 Bad Request if registration fails (e.g., email exists)
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    /**
     * Unified login for both Admins and Passengers.
     * Hits: POST /api/auth/login
     * Expected Body: { email, password }
     * Returns: { token, user: { id, fullName, email, role } }
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        try {
            String email = body.get("email");
            String password = body.get("password");

            Map<String, Object> result;

            // Check if email-based login is provided
            if (email != null && !email.isBlank()) {
                // Calls the updated multi-collection login logic in AuthService
                result = authService.loginByEmail(email, password);
            } else {
                // Fallback for username-based login (legacy support)
                String username = body.get("username");
                result = authService.login(username, password);
            }

            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            // Returns 401 Unauthorized if authentication fails (e.g., Invalid credentials)
            return ResponseEntity.status(401).body(Map.of("message", e.getMessage()));
        }
    }
}