package com.campusconnect.controller;

import com.campusconnect.model.AppNotification;
import com.campusconnect.model.User;
import com.campusconnect.repository.NotificationRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationRepository notificationRepository;
    private final CurrentUser currentUser;

    public NotificationController(NotificationRepository notificationRepository, CurrentUser currentUser) {
        this.notificationRepository = notificationRepository;
        this.currentUser = currentUser;
    }

    public record NotificationResponse(Long id, String text, boolean unread, String time) {}

    @GetMapping
    public List<NotificationResponse> mine() {
        User me = currentUser.get();
        return notificationRepository.findByUserOrderByCreatedAtDesc(me).stream()
                .map(n -> new NotificationResponse(n.getId(), n.getText(), n.isUnread(), relativeTime(n.getCreatedAt())))
                .toList();
    }

    @PostMapping("/{id}/read")
    public void markRead(@PathVariable Long id) {
        AppNotification n = notificationRepository.findById(id).orElseThrow();
        n.setUnread(false);
        notificationRepository.save(n);
    }

    private String relativeTime(Instant instant) {
        long minutes = Duration.between(instant, Instant.now()).toMinutes();
        if (minutes < 1) return "just now";
        if (minutes < 60) return minutes + "m ago";
        long hours = minutes / 60;
        if (hours < 24) return hours + "h ago";
        return (hours / 24) + "d ago";
    }
}
