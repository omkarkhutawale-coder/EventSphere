package com.eventsphere.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventsphere.dto.CategoryRequestDTO;
import com.eventsphere.dto.CategoryUpdateDTO;
import com.eventsphere.dto.JwtDTO;
import com.eventsphere.service.ServiceCat;

import lombok.AllArgsConstructor;

@RestController
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:3000" })
@RequestMapping("/api")
@AllArgsConstructor
public class ServiceCategoryController {

    private final ServiceCat serviceCategory;

    @GetMapping("/categories")
    public ResponseEntity<?> getAllServiceCategory() {

        return ResponseEntity.ok(serviceCategory.getAllService());
    }

    @PostMapping("/categories")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> create(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @RequestBody CategoryRequestDTO categoryRequestDTO) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(serviceCategory.createCategory(categoryRequestDTO));
    }

    @PutMapping("/categories/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> update(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long id,
            @RequestBody CategoryUpdateDTO categoryUpdateDTO) {

        return ResponseEntity.ok(
                serviceCategory.updateCategory(id, categoryUpdateDTO));
    }

    @DeleteMapping("/categories/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                serviceCategory.deleteCategory(id));
    }
}