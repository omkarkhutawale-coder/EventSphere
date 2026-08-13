package com.eventsphere.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.eventsphere.dto.JwtDTO;
import com.eventsphere.dto.PaymentCreateDTO;
import com.eventsphere.dto.PaymentRes;
import com.eventsphere.service.PaymentServiceImpl;

import lombok.AllArgsConstructor;

@RestController
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:3000" })
@RequestMapping("/api/payments")
@AllArgsConstructor
public class PaymentController {

    private final PaymentServiceImpl paymentService;

    @PostMapping("/booking/{bookingId}")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<PaymentRes> createPayment(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long bookingId,
            @RequestBody PaymentCreateDTO dto) {

        String email = jwtDTO.getEmail();

        PaymentRes payment =
                paymentService.createPayment(email, bookingId, dto);

        return ResponseEntity.status(201).body(payment);
    }

    @PostMapping("/verify")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<?> verifyPayment(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @RequestParam String orderId) {

        paymentService.markPaymentSuccess(orderId);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/booking/{bookingId}")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<PaymentRes> getPaymentForCustomer(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long bookingId) {

        PaymentRes payment =
                paymentService.getPaymentForCustomer(
                        jwtDTO.getEmail(),
                        bookingId);

        return ResponseEntity.ok(payment);
    }

    @GetMapping("/vendor/booking/{bookingId}")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<PaymentRes> getPaymentForVendor(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long bookingId) {

        PaymentRes payment =
                paymentService.getPaymentForVendor(
                        jwtDTO.getEmail(),
                        bookingId);

        return ResponseEntity.ok(payment);
    }
}