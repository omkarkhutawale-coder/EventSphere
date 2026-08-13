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
@Table(name = "service_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class ServiceCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Category Name
    @Column(nullable = false, unique = true)
    private String name;

    // Category Description
    @Column(length = 500)
    private String description;

    // Automatically stores creation date and time
    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    // Automatically stores last updated time
    @UpdateTimestamp
    private LocalDateTime updatedAt;

    // Soft Delete Mechanism
    @Column(nullable = false)
    private boolean deleted = false;
}