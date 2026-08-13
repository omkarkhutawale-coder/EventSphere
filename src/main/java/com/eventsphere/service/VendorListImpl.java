package com.eventsphere.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.dto.VendorListDto;
import com.eventsphere.dto.VendorListingReq;
import com.eventsphere.dto.VendorListingVendorRes;
import com.eventsphere.entities.Vendor;
import com.eventsphere.entities.VendorListing;
import com.eventsphere.exception.ResourceNotFoundException;
import com.eventsphere.repository.VendorListRepo;
import com.eventsphere.repository.VendorRepo;

import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class VendorListImpl implements VendorList {

    private final VendorListRepo vendorListRepo;
    private final VendorRepo vendorRepo;
    private final ModelMapper mapper;

    @Override
    public List<VendorListDto> getVendorList(String location, Long catid) {
        return vendorListRepo.getVendorList(location, catid);
    }

    @Override
    public List<VendorListingVendorRes> getListForVendor(Long userId) {
        return vendorListRepo.getListForVendor(userId);
    }

    @Override
    public String createMyListing(Long userId, VendorListingReq dto) {

        Vendor vendor = vendorRepo.findByUserIdAndDeletedFalse(userId);

        if (vendor == null) {
            throw new ResourceNotFoundException("Vendor not found");
        }

        VendorListing listing = mapper.map(dto, VendorListing.class);

        listing.setId(null);
        listing.setVendor(vendor);
        listing.setDeleted(false);

        vendorListRepo.save(listing);

        return "added";
    }

    @Override
    public String updateMyListing(Long userId, Long id, VendorListingReq dto) {

        VendorListing listing = vendorListRepo
                .findByIdAndVendorUserIdAndDeletedFalse(id, userId);

        if (listing == null) {
            throw new ResourceNotFoundException("Listing not found");
        }

        listing.setTitle(dto.getTitle());
        listing.setDescription(dto.getDescription());
        listing.setPrice(dto.getPrice());
        listing.setPhotoUrl(dto.getPhotoUrl());

        vendorListRepo.save(listing);

        return "updated";
    }

    @Override
    public String deleteMyListing(Long listId) {

        VendorListing listing = vendorListRepo.findById(listId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Listing not found"));

        listing.setDeleted(true);

        vendorListRepo.save(listing);

        return "deleted";
    }

    @Override
    public VendorListDto getListingById(Long id) {

        VendorListing listing = vendorListRepo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Listing not found"));

        VendorListDto dto = new VendorListDto();

        dto.setId(listing.getId());
        dto.setTitle(listing.getTitle());
        dto.setDescription(listing.getDescription());
        dto.setPrice(listing.getPrice());
        dto.setPhotoUrl(listing.getPhotoUrl());

        if (listing.getVendor() != null) {
            dto.setVendorId(listing.getVendor().getId());
            dto.setVendorName(listing.getVendor().getBusinessName() != null ? listing.getVendor().getBusinessName() : (listing.getVendor().getUser() != null ? listing.getVendor().getUser().getFullName() : "Vendor"));
            dto.setCity(listing.getVendor().getCity());
            if (listing.getVendor().getCategory() != null) {
                dto.setCategoryName(listing.getVendor().getCategory().getName());
            }
        }

        return dto;
    }
}