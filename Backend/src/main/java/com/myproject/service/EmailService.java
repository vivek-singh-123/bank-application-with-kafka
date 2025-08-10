package com.myproject.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    @Autowired
    private JavaMailSender mailSender;
    
    public void sendCredentials(String toEmail, String userId, String password){
        SimpleMailMessage message=new SimpleMailMessage();
        message.setFrom("mandeepkakkar2003@gmail.com");
        message.setTo(toEmail);
        message.setSubject("Your Account Details");
        message.setText("Your User ID: " + userId + "\nYour Password: " + password);


        mailSender.send(message);
    }
}
