package com.example.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "teachers")
@Data
public class Teacher {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private String password;
    private String email;
    private String role = "TEACHER";

    // REMOVED: @OneToMany(mappedBy = "teacher") 
    // This line was causing the crash because 'private Teacher teacher' 
    // does not exist in your Feedback.java
}