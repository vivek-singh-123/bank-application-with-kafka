package com.myproject.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.myproject.model.AccountHolder;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;


public interface AccountRepository extends JpaRepository<AccountHolder, Long> {
    AccountHolder findByUserId(String userId);

    @Modifying
    @Query("UPDATE AccountHolder a SET a.isFirstTimeUser = :flag WHERE a.userId = :userId")
    void updateFirstTimeUserFlag(@Param("userId") String userId, @Param("flag") boolean flag);

    AccountHolder findByUserIdAndPasswordAndAadhaar(String userId, String password, String aadhaar);

}

