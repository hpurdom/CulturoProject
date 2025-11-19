package com.hailey.restapi.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hailey.restapi.model.Events;
import com.hailey.restapi.repository.EventsRepository;

/**
 * Service layer for Events. It handles the business logic for events,
 * such as listing, creating, and managing event records.
 */
@Service
public class EventsService {

    private final EventsRepository eventsRepository;

    /**
     * Dependency Injection: Spring automatically provides the EventsRepository instance.
     * @param eventsRepository The repository for accessing event data.
     */
    @Autowired
    public EventsService(EventsRepository eventsRepository) {
        this.eventsRepository = eventsRepository;
    }

    /**
     * Retrieves all Events from the database.
     */
    public Iterable<Events> getAllEvents() {
        return eventsRepository.findAll();
    }

    /**
     * Retrieves a single Event by its ID.
     * @param id The ID of the event to retrieve.
     */
    public Optional<Events> getEventById(Long id) {
        return eventsRepository.findById(id);
    }

    /**
     * Saves a new Event or updates an existing one.
     * @param event The Event entity to be saved.
     * @return The saved Event entity.
     */
    public Events saveEvent(Events event) {
        return eventsRepository.save(event);
    }

    /**
     * Deletes an Event by its ID.
     * @param id The ID of the event to delete.
     */
    public void deleteEvent(Long id) {
        eventsRepository.deleteById(id);
    }
}