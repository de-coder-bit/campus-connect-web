package com.campusconnect.controller;

import com.campusconnect.model.ChatMessage;
import com.campusconnect.model.ChatThread;
import com.campusconnect.model.User;
import com.campusconnect.repository.ChatMessageRepository;
import com.campusconnect.repository.ChatThreadRepository;
import com.campusconnect.security.CurrentUser;
import org.springframework.web.bind.annotation.*;

import java.time.format.DateTimeFormatter;
import java.time.ZoneId;
import java.util.List;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatThreadRepository threadRepository;
    private final ChatMessageRepository messageRepository;
    private final CurrentUser currentUser;

    public ChatController(ChatThreadRepository threadRepository, ChatMessageRepository messageRepository, CurrentUser currentUser) {
        this.threadRepository = threadRepository;
        this.messageRepository = messageRepository;
        this.currentUser = currentUser;
    }

    public record ThreadResponse(Long id, String name, String initials, String lastMessage) {}
    public record MessageResponse(Long id, String text, boolean mine, String time) {}
    public record SendMessageRequest(String text) {}

    @GetMapping("/threads")
    public List<ThreadResponse> threads() {
        User me = currentUser.get();
        return threadRepository.findByParticipantsContaining(me).stream()
                .map(t -> {
                    List<ChatMessage> msgs = messageRepository.findByThreadOrderBySentAtAsc(t);
                    String last = msgs.isEmpty() ? "" : msgs.get(msgs.size() - 1).getText();
                    return new ThreadResponse(t.getId(), t.getName(), initialsOf(t.getName()), last);
                })
                .toList();
    }

    @GetMapping("/threads/{id}/messages")
    public List<MessageResponse> messages(@PathVariable Long id) {
        User me = currentUser.get();
        ChatThread thread = threadRepository.findById(id).orElseThrow();
        return messageRepository.findByThreadOrderBySentAtAsc(thread).stream()
                .map(m -> new MessageResponse(
                        m.getId(), m.getText(), m.getSender().getId().equals(me.getId()),
                        m.getSentAt().atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("HH:mm"))
                ))
                .toList();
    }

    @PostMapping("/threads/{id}/messages")
    public MessageResponse send(@PathVariable Long id, @RequestBody SendMessageRequest req) {
        User me = currentUser.get();
        ChatThread thread = threadRepository.findById(id).orElseThrow();
        ChatMessage message = new ChatMessage();
        message.setThread(thread);
        message.setSender(me);
        message.setText(req.text());
        messageRepository.save(message);
        return new MessageResponse(message.getId(), message.getText(), true,
                message.getSentAt().atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("HH:mm")));
    }

    private String initialsOf(String name) {
        if (name == null || name.isBlank()) return "?";
        String[] parts = name.trim().split("\\s+");
        String first = String.valueOf(parts[0].charAt(0));
        String second = parts.length > 1 ? String.valueOf(parts[1].charAt(0)) : "";
        return (first + second).toUpperCase();
    }
}
