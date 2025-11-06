import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../../axios/axiosInstance";


export const verify = createAsyncThunk(
  'auth/verify',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post('/api/refresh');
      const newToken = res.data.accessToken;

      localStorage.setItem('accessToken', newToken);

      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

      return newToken;
    } catch (err) {
      return rejectWithValue('Token verification failed');
    }
  }
);
