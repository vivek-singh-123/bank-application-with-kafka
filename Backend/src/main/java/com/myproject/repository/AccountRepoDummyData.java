package com.myproject.repository;

import com.myproject.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AccountRepoDummyData extends JpaRepository<Account, Long> {
    // now Spring Data knows:
    // 1) This is a repository (because it extends JpaRepository)
    // 2) Your entity type is Account (so it’s a managed type)
}
