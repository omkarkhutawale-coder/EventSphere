package com.eventsphere.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.eventsphere.entities.BookingStatus;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class BookingResponseDTO {

    private Long id;

    private LocalDate eventDate;

    private LocalDateTime bookingDate;

    private String status;

    private BigDecimal amt;

    // Listing Information
    private Long listingId;
    private String listingTitle;
    private BigDecimal listingPrice;

    // Vendor Information
    private Long vendorId;
    private String vendorBizname;
    private String vendorCity;
    private String vendorState;

    // Customer Information
    private Long customerId;
    private String customerName;
    private String customerCity;

    public BookingResponseDTO(
            Long id,
            LocalDate eventDate,
            LocalDateTime bookingDate,
            BookingStatus status,
            BigDecimal amt,
            Long listingId,
            String listingTitle,
            BigDecimal listingPrice,
            Long vendorId,
            String vendorBizname,
            String vendorCity,
            String vendorState,
            Long customerId,
            String customerName,
            String customerCity) {

        this.id = id;
        this.eventDate = eventDate;
        this.bookingDate = bookingDate;
        this.status = status.name();
        this.amt = amt;
        this.listingId = listingId;
        this.listingTitle = listingTitle;
        this.listingPrice = listingPrice;
        this.vendorId = vendorId;
        this.vendorBizname = vendorBizname;
        this.vendorCity = vendorCity;
        this.vendorState = vendorState;
        this.customerId = customerId;
        this.customerName = customerName;
        this.customerCity = customerCity;
    }
}