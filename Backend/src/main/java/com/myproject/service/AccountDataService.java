package com.myproject.service;


import com.myproject.model.Account;
import com.myproject.repository.AccountRepoDummyData;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountDataService {

    @Autowired
    private AccountRepoDummyData repo;

    public List<Account> list() {
        long startTime=System.currentTimeMillis();
        List<Account> data= repo.findAll();
        long endTime=System.currentTimeMillis();
        long timeTaken=endTime-startTime;
        System.out.println(timeTaken);

        return data;
    }

}
