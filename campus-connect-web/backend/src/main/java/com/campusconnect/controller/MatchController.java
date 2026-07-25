package com.campusconnect.controller;

import com.campusconnect.model.MatchStatus;
import com.campusconnect.model.User;
import com.campusconnect.model.UserMatch;
import com.campusconnect.repository.UserMatchRepository;
import com.campusconnect.repository.UserRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/matches")
public class MatchController {

    private final UserRepository userRepository;
    private final UserMatchRepository matchRepository;
    private final CurrentUser currentUser;

    public MatchController(UserRepository userRepository, UserMatchRepository matchRepository, CurrentUser currentUser) {
        this.userRepository = userRepository;
        this.matchRepository = matchRepository;
        this.currentUser = currentUser;
    }

    public record CandidateResponse(Long id, String name, String major, String initials, List<String> tags) {}

    @GetMapping("/suggested")
    public List<CandidateResponse> suggested() {
        User me = currentUser.get();
        return userRepository.findAll().stream()
                .filter(u -> !u.getId().equals(me.getId()))
                .map(u -> new CandidateResponse(
                        u.getId(), u.getName(), u.getMajor(),
                        initialsOf(u.getName()),
                        List.of() // hook up real interest tags once profile fields exist
                ))
                .limit(10)
                .toList();
    }

    @PostMapping("/{userId}/connect")
    public void connect(@PathVariable Long userId) {
        recordMatch(userId, MatchStatus.CONNECTED);
    }

    @PostMapping("/{userId}/skip")
    public void skip(@PathVariable Long userId) {
        recordMatch(userId, MatchStatus.SKIPPED);
    }

    private void recordMatch(Long targetId, MatchStatus status) {
        User me = currentUser.get();
        User target = userRepository.findById(targetId).orElseThrow();
        UserMatch match = new UserMatch();
        match.setRequester(me);
        match.setTarget(target);
        match.setStatus(status);
        matchRepository.save(match);
    }

    private String initialsOf(String name) {
        if (name == null || name.isBlank()) return "?";
        String[] parts = name.trim().split("\\s+");
        String first = String.valueOf(parts[0].charAt(0));
        String second = parts.length > 1 ? String.valueOf(parts[1].charAt(0)) : "";
        return (first + second).toUpperCase();
    }
}
