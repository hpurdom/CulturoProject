package com.hailey.restapi.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hailey.restapi.model.Posts;
import com.hailey.restapi.repository.PostsRepository;

/**
 * Service layer for Posts. It holds the business logic for creating, reading,
 * updating, and deleting posts, using the PostsRepository for data access.
 */
@Service
public class PostsService {

    private final PostsRepository postsRepository;

    /**
     * Dependency Injection: Spring automatically provides the PostsRepository instance.
     * @param postsRepository The repository for accessing post data.
     */
    @Autowired
    public PostsService(PostsRepository postsRepository) {
        this.postsRepository = postsRepository;
    }

    /**
     * Retrieves all Posts from the database.
     */
    public Iterable<Posts> getAllPosts() {
        return postsRepository.findAll();
    }

    /**
     * Retrieves a single Post by its ID.
     * @param id The ID of the post to retrieve.
     */
    public Optional<Posts> getPostById(Long id) {
        return postsRepository.findById(id);
    }

    /**
     * Saves a new Post or updates an existing one.
     * @param post The Post entity to be saved.
     * @return The saved Post entity.
     */
    public Posts savePost(Posts post) {
        return postsRepository.save(post);
    }

    /**
     * Deletes a Post by its ID.
     * @param id The ID of the post to delete.
     */
    public void deletePost(Long id) {
        postsRepository.deleteById(id);
    }
}
