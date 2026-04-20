import axios from 'axios';
import config from '../config.js';

const { BASE_URL, API_KEY, TOKEN } = config;

// Axios instance → base URL + auth params
const api = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY,
    token: TOKEN,
  },
});

export default api;