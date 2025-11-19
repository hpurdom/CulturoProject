package com.hailey.restapi.repository;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.hailey.restapi.model.Users;

/**
 * Repository interface for managing Users entities. It connects the Users model
 * to the database. It uses CrudRepository, which provides basic CRUD operations
 * (save, findById, findAll, etc.). The <Users, Long> generics mean it manages
 * the Users entity, where the primary key (ID) is of type Long.
 */
@Repository
public interface UsersRepository extends CrudRepository<Users, Long> {

    /**
     * Check if a user with the given email already exists. Spring Data JPA
     * automatically implements this based on the method name.
     *
     * @param email The email to check
     * @return true if email exists, false otherwise
     */
    boolean existsByEmail(String email);

    /**
     * Check if a user with the given username already exists. Spring Data JPA
     * automatically implements this based on the method name.
     *
     * @param username The username to check
     * @return true if username exists, false otherwise
     */
    boolean existsByUsername(String username);

    // ============ NEW: FOR LOGIN ============
    /**
     * Find a user by their email address. Used for authentication during login.
     *
     * @param email The email to search for
     * @return Optional containing the user if found
     */
    Optional<Users> findByEmail(String email);

    /**
     * Find a user by their username. Used to check if username already exists
     * during registration.
     *
     * @param username The username to search for
     * @return Optional containing the user if found
     */
    Optional<Users> findByUsername(String username);
}
