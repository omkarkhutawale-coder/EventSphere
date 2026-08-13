package com.eventsphere.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.dto.BookingCreateRequestDTO;
import com.eventsphere.dto.BookingCreateResponseDTO;
import com.eventsphere.dto.BookingResponseDTO;
import com.eventsphere.dto.BookingStatusResponseDTO;
import com.eventsphere.entities.Booking;
import com.eventsphere.entities.BookingStatus;
import com.eventsphere.entities.Customer;
import com.eventsphere.entities.Vendor;
import com.eventsphere.entities.VendorListing;
import com.eventsphere.exception.ResourceNotFoundException;
import com.eventsphere.repository.BookingRepo;
import com.eventsphere.repository.CustomerRepo;
import com.eventsphere.repository.VendorListRepo;
import com.eventsphere.repository.VendorRepo;

import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class BookingService {

    private final BookingRepo bookingsRepo;
    private final CustomerRepo customerRepo;
    private final VendorListRepo vendorListingRepo;
    private final ModelMapper modelMapper;
    private final VendorRepo vendorRepo;
    private final EmailService emailService;

    public List<BookingResponseDTO> getallBookings(Long id) {

        return bookingsRepo.getAllBookings(id);
    }

    public BookingCreateResponseDTO createBooking(Long userId, BookingCreateRequestDTO req) {

        Customer customer = customerRepo.findByUserId(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Customer not found for userId: " + userId));

        VendorListing listing = vendorListingRepo.findActiveById(req.getListingId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Listing not found or inactive: " + req.getListingId()));

        if (req.getEventDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("Event date must be in the future");
        }

        if (listing.getVendor().isDeleted() || !listing.getVendor().isAvailable()) {
            throw new IllegalArgumentException("Vendor is inactive or unavailable");
        }

        // Double-booking check for this vendor on this event date
        if (bookingsRepo.isVendorBookedOnDate(listing.getVendor().getId(), req.getEventDate())) {
            throw new IllegalArgumentException("Vendor is already booked for this date! Please choose another date or vendor.");
        }

        Booking booking = new Booking();

        booking.setCust(customer);
        booking.setVendor(listing.getVendor());
        booking.setList(listing);
        booking.setEventdate(req.getEventDate());
        booking.setBookdate(LocalDateTime.now());
        booking.setStatus(BookingStatus.PENDING);
        booking.setAmt(listing.getPrice());
        booking.setDeleted(false);

        Booking savedBooking = bookingsRepo.save(booking);

        // Send Email Notifications (Customer & Vendor)
        try {
            String custEmail = customer.getUser().getEmail();
            String custName = customer.getUser().getFullName();
            String custPhone = customer.getUser().getPhone();
            String vendorEmail = listing.getVendor().getUser().getEmail();
            String vendorName = listing.getVendor().getBusinessName();
            String serviceTitle = listing.getTitle();
            String eventDateStr = req.getEventDate().toString();
            String amtStr = listing.getPrice() != null ? listing.getPrice().toString() : "0";

            emailService.sendBookingNotificationToCustomer(custEmail, custName, serviceTitle, vendorName, eventDateStr, amtStr);
            emailService.sendBookingNotificationToVendor(vendorEmail, vendorName, serviceTitle, custName, custPhone, eventDateStr, amtStr);
        } catch (Exception e) {
            System.err.println("Failed to trigger email notification: " + e.getMessage());
        }

        BookingCreateResponseDTO dto = modelMapper.map(savedBooking, BookingCreateResponseDTO.class);
        dto.setStatus(savedBooking.getStatus().name());

        return dto;
    }

    public List<BookingResponseDTO> getVendorBookings(Long userId) {
        Long vendorId = vendorRepo.findByUserId(userId).map(Vendor::getId).orElse(0L);
        return bookingsRepo.getVendorBookings(vendorId, userId);
    }

    public BookingStatusResponseDTO updateBookingStatus(Long vendorUserId,
                                                     Long bookingId,
                                                     String status) {

        Booking booking = bookingsRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking #" + bookingId + " not found"));

        BookingStatus newStatus = BookingStatus.valueOf(status.toUpperCase());
        booking.setStatus(newStatus);
        bookingsRepo.save(booking);

        // Send approval email notification to customer
        if (newStatus == BookingStatus.APPROVED || newStatus == BookingStatus.ACCEPTED) {
            try {
                String custEmail = booking.getCust().getUser().getEmail();
                String custName = booking.getCust().getUser().getFullName();
                String serviceTitle = booking.getList() != null ? booking.getList().getTitle() : "Event Service";
                String amtStr = booking.getAmt() != null ? booking.getAmt().toString() : "0";
                String eventDateStr = booking.getEventdate() != null ? booking.getEventdate().toString() : "Scheduled Date";

                emailService.sendBookingApprovalEmailToCustomer(
                        custEmail,
                        custName,
                        serviceTitle,
                        booking.getVendor() != null ? booking.getVendor().getBusinessName() : "Vendor Partner",
                        eventDateStr,
                        amtStr
                );
            } catch (Exception e) {
                System.err.println("Failed to send approval email to customer: " + e.getMessage());
            }
        }

        return new BookingStatusResponseDTO(
                bookingId,
                newStatus.name(),
                "Booking status updated to " + newStatus.name());
    }

    public BookingResponseDTO getBookingById(Long bookingId) {

        return bookingsRepo.findBookingResById(bookingId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Booking not found"));
    }
}