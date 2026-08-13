package com.eventsphere.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class VendorAdminDto {

    private Long id;

    private String email;      // From User.email

    private String bizname;

    private String category;   // From ServiceCategory.name

    private String city;

    private String state;

    private boolean avail;     // From User.active
}