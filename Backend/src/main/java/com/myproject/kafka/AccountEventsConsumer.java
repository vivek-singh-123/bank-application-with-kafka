package com.myproject.kafka;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class AccountEventsConsumer {

    @KafkaListener(topics = "account-events", groupId = "banking-group")
    public void handleAccountEvent(String message) {
        System.out.println("Received account event: " + message);
        // TODO: deserialize JSON and act on it (send email, analytics, etc.)
    }
}
