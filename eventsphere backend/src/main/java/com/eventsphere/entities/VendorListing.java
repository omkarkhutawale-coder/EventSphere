package com.eventsphere.entities;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "vendor_listings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(exclude = {"vendor"})
public class VendorListing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Vendor associated with this listing
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vendor_id", nullable = false)
    private Vendor vendor;

    // Service Title
    @Column(nullable = false)
    private String title;

    // Service Description
    @Column(length = 1000)
    private String description;

    // Service Price
    @Column(nullable = false, precision = 11, scale = 2)
    private BigDecimal price;

    // Service Image URL
    @Column(length = 500)
    private String photoUrl;

    // Automatically stores creation date and time
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    // Automatically stores last updated date and time
    @UpdateTimestamp
    private LocalDateTime updatedAt;

    // Soft Delete Mechanism
    @Column(nullable = false)
    private boolean deleted = false;
}