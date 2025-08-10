package com.myproject.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class KafkaTopicConfig {
    public static final String ACCOUNT_TOPIC = "account-events";

    @Bean
    public NewTopic accountEventsTopic() {
        return new NewTopic(ACCOUNT_TOPIC, 1, (short) 1);
    }
}
