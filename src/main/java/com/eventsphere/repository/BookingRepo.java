package com.eventsphere.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.eventsphere.dto.BookingResponseDTO;
import com.eventsphere.entities.Booking;

public interface BookingRepo extends JpaRepository<Booking, Long> {

    @Query("""
        SELECT COUNT(b) > 0
        FROM Booking b
        WHERE b.vendor.id = ?1
          AND b.eventdate = ?2
          AND b.status IN (com.eventsphere.entities.BookingStatus.PENDING, com.eventsphere.entities.BookingStatus.APPROVED, com.eventsphere.entities.BookingStatus.COMPLETED)
          AND b.deleted = false
        """)
    boolean isVendorBookedOnDate(Long vendorId, LocalDate eventDate);

    @Query("""
        SELECT new com.eventsphere.dto.BookingResponseDTO(
            b.id,
            b.eventdate,
            b.bookdate,
            b.status,
            b.amt,
            b.list.id,
            b.list.title,
            b.list.price,
            b.vendor.id,
            b.vendor.businessName,
            b.vendor.city,
            b.vendor.state,
            b.cust.id,
            b.cust.user.fullName,
            b.cust.city
        )
        FROM Booking b
        WHERE b.cust.user.id = ?1
          AND b.deleted = false
        ORDER BY b.bookdate DESC
        """)
    List<BookingResponseDTO> getAllBookings(Long userId);

    @Query("""
        SELECT new com.eventsphere.dto.BookingResponseDTO(
            b.id,
            b.eventdate,
            b.bookdate,
            b.status,
            b.amt,
            b.list.id,
            b.list.title,
            b.list.price,
            b.vendor.id,
            b.vendor.businessName,
            b.vendor.city,
            b.vendor.state,
            b.cust.id,
            b.cust.user.fullName,
            b.cust.city
        )
        FROM Booking b
        WHERE (b.vendor.id = ?1 OR b.vendor.user.id = ?2)
          AND b.deleted = false
        ORDER BY b.bookdate DESC
        """)
    List<BookingResponseDTO> getVendorBookings(Long vendorId, Long userId);

    @Query("""
        SELECT b
        FROM Booking b
        WHERE b.vendor.id = ?1
          AND b.id = ?2
          AND b.deleted = false
        """)
    Optional<Booking> findByVendorIdAndBookingId(Long vendorId, Long bookingId);

    @Query("""
        SELECT new com.eventsphere.dto.BookingResponseDTO(
            b.id,
            b.eventdate,
            b.bookdate,
            b.status,
            b.amt,
            b.list.id,
            b.list.title,
            b.list.price,
            b.vendor.id,
            b.vendor.businessName,
            b.vendor.city,
            b.vendor.state,
            b.cust.id,
            b.cust.user.fullName,
            b.cust.city
        )
        FROM Booking b
        WHERE b.id = ?1
          AND b.deleted = false
        """)
    Optional<BookingResponseDTO> findBookingResById(Long id);

    List<Booking> findAllByDeletedFalse();

    Optional<Booking> findByIdAndCustUserEmailAndDeletedFalse(Long id, String customerEmail);
}