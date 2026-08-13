package com.eventsphere.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookingStatusUpdateRequestDTO {

    @NotNull(message = "Status is required")
    private String status;

}