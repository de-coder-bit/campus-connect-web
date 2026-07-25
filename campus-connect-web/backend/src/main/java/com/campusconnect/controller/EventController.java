package com.campusconnect.controller;

import com.campusconnect.model.CampusEvent;
import com.campusconnect.repository.CampusEventRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final CampusEventRepository eventRepository;
    private final CurrentUser currentUser;

    public EventController(CampusEventRepository eventRepository, CurrentUser currentUser) {
        this.eventRepository = eventRepository;
        this.currentUser = currentUser;
    }

    public record EventResponse(Long id, String title, String dateLabel, String dayLabel,
                                 String time, String location, int rsvpCount) {}
    public record EventDetailResponse(Long id, String title, String dateLabel, String dayLabel,
                                       String time, String location, int rsvpCount,
                                       boolean isGoing, List<AttendeeSummary> attendees) {}
    public record AttendeeSummary(Long id, String name, String initials) {}
    public record CreateEventRequest(String title, String date, String time, String location) {}

    @GetMapping
    public List<EventResponse> all() {
        return eventRepository.findAll().stream().map(this::toResponse).toList();
    }

    @GetMapping("/{id}")
    public EventDetailResponse detail(@PathVariable Long id) {
        var me = currentUser.get();
        CampusEvent e = eventRepository.findById(id).orElseThrow();
        List<AttendeeSummary> attendees = e.getAttendees().stream()
                .map(u -> new AttendeeSummary(u.getId(), u.getName(), initialsOf(u.getName())))
                .toList();
        String month = e.getDate() != null ? e.getDate().format(DateTimeFormatter.ofPattern("MMM", Locale.ENGLISH)) : "";
        String day = e.getDate() != null ? e.getDate().format(DateTimeFormatter.ofPattern("dd")) : "";
        return new EventDetailResponse(e.getId(), e.getTitle(), month, day, e.getTime(), e.getLocation(),
                e.getAttendees().size(), e.getAttendees().contains(me), attendees);
    }

    @PostMapping
    public EventResponse create(@RequestBody CreateEventRequest req) {
        CampusEvent event = new CampusEvent();
        event.setTitle(req.title());
        event.setDate(req.date() != null && !req.date().isBlank() ? java.time.LocalDate.parse(req.date()) : java.time.LocalDate.now());
        event.setTime(req.time());
        event.setLocation(req.location());
        eventRepository.save(event);
        return toResponse(event);
    }

    @PostMapping("/{id}/rsvp")
    public EventResponse rsvp(@PathVariable Long id) {
        CampusEvent event = eventRepository.findById(id).orElseThrow();
        event.getAttendees().add(currentUser.get());
        eventRepository.save(event);
        return toResponse(event);
    }

    private EventResponse toResponse(CampusEvent e) {
        String month = e.getDate() != null ? e.getDate().format(DateTimeFormatter.ofPattern("MMM", Locale.ENGLISH)) : "";
        String day = e.getDate() != null ? e.getDate().format(DateTimeFormatter.ofPattern("dd")) : "";
        return new EventResponse(e.getId(), e.getTitle(), month, day, e.getTime(), e.getLocation(), e.getAttendees().size());
    }

    private String initialsOf(String name) {
        if (name == null || name.isBlank()) return "?";
        String[] parts = name.trim().split("\\s+");
        String first = String.valueOf(parts[0].charAt(0));
        String second = parts.length > 1 ? String.valueOf(parts[1].charAt(0)) : "";
        return (first + second).toUpperCase();
    }
}
