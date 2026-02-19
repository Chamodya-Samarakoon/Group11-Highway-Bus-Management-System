package com.example.bus_backend.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * Unified User model for the Highway Bus Management System.
 * This collection now stores Admins, Passengers, Drivers, and Conductors.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    @Id
    private String id;

    @Indexed(unique = true)
    private String username;

    @Indexed(unique = true)
    private String email;

    private String password;

    /**
     * Role can be "ADMIN", "PASSENGER", "DRIVER", or "CONDUCTOR".
     */
    private String role;

    private String fullName;

    public User(String email, String password, String role, String fullName) {
        this.email = email;
        this.username = email; // Defaulting username to email
        this.password = password;
        this.role = role;
        this.fullName = fullName;
    }
}