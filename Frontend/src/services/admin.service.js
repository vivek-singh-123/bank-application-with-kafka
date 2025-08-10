// src/services/admin.service.js
import api from "./api";

const getMetrics = () =>
  api.get("/api/admin/metrics").then(res => res.data);

export default {
  getMetrics
};
