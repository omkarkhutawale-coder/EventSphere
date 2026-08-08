package com.eventsphere.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendResetPasswordEmail(String toEmail, String resetToken, String userName) {

        String resetUrl = "http://localhost:5173/reset-password?token=" + resetToken;

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);
        message.setSubject("Reset Your EventSphere Password");
        message.setFrom("swaraj.bobade7931@gmail.com");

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
            System.out.println("Password reset email sent to: " + toEmail);
        } catch (Exception e) {
            System.err.println("Email send failed (ignored): " + e.getMessage());
        }
    }

    public void sendBookingNotificationToCustomer(String toEmail, String custName, String serviceTitle, String vendorName, String eventDate, String amount) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("EventSphere Booking Request Submitted - #" + serviceTitle);
            message.setFrom("swaraj.bobade7931@gmail.com");
            message.setText("""
                    Hello %s,

                    Your booking request for '%s' with '%s' has been successfully placed for date: %s.

                    Booking Details:
                    - Service: %s
                    - Vendor: %s
                    - Event Date: %s
                    - Total Amount: ₹%s

                    Status: PENDING VENDOR CONFIRMATION.
                    You can track your booking status directly in your EventSphere Customer Dashboard.

                    Thank you for choosing EventSphere!
                    """.formatted(custName, serviceTitle, vendorName, eventDate, serviceTitle, vendorName, eventDate, amount));

            mailSender.send(message);
            System.out.println("Customer booking notification email sent to: " + toEmail);
        } catch (Exception e) {
            System.err.println("Customer email notification failed (ignored): " + e.getMessage());
        }
    }

    public void sendBookingApprovalEmailToCustomer(String toEmail, String custName, String serviceTitle, String vendorName, String eventDate, String amount) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("🎉 Booking Request APPROVED! - Complete Payment for " + serviceTitle);
            message.setFrom("swaraj.bobade7931@gmail.com");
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
            System.out.println("Customer approval email sent to: " + toEmail);
        } catch (Exception e) {
            System.err.println("Customer approval email failed (ignored): " + e.getMessage());
        }
    }

    public void sendBookingNotificationToVendor(String toEmail, String vendorName, String serviceTitle, String custName, String custPhone, String eventDate, String amount) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("New EventSphere Booking Request Received!");
            message.setFrom("swaraj.bobade7931@gmail.com");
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
            System.out.println("Vendor booking notification email sent to: " + toEmail);
        } catch (Exception e) {
            System.err.println("Vendor email notification failed (ignored): " + e.getMessage());
        }
    }

    public void sendPaymentConfirmationEmail(String toEmail, String custName, String serviceTitle, String txnId, String amount) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("EventSphere Payment Confirmation - Transaction #" + txnId);
            message.setFrom("swaraj.bobade7931@gmail.com");
            message.setText("""
                    Dear %s,

                    Payment Successful! Your payment for event service '%s' has been processed cleanly.

                    Receipt Summary:
                    - Service Title: %s
                    - Transaction ID: %s
                    - Amount Paid: ₹%s
                    - Status: SUCCESS / PAID

                    Thank you for booking with EventSphere! Have a wonderful event!
                    """.formatted(custName, serviceTitle, serviceTitle, txnId, amount));

            mailSender.send(message);
            System.out.println("Payment confirmation email sent to: " + toEmail);
        } catch (Exception e) {
            System.err.println("Payment confirmation email failed (ignored): " + e.getMessage());
        }
    }

    public void sendWelcomeEmail(String toEmail, String fullName, String role) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(toEmail);
            message.setSubject("Welcome to EventSphere - Your Premier Event Management Platform! 🎉");
            message.setFrom("swaraj.bobade7931@gmail.com");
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
            System.out.println("Welcome email sent to: " + toEmail);
        } catch (Exception e) {
            System.err.println("Welcome email failed (ignored): " + e.getMessage());
        }
    }

}