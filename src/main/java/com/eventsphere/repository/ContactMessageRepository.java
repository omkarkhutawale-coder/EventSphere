package com.eventsphere.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventsphere.entities.ContactMessage;

public interface ContactMessageRepository
        extends JpaRepository<ContactMessage, Long> {

}