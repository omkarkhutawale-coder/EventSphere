package com.eventsphere.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class CustomerAdminDTO {

    private Long id;

    // From User Entity
    private String email;
    private String fullname;
    private String phone;

    // From Customer Entity
    private String addr;
    private String city;
    private String state;

    private boolean deleted;

}