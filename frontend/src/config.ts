import { EnvConfig } from './types/envConfig.type';

export const config: EnvConfig = {
  PAYMENT_API_URL: process.env.REACT_APP_PAYMENT_API_URL || 'http://localhost:3001',
  PAYMENT_API_VERSION: process.env.REACT_APP_PAYMENT_API_VERSION || 'v1',
  SUCCESS_REDIRECT: process.env.REACT_APP_SUCCESS_REDIRECT || 'https://localhost:3000/success',
  FAILURE_REDIRECT: process.env.REACT_APP_FAILURE_REDIRECT || 'https://localhost:3000/failure',
};