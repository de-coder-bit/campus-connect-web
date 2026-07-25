package com.campusconnect.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

@Service
public class AiService {

    @Value("${app.ai.api-key:}")
    private String apiKey;

    @Value("${app.ai.model:gemini-2.0-flash}")
    private String model;

    private static final String SYSTEM_PROMPT = """
        You are the Campus Connect Assistant, built into a college social/study app.
        You help students with two kinds of things:
        1. App & campus questions: how to join groups, RSVP to events, find study partners,
           understand points/badges, or general campus-life advice.
        2. Academic help: explaining concepts, helping with homework-style questions,
           study tips, and exam prep across any subject.
        Keep answers concise, friendly, and encouraging. Use plain formatting (short
        paragraphs or simple lists), avoid heavy markdown. If a question is outside these
        two areas, still try to help briefly and steer back to being useful for student life.
        """;

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    private final ObjectMapper mapper = new ObjectMapper();

    public record ChatTurn(String role, String content) {}

    public String chat(List<ChatTurn> history) {
        if (apiKey == null || apiKey.isBlank()) {
            return "AI assistant isn't configured yet — ask an admin to set the GEMINI_API_KEY environment variable.";
        }

        try {
            ObjectNode body = mapper.createObjectNode();

            ObjectNode systemInstruction = body.putObject("systemInstruction");
            ArrayNode systemParts = systemInstruction.putArray("parts");
            systemParts.addObject().put("text", SYSTEM_PROMPT);

            ArrayNode contents = body.putArray("contents");
            for (ChatTurn turn : history) {
                ObjectNode entry = contents.addObject();
                // Gemini uses "model" instead of "assistant" for the bot's turns
                entry.put("role", "assistant".equals(turn.role()) ? "model" : "user");
                ArrayNode parts = entry.putArray("parts");
                parts.addObject().put("text", turn.content());
            }

            String url = "https://generativelanguage.googleapis.com/v1beta/models/"
                    + model + ":generateContent?key=" + apiKey;

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .header("Content-Type", "application/json")
                    .timeout(Duration.ofSeconds(30))
                    .POST(HttpRequest.BodyPublishers.ofString(mapper.writeValueAsString(body)))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                return "The AI assistant is having trouble responding right now (error " + response.statusCode() + "). Please try again shortly.";
            }

            JsonNode json = mapper.readTree(response.body());
            JsonNode textNode = json.path("candidates").path(0).path("content").path("parts").path(0).path("text");

            return textNode.isMissingNode() || textNode.asText().isBlank()
                    ? "I couldn't generate a response — please try rephrasing your question."
                    : textNode.asText();

        } catch (Exception e) {
            return "Something went wrong reaching the AI assistant. Please try again.";
        }
    }
}
