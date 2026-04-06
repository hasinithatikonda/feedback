package com.example.backend.dto;


public class FeedbackDTO {

    private Long studentId;
    private Long teacherId;
    private int rating;
    private String comment;

    // ✅ GETTERS

    public Long getStudentId() {
        return studentId;
    }

    public Long getTeacherId() {
        return teacherId;
    }

    public int getRating() {
        return rating;
    }

    public String getComment() {
        return comment;
    }

    // ✅ SETTERS

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public void setTeacherId(Long teacherId) {
        this.teacherId = teacherId;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
