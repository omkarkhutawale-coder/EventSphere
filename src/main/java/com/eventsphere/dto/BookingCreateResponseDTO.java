package com.eventsphere.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookingCreateResponseDTO {

    private Long id;

    private LocalDate eventDate;

    // PENDING, ACCEPTED, PAID, CANCELLED etc.
    private String status;

    private BigDecimal amt;

    // Listing Information
    private String listingTitle;

    private String photoUrl;

    // Vendor Information
    private String vendorBizname;

    private String vendorCity;

}