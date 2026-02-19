package com.example.bus_backend.controllers;

import com.example.bus_backend.models.Passenger;
import com.example.bus_backend.services.PassengerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/passengers")
@CrossOrigin(origins = "*")
public class PassengerController {

    private final PassengerService service;

    public PassengerController(PassengerService service) {
        this.service = service;
    }

    // REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Passenger p) {
        if (service.findByEmail(p.getEmail()) != null) {
            return ResponseEntity.badRequest().body("Email already used");
        }
        return ResponseEntity.ok(service.register(p));
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Passenger req) {
        Passenger p = service.findByEmail(req.getEmail());
        if (p == null)
            return ResponseEntity.status(404).body("User not found");

        if (!p.getPassword().equals(req.getPassword()))
            return ResponseEntity.status(401).body("Invalid credentials");

        return ResponseEntity.ok(p);
    }

    // ✅ GET ALL PASSENGERS
    @GetMapping
    public ResponseEntity<List<Passenger>> getAllPassengers() {
        return ResponseEntity.ok(service.findAll());
    }

    // GET PASSENGER BY ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getPassengerById(@PathVariable String id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
