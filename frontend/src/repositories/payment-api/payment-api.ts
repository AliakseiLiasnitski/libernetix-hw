import axios from 'axios';
import { config } from '../../config';

export const paymentApi = axios.create({
  baseURL: `${config.PAYMENT_API_URL}/api/${config.PAYMENT_API_VERSION}` || 'http://localhost:3001/api/v1',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
});
