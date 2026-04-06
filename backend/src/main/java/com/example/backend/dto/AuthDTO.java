package com.example.backend.dto;

import lombok.Data;

public class AuthDTO {
    @Data public static class LoginRequest { private String username; private String password; }
    @Data public static class SignupRequest { 
        private String username; 
        private String password; 
        private String email; 
        private String role; 
    }
    @Data public static class AuthResponse { 
        private String username; 
        private String role; 
        private String token; 
    }
}