import axios from "axios";
import { mockAxiosAdapter } from "./mockAdapter";

// const API_URL = "https://included-sheepdog-slowly.ngrok-free.app/api/";
const API_URL = "http://localhost:8000/api/";

const API = axios.create({
    baseURL: API_URL,
    headers: {
        'ngrok-skip-browser-warning': 'true',
    },
    adapter: mockAxiosAdapter,
});

export default API;