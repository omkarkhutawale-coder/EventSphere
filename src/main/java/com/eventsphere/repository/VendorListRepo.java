package com.eventsphere.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.eventsphere.dto.VendorListDto;
import com.eventsphere.dto.VendorListingVendorRes;
import com.eventsphere.entities.VendorListing;

public interface VendorListRepo extends JpaRepository<VendorListing, Long> {

    @Query("""
            SELECT new com.eventsphere.dto.VendorListDto(
                l.id,
                l.title,
                l.description,
                l.price,
                l.vendor.id,
                l.vendor.businessName,
                l.vendor.city,
                l.vendor.category.name,
                l.photoUrl
            )
            FROM VendorListing l
            WHERE (?1 IS NULL OR ?1 = '' OR LOWER(l.vendor.city) LIKE LOWER(CONCAT('%', ?1, '%')))
              AND (?2 IS NULL OR l.vendor.category.id = ?2)
              AND l.deleted = false
            ORDER BY l.price ASC
            """)
    List<VendorListDto> getVendorList(String city, Long catId);

    @Query("""
            SELECT new com.eventsphere.dto.VendorListingVendorRes(
                l.id,
                l.title,
                l.description,
                l.price,
                l.photoUrl,
                l.vendor.user.id
            )
            FROM VendorListing l
            WHERE l.vendor.user.id = ?1
              AND l.deleted = false
            """)
    List<VendorListingVendorRes> getListForVendor(Long userId);

    VendorListing findByIdAndVendorUserIdAndDeletedFalse(Long id, Long userId);

    @Query("""
            SELECT l
            FROM VendorListing l
            WHERE l.id = ?1
              AND l.deleted = false
            """)
    Optional<VendorListing> findActiveById(Long id);
}