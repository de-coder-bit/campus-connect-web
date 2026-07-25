package com.campusconnect.controller;

import com.campusconnect.service.AiService;
import com.campusconnect.service.AiService.ChatTurn;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    public record ChatMessage(String role, String content) {}
    public record ChatRequest(List<ChatMessage> messages) {}
    public record ChatResponse(String reply) {}

    @PostMapping("/chat")
    public ChatResponse chat(@RequestBody ChatRequest req) {
        List<ChatTurn> turns = req.messages().stream()
                .map(m -> new ChatTurn(m.role(), m.content()))
                .toList();
        String reply = aiService.chat(turns);
        return new ChatResponse(reply);
    }
}
