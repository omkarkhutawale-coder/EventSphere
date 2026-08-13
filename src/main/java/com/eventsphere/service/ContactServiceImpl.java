package com.eventsphere.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventsphere.dto.ContactRequestDTO;
import com.eventsphere.entities.ContactMessage;
import com.eventsphere.repository.ContactMessageRepository;

import lombok.AllArgsConstructor;

@Service
@Transactional
@AllArgsConstructor
public class ContactServiceImpl implements ContactService {

    private final ContactMessageRepository repository;
    private final JavaMailSender mailSender;

    private static final String ADMIN_EMAIL =
            "swaraj.bobade7931@gmail.com";

    private static final String FROM_EMAIL =
            "swaraj.bobade7931@gmail.com";

    @Override
    public String sendMessage(ContactRequestDTO dto) {

        // 1. Save contact message in database
        ContactMessage contact = new ContactMessage();

        contact.setName(dto.getName());
        contact.setEmail(dto.getEmail());
        contact.setPhoneNumber(dto.getPhoneNumber());
        contact.setRole(dto.getRole());
        contact.setSubject(dto.getSubject());
        contact.setMessage(dto.getMessage());

        repository.save(contact);

        // 2. Create email
        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(ADMIN_EMAIL);
        mail.setFrom(FROM_EMAIL);

        mail.setSubject(
                "New EventSphere Contact Inquiry - " +
                (dto.getSubject() != null
                        ? dto.getSubject()
                        : "General Message")
        );

        mail.setText("""
                New EventSphere Contact Inquiry Received

                ----------------------------------------

                Name: %s
                Role: %s
                Email: %s
                Phone: %s

                Subject: %s

                Message:
                %s

                ----------------------------------------
                This message was sent from the EventSphere website.
                """.formatted(
                dto.getName(),
                dto.getRole() != null ? dto.getRole() : "User",
                dto.getEmail(),
                dto.getPhoneNumber() != null
                        ? dto.getPhoneNumber()
                        : "N/A",
                dto.getSubject() != null
                        ? dto.getSubject()
                        : "Inquiry",
                dto.getMessage()
        ));

        // 3. Send email
        try {

            mailSender.send(mail);

            System.out.println(
                    "SUCCESS: Contact email sent to " + ADMIN_EMAIL
            );

        } catch (Exception e) {

            System.err.println(
                    "ERROR: Failed to send contact email"
            );

            e.printStackTrace();

            throw new RuntimeException(
                    "Contact message saved, but email could not be sent.",
                    e
            );
        }

        return "Message sent successfully.";
    }
}