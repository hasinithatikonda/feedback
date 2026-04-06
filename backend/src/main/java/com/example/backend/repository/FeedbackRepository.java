package com.example.backend.repository;

import com.example.backend.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    
    // This method allows the Teacher Dashboard to fetch only their specific feedback
    List<Feedback> findByTeacherName(String teacherName);
    
    // Optional: If you ever need to fetch feedback by the student who wrote it
    List<Feedback> findByStudentName(String studentName);
}