package com.eventsphere.service;

import com.eventsphere.dto.ContactRequestDTO;

public interface ContactService {

    String sendMessage(ContactRequestDTO dto);

}