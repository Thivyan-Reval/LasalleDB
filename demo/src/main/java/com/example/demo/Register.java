package com.example.demo;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/register")
@CrossOrigin(origins = "${app.frontend-url}")
public class Register {

    private final UserRepository userRepository;

    public Register(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping
    public ResponseEntity<?> register(@RequestBody User incoming) {
        String email = incoming.getEmail() == null ? "" : incoming.getEmail().trim().toLowerCase();
        String nic = incoming.getNicNumber() == null ? "" : incoming.getNicNumber().trim().toUpperCase();

        if (email.isEmpty() || incoming.getPassword() == null || incoming.getPassword().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email and password are required"));
        }

        for (User existing : userRepository.findAll()) {
            if (existing.getEmail() != null && existing.getEmail().equalsIgnoreCase(email)) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("error", "An account with this email already exists"));
            }
            if (!nic.isEmpty() && existing.getNicNumber() != null && existing.getNicNumber().equalsIgnoreCase(nic)) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("error", "An account with this NIC number already exists"));
            }
        }

        User user = new User();
        user.setFirstName(incoming.getFirstName());
        user.setLastName(incoming.getLastName());
        user.setEmail(email);
        user.setPassword(incoming.getPassword());
        user.setNicNumber(nic);
        user.setRole("USER");

        User saved = userRepository.save(user);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}