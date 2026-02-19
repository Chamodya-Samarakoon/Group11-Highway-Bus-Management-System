package com.example.bus_backend.controllers;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.bus_backend.models.Admin;
import com.example.bus_backend.services.AdminAuthService;

@RestController
@RequestMapping("/api/admin/auth")
@CrossOrigin(origins = "*")
public class AdminAuthController {

    private final AdminAuthService adminAuthService;

    public AdminAuthController(AdminAuthService adminAuthService) {
        this.adminAuthService = adminAuthService;
    }

    @PostMapping("/register")
    public String register(@RequestBody Admin admin) {
        return adminAuthService.register(admin);
    }

    @PostMapping("/login")
    public String login(@RequestBody Admin admin) {
        return adminAuthService.login(admin.getEmail(), admin.getPassword());
    }
}
