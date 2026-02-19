package com.example.bus_backend.repositories;

import com.example.bus_backend.models.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Unified Repository for all system users including Admins,
 * Passengers, Drivers, and Conductors.
 */
@Repository
public interface UserRepository extends MongoRepository<User, String> {

    // Used for legacy login or unique identification
    Optional<User> findByUsername(String username);

    // Primary method for unified login by email
    Optional<User> findByEmail(String email);

    // Used during registration to prevent duplicate usernames
    boolean existsByUsername(String username);

    // Used during registration to prevent duplicate emails
    boolean existsByEmail(String email);
}