import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../../axios/axiosInstance";
import { verify } from "./verifyMiddlware";

export const updateUserDetails = createAsyncThunk(
  'auth/updateUser',
  async (formData, { dispatch, rejectWithValue }) => {
    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      const res = await axiosInstance.put('/api/user-details', formData, config);
      return res.data;
    } catch (error) {
      if (error.response?.status === 401) {
        try {
          const newToken = await dispatch(verify()).unwrap();
          const config = {
            headers: { 'Content-Type': 'multipart/form-data' },
          };
          const retryRes = await axiosInstance.put('/api/user-details', formData, config);
          return retryRes.data;
        } catch (verifyError) {
          return rejectWithValue('Token verification failed');
        }
      }
      return rejectWithValue(error.response?.data?.message || 'Failed to update user');
    }
  }
);
