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
public class VendorListDto {

    private Long id;

    private String title;

    private String description;

    private BigDecimal price;

    private Long vendorId;

    private String vendorName;

    private String city;

    private String categoryName;

    private String photoUrl;
}