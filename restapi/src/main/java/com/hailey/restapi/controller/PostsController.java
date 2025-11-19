package com.hailey.restapi.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.dao.DataAccessException;

import com.hailey.restapi.model.Posts;
import com.hailey.restapi.model.Users;
import com.hailey.restapi.repository.PostsRepository;
import com.hailey.restapi.repository.UsersRepository;

/**
 * REST Controller for managing Posts. Base path: /api/posts
 */
@CrossOrigin(origins = "http://localhost:3000")  // ✅ ADDED: Allow React to connect
@RestController
@RequestMapping("/api/posts")
public class PostsController {

    @Autowired
    private PostsRepository postsRepository;

    @Autowired
    private UsersRepository usersRepository;

    // GET all posts (newest first)
    @GetMapping
    public ResponseEntity<List<Posts>> getAllPosts() {
        List<Posts> posts = postsRepository.findAllByOrderByCreatedAtDesc();
        return new ResponseEntity<>(posts, HttpStatus.OK);
    }

    // GET post by ID
    @GetMapping("/{id}")
    public ResponseEntity<Posts> getPostById(@PathVariable Long id) {
        Optional<Posts> post = postsRepository.findById(id);
        return post.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<?> createPost(@RequestBody Map<String, Object> postData) {
        try {
            String content = (String) postData.get("content");
            Long userId = Long.valueOf(postData.get("userId").toString());

            // Find user
            Optional<Users> userOptional = usersRepository.findById(userId);
            if (userOptional.isEmpty()) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "User not found");
                return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
            }

            // Create post with User object
            Posts post = new Posts();
            post.setContent(content);
            post.setUser(userOptional.get());
            post.setCreatedAt(LocalDateTime.now());
            post.setUpdatedAt(LocalDateTime.now());
            post.setLikes(0);

            Posts savedPost = postsRepository.save(post);
            return new ResponseEntity<>(savedPost, HttpStatus.CREATED);

        } catch (NumberFormatException | ClassCastException | NullPointerException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Invalid request data: " + e.getMessage());
            return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        } catch (DataAccessException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Database error: " + e.getMessage());
            return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to create post: " + e.getMessage());
            return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // ✅ NEW: POST like a post
    @PostMapping("/{id}/like")
    public ResponseEntity<?> likePost(@PathVariable Long id) {
        Optional<Posts> postOptional = postsRepository.findById(id);

        if (postOptional.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Post not found");
            return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
        }

        Posts post = postOptional.get();
        post.setLikes(post.getLikes() + 1);
        postsRepository.save(post);

        return new ResponseEntity<>(post, HttpStatus.OK);
    }

    // PUT update an existing post
    @PutMapping("/{id}")
    public ResponseEntity<Posts> updatePost(@PathVariable Long id, @RequestBody Posts postDetails) {
        Optional<Posts> postOptional = postsRepository.findById(id);

        if (postOptional.isPresent()) {
            Posts existingPost = postOptional.get();
            existingPost.setTitle(postDetails.getTitle());
            existingPost.setContent(postDetails.getContent());
            existingPost.setUpdatedAt(LocalDateTime.now());

            Posts updatedPost = postsRepository.save(existingPost);
            return new ResponseEntity<>(updatedPost, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // DELETE post by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePost(@PathVariable Long id) {
        if (postsRepository.existsById(id)) {
            postsRepository.deleteById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Post not found");
            return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
        }
    }

    // ✅ NEW: GET posts by user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Posts>> getPostsByUser(@PathVariable Long userId) {
        List<Posts> posts = postsRepository.findByUser_IdOrderByCreatedAtDesc(userId);
        return new ResponseEntity<>(posts, HttpStatus.OK);
    }
}
