package com.example.bus_backend.services.Impl;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.bus_backend.models.Admin;
import com.example.bus_backend.repositories.AdminRepository;
import com.example.bus_backend.Security.JwtUtil;
import com.example.bus_backend.services.AdminAuthService;

@Service
public class AdminAuthServiceImpl implements AdminAuthService {
    private final AdminRepository adminRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public AdminAuthServiceImpl(AdminRepository adminRepository,
            JwtUtil jwtUtil,
            PasswordEncoder passwordEncoder) {
        this.adminRepository = adminRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public String register(Admin admin) {
        // Correctly checks if email already exists in the 'admins' collection
        if (adminRepository.findByEmail(admin.getEmail()) != null) {
            return "Error: Email is already registered!";
        }

        admin.setPassword(passwordEncoder.encode(admin.getPassword()));
        adminRepository.save(admin);
        return "Admin Registered Successfully!";
    }

    @Override
    public String login(String email, String password) {
        // Specifically fetches the Admin document by email
        Admin admin = adminRepository.findByEmail(email);

        // Verifies password against BCrypt hash and checks existence
        if (admin == null || !passwordEncoder.matches(password, admin.getPassword())) {
            return "Invalid username or password!"; // Triggers "Invalid credentials" in Frontend
        }

        // Generates token using the verified email and role from the database
        return jwtUtil.generateToken(admin.getEmail(), admin.getRole());
    }
}