package com.campusconnect.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "chat_message")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private ChatThread thread;

    @ManyToOne(optional = false)
    private User sender;

    @Column(length = 2000, nullable = false)
    private String text;

    @Column(nullable = false)
    private Instant sentAt = Instant.now();
}
