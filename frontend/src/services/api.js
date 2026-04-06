import axios from 'axios';

// Create a central instance for all your backend calls
const api = axios.create({
  baseURL: 'http://localhost:8080/api', 
});

export default api;