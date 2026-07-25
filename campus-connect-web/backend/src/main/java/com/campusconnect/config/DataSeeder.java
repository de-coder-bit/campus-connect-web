package com.campusconnect.config;

import com.campusconnect.model.Badge;
import com.campusconnect.model.CampusEvent;
import com.campusconnect.model.StudyGroup;
import com.campusconnect.repository.BadgeRepository;
import com.campusconnect.repository.CampusEventRepository;
import com.campusconnect.repository.StudyGroupRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Seeds a few groups, events and badges on first boot so the frontend
 * has something to show immediately. Safe to remove for production.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final StudyGroupRepository groupRepository;
    private final CampusEventRepository eventRepository;
    private final BadgeRepository badgeRepository;

    public DataSeeder(StudyGroupRepository groupRepository,
                       CampusEventRepository eventRepository,
                       BadgeRepository badgeRepository) {
        this.groupRepository = groupRepository;
        this.eventRepository = eventRepository;
        this.badgeRepository = badgeRepository;
    }

    @Override
    public void run(String... args) {
        if (groupRepository.count() == 0) {
            groupRepository.save(new StudyGroup(null, "DSA Grinders", "Study",
                    "Daily practice problems and mock interviews before placement season.", new java.util.HashSet<>()));
            groupRepository.save(new StudyGroup(null, "Indie Filmmakers Club", "Creative",
                    "Short films, campus documentaries and festival submissions.", new java.util.HashSet<>()));
            groupRepository.save(new StudyGroup(null, "Startup Circle", "Career",
                    "Weekly founder talks and idea-validation sprints.", new java.util.HashSet<>()));
        }

        if (eventRepository.count() == 0) {
            eventRepository.save(new CampusEvent(null, "Hackathon Kickoff Night",
                    LocalDate.now().plusDays(3), "6:00 PM", "Innovation Hall", new java.util.HashSet<>()));
            eventRepository.save(new CampusEvent(null, "Open Mic Fridays",
                    LocalDate.now().plusDays(1), "8:00 PM", "Amphitheatre", new java.util.HashSet<>()));
            eventRepository.save(new CampusEvent(null, "Career Fair \u2014 Tech & Product",
                    LocalDate.now().plusDays(10), "10:00 AM", "Main Quad", new java.util.HashSet<>()));
        }

        if (badgeRepository.count() == 0) {
            badgeRepository.save(new Badge(null, "First Connection", "Sparkles"));
            badgeRepository.save(new Badge(null, "Group Founder", "Users"));
            badgeRepository.save(new Badge(null, "7-Day Streak", "Flame"));
            badgeRepository.save(new Badge(null, "Event Regular", "Award"));
        }
    }
}
