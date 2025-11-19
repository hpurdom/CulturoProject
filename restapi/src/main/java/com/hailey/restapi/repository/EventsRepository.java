package com.hailey.restapi.repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.hailey.restapi.model.Events;

/**
 * Repository interface for managing Events entities.
 * It inherits all basic CRUD operations from CrudRepository.
 * The <Events, Long> generics mean it manages the Events entity, 
 * where the primary key (ID) is of type Long.
 */
@Repository
public interface EventsRepository extends CrudRepository<Events, Long> {
    // Spring Data JPA automatically provides: save(), findById(), findAll(), deleteById(), etc.
}