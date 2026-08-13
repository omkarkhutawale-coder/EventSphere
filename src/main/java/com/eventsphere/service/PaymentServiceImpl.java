package com.eventsphere.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.dto.PaymentCreateDTO;
import com.eventsphere.dto.PaymentRes;
import com.eventsphere.entities.Booking;
import com.eventsphere.entities.BookingStatus;
import com.eventsphere.entities.Payment;
import com.eventsphere.entities.PaymentMode;
import com.eventsphere.entities.PaymentStatus;
import com.eventsphere.exception.ResourceNotFoundException;
import com.eventsphere.repository.BookingRepo;
import com.eventsphere.repository.PaymentRepo;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepo paymentRepo;
    private final BookingRepo bookingRepo;
    private final EmailService emailService;

    @Value("${razorpay.key.id:rzp_test_TMmDG6WZdPDyLc}")
    private String razorpayKeyId;

    @Value("${razorpay.key.secret:qQUm4l16LUB7P0fDi1ZoVRUN}")
    private String razorpayKeySecret;

    @Override
    public PaymentRes createPayment(String email, Long bookingId, PaymentCreateDTO dto) {

        Booking booking = bookingRepo.findById(bookingId)
                .filter(b -> b.getCust().getUser().getEmail().equals(email))
                .filter(b -> !b.isDeleted())
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        if (booking.getStatus().equals(BookingStatus.REJECTED) || booking.getStatus().equals(BookingStatus.CANCELLED)) {
            throw new IllegalStateException("Cannot process payment for rejected or cancelled bookings");
        }

        String txnId = dto.getTransactionId();
        if (txnId == null || txnId.trim().isEmpty()) {
            try {
                RazorpayClient client = new RazorpayClient(
                        razorpayKeyId,
                        razorpayKeySecret
                );

                JSONObject options = new JSONObject();
                options.put("amount", dto.getAmt().multiply(BigDecimal.valueOf(100)).longValue());
                options.put("currency", "INR");
                options.put("receipt", "booking_" + bookingId);

                Order order = client.orders.create(options);
                txnId = order.get("id");
            } catch (Exception e) {
                System.err.println("Razorpay API call notice: " + e.getMessage());
                txnId = "TXN_RZP_" + System.currentTimeMillis();
            }
        }

        PaymentMode parsedMode = PaymentMode.RAZORPAY;
        if (dto.getMode() != null) {
            try {
                String mStr = dto.getMode().toUpperCase().trim();
                if (mStr.contains("NET") || mStr.contains("BANK")) {
                    parsedMode = PaymentMode.NET_BANKING;
                } else if (mStr.contains("UPI") || mStr.contains("GPAY")) {
                    parsedMode = PaymentMode.UPI;
                } else if (mStr.contains("CARD")) {
                    parsedMode = PaymentMode.CARD;
                } else if (mStr.contains("WALLET")) {
                    parsedMode = PaymentMode.RAZORPAY;
                } else {
                    parsedMode = PaymentMode.valueOf(mStr);
                }
            } catch (Exception e) {
                parsedMode = PaymentMode.RAZORPAY;
            }
        }

        Payment payment = paymentRepo.findByBookingId(bookingId).orElse(new Payment());
        payment.setBooking(booking);
        payment.setAmount(dto.getAmt());
        payment.setStatus(PaymentStatus.SUCCESS);
        payment.setMode(parsedMode);
        payment.setTransactionId(txnId);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setDeleted(false);

        Payment saved = paymentRepo.save(payment);

        booking.setStatus(BookingStatus.PAID);
        bookingRepo.save(booking);

        try {
            String custEmail = booking.getCust().getUser().getEmail();
            String custName = booking.getCust().getUser().getFullName();
            String serviceTitle = booking.getList() != null ? booking.getList().getTitle() : "Event Service";
            String amtStr = saved.getAmount() != null ? saved.getAmount().toString() : "0";

            emailService.sendPaymentConfirmationEmail(custEmail, custName, serviceTitle, txnId, amtStr);
        } catch (Exception e) {
            System.err.println("Failed to send payment confirmation email: " + e.getMessage());
        }

        PaymentRes res = new PaymentRes();
        res.setId(saved.getId());
        res.setAmt(saved.getAmount());
        res.setStatus(saved.getStatus().name());
        res.setMode(saved.getMode().name());
        res.setRazorpayOrderId(txnId);
        res.setTxnid(saved.getTransactionId());
        res.setPaydate(saved.getPaymentDate());
        res.setBookingId(bookingId);

        return res;
    }

    public void markPaymentSuccess(String orderId) {

        Payment payment = paymentRepo.findByTransactionId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found for orderId: " + orderId));

        payment.setStatus(PaymentStatus.SUCCESS);
        paymentRepo.save(payment);

        Booking booking = payment.getBooking();
        booking.setStatus(BookingStatus.PAID);
        bookingRepo.save(booking);

        // Trigger payment confirmation email
        try {
            String custEmail = booking.getCust().getUser().getEmail();
            String custName = booking.getCust().getUser().getFullName();
            String serviceTitle = booking.getList() != null ? booking.getList().getTitle() : "Event Service";
            String amtStr = payment.getAmount() != null ? payment.getAmount().toString() : "0";

            emailService.sendPaymentConfirmationEmail(custEmail, custName, serviceTitle, orderId, amtStr);
        } catch (Exception e) {
            System.err.println("Failed to send payment confirmation email: " + e.getMessage());
        }
    }

    @Override
    public PaymentRes getPaymentForCustomer(String email, Long bookingId) {

        Payment payment = paymentRepo.findByBookingIdAndCustEmail(bookingId, email)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));

        PaymentRes response = new PaymentRes();

        response.setId(payment.getId());
        response.setAmt(payment.getAmount());
        response.setStatus(payment.getStatus().name());
        response.setMode(payment.getMode() != null ? payment.getMode().name() : null);
        response.setTxnid(payment.getTransactionId());
        response.setPaydate(payment.getPaymentDate());
        response.setBookingId(payment.getBooking().getId());

        return response;
    }

    @Override
    public PaymentRes getPaymentForVendor(String email, Long bookingId) {

        Payment payment = paymentRepo.findByBookingIdAndVendorEmail(bookingId, email)
                .orElseThrow(() -> new ResourceNotFoundException("Payment not found"));

        PaymentRes response = new PaymentRes();

        response.setId(payment.getId());
        response.setAmt(payment.getAmount());
        response.setStatus(payment.getStatus().name());
        response.setMode(payment.getMode() != null ? payment.getMode().name() : null);
        response.setTxnid(payment.getTransactionId());
        response.setPaydate(payment.getPaymentDate());
        response.setBookingId(payment.getBooking().getId());

        return response;
    }
}