package com.eventsphere.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.eventsphere.dto.JwtDTO;
import com.eventsphere.dto.VendorListingReq;
import com.eventsphere.service.VendorList;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@RestController
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:3000" })
@RequestMapping("/api")
@AllArgsConstructor
public class VendorListingController {

    private final VendorList vendorList;

   @GetMapping("/listings")
public ResponseEntity<?> getListings(
        @RequestParam(required = false) String city,
        @RequestParam(required = false) Long catId) {


    return ResponseEntity.ok(
        vendorList.getVendorList(city, catId)
    );

}

    @GetMapping("/listings/{id}")
    public ResponseEntity<?> getListingById(@PathVariable Long id) {

        return ResponseEntity.ok(vendorList.getListingById(id));
    }

    @GetMapping("/vendors/me/listings")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<?> getMyListings(
            @AuthenticationPrincipal JwtDTO jwtDTO) {

        return ResponseEntity.ok(
                vendorList.getListForVendor(jwtDTO.getUserId()));
    }

    @PostMapping("/vendors/me/listings")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<?> createMyListing(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @RequestBody @Valid VendorListingReq vendorListingReq) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(vendorList.createMyListing(
                        jwtDTO.getUserId(),
                        vendorListingReq));
    }

    @PutMapping("/vendors/me/listings/{id}")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<?> updateMyListing(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long id,
            @RequestBody @Valid VendorListingReq vendorListingReq) {

        return ResponseEntity.ok(
                vendorList.updateMyListing(
                        jwtDTO.getUserId(),
                        id,
                        vendorListingReq));
    }

    @DeleteMapping("/listings/{id}")
    @PreAuthorize("hasAnyRole('VENDOR', 'ADMIN')")
    public ResponseEntity<?> deleteListing(
            @AuthenticationPrincipal JwtDTO jwtDTO,
            @PathVariable Long id) {

        return ResponseEntity.ok(
                vendorList.deleteMyListing(id));
    }

}