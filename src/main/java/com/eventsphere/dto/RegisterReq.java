package com.eventsphere.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RegisterReq {

    @NotBlank(message = "Name is required.")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
    private String name;

    @Email(message = "Please provide a valid email address.")
    @NotBlank(message = "Email is required.")
    private String email;

    @NotBlank(message = "Phone number is required.")
    @Pattern(
            regexp = "^[0-9]{10}$",
            message = "Phone number must contain exactly 10 digits."
    )
    private String phone;

    @NotBlank(message = "Password is required.")
    @Size(min = 8, max = 50, message = "Password must be between 8 and 50 characters.")
    private String password;

    @NotBlank(message = "Role is required.")
    private String role;

    // Vendor REQUIRED fields
    private String bizname;

    private String addr;

    private String city;

    private String state;

    private Long catId;

    @AssertTrue(message = "Vendors must provide ALL fields: bizname, addr, city, state, catId")
    public boolean isValidVendor() {

        if (!"ROLE_VENDOR".equalsIgnoreCase(role)) {
            return true;
        }

        return bizname != null && !bizname.trim().isEmpty()
                && addr != null && !addr.trim().isEmpty()
                && city != null && !city.trim().isEmpty()
                && state != null && !state.trim().isEmpty()
                && catId != null && catId > 0;
    }
}