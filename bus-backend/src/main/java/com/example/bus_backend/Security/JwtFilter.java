package com.example.bus_backend.Security;

import org.springframework.stereotype.Component;
// Marks this class as a Spring-managed component so Spring can detect and use it automatically.

import org.springframework.web.filter.OncePerRequestFilter;
// Ensures this filter runs only once for each HTTP request.

import org.springframework.lang.NonNull;
// Indicates that a parameter or return value cannot be null.

import jakarta.servlet.FilterChain;
// Allows the request to continue to the next filter in the filter chain.

import jakarta.servlet.ServletException;
// Handles servlet-related exceptions during request processing.

import jakarta.servlet.http.HttpServletRequest;
// Represents the incoming HTTP request from the client.

import jakarta.servlet.http.HttpServletResponse;
// Represents the HTTP response sent back to the client.

import java.io.IOException;
// Handles input/output exceptions during request processing.

import java.util.List;
// Used to store a list of objects, such as user roles or authorities.

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
// Represents the authenticated user with username, password, and roles in Spring Security.

import org.springframework.security.core.authority.SimpleGrantedAuthority;
// Represents a single user role or authority (like ROLE_ADMIN or ROLE_USER).

import org.springframework.security.core.context.SecurityContextHolder;
// Stores and retrieves the current user's authentication information.

import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
// Adds additional request details (like IP address) to the authentication object.

@Component
public class JwtFilter extends OncePerRequestFilter {

	private final JwtUtil jwtUtil;

	public JwtFilter(JwtUtil jwtUtil) {
		this.jwtUtil = jwtUtil;
	}

	@Override
	protected void doFilterInternal(
			@NonNull HttpServletRequest request,
			@NonNull HttpServletResponse response,
			@NonNull FilterChain filterChain)
			throws ServletException, IOException {

		final String authHeader = request.getHeader("Authorization");
		String username = null;
		String token = null;

		if (authHeader != null && authHeader.startsWith("Bearer ")) {
			token = authHeader.substring(7);
			try {
				username = jwtUtil.extractUsername(token);
			} catch (Exception ex) {
				// invalid token - ignore and continue
			}
		}

		if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
			String role = jwtUtil.extractRole(token);
			List<SimpleGrantedAuthority> authorities = List.of();
			if (role != null && !role.isEmpty()) {
				String roleName = role.startsWith("ROLE_") ? role : "ROLE_" + role;
				authorities = List.of(new SimpleGrantedAuthority(roleName));
			}

			UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(username, null,
					authorities);
			authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
			SecurityContextHolder.getContext().setAuthentication(authToken);
		}

		filterChain.doFilter(request, response);
	}
}