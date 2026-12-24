import axios from "axios";
import { BASE_URL } from "./url";


const axioxInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 3000,
    withCredentials: true,
});

// Add a request interceptor
axioxInstance.interceptors.request.use(
    function (config) {
        // Do something before request is sent
        return config;
    },
    function (error) {
        // Do something with request error
        return Promise.reject(error);
    }
);

// Add a response interceptor
axioxInstance.interceptors.response.use(
    function (response) {
        // Any status code that lie within the range of 2xx cause this function to trigger
        // Do something with response data
        return response;
    },
    async function (error) {
        // Any status codes that falls outside the range of 2xx cause this function to trigger
        // Do something with response error

        if (error?.response && error?.response?.status == 401) {
            await axios.get(BASE_URL + 'user/generateNewTokens', { withCredentials: true })
        }


        return Promise.reject(error);
    }
);

export default axioxInstance


