package com.example.bus_backend.Security;

import org.springframework.stereotype.Component;
// Marks this class as a Spring component so Spring can automatically detect and use it.

import io.jsonwebtoken.Claims;
// Represents the data (payload) stored inside a JWT, such as username and roles.

import io.jsonwebtoken.Jwts;
// Provides methods to create, parse, and validate JWT tokens.

import io.jsonwebtoken.SignatureAlgorithm;
// Specifies the algorithm used to sign and verify the JWT (e.g., HS256).

import io.jsonwebtoken.security.Keys;
// Generates secure secret keys used for signing JWT tokens.

import java.nio.charset.StandardCharsets;
// Provides standard character encoding (like UTF-8) for converting strings to bytes.

import java.security.Key;
// Represents the secret key used to sign and verify the JWT.

import java.util.Date;
// Used to set token creation time and expiration time in JWT.

@Component
public class JwtUtil {

    private static final String SECRET = "my-very-long-secret-key-which-is-at-least-32-bytes!";

    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(String username, String role) {
        return Jwts.builder()
                .setSubject(username)
                .claim("role", role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 24L * 60 * 60 * 1000)) // 24 Hours
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public String extractUsername(String token) {
        return parseClaims(token).getSubject();
    }

    public String extractRole(String token) {
        Object r = parseClaims(token).get("role");
        return r != null ? r.toString() : null;
    }

    private Claims parseClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}