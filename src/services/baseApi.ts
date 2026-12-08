import axios from 'axios';

const baseApi = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export default baseApi;
