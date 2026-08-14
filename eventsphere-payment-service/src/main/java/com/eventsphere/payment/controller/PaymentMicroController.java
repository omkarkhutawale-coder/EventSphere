package com.eventsphere.payment.controller;

import com.eventsphere.payment.entities.PaymentTransaction;
import com.eventsphere.payment.service.PaymentMicroService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class PaymentMicroController {

    private final PaymentMicroService paymentMicroService;

    @Value("${razorpay.key.id:rzp_test_TMpgObto4vYcrH}")
    private String keyId;

    @Value("${razorpay.me.handle:https://razorpay.me/@swarajrajendrabobade}")
    private String razorpayMeHandle;

    @GetMapping("/")
    public ResponseEntity<?> rootWelcome() {
        return ResponseEntity.ok(Map.of(
            "status", "ONLINE & RUNNING",
            "serviceName", "EventSphere Dedicated Payment Microservice",
            "port", 8081,
            "architecture", "100% Fully Autonomous Microservice Architecture (Database-per-Service Pattern)",
            "database", "eventsphere_payment_db (MySQL 9.x)",
            "activeEndpoints", List.of(
                "POST http://localhost:8081/api/create-order",
                "POST http://localhost:8081/api/verify-payment",
                "POST http://localhost:8081/api/payments/create-order",
                "POST http://localhost:8081/api/payments/verify-signature",
                "POST http://localhost:8081/api/payments/process",
                "GET http://localhost:8081/api/payments/booking/{bookingId}",
                "GET http://localhost:8081/api/payments/health"
            ),
            "razorpayEngine", "Razorpay Standard Checkout Active (Key ID: " + keyId + ")",
            "message", "Welcome to EventSphere Fully Autonomous Payment Microservice on Port 8081!"
        ));
    }

    @GetMapping("/api/payments/health")
    public ResponseEntity<?> healthCheck() {
        return ResponseEntity.ok(Map.of(
            "service", "EventSphere Autonomous Payment Microservice",
            "port", 8081,
            "status", "ONLINE & ACTIVE",
            "database", "eventsphere_payment_db",
            "keyId", keyId
        ));
    }

    @PostMapping({"/api/create-order", "/api/payments/create-order"})
    public ResponseEntity<?> createRazorpayOrder(@RequestBody(required = false) Map<String, Object> req) {
        Map<String, Object> response = paymentMicroService.createOrder(req);
        response.put("razorpayMeHandle", razorpayMeHandle);
        return ResponseEntity.ok(response);
    }

    @PostMapping({"/api/verify-payment", "/api/payments/verify-signature"})
    public ResponseEntity<?> verifySignature(@RequestBody Map<String, String> req) {
        Map<String, Object> response = paymentMicroService.verifySignature(req);
        if (Boolean.FALSE.equals(response.get("success"))) {
            return ResponseEntity.badRequest().body(response);
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/api/payments/process")
    public ResponseEntity<?> processMicroservicePayment(@RequestBody Map<String, Object> req) {
        Map<String, Object> response = paymentMicroService.processPayment(req);
        if (Boolean.FALSE.equals(response.get("success"))) {
            return ResponseEntity.badRequest().body(response);
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/api/payments/booking/{bookingId}")
    public ResponseEntity<?> getPaymentByBookingId(@PathVariable Long bookingId) {
        PaymentTransaction txn = paymentMicroService.getPaymentByBookingId(bookingId);
        if (txn == null) {
            return ResponseEntity.ok(Map.of(
                "success", false,
                "found", false,
                "message", "No payment transaction found in microservice DB for booking #" + bookingId
            ));
        }
        return ResponseEntity.ok(txn);
    }

    @GetMapping("/api/payments/transaction/{transactionId}")
    public ResponseEntity<?> getPaymentByTransactionId(@PathVariable String transactionId) {
        PaymentTransaction txn = paymentMicroService.getPaymentByTransactionId(transactionId);
        if (txn == null) {
            return ResponseEntity.ok(Map.of(
                "success", false,
                "found", false,
                "message", "No payment transaction found for transactionId: " + transactionId
            ));
        }
        return ResponseEntity.ok(txn);
    }
}
