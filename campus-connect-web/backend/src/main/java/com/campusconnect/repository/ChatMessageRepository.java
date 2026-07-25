package com.campusconnect.repository;

import com.campusconnect.model.ChatMessage;
import com.campusconnect.model.ChatThread;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findByThreadOrderBySentAtAsc(ChatThread thread);
}
