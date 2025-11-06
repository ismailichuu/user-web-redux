import axios from "axios";

async function verifyToken() {
    const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/admin/api/refresh`, {}, {
        withCredentials: true,
    })

    return res;
}

export default verifyToken;