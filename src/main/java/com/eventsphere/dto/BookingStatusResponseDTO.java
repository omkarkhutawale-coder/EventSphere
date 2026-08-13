package com.eventsphere.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookingStatusResponseDTO {

    private Long id;

    // ACCEPTED, REJECTED, CANCELLED etc.
    private String status;

    // Status update message
    private String message;

}