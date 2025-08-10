package com.myproject;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.kafka.annotation.EnableKafka;


@SpringBootApplication
@EnableKafka
public class MyProjectStarter {

    public static void main(String[] args) {
        SpringApplication.run(MyProjectStarter.class, args);
    }
}