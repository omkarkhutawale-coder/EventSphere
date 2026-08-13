package com.eventsphere.controller;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.eventsphere.dto.ContactRequestDTO;
import com.eventsphere.service.ContactService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:3000"
})
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    public ResponseEntity<String> sendMessage(
            @Valid
            @RequestBody ContactRequestDTO dto) {
System.out.println("hit");
        return ResponseEntity.ok(contactService.sendMessage(dto));

    }

}