package com.hailey.restapi.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hailey.restapi.model.Events;
import com.hailey.restapi.service.EventsService;

/**
 * REST Controller for managing Events. Base path: /api/events
 */
@RestController
@RequestMapping("/api/events")
public class EventsController {

    private final EventsService eventsService;

    @Autowired
    public EventsController(EventsService eventsService) {
        this.eventsService = eventsService;
    }

    // GET all events
    @GetMapping
    public ResponseEntity<Iterable<Events>> getAllEvents() {
        return new ResponseEntity<>(eventsService.getAllEvents(), HttpStatus.OK);
    }

    // GET event by ID
    @GetMapping("/{id}")
    public ResponseEntity<Events> getEventById(@PathVariable Long id) {
        Optional<Events> event = eventsService.getEventById(id);
        return event.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // POST create a new event
    @PostMapping
    public ResponseEntity<Events> createEvent(@RequestBody Events event) {
        Events savedEvent = eventsService.saveEvent(event);
        return new ResponseEntity<>(savedEvent, HttpStatus.CREATED);
    }

    // PUT update an existing event
    @PutMapping("/{id}")
    public ResponseEntity<Events> updateEvent(@PathVariable Long id, @RequestBody Events eventDetails) {
        Optional<Events> eventOptional = eventsService.getEventById(id);

        if (eventOptional.isPresent()) {
            Events existingEvent = eventOptional.get();
            // Update fields from eventDetails (use model's field names)
            existingEvent.setEventName(eventDetails.getEventName());
            existingEvent.setDescription(eventDetails.getDescription());
            existingEvent.setLocation(eventDetails.getLocation());
            existingEvent.setEventDate(eventDetails.getEventDate());

            Events updatedEvent = eventsService.saveEvent(existingEvent);
            return new ResponseEntity<>(updatedEvent, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // DELETE event by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        if (eventsService.getEventById(id).isPresent()) {
            eventsService.deleteEvent(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
