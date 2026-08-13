package com.eventsphere.dto;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class VendorListingVendorRes {

    // Listing ID
    private Long id;

    private String title;

    private String description;

    private BigDecimal price;

    private String photoUrl;

    private Long vendorId;

}