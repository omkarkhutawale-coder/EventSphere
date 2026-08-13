package com.eventsphere.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.entities.Customer;
import com.eventsphere.entities.Role;
import com.eventsphere.entities.ServiceCategory;
import com.eventsphere.entities.User;
import com.eventsphere.entities.Vendor;
import com.eventsphere.entities.VendorListing;
import com.eventsphere.repository.CustomerRepo;
import com.eventsphere.repository.ServiceCatRepo;
import com.eventsphere.repository.UserRepo;
import com.eventsphere.repository.VendorListRepo;
import com.eventsphere.repository.VendorRepo;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@AllArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepo userRepo;
    private final ServiceCatRepo serviceCatRepo;
    private final VendorRepo vendorRepo;
    private final CustomerRepo customerRepo;
    private final VendorListRepo vendorListRepo;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        log.info("Checking database initialization...");

        // 1. Seed Categories if missing
        seedCategoryIfMissing("Photography", "Professional Event Photographers & Videographers");
        seedCategoryIfMissing("Catering", "Exquisite Food, Beverage & Dining Services");
        seedCategoryIfMissing("Decoration", "Theme Floral, Stage & Venue Decor");
        seedCategoryIfMissing("DJ & Sound", "Concert Level Audio, DJ & Lighting");
        seedCategoryIfMissing("Venue & Banquets", "Luxury Banquet Halls & Lawns");
        seedCategoryIfMissing("Birthday Planner", "Party Setup, Games & Magicians");
        seedCategoryIfMissing("Wedding Planner", "Full Marriage Planning & Coordination");
        seedCategoryIfMissing("Party Organizer", "Corporate Events, Seminars & Parties");

        // 2. Seed Admin User if none exists
        if (!userRepo.existsByEmail("admin@eventsphere.com")) {
            log.info("Seeding default Super Admin user...");
            User admin = new User();
            admin.setFullName("Super Admin");
            admin.setEmail("admin@eventsphere.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setPhone("9999999999");
            admin.setRole(Role.ROLE_ADMIN);
            admin.setDeleted(false);
            userRepo.save(admin);
        }

        // 3. Seed Sample Vendor & Customer if no vendor exists
        if (vendorRepo.count() == 0 && !userRepo.existsByEmail("starlight@studio.com")) {
            log.info("Seeding sample Vendor & Listing...");

            ServiceCategory photoCat = serviceCatRepo.findAll().stream()
                    .filter(c -> c.getName().equalsIgnoreCase("Photography"))
                    .findFirst()
                    .orElse(null);

            if (photoCat != null) {
                User vendorUser = new User();
                vendorUser.setFullName("Starlight Studio");
                vendorUser.setEmail("starlight@studio.com");
                vendorUser.setPassword(passwordEncoder.encode("vendor123"));
                vendorUser.setPhone("9876543210");
                vendorUser.setRole(Role.ROLE_VENDOR);
                vendorUser.setDeleted(false);
                vendorUser = userRepo.save(vendorUser);

                Vendor vendor = new Vendor();
                vendor.setUser(vendorUser);
                vendor.setBusinessName("Starlight Cine Studio");
                vendor.setAddress("FC Road, Deccan");
                vendor.setCity("Pune");
                vendor.setState("Maharashtra");
                vendor.setCategory(photoCat);
                vendor.setAvailable(true);
                vendor.setDeleted(false);
                vendor = vendorRepo.save(vendor);

                VendorListing listing = new VendorListing();
                listing.setVendor(vendor);
                listing.setTitle("Royal Wedding & Event Photography");
                listing.setDescription("Complete 4K Cinematic Video & High-Res Photography package for weddings and large grand celebrations.");
                listing.setPrice(java.math.BigDecimal.valueOf(45000));
                listing.setPhotoUrl("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80");
                listing.setDeleted(false);
                vendorListRepo.save(listing);
            }
        }

        if (customerRepo.count() == 0 && !userRepo.existsByEmail("rahul@gmail.com")) {
            log.info("Seeding sample Customer...");
            User custUser = new User();
            custUser.setFullName("Rahul Sharma");
            custUser.setEmail("rahul@gmail.com");
            custUser.setPassword(passwordEncoder.encode("customer123"));
            custUser.setPhone("9123456789");
            custUser.setRole(Role.ROLE_CUSTOMER);
            custUser.setDeleted(false);
            custUser = userRepo.save(custUser);

            Customer customer = new Customer();
            customer.setUser(custUser);
            customer.setCity("Mumbai");
            customer.setAddr("Andheri West");
            customer.setState("Maharashtra");
            customer.setDeleted(false);
            customerRepo.save(customer);
        }

        log.info("Database initialization completed successfully.");
    }

    private void seedCategoryIfMissing(String name, String description) {
        if (!serviceCatRepo.existsByNameIgnoreCase(name)) {
            ServiceCategory category = new ServiceCategory();
            category.setName(name);
            category.setDescription(description);
            category.setDeleted(false);
            serviceCatRepo.save(category);
            log.info("Seeded category: {}", name);
        }
    }

    private void createCategory(String name, String description) {
        ServiceCategory category = new ServiceCategory();
        category.setName(name);
        category.setDescription(description);
        category.setDeleted(false);
        serviceCatRepo.save(category);
    }
}
