package com.campusconnect.dto;

public class AuthDtos {

    public record SignupRequest(String name, String email, String major, String password) {}

    public record LoginRequest(String email, String password) {}

    public record UserResponse(Long id, String name, String email, String major,
                                int points, int streak, long groupCount, long connectionCount) {}

    public record AuthResponse(String token, UserResponse user) {}
}
