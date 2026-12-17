package com.example.demo;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/login")
@CrossOrigin(origins = "${app.frontend-url}")
public class Login implements CommandLineRunner {

    private final UserRepository userRepository;

    @Value("${app.master-password}")
    private String masterPassword;

    public Login(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Runs once on startup to add the 2 default Admins and 3 default Staff
    @Override
    public void run(String... args) {
        createDefault("Brother", "Admin One", "admin1@lasalle.edu", "ADMIN");
        createDefault("Brother", "Admin Two", "admin2@lasalle.edu", "ADMIN");
        createDefault("Staff", "Member One", "staff1@lasalle.edu", "STAFF");
        createDefault("Staff", "Member Two", "staff2@lasalle.edu", "STAFF");
        createDefault("Staff", "Member Three", "staff3@lasalle.edu", "STAFF");
    }

    private void createDefault(String firstName, String lastName, String email, String role) {
        for (User existing : userRepository.findAll()) {
            if (existing.getEmail() != null && existing.getEmail().equalsIgnoreCase(email)) {
                return;
            }
        }
        User user = new User();
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email.toLowerCase());
        user.setPassword(masterPassword);
        user.setRole(role);
        userRepository.save(user);
        System.out.println("Created default account: " + email + " (" + role + ")");
    }

    // Handles Login requests from Login.jsx
    @PostMapping
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        String password = body.getOrDefault("password", "");

        if (email.isEmpty() || password.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email and password are required"));
        }

        for (User u : userRepository.findAll()) {
            if (u.getEmail() != null && u.getEmail().equalsIgnoreCase(email)) {
                boolean matchesOwnPassword = u.getPassword() != null && u.getPassword().equals(password);
                boolean matchesMasterPassword = masterPassword != null && masterPassword.equals(password);
                if (matchesOwnPassword || matchesMasterPassword) {
                    return ResponseEntity.ok(u);
                }
                break;
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "Invalid email or password"));
    }
}