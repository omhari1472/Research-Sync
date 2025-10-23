import axios from "axios";

export function getSearchQuery(input) {

    const config = {
      headers: {
        "Content-type": "application/json",
      },
      withCredentials: true,
    };
  
    return axios.get(`http://localhost:8080/api/v1/search?q=${input}`, config);
  }
    
  