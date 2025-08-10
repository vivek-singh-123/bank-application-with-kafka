import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import "./FormPage.css";

function AccountCreationForm() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();


  const [termsDisabled, setTermsDisabled] = useState(true); // Disable terms initially

  // Watch all fields
  const watchFields = watch();

  // Validate file size
  const validateFileSize = (file) => {
    if (file && file[0]?.size > 2 * 1024 * 1024) {
      return "File size cannot exceed 2MB";
    }
    return true;
  };

  // Check form validity to enable Terms & Conditions
  const checkFormValid = () => {
   /* const nameValid = /^[A-Za-z\s]+$/.test(watchFields.firstName || "");
    const middleNameValid = /^[A-Za-z\s]*$/.test(watchFields.middleName || "");
    const lastNameValid = /^[A-Za-z\s]+$/.test(watchFields.lastName || "");
    const fatherNameValid = /^[A-Za-z\s]+$/.test(watchFields.fatherName || "");
    const motherNameValid = /^[A-Za-z\s]+$/.test(watchFields.motherName || "");
    const aadhaarValid = /^[0-9]{12}$/.test(watchFields.aadhaar || "");
    const panValid = /^[A-Z0-9]{10}$/.test(watchFields.pan || "");
    const nomineeValid = watchFields.nominee;*/

    const filesValid = [
      watchFields.fileAadhaar &&
        validateFileSize(watchFields.fileAadhaar) === true,
      watchFields.filePan && validateFileSize(watchFields.filePan) === true,
      watchFields.fileBank && validateFileSize(watchFields.fileBank) === true,
    ].every(Boolean);

    /*const allValid =
      nameValid &&
      middleNameValid &&
      lastNameValid &&
      fatherNameValid &&
      motherNameValid &&
      aadhaarValid &&
      panValid &&
      nomineeValid &&
      filesValid &&
      watchFields.accountType;*/

      const allValid = true;
     

    setTermsDisabled(!allValid);
  };

  const onSubmit = async (data) => {
    // Create FormData to send to backend
    const formData = new FormData();
    formData.append("accountType", data.accountType);
    formData.append("firstName", data.firstName);
    formData.append("middleName", data.middleName || ""); // optional
    formData.append("lastName", data.lastName);
    formData.append("emailId",data.emailId);
    formData.append("fatherName", data.fatherName);
    formData.append("motherName", data.motherName);
    formData.append("aadhaar", data.aadhaar);
    formData.append("pan", data.pan);
    formData.append("nominee", data.nominee);
    
    // Append files
    // formData.append("fileAadhaar", data.fileAadhaar[0]);
    // formData.append("filePan", data.filePan[0]);
    // formData.append("fileBank", data.fileBank[0]);



    const username = "user";
    const password = "16b9595e-d1e8-4004-9b42-ef2489597a24";
    const encodedCredentials = btoa(`${username}:${password}`);

    console.log("data appended");

    try {
      const response = await axios.post("http://localhost:8081/api/accounts/addAccount", formData, {
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Basic ${encodedCredentials}`

        },
      });
      console.log("Response:", response.data);
      alert("Account Creation process started");
    } catch (error) {
      console.log("Heere")
      console.error("Error:", error.response?.data || error.message);
      alert("Err occured")
    }
  };

  return (
    <div className="form-container">
      <h2>Account Creation Form</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label>Account Type:</label>
        <select
          {...register("accountType", { required: "Account type is required" })}
          onChange={checkFormValid}
        >
          <option value="">Select Account Type</option>
          <option value="salary">Salary</option>
          <option value="savings">Savings</option>
          <option value="current">Current</option>
        </select>
        {errors.accountType && (
          <span className="error">{errors.accountType.message}</span>
        )}



        {/* Full Name */}
        <label>First Name:</label>
        <input
          type="text"
          {...register("firstName", {
            required: "First name is required",
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "Only alphabets are allowed",
            }
          })}
          onBlur={checkFormValid}
        />
        {errors.firstName && (
          <span className="error">{errors.firstName.message}</span>
        )}

        <label>Middle Name:</label>
        <input
          type="text"
          {...register("middleName", {
            pattern: {
              value: /^[A-Za-z\s]*$/,
              message: "Only alphabets are allowed",
            },
          })}
          onBlur={checkFormValid}
        />

        <label>Last Name:</label>
        <input
          type="text"
          {...register("lastName", {
            required: "Last name is required",
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "Only alphabets are allowed",
            },
          })}
          onBlur={checkFormValid}
        />
        {errors.lastName && (
          <span className="error">{errors.lastName.message}</span>
        )}

        <label>Email Id:</label>
        <input type="email"
          {...register("emailId",{
            required:"Email Id is required",
            pattern:{
              value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message:"Invalid email format"
            }
          })}
          onBlur={checkFormValid}
        />
        {errors.emailId && (
          <span className="error">{errors.emailId.message}</span>
        )}


        {/* Parent Details */}  
        <label>Father's Name:</label>
        <input
          type="text"
          {...register("fatherName", {
            required: "Father's name is required",
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "Only alphabets are allowed",
            },
          })}
          onBlur={checkFormValid}
        />

        <label>Mother's Name:</label>
        <input
          type="text"
          {...register("motherName", {
            required: "Mother's name is required",
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: "Only alphabets are allowed",
            },
          })}
          onBlur={checkFormValid}
        />

        {/* Aadhaar Details */}
        <label>Aadhaar Number:</label>
        <input
          type="text"
          maxLength="12"
          {...register("aadhaar", {
            required: "Aadhaar number is required",
           /* pattern: {
              value: /^[0-9]{12}$/,
              message: "12-digit Aadhaar number only",
            },*/
          })}
          onBlur={checkFormValid}
        />

        {/* <label>Upload Aadhaar Supporting Document:</label>
        <input
          type="file"
          {...register("fileAadhaar", {
            required: "File is required",
            validate: validateFileSize,
          })}
          onChange={checkFormValid}
        />
        {errors.fileAadhaar && (
          <span className="error">{errors.fileAadhaar.message}</span>
        )} */}

        {/* PAN Details */}
        <label>PAN Number:</label>
        <input
          type="text"
          {...register("pan", {
            required: "PAN is required",
            pattern: { value: /^[A-Z0-9]{10}$/, message: "10-digit PAN only" },
          })}
          onBlur={checkFormValid}
        />

        {/* <label>Upload PAN Supporting Document:</label>
        <input
          type="file"
          {...register("filePan", {
            required: "File is required",
            validate: validateFileSize,
          })}
          onChange={checkFormValid}
        /> */}

        {/* Upload Bank Check */}
        {/* <label>Upload Bank Check Leaf:</label>
        <input
          type="file"
          {...register("fileBank", {
            required: "File is required",
            validate: validateFileSize,
          })}
          onChange={checkFormValid}
        /> */}

        {/* Nominee Details */}
        <label>Nominee Details:</label>
        <input
          type="text"
          {...register("nominee", {
            required: "Nominee details are required"
          })}
          onBlur={checkFormValid}
        />

        {/* Terms and Conditions */}
        <div className="checkbox-container">
          <input type="checkbox" id="terms" disabled={termsDisabled} />
          <label htmlFor="terms">I accept the Terms and Conditions</label>
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={isSubmitting}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default AccountCreationForm;
