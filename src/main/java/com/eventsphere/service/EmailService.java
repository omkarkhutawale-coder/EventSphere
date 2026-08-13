package com.eventsphere.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:eventsphere0328@gmail.com}")
    private String fromEmail;

    public void sendResetPasswordEmail(String toEmail, String resetToken, String userName) {
        log.info("Password reset email requested for User: {}, Email: {}", userName, toEmail);
        String resetUrl = "http://localhost:5173/reset-password?token=" + resetToken;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Reset Your EventSphere Password");
        message.setFrom(fromEmail);

        message.setText("""
                Hi %s,

                We received a request to reset your EventSphere account password.

                Click the link below to reset your password (valid for 1 hour):

                %s

                If you did not request a password reset, you can safely ignore this email.

                Regards,
                EventSphere Team
                """.formatted(userName, resetUrl));

        try {
            mailSender.send(message);
            log.info("Password reset email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send password reset email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }

    public void sendBookingNotificationToCustomer(String toEmail, String custName, String serviceTitle, String vendorName, String eventDate, String amount) {
        log.info("Booking confirmation email requested for Customer: {}, Email: {}, Service: {}", custName, toEmail, serviceTitle);
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("EventSphere Booking Request Submitted - " + serviceTitle);
            message.setFrom(fromEmail);
            message.setText("""
                    Hello %s,

                    Your booking request for '%s' with vendor '%s' has been successfully placed for date: %s.

                    Booking Summary:
                    - Service: %s
                    - Vendor Partner: %s
                    - Scheduled Event Date: %s
                    - Total Amount: ₹%s

                    Status: PENDING VENDOR CONFIRMATION.
                    You can track your booking status directly in your EventSphere Customer Dashboard.

                    Thank you for choosing EventSphere!

                    Warm Regards,
                    The EventSphere Team
                    """.formatted(custName, serviceTitle, vendorName, eventDate, serviceTitle, vendorName, eventDate, amount));

            mailSender.send(message);
            log.info("Booking confirmation email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send booking confirmation email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }

    public void sendBookingApprovalEmailToCustomer(String toEmail, String custName, String serviceTitle, String vendorName, String eventDate, String amount) {
        log.info("Booking approval email requested for Customer: {}, Email: {}, Service: {}", custName, toEmail, serviceTitle);
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("🎉 Booking Request APPROVED! - Complete Payment for " + serviceTitle);
            message.setFrom(fromEmail);
            message.setText("""
                    Hello %s,

                    Great news! Your booking request for '%s' with vendor '%s' for event date %s has been APPROVED! 🎉

                    Booking Details:
                    - Service: %s
                    - Vendor Partner: %s
                    - Event Date: %s
                    - Total Amount Payable: ₹%s

                    You can now proceed to complete your payment via Razorpay / Card / UPI on your EventSphere Dashboard:
                    http://localhost:5173/customer/payments

                    Thank you for choosing EventSphere!

                    Warm Regards,
                    The EventSphere Team
                    """.formatted(custName, serviceTitle, vendorName, eventDate, serviceTitle, vendorName, eventDate, amount));

            mailSender.send(message);
            log.info("Booking approval email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send booking approval email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }

    public void sendBookingNotificationToVendor(String toEmail, String vendorName, String serviceTitle, String custName, String custPhone, String eventDate, String amount) {
        log.info("Vendor booking notification email requested for Vendor: {}, Email: {}, Service: {}", vendorName, toEmail, serviceTitle);
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("New EventSphere Booking Request Received!");
            message.setFrom(fromEmail);
            message.setText("""
                    Hello %s,

                    You have received a new booking request for service: '%s'!

                    Customer Details:
                    - Customer Name: %s
                    - Phone: %s
                    - Event Date Requested: %s
                    - Offered Amount: ₹%s

                    Please login to your EventSphere Vendor Dashboard to Approve or Reject this booking.

                    Regards,
                    EventSphere Team
                    """.formatted(vendorName, serviceTitle, custName, custPhone, eventDate, amount));

            mailSender.send(message);
            log.info("Vendor booking notification email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send vendor booking notification email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }

    public void sendPaymentConfirmationEmail(String toEmail, String custName, String serviceTitle, String txnId, String amount) {
        log.info("Payment confirmation email requested for Customer: {}, Email: {}, Txn ID: {}", custName, toEmail, txnId);
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("EventSphere Payment Confirmation - Transaction #" + txnId);
            message.setFrom(fromEmail);
            message.setText("""
                    Dear %s,

                    Payment Successful! Your payment for event service '%s' has been processed cleanly.

                    Receipt Summary:
                    - Service Title: %s
                    - Transaction ID: %s
                    - Amount Paid: ₹%s
                    - Payment Status: SUCCESS / PAID

                    Thank you for booking with EventSphere! Have a wonderful event!

                    Warm Regards,
                    The EventSphere Team
                    """.formatted(custName, serviceTitle, serviceTitle, txnId, amount));

            mailSender.send(message);
            log.info("Payment confirmation email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send payment confirmation email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }

    public void sendWelcomeEmail(String toEmail, String fullName, String role) {
        log.info("Welcome email requested for User: {}, Email: {}, Role: {}", fullName, toEmail, role);
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Welcome to EventSphere - Your Premier Event Management Platform! 🎉");
            message.setFrom(fromEmail);
            message.setText("""
                    Welcome to EventSphere, %s! 🎉

                    Thank you for joining India's premier event discovery and vendor booking platform.

                    With EventSphere, you can:
                    ✨ Explore top-rated verified event vendors (Photography, Catering, Decoration, DJ & Sound, Venues, and Planners).
                    ✨ Check real-time vendor availability and book date slots without double-booking hassle.
                    ✨ Enjoy 100%% secure SSL encrypted digital payments and instant email receipts.
                    ✨ Track all your upcoming and past events from your dedicated Customer Dashboard.

                    Account Role: %s
                    Registered Email: %s

                    Log in anytime at: http://localhost:5173/login

                    Wishing you incredible celebrations!

                    Warm Regards,
                    The EventSphere Team
                    Support: +91 7588468910 | support@eventsphere.com
                    """.formatted(fullName, role.replace("ROLE_", ""), toEmail));

            mailSender.send(message);
            log.info("Welcome email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send welcome email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }

    public void sendLoginNotificationEmail(String toEmail, String fullName) {
        log.info("Login notification email requested for User: {}, Email: {}", fullName, toEmail);
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Security Alert: EventSphere Login Detected");
            message.setFrom(fromEmail);
            message.setText("""
                    Hello %s,

                    You have successfully logged into your EventSphere account!

                    If this was you, no action is needed.
                    If you did not perform this login, please reset your password immediately.

                    Warm Regards,
                    The EventSphere Team
                    """.formatted(fullName));

            mailSender.send(message);
            log.info("Login notification email sent successfully to: {}", toEmail);
        } catch (Exception e) {
            log.error("Failed to send login notification email to: {}. Reason: {}", toEmail, e.getMessage());
        }
    }
}