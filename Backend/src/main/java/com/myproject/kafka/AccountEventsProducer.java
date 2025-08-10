package com.myproject.kafka;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.myproject.model.AccountHolder;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class AccountEventsProducer {
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public AccountEventsProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishAccountCreated(AccountHolder accountHolder) {
        try {
            String payload = objectMapper.writeValueAsString(accountHolder);
            kafkaTemplate.send("account-events", accountHolder.getUserId(), payload);
        } catch (JsonProcessingException e) {
            // handle or log
            e.printStackTrace();
        }
    }
}
