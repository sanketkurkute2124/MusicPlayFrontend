// import axios from 'axios';

// const api=axios.create({
//     baseURL:'http://localhost:7169/api'
// });
// export const getAllSongs=() =>api.get('/Songs');

import axios from "axios";

const api = axios.create({
    baseURL: "https://musicplay-jhpn.onrender.com/api"
});

export const getAllSongs = () => api.get("/Songs");