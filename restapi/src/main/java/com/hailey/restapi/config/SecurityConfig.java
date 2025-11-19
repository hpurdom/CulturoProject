package com.hailey.restapi.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    /**
     * Configures the security filter chain to allow all requests without
     * authentication. * NOTE: This is ONLY for development purposes to easily
     * test the API endpoints. In a production application, security must be
     * properly configured.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        // Disable CSRF (Cross-Site Request Forgery) protection, which is common for REST APIs
        http.csrf(csrf -> csrf.disable())
                // Authorize all requests (allow all users access without login)
                .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll()
                );

        // Build and return the security filter chain
        return http.build();
    }
}
