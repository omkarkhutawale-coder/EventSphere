package com.eventsphere.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.ToString;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "customers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(exclude = {"user"})
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Every Customer has one User Account
    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // Address Details
    private String addr;

    private String city;

    private String state;

    // Additional Details for EventSphere
    private String pincode;

    private String phoneNumber;

    // Automatically stores customer registration date and time
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    // Automatically updates whenever customer details are modified
    @UpdateTimestamp
    private LocalDateTime updatedAt;

    // Soft Delete
    @Column(nullable = false)
    private boolean deleted = false;
}