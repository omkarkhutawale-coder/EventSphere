package com.eventsphere.entities;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString(exclude = {"password", "resetToken"})
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Full Name of User
    @Column(nullable = false)
    private String fullName;

    // User Email (Used for Login)
    @Column(nullable = false, unique = true)
    private String email;

    // Encrypted Password
    @Column(nullable = false)
    private String password;

    // User Phone Number
    @Column(nullable = false, unique = true)
    private String phone;

    // ROLE_CUSTOMER / ROLE_VENDOR / ROLE_ADMIN
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    // Forgot Password Token
    private String resetToken;

    // Token Expiry Time
    private LocalDateTime resetTokenExpiry;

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

    // Returns User Role to Spring Security
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(
                new SimpleGrantedAuthority(this.role.name()));
    }

    // Email is used as Username during Login
    @Override
    public String getUsername() {
        return email;
    }

}