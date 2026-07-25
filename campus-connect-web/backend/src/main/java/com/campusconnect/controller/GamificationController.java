package com.campusconnect.controller;

import com.campusconnect.model.Badge;
import com.campusconnect.model.User;
import com.campusconnect.model.UserBadge;
import com.campusconnect.repository.BadgeRepository;
import com.campusconnect.repository.UserBadgeRepository;
import com.campusconnect.repository.UserRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/gamification")
public class GamificationController {

    private final UserRepository userRepository;
    private final BadgeRepository badgeRepository;
    private final UserBadgeRepository userBadgeRepository;
    private final CurrentUser currentUser;

    public GamificationController(UserRepository userRepository, BadgeRepository badgeRepository,
                                   UserBadgeRepository userBadgeRepository, CurrentUser currentUser) {
        this.userRepository = userRepository;
        this.badgeRepository = badgeRepository;
        this.userBadgeRepository = userBadgeRepository;
        this.currentUser = currentUser;
    }

    public record LeaderboardEntry(int rank, String name, String initials, int points, boolean self) {}
    public record BadgeEntry(String name, String icon, boolean earned) {}

    @GetMapping("/leaderboard")
    public List<LeaderboardEntry> leaderboard() {
        User me = currentUser.get();
        List<User> ranked = userRepository.findAll().stream()
                .sorted(Comparator.comparingInt(User::getPoints).reversed())
                .toList();

        return java.util.stream.IntStream.range(0, ranked.size())
                .mapToObj(i -> {
                    User u = ranked.get(i);
                    return new LeaderboardEntry(i + 1, u.getName(), initialsOf(u.getName()), u.getPoints(), u.getId().equals(me.getId()));
                })
                .toList();
    }

    @GetMapping("/badges")
    public List<BadgeEntry> badges() {
        User me = currentUser.get();
        Set<Long> earnedIds = userBadgeRepository.findByUser(me).stream()
                .map(ub -> ub.getBadge().getId())
                .collect(Collectors.toSet());

        return badgeRepository.findAll().stream()
                .map(b -> new BadgeEntry(b.getName(), b.getIcon(), earnedIds.contains(b.getId())))
                .toList();
    }

    private String initialsOf(String name) {
        if (name == null || name.isBlank()) return "?";
        String[] parts = name.trim().split("\\s+");
        String first = String.valueOf(parts[0].charAt(0));
        String second = parts.length > 1 ? String.valueOf(parts[1].charAt(0)) : "";
        return (first + second).toUpperCase();
    }
}
