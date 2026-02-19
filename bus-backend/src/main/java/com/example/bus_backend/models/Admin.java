package com.example.bus_backend.models;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class Admin {

    @Id
    private String id;

    private String fullName;
    private String email;
    private String password; // BCrypt hashed password
    private String role = "ADMIN"; // Defaulted to ADMIN for this model
}