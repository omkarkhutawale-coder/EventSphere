package com.eventsphere.service;

import com.eventsphere.dto.PaymentCreateDTO;
import com.eventsphere.dto.PaymentRes;

public interface PaymentService {

    PaymentRes createPayment(String email, Long bookingId, PaymentCreateDTO dto);

    PaymentRes getPaymentForCustomer(String email, Long bookingId);

    PaymentRes getPaymentForVendor(String email, Long bookingId);

}