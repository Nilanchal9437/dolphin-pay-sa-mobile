import axios from "axios";

const mvnxAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MVNX_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "x-subscription-key": process.env.NEXT_PUBLIC_MVNX_SUBSCRIPTION_KEY,
  },
});

export default mvnxAxios;
