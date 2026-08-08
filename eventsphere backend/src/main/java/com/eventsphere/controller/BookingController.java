package com.eventsphere.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventsphere.dto.ApiResponse;
import com.eventsphere.dto.BookingCreateRequestDTO;
import com.eventsphere.dto.BookingResponseDTO;
import com.eventsphere.dto.BookingStatusResponseDTO;
import com.eventsphere.dto.BookingStatusUpdateRequestDTO;
import com.eventsphere.dto.JwtDTO;
import com.eventsphere.service.BookingService;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:3000" })
@RequestMapping("/api/bookings")
@AllArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping("/me")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<?> getMyBookings(
            @AuthenticationPrincipal JwtDTO jwtDTO) {

        return ResponseEntity.ok(
                bookingService.getallBookings(jwtDTO.getUserId()));
    }

    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<?> createBooking(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @RequestBody @Valid BookingCreateRequestDTO bookingRequest) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(bookingService.createBooking(
                        jwtDTO.getUserId(),
                        bookingRequest));
    }

    @GetMapping("/vendor/me")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<?> getVendorBookings(
            @AuthenticationPrincipal JwtDTO jwtDTO) {

        return ResponseEntity.ok(
                bookingService.getVendorBookings(jwtDTO.getUserId()));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('VENDOR', 'CUSTOMER', 'ADMIN')")
    public ResponseEntity<?> updateStatus(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long id,
            @RequestBody @Valid BookingStatusUpdateRequestDTO req) {

        BookingStatusResponseDTO response =
                bookingService.updateBookingStatus(
                        jwtDTO.getUserId(),
                        id,
                        req.getStatus());

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        response,
                        "Status updated successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookingResponseDTO> getBookingById(
            @PathVariable Long id) {

        BookingResponseDTO booking =
                bookingService.getBookingById(id);

        return ResponseEntity.ok(booking);
    }
}