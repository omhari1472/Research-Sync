import axios from 'axios';
import { API_BASE_URL } from '../../config/api';

//updateProfile api
export function updateProfile(form) {

  const config = {
    headers: {
      "Content-type": "multipart/form-data",
    },
    withCredentials: true,
  };

  return axios.post(`${API_BASE_URL}/profile`, form, config);
}
  
//getProfile api
export function getProfile() {

  const config = {
    headers: {
      "Content-type": "multipart/form-data",
    },
    withCredentials: true,
  };

  return axios.get(`${API_BASE_URL}/getProfile`, config);
}
  
