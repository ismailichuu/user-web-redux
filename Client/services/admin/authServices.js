import axios from "axios";
import { toast } from "react-toastify";

const baseURL = import.meta.env.VITE_API_BASE_URL;

async function loginApi(formData) {
  const res = await axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/admin/api/login`,
    formData,
    { withCredentials: true }
  );
  return res.data;
}

async function logoutApi() {
    try {
        await axios.post(`${baseURL}/admin/api/logout`, {}, { withCredentials: true });
    } catch (error) {
        toast.error('logout error');
        console.log(error);
    }
}

export {
    logoutApi,
    loginApi,
}