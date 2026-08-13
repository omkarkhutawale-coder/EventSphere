package com.eventsphere.payment;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PaymentServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(PaymentServiceApplication.class, args);
        System.out.println("=================================================");
        System.out.println("💳 EventSphere Payment Microservice Up on Port 8081");
        System.out.println("=================================================");
    }
}
