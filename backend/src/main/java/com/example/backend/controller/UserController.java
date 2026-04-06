package com.example.backend.controller;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;

import java.util.List;

// Make sure to import your actual User entity and UserRepository here!
// import com.yourpackage.model.User;
// import com.yourpackage.repository.UserRepository;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173") // Connects your React frontend to this Java backend
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // 1. GET ALL USERS (This fixes the 500 Error on your AdminDash!)
    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // 2. LOGIN USER
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        // Find the user by their username in the database
        User existingUser = userRepository.findByUsername(loginRequest.getUsername());
        
        // If the user doesn't exist
        if (existingUser == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password");
        }
        
        // Check if the password matches
        if (!existingUser.getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password");
        }
        
        // Success! Return the user data back to React so it can check the role
        return ResponseEntity.ok(existingUser);
    }

    // 3. REGISTER / SIGNUP USER
    @PostMapping("/register") 
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        // Prevent duplicate usernames
        if (userRepository.findByUsername(user.getUsername()) != null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Username already exists!");
        }
        
        // Save to database
        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }
}