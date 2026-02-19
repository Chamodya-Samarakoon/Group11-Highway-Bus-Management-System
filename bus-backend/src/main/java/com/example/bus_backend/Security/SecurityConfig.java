package com.example.bus_backend.Security;

import org.springframework.context.annotation.Bean;
// Marks a method that creates and returns an object managed by Spring.

import org.springframework.context.annotation.Configuration;
// Marks this class as a configuration class for defining Spring settings.

import org.springframework.http.HttpMethod;
// Represents HTTP methods like GET, POST, PUT, DELETE for security rules.

import org.springframework.security.config.Customizer;
// Provides default security customization options.

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// Used to configure web security like authentication and authorization.

import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
// Enables Spring Security for the application.

import org.springframework.security.config.http.SessionCreationPolicy;
// Defines how sessions are handled (STATELESS for JWT, no session storage).

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// Provides password encryption using BCrypt algorithm.

import org.springframework.security.crypto.password.PasswordEncoder;
// Interface used to encode and verify passwords securely.

import org.springframework.security.web.SecurityFilterChain;
// Defines the chain of security filters that handle requests.

import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// Default filter used to process username and password authentication.

import org.springframework.web.cors.CorsConfiguration;
// Defines Cross-Origin Resource Sharing (CORS) settings like allowed origins.

import org.springframework.web.cors.CorsConfigurationSource;
// Provides the CORS configuration to Spring Security.

import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
// Maps CORS configuration to URL patterns.

import java.util.Arrays;
import java.util.List;

@EnableWebSecurity
@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * CORS CONFIGURATION
     * Manages cross-origin requests from your React frontend.
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        // Supports Vite (5173)
        config.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L); // Cache preflight for 1 hour

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtFilter jwtFilter) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable()) // Stateless APIs do not require CSRF

                // 1. Set Session Management to Stateless (Standard for JWT)
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                .authorizeHttpRequests(auth -> auth
                        // 2. Allow preflight OPTIONS requests (Fixes 403 Forbidden on pre-checks)
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // 3. PUBLIC ENDPOINTS: No token required
                        .requestMatchers(
                                "/api/auth/**",
                                "/api/admin/auth/**", // Allows /register and /login
                                "/api/passengers/register",
                                "/api/passengers/login",
                                "/api/public/**",
                                "/api/schedules/**")
                        .permitAll()

                        // 4. ADMIN ONLY: Infrastructure & Management
                        .requestMatchers(HttpMethod.POST, "/api/routes/**", "/api/schedules/**", "/api/buses/**",
                                "/api/ticket-prices/**")
                        .hasRole("ADMIN")
                        .requestMatchers(HttpMethod.PUT, "/api/routes/**", "/api/schedules/**", "/api/buses/**")
                        .hasRole("ADMIN")
                        .requestMatchers(HttpMethod.DELETE, "/api/routes/**", "/api/schedules/**", "/api/buses/**",
                                "/api/feedback/**")
                        .hasRole("ADMIN")
                        .requestMatchers("/api/admin/manage/**").hasRole("ADMIN")

                        // 5. SECURE PASSENGER ACTIONS: Requires valid JWT
                        .requestMatchers("/api/bookings/**").authenticated()
                        .requestMatchers("/api/payments/**").authenticated()
                        .requestMatchers("/api/complaints/submit").authenticated()
                        .requestMatchers("/api/feedback/**").authenticated()

                        // 6. STAFF/OPERATIONAL: Drivers & Conductors
                        .requestMatchers("/api/conductor/**").hasAnyRole("ADMIN", "CONDUCTOR")
                        .requestMatchers("/api/trips/**").hasAnyRole("ADMIN", "CONDUCTOR", "DRIVER")
                        .requestMatchers("/api/issues/report").hasAnyRole("CONDUCTOR", "DRIVER")

                        // 7. Default: Authenticate everything else
                        .anyRequest().authenticated());

        // 8. Add JWT Filter before the standard UsernamePasswordAuthenticationFilter
        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}