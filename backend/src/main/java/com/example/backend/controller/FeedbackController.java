package com.example.backend.controller; // <-- Change this to your actual package name

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// IMPORT YOUR MODEL AND REPOSITORY/SERVICE HERE
// import com.school.backend.model.Feedback;
// import com.school.backend.repository.FeedbackRepository;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:5173") // <-- THIS IS THE MAGIC LINE TO FIX CORS!
public class FeedbackController {

    // Assuming you are using a Repository to save to the database
    // @Autowired
    // private FeedbackRepository feedbackRepository;

    @PostMapping("/submit")
    public ResponseEntity<?> submitFeedback(@RequestBody Object feedback) { 
        // NOTE: Replace 'Object' above with your actual 'Feedback' entity/DTO class
        
        try {
            // Save the feedback to the database
            // feedbackRepository.save(feedback);
            
            return ResponseEntity.ok().body("Feedback submitted successfully!");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error saving feedback");
        }
    }
    
    // Any other GET or PUT mapping you have in this controller will also 
    // automatically allow requests from localhost:5173 because the 
    // @CrossOrigin is at the top of the class!
}