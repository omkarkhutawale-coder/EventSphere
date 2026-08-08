package com.eventsphere.service;

import java.util.ArrayList;
import java.util.List;

import org.hibernate.Hibernate;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.eventsphere.repository.BookingRepo;

import com.eventsphere.dto.BookingResponseDTO;
import com.eventsphere.dto.CustomerAdminDTO;
import com.eventsphere.dto.PaymentAdminDTO;
import com.eventsphere.dto.UserDto;
import com.eventsphere.dto.VendorAdminDto;
import com.eventsphere.entities.Booking;
import com.eventsphere.entities.Customer;
import com.eventsphere.entities.Payment;
import com.eventsphere.entities.User;
import com.eventsphere.entities.Vendor;
import com.eventsphere.exception.ResourceNotFoundException;
import com.eventsphere.repository.CustomerRepo;
import com.eventsphere.repository.PaymentRepo;
import com.eventsphere.repository.UserRepository;
import com.eventsphere.repository.VendorRepo;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@Transactional
@AllArgsConstructor
@Slf4j
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final VendorRepo vendorRepo;
    private final CustomerRepo customerRepo;
    private final ModelMapper modelMapper;
    private final PaymentRepo paymentRepo;
    private final BookingRepo bookingRepo;

    @Override
    public List<UserDto> getAllUsers() {

        List<User> userList = userRepository.findAll();
        List<UserDto> list = new ArrayList<>();

        for (User user : userList) {
            UserDto dto = modelMapper.map(user, UserDto.class);
            dto.setFullName(user.getFullName());
            dto.setEmail(user.getEmail());
            dto.setPhone(user.getPhone());
            dto.setRole(user.getRole() != null ? user.getRole().name() : null);
            dto.setDeleted(user.isDeleted());
            dto.setActive(!user.isDeleted());
            list.add(dto);
        }

        return list;
    }

    @Override
    public List<VendorAdminDto> getVendorList() {

        List<Vendor> vendorList = vendorRepo.findAll();
        List<VendorAdminDto> list = new ArrayList<>();

        for (Vendor vendor : vendorList) {

            VendorAdminDto dto = new VendorAdminDto();

            dto.setId(vendor.getId());
            if (vendor.getUser() != null) {
                dto.setEmail(vendor.getUser().getEmail());
            }
            dto.setBizname(vendor.getBusinessName());
            if (vendor.getCategory() != null) {
                dto.setCategory(vendor.getCategory().getName());
            }
            dto.setCity(vendor.getCity());
            dto.setState(vendor.getState());
            dto.setAvail(vendor.isAvailable());

            list.add(dto);
        }

        return list;
    }

    @Override
    public List<CustomerAdminDTO> getAllCustomers() {

        List<Customer> customerList = customerRepo.findAll();
        List<CustomerAdminDTO> list = new ArrayList<>();

        for (Customer customer : customerList) {

            CustomerAdminDTO dto = new CustomerAdminDTO();

            dto.setId(customer.getId());
            if (customer.getUser() != null) {
                dto.setEmail(customer.getUser().getEmail());
                dto.setFullname(customer.getUser().getFullName());
                dto.setPhone(customer.getUser().getPhone());
                dto.setDeleted(customer.getUser().isDeleted());
            }

            dto.setAddr(customer.getAddr());
            dto.setCity(customer.getCity());
            dto.setState(customer.getState());

            list.add(dto);
        }

        return list;
    }

    @Override
    public List<BookingResponseDTO> getAllBookings() {

    	List<Booking> bookingList = bookingRepo.findAll();
        List<BookingResponseDTO> list = new ArrayList<>();

        for (Booking booking : bookingList) {

            BookingResponseDTO dto = new BookingResponseDTO();

            dto.setId(booking.getId());
            dto.setEventDate(booking.getEventdate());
            dto.setBookingDate(booking.getBookdate());
            dto.setStatus(booking.getStatus().name());
            dto.setAmt(booking.getAmt());

            // Listing Details
            if (booking.getList() != null) {
                dto.setListingId(booking.getList().getId());
                dto.setListingTitle(booking.getList().getTitle());
                dto.setListingPrice(booking.getList().getPrice());
            }

            // Vendor Details
            if (booking.getVendor() != null) {
                dto.setVendorId(booking.getVendor().getId());
                dto.setVendorBizname(booking.getVendor().getBusinessName());
                dto.setVendorCity(booking.getVendor().getCity());
                dto.setVendorState(booking.getVendor().getState());
            }

            // Customer Details
            if (booking.getCust() != null && booking.getCust().getUser() != null) {
                dto.setCustomerId(booking.getCust().getId());
                dto.setCustomerName(booking.getCust().getUser().getFullName());
                dto.setCustomerCity(booking.getCust().getCity());
            }

            list.add(dto);
        }

        return list;
    }

    @Override
    public List<PaymentAdminDTO> getAllPayments() {

        List<Payment> paymentList = paymentRepo.findAll();
        List<PaymentAdminDTO> list = new ArrayList<>();

        for (Payment payment : paymentList) {

            Hibernate.initialize(payment.getBooking());

            PaymentAdminDTO dto = new PaymentAdminDTO();

            dto.setId(payment.getId());
            dto.setAmt(payment.getAmount());
            dto.setStatus(payment.getStatus() != null ? payment.getStatus().name() : "SUCCESS");
            dto.setMode(payment.getMode() != null ? payment.getMode().name() : null);
            dto.setTxnid(payment.getTransactionId());
            dto.setPaydate(payment.getPaymentDate());

            if (payment.getBooking() != null) {
                dto.setBookingId(payment.getBooking().getId());
                dto.setBookingStatus(payment.getBooking().getStatus() != null ? payment.getBooking().getStatus().name() : null);
            }

            list.add(dto);
        }

        return list;
    }

    public User getUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User", "id", id));
    }

    @Override
    public boolean toggleUserDeleted(Long userId) {

        log.info("Admin toggling deleted status for user : {}", userId);

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User", "id", userId));

        user.setDeleted(!user.isDeleted());

        userRepository.save(user);

        log.info("User {} deleted status : {}", userId, user.isDeleted());

        return user.isDeleted();
    }

    @Override
    public void deleteUser(Long userId) {
        log.info("Admin deleting user with id: {}", userId);
        try {
            userRepository.deleteById(userId);
        } catch (Exception e) {
            log.warn("Soft deleting user {} due to active bookings/references: {}", userId, e.getMessage());
            User u = userRepository.findById(userId).orElse(null);
            if (u != null) {
                u.setDeleted(true);
                userRepository.save(u);
            }
        }
    }
}