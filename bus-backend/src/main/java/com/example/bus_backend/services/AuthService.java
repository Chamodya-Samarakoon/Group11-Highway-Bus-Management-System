package com.example.bus_backend.services;

import com.example.bus_backend.Security.JwtUtil;
import com.example.bus_backend.models.User;
import com.example.bus_backend.models.Admin;
import com.example.bus_backend.repositories.AdminRepository;
import com.example.bus_backend.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private AdminRepository adminRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;

    // Fixes the "register undefined" error
    public Map<String, Object> register(User user) {
        if (user.getUsername() == null || user.getUsername().isBlank()) {
            user.setUsername(user.getEmail());
        }
        if (userRepository.existsByUsername(user.getUsername()) || userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        user.setRole("PASSENGER");
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User saved = userRepository.save(user);

        String token = jwtUtil.generateToken(saved.getUsername(), saved.getRole());
        return buildAuthResponse(token, saved.getId(), saved.getFullName(), saved.getEmail(), saved.getRole());
    }

    // Fixes the "login undefined" error
    public Map<String, Object> loginByEmail(String email, String password) {
        // Check admins collection first
        Admin admin = adminRepository.findByEmail(email);
        if (admin != null && passwordEncoder.matches(password, admin.getPassword())) {
            String token = jwtUtil.generateToken(admin.getEmail(), admin.getRole());
            return buildAuthResponse(token, admin.getId(), admin.getFullName(), admin.getEmail(), admin.getRole());
        }

        // Fallback to users collection
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
        return buildAuthResponse(token, user.getId(), user.getFullName(), user.getEmail(), user.getRole());
    }

    // Supports legacy username login if needed
    public Map<String, Object> login(String username, String password) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
        return buildAuthResponse(token, user.getId(), user.getFullName(), user.getEmail(), user.getRole());
    }

    private Map<String, Object> buildAuthResponse(String token, String id, String name, String email, String role) {
        Map<String, Object> userMap = new HashMap<>();
        userMap.put("id", id);
        userMap.put("fullName", name);
        userMap.put("email", email);
        userMap.put("role", role);

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("user", userMap);
        return response;
    }
}