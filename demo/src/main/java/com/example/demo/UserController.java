package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // Get all users / sorted report
    @GetMapping
    public List<User> getUsers(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String role,
            @RequestParam(defaultValue = "firstName") String sortBy,
            @RequestParam(defaultValue = "asc") String dir) {
        Sort sort = dir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        if (status != null && !status.isBlank()) {
            return userRepository.findByStatus(status.toUpperCase(), sort);
        }
        if (role != null && !role.isBlank()) {
            return userRepository.findByRole(role.toUpperCase(), sort);
        }
        return userRepository.findAll(sort);
    }

    // Create user (Admin or signup)
    @PostMapping
    public User createUser(@RequestBody User user) {
        user.setUpdatedAt(Instant.now());
        return userRepository.save(user);
    }

    // Update user details, permissions, or status
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable String id, @RequestBody User updated) {
        return userRepository.findById(id).map(existing -> {
            existing.setFirstName(updated.getFirstName());
            existing.setLastName(updated.getLastName());
            existing.setEmail(updated.getEmail());
            existing.setRole(updated.getRole());
            existing.setStatus(updated.getStatus());
            existing.setAssignedStaffId(updated.getAssignedStaffId());
            existing.setCanEditOwnDetails(updated.isCanEditOwnDetails());
            existing.setCanViewApproved(updated.isCanViewApproved());
            existing.setAllowedSections(updated.getAllowedSections());
            existing.setUpdatedAt(Instant.now());
            return ResponseEntity.ok(userRepository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    // Staff assigns another staff member to a user record
    @PatchMapping("/{id}/assign-staff")
    public ResponseEntity<User> assignStaff(@PathVariable String id, @RequestBody Map<String, String> body) {
        return userRepository.findById(id).map(existing -> {
            existing.setAssignedStaffId(body.get("staffId"));
            existing.setUpdatedAt(Instant.now());
            return ResponseEntity.ok(userRepository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    // Admin deletes a user/staff
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}