import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyapi.online/api"
});

export const fetchMovies = () => API.get("/movies");
