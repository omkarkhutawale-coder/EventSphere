package com.eventsphere.service;

import java.util.List;

import com.eventsphere.dto.BookingResponseDTO;
import com.eventsphere.dto.CustomerAdminDTO;
import com.eventsphere.dto.PaymentAdminDTO;
import com.eventsphere.dto.UserDto;
import com.eventsphere.dto.VendorAdminDto;

public interface AdminService {

    List<UserDto> getAllUsers();

    List<VendorAdminDto> getVendorList();

    List<CustomerAdminDTO> getAllCustomers();

    List<BookingResponseDTO> getAllBookings();

    List<PaymentAdminDTO> getAllPayments();

    boolean toggleUserDeleted(Long userId);

    void deleteUser(Long userId);

}