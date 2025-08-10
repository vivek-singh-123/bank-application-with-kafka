package com.myproject.model;
import jakarta.persistence.*;

@Entity
public class AccountHolder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String accountType;
    private String firstName;
    private String middleName;
    private String lastName;

    @Column(name="email_id")
    private String emailId;

    private String fatherName;
    private String motherName;
    private String aadhaar;
    private String pan;
    private String nominee;
    @Column(name="user_id")
    private String userId;
    private String password;
    private boolean isFirstTimeUser=true;


    @Lob
    @Column(name = "aadhaar_doc", columnDefinition = "LONGBLOB")
    private byte[] aadhaarDoc;


    public String getEmailId() {
        return emailId;
    }
    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }


    @Lob
    @Column(name = "pan_doc", columnDefinition = "LONGBLOB")
    private byte[] panDoc;

    @Lob
    @Column(name = "bank_doc", columnDefinition = "LONGBLOB")
    private byte[] bankDoc;

    // Getters and setters
    public Long getId() { return id; }
    public String getAccountType() { return accountType; }
    public void setAccountType(String accountType) { this.accountType = accountType; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getMiddleName() { return middleName; }
    public void setMiddleName(String middleName) { this.middleName = middleName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getFatherName() { return fatherName; }
    public void setFatherName(String fatherName) { this.fatherName = fatherName; }

    public String getMotherName() { return motherName; }
    public void setMotherName(String motherName) { this.motherName = motherName; }

    public String getAadhaar() { return aadhaar; }
    public void setAadhaar(String aadhaar) { this.aadhaar = aadhaar; }

    public String getPan() { return pan; }
    public void setPan(String pan) { this.pan = pan; }

    public String getNominee() { return nominee; }
    public void setNominee(String nominee) { this.nominee = nominee; }

    public byte[] getAadhaarDoc() { return aadhaarDoc; }
    public void setAadhaarDoc(byte[] aadhaarDoc) { this.aadhaarDoc = aadhaarDoc; }

    public byte[] getPanDoc() { return panDoc; }
    public void setPanDoc(byte[] panDoc) { this.panDoc = panDoc; }

    public byte[] getBankDoc() { return bankDoc; }
    public void setBankDoc(byte[] bankDoc) { this.bankDoc = bankDoc; }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getUserId() {
        return userId;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPassword(){
        return password;
    }

    public boolean isFirstTimeUser() {
        return isFirstTimeUser;
    }

    public void setFirstTimeUser(boolean firstTimeUser) {
        isFirstTimeUser = firstTimeUser;
    }
}

