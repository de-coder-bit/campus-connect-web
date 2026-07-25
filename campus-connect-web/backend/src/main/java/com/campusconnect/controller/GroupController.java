package com.campusconnect.controller;

import com.campusconnect.model.StudyGroup;
import com.campusconnect.model.User;
import com.campusconnect.repository.StudyGroupRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/groups")
public class GroupController {

    private final StudyGroupRepository groupRepository;
    private final CurrentUser currentUser;

    public GroupController(StudyGroupRepository groupRepository, CurrentUser currentUser) {
        this.groupRepository = groupRepository;
        this.currentUser = currentUser;
    }

    public record GroupResponse(Long id, String name, String tag, String description, int memberCount) {}
    public record GroupDetailResponse(Long id, String name, String tag, String description, int memberCount,
                                       boolean isMember, List<MemberSummary> members) {}
    public record MemberSummary(Long id, String name, String initials) {}
    public record CreateGroupRequest(String name, String tag, String description) {}

    @GetMapping
    public List<GroupResponse> all() {
        return groupRepository.findAll().stream().map(this::toResponse).toList();
    }

    @GetMapping("/{id}")
    public GroupDetailResponse detail(@PathVariable Long id) {
        User me = currentUser.get();
        StudyGroup g = groupRepository.findById(id).orElseThrow();
        List<MemberSummary> members = g.getMembers().stream()
                .map(u -> new MemberSummary(u.getId(), u.getName(), initialsOf(u.getName())))
                .toList();
        return new GroupDetailResponse(g.getId(), g.getName(), g.getTag(), g.getDescription(),
                g.getMembers().size(), g.getMembers().contains(me), members);
    }

    @GetMapping("/mine")
    public List<GroupResponse> mine() {
        User me = currentUser.get();
        return groupRepository.findAll().stream()
                .filter(g -> g.getMembers().contains(me))
                .map(this::toResponse)
                .toList();
    }

    @PostMapping
    public GroupResponse create(@RequestBody CreateGroupRequest req) {
        StudyGroup group = new StudyGroup();
        group.setName(req.name());
        group.setTag(req.tag());
        group.setDescription(req.description());
        group.getMembers().add(currentUser.get());
        groupRepository.save(group);
        return toResponse(group);
    }

    @PostMapping("/{id}/join")
    public GroupResponse join(@PathVariable Long id) {
        StudyGroup group = groupRepository.findById(id).orElseThrow();
        group.getMembers().add(currentUser.get());
        groupRepository.save(group);
        return toResponse(group);
    }

    private GroupResponse toResponse(StudyGroup g) {
        return new GroupResponse(g.getId(), g.getName(), g.getTag(), g.getDescription(), g.getMembers().size());
    }

    private String initialsOf(String name) {
        if (name == null || name.isBlank()) return "?";
        String[] parts = name.trim().split("\\s+");
        String first = String.valueOf(parts[0].charAt(0));
        String second = parts.length > 1 ? String.valueOf(parts[1].charAt(0)) : "";
        return (first + second).toUpperCase();
    }
}
