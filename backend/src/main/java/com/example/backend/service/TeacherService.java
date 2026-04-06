package com.example.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.backend.entity.Teacher;
import com.example.backend.repository.TeacherRepository;

import java.util.List;

@Service
public class TeacherService {

    @Autowired
    private TeacherRepository repo;

    public Teacher addTeacher(Teacher teacher) {
        return repo.save(teacher);
    }

    public List<Teacher> getAllTeachers() {
        return repo.findAll();
    }

    public Teacher getTeacherById(Long id) {
        return repo.findById(id).orElseThrow();
    }
}