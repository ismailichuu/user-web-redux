import axios from "axios";
import { toast } from "react-toastify";
import { verify } from "../../src/redux/middlewares/admin/verifyMiddlware";

const baseUrl = import.meta.env.VITE_API_BASE_URL;

async function fetchUsersApi({ page = 1, limit = 5, search = "" }, controller) {
  const token = localStorage.getItem('accessTokenAdmin');
  const res = await axios.get(
    `${baseUrl}/admin/api/users`,
    {
      signal: controller.signal,
      params: { page, limit, search },
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${token}`
      }

    },
  );
  return res.data;
}

async function addUserApi(formData) {
  const token = localStorage.getItem('accessTokenAdmin');
  const res = await axios.post(`${baseUrl}/admin/api/user`, formData, {
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.data;
}

async function deleteUserApi(id) {
  const token = localStorage.getItem('accessTokenAdmin');
  const res = await axios.delete(`${baseUrl}/admin/api/user?id=${id}`, {
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${token}`,
    }
  });

  return res.data;
}

async function editUserApi(formData) {
  const token = localStorage.getItem('accessTokenAdmin');
  const res = await axios.put(`${baseUrl}/admin/api/user`, formData, {
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": 'multipart/form-data'
    }
  })

  return res.data;
}

async function fetchUserDetailsApi(id, dispatch) {
  try {
    const token = localStorage.getItem("accessTokenAdmin");

    if (!token) {
      throw new Error("Unauthorized: No token found");
    }

    const res = await axios.get(`${baseUrl}/admin/api/user/${id}`, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });


    return {
      success: true,
      user: res.data.user,
    };
  } catch (error) {

    if (error.response.status === 401) {
      try {

        await dispatch(verify()).unwrap();

        const token = localStorage.getItem("accessTokenAdmin");
        const retryRes = await axios.get(`${baseUrl}/admin/api/user/${id}`, {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!retryRes.data.success) {
          throw new Error(retryRes.message || 'Invalid credentials');
        }


        return {
          success: true,
          user: retryRes.data.user,
        };
      } catch (error) {
        console.log(error);
        return toast.error('verify token error');
      }
    }
    const message =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch user details";

    toast.error(message);

    return {
      success: false,
      user: null,
      message,
    };
  }
}


export {
  fetchUsersApi,
  addUserApi,
  deleteUserApi,
  editUserApi,
  fetchUserDetailsApi,
}