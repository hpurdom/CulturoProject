package com.hailey.restapi.service;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.hailey.restapi.model.Users;
import com.hailey.restapi.repository.UsersRepository;

/**
 * Service layer for Users. It holds the business logic and acts as an
 * intermediary between the Controller layer and the Repository layer.
 */
@Service
public class UsersService {

    private final UsersRepository usersRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    /**
     * Dependency Injection: Spring automatically provides the UsersRepository
     * instance.
     *
     * @param usersRepository The repository for accessing user data.
     */
    @Autowired
    public UsersService(UsersRepository usersRepository) {
        this.usersRepository = usersRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    /**
     * Retrieves all Users from the database. The CrudRepository's findAll()
     * returns an Iterable, which is compatible with standard Java collections.
     */
    public Iterable<Users> getAllUsers() {
        return usersRepository.findAll();
    }

    /**
     * Retrieves a single User by their ID. Uses Optional<Users> to handle cases
     * where the user might not exist.
     *
     * @param id The ID of the user to retrieve.
     */
    public Optional<Users> getUserById(Long id) {
        return usersRepository.findById(id);
    }

    /**
     * Saves a new User or updates an existing one.
     *
     * @param user The User entity to be saved.
     * @return The saved User entity.
     */
    public Users saveUser(Users user) {
        return usersRepository.save(user);
    }

    /**
     * Deletes a User by their ID.
     *
     * @param id The ID of the user to delete.
     */
    public void deleteUser(Long id) {
        usersRepository.deleteById(id);
    }

    /**
     * Registers a new user with hashed password. Validates that email and
     * username are unique before saving.
     *
     * @param user The user object containing registration data
     * @return The saved user with hashed password and created timestamp
     * @throws IllegalArgumentException if email or username already exists
     */
    public Users registerUser(Users user) {
        // Check if email already exists
        if (usersRepository.existsByEmail(user.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Check if username already exists (if username field is used)
        if (user.getUsername() != null && usersRepository.existsByUsername(user.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        // Hash the password using BCrypt
        String hashedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(hashedPassword);

        // Set created timestamp
        user.setCreated(LocalDateTime.now());

        // Save and return the new user
        return usersRepository.save(user);
    }

    // ============ NEW: LOGIN METHOD ============
    /**
     * Authenticates a user by verifying their email and password.
     *
     * @param email The user's email
     * @param password The user's plain-text password
     * @return The authenticated user if credentials are valid
     * @throws IllegalArgumentException if credentials are invalid
     */
    public Users loginUser(String email, String password) {
        // Find user by email
        Optional<Users> userOptional = usersRepository.findByEmail(email);

        if (userOptional.isEmpty()) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        Users user = userOptional.get();

        // Verify password using BCrypt
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        // Return user (password will be removed in controller)
        return user;
    }

}
