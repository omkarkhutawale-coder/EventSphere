package com.eventsphere.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentVerifyRequestDto {

    @NotBlank(message = "Payment ID is required.")
    private String paymentId;     // razorpay_payment_id

    @NotBlank(message = "Order ID is required.")
    private String orderId;       // razorpay_order_id

    @NotBlank(message = "Signature is required.")
    private String signature;     // razorpay_signature
}