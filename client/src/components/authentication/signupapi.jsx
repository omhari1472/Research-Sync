import axios from 'axios';
import { API_BASE_URL } from '../../config/api';


//register user
export function registerUserApi(form) {

    const config = {
      headers: {
        "Content-type": "application/json",
      },
      withCredentials: true,
    };
  
    return axios.post(`${API_BASE_URL}/signup`, form, config);
  }
    
  

//login user
export function loginUserApi(form) {

  const config = {
    headers: {
      "Content-type": "application/json",
    },
    withCredentials: true,
  };

  return axios.post(`${API_BASE_URL}/login`, form, config);
}
  
