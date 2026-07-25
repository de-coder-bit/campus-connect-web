package com.campusconnect.repository;

import com.campusconnect.model.ChatThread;
import com.campusconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatThreadRepository extends JpaRepository<ChatThread, Long> {
    List<ChatThread> findByParticipantsContaining(User user);
}
