"use server";

import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

axiosInstance.interceptors.response.use(
  (response) => response.data.data,
  (err) => {
    const data = err?.response?.data;
    const message =
      data?.error?.message ||
      data?.message ||
      data?.title ||
      (err?.code === "ECONNREFUSED" ? "API Caida" : "Error");

    return Promise.reject(new Error(message));
  }
);
