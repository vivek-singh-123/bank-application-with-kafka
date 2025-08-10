// src/services/kyc.service.js
import API from './api';

function uploadDocument(type, file) {
  const formData = new FormData();
  formData.append('type', type);
  formData.append('file', file);
  return API.post('/api/kyc/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
}

function getMyDocs() {
  return API.get('/api/kyc/me');
}

function getPending() {
    return API.get('/api/kyc/pending');
  }
  function approveDoc(id) {
    return API.post(`/api/kyc/${id}/approve`);
  }
  function rejectDoc(id) {
    return API.post(`/api/kyc/${id}/reject`);
  }
  
  export default {
    uploadDocument,
    getMyDocs,
    getPending,     
    approveDoc,       
    rejectDoc         
  };
