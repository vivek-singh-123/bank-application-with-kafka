package com.myproject.service;

import com.myproject.kafka.AccountEventsProducer;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.myproject.model.AccountHolder;
import com.myproject.repository.AccountRepository;
import java.security.SecureRandom;
import java.sql.SQLOutput;

@Service
public class AccountService {

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private final AccountRepository repository;

    @Autowired
    private AccountEventsProducer eventsProducer;


    private String generatePassword() {
        int min = 10000000;
        int max = 99999999;
        int randomNumber = (int) (Math.random() * (max - min + 1)) + min;
        return String.valueOf(randomNumber);
    }

    public AccountService(AccountRepository repository) {
        this.repository = repository;
    }

    public AccountHolder saveAccount(AccountHolder accountHolder) {
        if(repository.findByUserId(accountHolder.getEmailId())!=null){
            throw new IllegalArgumentException("Account with email ID " + accountHolder.getEmailId() + " already exists.");
        }
        String Password = generatePassword();
        accountHolder.setUserId(accountHolder.getEmailId());
        accountHolder.setPassword(passwordEncoder.encode(Password));
        AccountHolder saved = repository.save(accountHolder);

        // **publish Kafka event**
        eventsProducer.publishAccountCreated(saved);

        return saved;
    }

    public boolean verifyCredentials(String userId, String password ){
        AccountHolder accountHolder=repository.findByUserId(userId);
        return accountHolder!=null && accountHolder.getPassword().equals(password);
    }

    public AccountHolder findByUserId(String userId) {
        return repository.findByUserId(userId);
    }
    @Transactional
    public void updateFirstTimeUserFlag(String userId, boolean flag) {
        repository.updateFirstTimeUserFlag(userId, flag);
    }

    @Transactional
    public boolean resetPassword(AccountHolder accountHolder, String newPassword) {
        if (accountHolder.getUserId() == null || accountHolder.getPassword() == null || accountHolder.getAadhaar() == null) {
            throw new IllegalArgumentException("User ID, password, and Aadhaar must not be null");
        }
        if (newPassword == null || newPassword.isEmpty()) {
            throw new IllegalArgumentException("New password must not be null or empty");
        }

        AccountHolder acc = repository.findByUserIdAndPasswordAndAadhaar(
                accountHolder.getUserId(),
                accountHolder.getPassword(),
                accountHolder.getAadhaar()
        );
        if (acc == null) {
            System.out.println("No account found for UserId: " + accountHolder.getUserId() +
                    ", Password: " + accountHolder.getPassword() +
                    ", Aadhaar: " + accountHolder.getAadhaar());
            return false;
        }

        acc.setPassword(passwordEncoder.encode(newPassword));
        repository.save(acc);
        return true;
    }

}

