package com.eventsphere.payment.service;

import com.eventsphere.payment.entities.PaymentTransaction;
import java.util.Map;

public interface PaymentMicroService {

    Map<String, Object> createOrder(Map<String, Object> requestMap);

    Map<String, Object> verifySignature(Map<String, String> requestMap);

    Map<String, Object> processPayment(Map<String, Object> requestMap);

    PaymentTransaction getPaymentByBookingId(Long bookingId);

    PaymentTransaction getPaymentByTransactionId(String transactionId);
}
