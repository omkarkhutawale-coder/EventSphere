package com.eventsphere.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponseDTO {

    private Long id;

    private String email;

    private String name;

    // ROLE_CUSTOMER / ROLE_VENDOR / ROLE_ADMIN
    private String role;

    // Generated JWT Token
    private String token;

}