import axios from "axios";
import { toast } from "react-toastify";

const baseURL = import.meta.env.VITE_API_BASE_URL;

async function logoutApi() {
    try {
        await axios.post(`${baseURL}/api/logout`, {}, { withCredentials: true });
    } catch (err) {
        toast.error('logout error');
        console.log(err);
    }
}

async function signupApi(formData) {
    const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/signup`, formData,
        { withCredentials: true })
    return res.data;
}

async function loginApi(formData) {
    const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/login`, formData, 
        { withCredentials: true });
    return res.data;
}

export {
    logoutApi,
    signupApi,
    loginApi
}