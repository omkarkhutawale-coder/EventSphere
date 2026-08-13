package com.eventsphere.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.dto.RegisterReq;
import com.eventsphere.dto.UserProfileRes;
import com.eventsphere.entities.Customer;
import com.eventsphere.entities.Role;
import com.eventsphere.entities.User;
import com.eventsphere.entities.Vendor;
import com.eventsphere.exception.BadRequestException;
import com.eventsphere.exception.ConflictException;
import com.eventsphere.exception.ResourceNotFoundException;
import com.eventsphere.repository.CustomerRepo;
import com.eventsphere.repository.ServiceCatRepo;
import com.eventsphere.repository.UserRepo;
import com.eventsphere.repository.VendorRepo;

import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class AuthService {

    private final UserRepo userRepo;
    private final CustomerRepo customerRepo;
    private final VendorRepo vendorRepo;
    private final PasswordEncoder passwordEncoder;
    private final ServiceCatRepo serviceCatRepo;
    private final EmailService emailService;

    public void register(RegisterReq dto) {

        // Check email uniqueness
        if (userRepo.existsByEmail(dto.getEmail())) {
            throw new ConflictException("This email address is already registered. Please login to your account.");
        }

        // Check phone uniqueness
        if (dto.getPhone() != null && !dto.getPhone().isBlank() && userRepo.existsByPhone(dto.getPhone())) {
            throw new ConflictException("This phone number is already registered. Please use another phone number or login.");
        }

        // Create User
        User user = new User();
        user.setEmail(dto.getEmail());
        user.setFullName(dto.getName());
        user.setPhone(dto.getPhone());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole(Role.valueOf(dto.getRole()));
        user.setDeleted(false);

        User savedUser = userRepo.save(user);

        // Create Role Specific Profile
        switch (dto.getRole()) {

            case "ROLE_CUSTOMER" ->
                customerRepo.save(createCustomer(savedUser, dto));

            case "ROLE_VENDOR" ->
                vendorRepo.save(createVendor(savedUser, dto));

            case "ROLE_ADMIN" -> {
                // Admin user registered directly
            }

            default ->
                throw new BadRequestException("Invalid role selected");
        }

        // Send Welcome Email
        try {
            emailService.sendWelcomeEmail(savedUser.getEmail(), savedUser.getFullName(), savedUser.getRole().name());
        } catch (Exception e) {
            System.err.println("Welcome email trigger notice: " + e.getMessage());
        }
    }

    private Customer createCustomer(User user, RegisterReq dto) {

        Customer customer = new Customer();
        customer.setUser(user);
        customer.setCity(dto.getCity() != null ? dto.getCity() : "Mumbai");
        customer.setAddr(dto.getAddr() != null ? dto.getAddr() : "Main Road");
        customer.setState(dto.getState() != null ? dto.getState() : "Maharashtra");
        customer.setDeleted(false);

        return customer;
    }

    private Vendor createVendor(User user, RegisterReq dto) {

        Vendor vendor = new Vendor();

        vendor.setUser(user);
        vendor.setBusinessName(dto.getBizname() != null && !dto.getBizname().isBlank() ? dto.getBizname() : user.getFullName() + " Services");
        vendor.setAddress(dto.getAddr() != null && !dto.getAddr().isBlank() ? dto.getAddr() : "FC Road");
        vendor.setCity(dto.getCity() != null && !dto.getCity().isBlank() ? dto.getCity() : "Pune");
        vendor.setState(dto.getState() != null && !dto.getState().isBlank() ? dto.getState() : "Maharashtra");

        if (dto.getCatId() != null) {
            serviceCatRepo.findById(dto.getCatId()).ifPresent(vendor::setCategory);
        }

        if (vendor.getCategory() == null) {
            // Default to first category if not specified
            serviceCatRepo.findAll().stream().findFirst().ifPresent(vendor::setCategory);
        }

        vendor.setAvailable(true);
        vendor.setDeleted(false);

        return vendor;
    }

    public UserProfileRes getUserProfile(String email) {

        User user = userRepo.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserProfileRes res = new UserProfileRes();

        res.setId(user.getId());
        res.setEmail(user.getEmail());
        res.setName(user.getFullName());
        res.setPhone(user.getPhone());
        res.setRole(user.getRole().name());

        if ("ROLE_CUSTOMER".equals(user.getRole().name())) {

            customerRepo.findByUserId(user.getId()).ifPresent(customer -> {
                res.setCustomerId(customer.getId());
                res.setCustomerCity(customer.getCity());
                res.setCustomerAddr(customer.getAddr());
                res.setCustomerState(customer.getState());
            });

        } else if ("ROLE_VENDOR".equals(user.getRole().name())) {

            vendorRepo.findByUserId(user.getId()).ifPresent(vendor -> {
                res.setVendorId(vendor.getId());
                res.setVendorBizname(vendor.getBusinessName());
                res.setVendorCity(vendor.getCity());
                res.setVendorAvailable(vendor.isAvailable());
            });
        }

        return res;
    }

    public void forgotPassword(String email) {

        User user = userRepo.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("Email not registered"));

        String resetToken = UUID.randomUUID().toString();

        user.setResetToken(resetToken);
        user.setResetTokenExpiry(LocalDateTime.now().plusHours(1));

        userRepo.save(user);

        emailService.sendResetPasswordEmail(
                user.getEmail(),
                resetToken,
                user.getFullName()
        );
    }

    public void resetPassword(String token, String newPassword) {

        User user = userRepo.findByResetToken(token)
                .orElseThrow(() -> new BadRequestException("Invalid token"));

        if (user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Token expired");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);

        userRepo.save(user);
    }
}