import axios from "axios";
import { API_BASE_URL } from '../../config/api';

export function getSearchQuery(input) {

    const config = {
      headers: {
        "Content-type": "application/json",
      },
      withCredentials: true,
    };
  
    return axios.get(`${API_BASE_URL}/search?q=${input}`, config);
  }
    
  