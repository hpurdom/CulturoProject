package com.hailey.restapi.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hailey.restapi.model.Posts;

/**
 * Repository interface for managing Posts entities. Inherits from JpaRepository
 * to provide paging and sorting as well as JPA-specific methods.
 */
@Repository
public interface PostsRepository extends JpaRepository<Posts, Long> {

    /**
     * Find all posts ordered by creation date descending (newest first)
     *
     * @return List of all posts ordered by createdAt DESC
     */
    List<Posts> findAllByOrderByCreatedAtDesc();

    /**
     * Find posts by user ID, ordered by creation date descending Uses JPA
     * naming convention: User_Id traverses the 'user' relationship and accesses
     * its 'id' field
     *
     * @param userId The ID of the user
     * @return List of posts by the specified user, ordered by createdAt DESC
     */
    List<Posts> findByUser_IdOrderByCreatedAtDesc(Long userId);
}
