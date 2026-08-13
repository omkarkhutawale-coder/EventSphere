package com.eventsphere.service;

import java.util.List;

import com.eventsphere.dto.VendorListDto;
import com.eventsphere.dto.VendorListingReq;
import com.eventsphere.dto.VendorListingVendorRes;

public interface VendorList {

    List<VendorListDto> getVendorList(String location, Long catId);

    List<VendorListingVendorRes> getListForVendor(Long userId);

    String createMyListing(Long userId, VendorListingReq dto);

    String updateMyListing(Long userId, Long id, VendorListingReq dto);

    String deleteMyListing(Long listingId);

    VendorListDto getListingById(Long id);

}