package com.example.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
// import com.yourpackage.model.User;

import com.example.backend.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> { // Use Integer if your ID is an int
    
    // Spring Boot automatically writes the SQL query for this method based on its name!
    User findByUsername(String username); 
}