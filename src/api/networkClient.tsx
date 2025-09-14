import { API } from '../utils/constants';
import axios from 'axios';

export const networkClient = axios.create({
  baseURL: API.BASE_URL,
  params: {
    apiKey: API.API_KEY,
    country: API.COUNTRY,
  },
  headers: {
    'Content-Type': 'application/json',
  },
});
