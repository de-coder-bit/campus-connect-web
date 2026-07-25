package com.campusconnect.controller;

import com.campusconnect.model.User;
import com.campusconnect.repository.UserRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final CurrentUser currentUser;
    private final UserRepository userRepository;

    public UserController(CurrentUser currentUser, UserRepository userRepository) {
        this.currentUser = currentUser;
        this.userRepository = userRepository;
    }

    public record MeResponse(Long id, String name, String email, String major, String bio, int points, int streak) {}
    public record UpdateProfileRequest(String name, String major, String bio) {}

    @GetMapping("/me")
    public MeResponse me() {
        return toResponse(currentUser.get());
    }

    @PutMapping("/me")
    public MeResponse updateMe(@RequestBody UpdateProfileRequest req) {
        User u = currentUser.get();
        if (req.name() != null && !req.name().isBlank()) u.setName(req.name());
        if (req.major() != null) u.setMajor(req.major());
        if (req.bio() != null) u.setBio(req.bio());
        userRepository.save(u);
        return toResponse(u);
    }

    private MeResponse toResponse(User u) {
        return new MeResponse(u.getId(), u.getName(), u.getEmail(), u.getMajor(), u.getBio(), u.getPoints(), u.getStreak());
    }
}
