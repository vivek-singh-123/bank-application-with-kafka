package com.myproject.controller;

import com.myproject.model.Account;
import com.myproject.model.AccountHolder;
import com.myproject.repository.AccountRepoDummyData;
import com.myproject.service.AccountDataService;
import com.myproject.service.AccountService;
import com.myproject.service.EmailService;
import org.apache.kafka.common.errors.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.util.List;


@RestController
@RequestMapping("/api/accounts")
@CrossOrigin(origins = "http://localhost:3000")//UI ka code base jab chalega tab wo dusre port par chalega
public class AccountController {

    @Autowired
    private AccountService service;

    @Autowired
    private EmailService emailService;

    @Autowired
    private AccountDataService serviceData;

    @GetMapping("/list")
    public List<Account> list() {
        return serviceData.list();
    }

//    @GetMapping("/{id}")
//    public Account getById(@PathVariable Long id) {
//        return (Account) repo.findById(id)
//                .orElseThrow(() -> new ResourceNotFoundException(
//                        "Account not found with id " + id));
//    }

    @GetMapping("/server-port")
    public String showPort(HttpServletRequest request) {
        System.out.println(request.getLocalPort());
        return "Response from port: " + request.getLocalPort();
    }


    @PostMapping("/addAccount")
    public AccountHolder createAccount(@RequestBody AccountHolder accountHolder)  {
//        System.out.println(accountHolder);
        service.saveAccount(accountHolder);
        emailService.sendCredentials(
                accountHolder.getEmailId(),
                accountHolder.getUserId(),
                accountHolder.getPassword()
        );
        return accountHolder;
    }

    @PostMapping("/verify-credentials")
    public ResponseEntity<?> verifyCredentials(@RequestBody AccountHolder accountHolder){
        boolean isValid = service.verifyCredentials(accountHolder.getUserId(), accountHolder.getPassword());
        if (isValid) {
            AccountHolder existingAccount = service.findByUserId(accountHolder.getUserId());
            boolean isFirstTimeUser = existingAccount.isFirstTimeUser();
            ResponseEntity<?> response = ResponseEntity.ok(isFirstTimeUser);
            if(isFirstTimeUser) {
                service.updateFirstTimeUserFlag(accountHolder.getUserId(), false);
            }
            return response;
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }


    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody AccountHolder accountHolder,@RequestParam(required = true) String newPassword){
        boolean isReset=service.resetPassword(accountHolder,newPassword);

        if(isReset){
            return ResponseEntity.ok("Success");
        }
        else{
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid");
        }
    }
}